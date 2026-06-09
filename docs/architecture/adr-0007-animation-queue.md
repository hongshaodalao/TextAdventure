# ADR-0007: 动画队列、取消和自动滚动策略

## Status
Accepted

## Date
2026-06-05

## Engine Compatibility

| Field | Value |
|-------|-------|
| **Engine** | Custom Web (vanilla JavaScript ES2024+) |
| **Domain** | Animation, Presentation |
| **Knowledge Risk** | LOW — CSS transitions/animations 和 Web Animations API 均在 LLM 训练数据范围内 |
| **References Consulted** | `docs/engine-reference/web/VERSION.md` |
| **Post-Cutoff APIs Used** | None |
| **Verification Required** | None |

## ADR Dependencies

| Field | Value |
|-------|-------|
| **Depends On** | ADR-0001（项目文件结构）、ADR-0005（DOM渲染架构）、ADR-0006（CSS架构） |
| **Enables** | 叙事渲染引擎的动画和滚动实现、UI 框架的动画实现 |
| **Blocks** | 叙事渲染引擎、动画系统的实现 |
| **Ordering Note** | 必须在 ADR-0005 和 ADR-0006 确定 DOM 结构和 CSS 变量后实现 |

## Context

### Problem Statement
TextAdventure 的动画系统需要三个核心能力：
1. **顺序队列**：多个动画需要按顺序依次播放（如段落逐个淡入、选项逐个出现）
2. **立即取消**：玩家快速操作时需要跳过所有排队动画，直接显示最终状态
3. **自动滚动**：新内容出现时自动滚动到视口 30% 位置，保持舒适的阅读节奏

ADR-0006 已定义了 CSS 动画变量（`--duration-quick/normal/slow/dramatic`、`--ease-out`、`--ease-in-out`），但未定义如何管理动画的排队、取消和与滚动的协调。

### Constraints
- 纯 vanilla JS，无动画库（如 GSAP、anime.js）
- 使用 ADR-0006 定义的 CSS 变量和动画类
- 目标浏览器：Chrome 120+, Firefox 120+, Safari 17+, Edge 120+
- 动画是线性的（不支持并行）——文字游戏的阅读节奏是顺序的
- 动画取消后元素必须处于最终状态（不能停留在中间）

### Requirements
- 支持动画队列（最多 50 个动画排队）
- 支持 `cancelAll()` 立即跳过所有排队动画
- 支持 Promise 接口（`animate()` 返回 Promise，完成时 resolve）
- 支持全局速度倍率（来自设置系统）
- 页面不可见时暂停动画，可见后恢复
- 自动滚动在动画完成后执行，保持阅读位置在视口 30%

## Decision

**采用 CSS transitions + JS Promise 队列模式**。利用 ADR-0006 定义的 CSS 变量驱动动画，使用 Promise 链实现队列，通过 `transitionend` 事件同步完成状态。

### 架构图

```
┌─────────────────────────────────────────────────────────┐
│  AnimationSystem                                         │
│                                                          │
│  ┌──────────────┐    ┌──────────────┐    ┌────────────┐ │
│  │ Queue Manager │───→│ CSS Engine   │───→│ DOM Elements│ │
│  │ (Promise链)   │    │ (transitions)│    │             │ │
│  └──────────────┘    └──────────────┘    └────────────┘ │
│         │                                        │      │
│         ▼                                        ▼      │
│  ┌──────────────┐                    ┌────────────────┐ │
│  │ Cancel Handler│                    │ Scroll Manager │ │
│  │ (跳到最终状态) │                    │ (视口30%)      │ │
│  └──────────────┘                    └────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### 核心实现

#### 1. 动画队列（Promise 链）

```javascript
// js/presentation/animation-system.js
export class AnimationSystem {
  constructor() {
    this.queue = Promise.resolve();
    this.queueSize = 0;
    this.isCancelled = false;
    this.speedMultiplier = 1.0;
    this.activeAnimations = new Set();

    // 页面可见性监听
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this._pauseAll();
      } else {
        this._resumeAll();
      }
    });
  }

  /**
   * 执行单个动画，返回 Promise
   * @param {HTMLElement} element - 目标元素
   * @param {string} type - 动画类型 ('fadeIn'|'fadeOut'|'slideIn'|'slideOut'|'scale')
   * @param {AnimationOptions} options - 动画选项
   * @returns {Promise<void>}
   */
  animate(element, type, options = {}) {
    if (!element || !element.isConnected) {
      return Promise.resolve();
    }

    const task = () => this._executeAnimation(element, type, options);

    // 追加到队列
    this.queue = this.queue.then(task);
    this.queueSize++;

    // 队列大小保护
    if (this.queueSize > 50) {
      console.warn('[AnimationSystem] Queue size exceeded 50, consider cancelling');
    }

    return new Promise((resolve) => {
      this.queue = this.queue.then(() => resolve());
    });
  }

  /**
   * 批量顺序动画
   * @param {AnimationStep[]} animations - 动画步骤数组
   * @returns {Promise<void>}
   */
  animateSequence(animations) {
    return animations.reduce(
      (chain, step) => chain.then(() => this.animate(step.element, step.type, step.options)),
      Promise.resolve()
    );
  }

  /**
   * 取消所有排队动画，跳到最终状态
   */
  cancelAll() {
    this.isCancelled = true;
    this.activeAnimations.forEach(({ element, type }) => {
      this._jumpToFinalState(element, type);
    });
    this.activeAnimations.clear();
    this.queueSize = 0;
    // 重建队列
    this.queue = Promise.resolve();
    this.isCancelled = false;
  }

  /** 是否有动画正在播放 */
  isAnimating() {
    return this.activeAnimations.size > 0;
  }
}
```

#### 2. CSS Transition 执行

```javascript
/**
 * @private
 * 执行单个 CSS transition 动画
 */
_executeAnimation(element, type, options) {
  return new Promise((resolve) => {
    if (this.isCancelled) {
      this._jumpToFinalState(element, type);
      resolve();
      return;
    }

    const duration = (options.duration || 400) * this.speedMultiplier;
    const delay = (options.delay || 0) * this.speedMultiplier;
    const easing = options.easing || 'var(--ease-out)';

    // 设置初始状态
    const initialState = this._getInitialState(type, options);
    Object.assign(element.style, initialState);
    element.style.display = '';

    // 强制重排，确保初始状态生效
    element.offsetHeight;

    // 设置 transition
    element.style.transition = `all ${duration}ms ${easing} ${delay}ms`;

    // 设置最终状态
    const finalState = this._getFinalState(type);
    Object.assign(element.style, finalState);

    // 记录活跃动画
    const record = { element, type };
    this.activeAnimations.add(record);

    // 监听完成
    const onEnd = () => {
      element.removeEventListener('transitionend', onEnd);
      element.style.transition = '';
      this.activeAnimations.delete(record);
      this.queueSize = Math.max(0, this.queueSize - 1);
      resolve();
    };

    element.addEventListener('transitionend', onEnd, { once: true });

    // 超时兜底（防止 transitionend 不触发）
    setTimeout(() => {
      if (this.activeAnimations.has(record)) {
        onEnd();
      }
    }, duration + delay + 100);
  });
}
```

#### 3. 状态映射

```javascript
_getInitialState(type, options) {
  const base = { opacity: '0' };
  switch (type) {
    case 'fadeIn':
      return { ...base, transform: `translateY(${options.translateY || 20}px)` };
    case 'fadeOut':
      return { opacity: '1' };
    case 'slideIn':
      return { ...base, transform: `translateX(${options.translateX || 100}%)` };
    case 'slideOut':
      return { opacity: '1', transform: 'translateX(0)' };
    case 'scale':
      return { ...base, transform: 'scale(0.95)' };
    default:
      return base;
  }
}

_getFinalState(type) {
  switch (type) {
    case 'fadeIn':
      return { opacity: '1', transform: 'translateY(0)' };
    case 'fadeOut':
      return { opacity: '0' };
    case 'slideIn':
      return { opacity: '1', transform: 'translateX(0)' };
    case 'slideOut':
      return { opacity: '0', transform: 'translateX(100%)' };
    case 'scale':
      return { opacity: '1', transform: 'scale(1)' };
    default:
      return { opacity: '1' };
  }
}
```

#### 4. 跳到最终状态（取消时使用）

```javascript
/**
 * @private
 * 取消动画时，立即将元素设为最终状态
 */
_jumpToFinalState(element, type) {
  element.style.transition = 'none';
  Object.assign(element.style, this._getFinalState(type));
}

/**
 * @private
 * 页面不可见时暂停所有动画
 */
_pauseAll() {
  this.activeAnimations.forEach(({ element }) => {
    const computed = getComputedStyle(element);
    element.style.transition = 'none';
    // 冻结当前状态
    element.dataset.pausedOpacity = computed.opacity;
    element.dataset.pausedTransform = computed.transform;
  });
}

/**
 * @private
 * 页面可见后恢复动画
 */
_resumeAll() {
  this.activeAnimations.forEach(({ element, type }) => {
    element.style.transition = '';
    // 恢复到最终状态
    Object.assign(element.style, this._getFinalState(type));
  });
}
```

### 自动滚动策略

自动滚动不属于 AnimationSystem，而是由 NarrativeRenderer 在动画完成后调用：

```javascript
// js/presentation/narrative-renderer.js（补充实现）
/**
 * 自动滚动到视口 30% 位置
 * 在场景渲染/转换完成后调用
 */
function autoScroll(targetElement) {
  if (!targetElement) return;

  const viewportHeight = window.innerHeight;
  const targetPosition = viewportHeight * 0.3;
  const elementRect = targetElement.getBoundingClientRect();
  const currentScroll = window.scrollY;
  const elementTop = elementRect.top + currentScroll;
  const scrollTo = elementTop - targetPosition;

  window.scrollTo({
    top: Math.max(0, scrollTo),
    behavior: 'smooth'
  });
}
```

**滚动时机**：
- `renderScene()` 完成后 → 滚动到场景首段
- `transitionToScene()` 完成后 → 滚动到新场景首段
- `renderChoices()` 完成后 → 滚动到选择区域（确保选择按钮可见）

### 关键接口

```javascript
// AnimationSystem 公开接口
class AnimationSystem {
  animate(element, type, options?) → Promise<void>
  animateSequence(animations) → Promise<void>
  cancelAll()
  isAnimating() → boolean
}

// 自动滚动函数（由 NarrativeRenderer 调用）
function autoScroll(targetElement) → void
```

---

## Alternatives Considered

### Alternative 1: Web Animations API

- **Description**: 使用 `element.animate()` 返回的 Animation 对象，通过 `animation.play()` / `animation.cancel()` 控制
- **Pros**: 原生 API，精确的播放控制（pause/play/cancel/finish），无需手动管理 transitionend
- **Cons**: API 较复杂，需要为每种动画类型编写 KeyframeEffect 配置，与 ADR-0006 定义的 CSS 变量集成不够自然
- **Rejection Reason**: 项目动画类型有限（5种），CSS transitions 已足够。Web Animations API 的高级功能（pause/play/reverse）在此场景下用不到，增加复杂度无收益。

### Alternative 2: CSS @keyframes + classList 切换

- **Description**: 定义 `@keyframes fadeIn` 等动画，通过 `element.classList.add('fade-in')` 触发，监听 `animationend` 事件
- **Pros**: 纯 CSS 驱动，JS 代码最少
- **Cons**: 难以动态调整时长（全局速度倍率），动画状态与 class 耦合，取消时需要移除 class 但元素可能停在中间状态
- **Rejection Reason**: 全局速度倍率是 GDD 要求（`globalSpeedMultiplier`），@keyframes 无法在运行时修改时长。取消时跳到最终状态的逻辑在 @keyframes 模式下更复杂。

---

## Consequences

### Positive
- Promise 链队列实现简单，无需额外数据结构
- 利用 ADR-0006 的 CSS 变量，保持样式一致性
- `cancelAll()` 直接跳到最终状态，无中间残留
- 全局速度倍率通过乘以 duration 实现，简单有效
- 页面不可见时暂停，避免后台动画堆积

### Negative
- CSS `transitionend` 事件可能不触发（元素被移除、display:none 等），需要 setTimeout 兜底
- Promise 链无法在中间插入新动画（只能追加到末尾），但文字游戏不需要插队
- 暂停/恢复通过冻结 CSS 属性实现，不如 Web Animations API 的 `pause()` 优雅

### Risks
- **transitionend 不触发**：元素被移除或 display 变化时事件丢失。缓解：setTimeout 兜底，超时后自动 resolve。
- **快速取消-重建**：玩家快速点击可能频繁触发 cancelAll + 新动画。缓解：cancelAll 清空队列后重建 Promise.resolve()，状态干净。
- **浏览器兼容性**：Safari 17 对 CSS transitions 的某些 edge case 处理不同。缓解：使用标准 CSS 属性，避免实验性特性。

---

## GDD Requirements Addressed

| GDD System | Requirement | How This ADR Addresses It |
|------------|-------------|--------------------------|
| animation-system.md | 动画队列（最多50个） | Promise 链队列 + queueSize 计数保护 |
| animation-system.md | 动画取消（cancelAll） | cancelAll() 跳到最终状态 + 清空队列 |
| animation-system.md | 全局速度倍率 | duration × speedMultiplier |
| animation-system.md | 页面不可见时暂停 | visibilitychange 监听 + 冻结/恢复 |
| animation-system.md | Promise 接口 | animate() 返回 Promise |
| narrative-renderer.md | 自动滚动到视口 30% | autoScroll() 函数，动画完成后调用 |
| responsive-layout.md | 触控目标最小 48px | 不直接相关，但动画不影响触控区域 |

---

## Performance Implications
- **CPU**: Promise 链开销极小（每个 Promise ~微秒级），CSS transitions 由浏览器 GPU 加速
- **Memory**: 每个活跃动画记录 ~100 bytes，队列最多 50 个 ~5KB
- **Load Time**: 无影响
- **Network**: 无影响

---

## Migration Plan

无需迁移——这是新项目的决策。

---

## Validation Criteria

- 3 个段落依次淡入，每个完成后才开始下一个
- `cancelAll()` 后所有元素跳到最终状态，无中间残留
- 全局速度倍率为 2.0 时，600ms 动画实际为 300ms
- 标签页隐藏时动画暂停，可见后恢复
- 自动滚动到视口 30% 位置
- 队列超过 50 个时 console.warn 输出警告

---

## Related Decisions

- ADR-0001: 项目文件结构（此 ADR 依赖）
- ADR-0005: DOM 渲染架构（动画目标元素的 DOM 结构）
- ADR-0006: CSS 架构（动画变量和缓动函数定义）
- animation-system.md: 动画系统 GDD
- narrative-renderer.md: 叙事渲染引擎 GDD
