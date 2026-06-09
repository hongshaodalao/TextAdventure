# 动画系统 (Animation System)

> **Status**: In Design
> **Author**: Claude Code + User
> **Last Updated**: 2026-06-04
> **Implements Pillar**: 阅读愉悦 — 动画是阅读节奏的一部分，不是装饰

## Overview

动画系统负责管理TextAdventure中所有的视觉过渡效果。它不是一个通用的游戏动画引擎，而是一个专门为文字冒险设计的"阅读节奏控制器"——通过淡入、淡出、滑动等微妙动画，让文字的出现和消失感觉像翻书一样自然。

美术圣经已定义了完整的动画参数（能量层级 Level 0-4 的时长、缓动函数、过渡规则）。动画系统的职责是将这些参数转化为可执行的CSS/JS动画。

---

## Player Fantasy

无直接玩家幻想。玩家感受到的是"阅读体验很流畅"——这是动画系统与叙事渲染引擎协作的结果，而非动画系统单独的贡献。

---

## Detailed Design

### Core Rules

1. **动画类型**：系统支持以下动画类型：
   - **淡入** (Fade In)：`opacity: 0 → 1`，可选 `translateY: 20px → 0`
   - **淡出** (Fade Out)：`opacity: 1 → 0`
   - **滑入** (Slide In)：`translateX: 100% → 0`（用于侧边栏）
   - **滑出** (Slide Out)：`translateX: 0 → 100%`
   - **缩放** (Scale)：`scale: 0.95 → 1`（用于模态框）

2. **能量层级动画映射**：根据美术圣经定义：
   | 能量层级 | 动画类型 | 时长 | 缓动函数 |
   |---------|---------|------|---------|
   | Level 0 静默 | 无动画 | — | — |
   | Level 1 低语 | 段落整体淡入 | 600ms | ease-out |
   | Level 2 叙述 | 段落整体淡入 | 400ms | ease-out |
   | Level 3 决断 | 选项逐个淡入 | 每个300ms，间隔200ms | ease-out |
   | Level 4 回响 | 段落逐段淡入 | 每段800ms，间隔400ms | ease-out |

3. **场景转换动画**：
   - 旧场景淡出（800ms）→ 留白（600ms）→ 新场景淡入（800ms）
   - 总时长约 2.2 秒

4. **章节切换动画**：
   - 旧章节淡出（800ms）→ 装饰分隔线淡入（400ms）→ 停顿（1000ms）→ 新章节标题淡入（800ms）
   - 总时长约 3 秒

5. **UI动画**：比叙事动画更快（200-500ms），因为UI需要"快速理解"。

6. **动画队列**：当多个动画需要依次播放时，系统维护一个队列，按顺序执行。不支持并行动画——文字游戏的动画是线性的。

7. **动画取消**：提供 `cancelAll()` 方法，立即跳过所有排队中的动画。用于玩家点击"跳过"或快速操作时。

### States and Transitions

| 状态 | 描述 | 触发条件 |
|------|------|---------|
| **Idle** | 无动画播放 | 初始状态 / 所有动画完成 |
| **Animating** | 动画正在播放 | 调用 `animate()` |
| **Queued** | 有动画排队等待 | 新动画在当前动画完成前加入队列 |
| **Cancelled** | 动画被取消 | 调用 `cancelAll()` |

### Interactions with Other Systems

| 系统 | 接口 | 数据流向 |
|------|------|---------|
| 叙事渲染引擎 | `animate(element, type, options)` | 渲染引擎 → 动画系统 |
| UI框架 | `animate(element, type, options)` | UI框架 → 动画系统 |
| 设置系统 | `getAnimationSpeed()` | 设置系统 → 动画系统 |

**接口定义**：

```javascript
// 执行动画
function animate(element: HTMLElement, type: AnimationType, options?: AnimationOptions): Promise<void>

// 批量动画（依次执行）
function animateSequence(animations: AnimationStep[]): Promise<void>

// 取消所有动画
function cancelAll(): void

// 检查是否有动画正在播放
function isAnimating(): boolean

// 动画类型
type AnimationType = 'fadeIn' | 'fadeOut' | 'slideIn' | 'slideOut' | 'scale'

// 动画选项
interface AnimationOptions {
  duration?: number;      // 时长（ms），默认 400
  delay?: number;         // 延迟（ms），默认 0
  easing?: string;        // 缓动函数，默认 'ease-out'
  translateY?: number;    // Y轴位移（px），默认 0
  translateX?: number;    // X轴位移（px），默认 0
}

// 动画步骤
interface AnimationStep {
  element: HTMLElement;
  type: AnimationType;
  options?: AnimationOptions;
}
```

---

## Formulas

无。动画系统不涉及数学计算。所有参数来自美术圣经的预定义值。

---

## Edge Cases

- **如果 `animate()` 被调用时元素不存在于 DOM 中**：立即 resolve Promise，不执行动画。
- **如果 `animate()` 被调用时已有动画在该元素上播放**：取消当前动画，开始新动画。
- **如果 `cancelAll()` 被调用时无动画播放**：无操作，不抛出错误。
- **如果动画时长设为 0**：立即完成，不创建 CSS transition。
- **如果浏览器不支持 CSS transitions**：回退到直接设置最终状态，无动画。
- **如果页面不可见（标签页被隐藏）**：暂停动画，页面可见后恢复。避免后台标签页的动画堆积。

---

## Dependencies

| 方向 | 系统 | 关系 | 接口 |
|------|------|------|------|
| 上游 | 设置系统 | 软依赖 | `getAnimationSpeed()` 获取动画速度偏好 |
| 下游 | 叙事渲染引擎 | 硬依赖 | `animate()` 执行文字动画 |
| 下游 | UI框架 | 硬依赖 | `animate()` 执行UI动画 |

---

## Tuning Knobs

| 参数 | 默认值 | 范围 | 说明 |
|------|--------|------|------|
| `globalSpeedMultiplier` | 1.0 | 0.5-2.0 | 全局动画速度倍率（来自设置系统） |
| `defaultDuration` | 400ms | 100-1000ms | 默认动画时长 |
| `defaultEasing` | "ease-out" | CSS缓动函数 | 默认缓动函数 |
| `queueMaxSize` | 50 | 10-200 | 动画队列最大长度 |

---

## Visual/Audio Requirements

动画系统的视觉要求已在美术圣经中完整定义（章节2：情绪与氛围系统，章节6：阅读体验设计）。本GDD不重复定义。

关键视觉约束：
- 所有动画使用 CSS transitions 或 CSS animations，不使用 JavaScript 驱动的逐帧动画
- 缓动函数使用 `cubic-bezier(0.16, 1, 0.3, 1)`（出现）或 `cubic-bezier(0.65, 0, 0.35, 1)`（消失）
- 动画不使用弹跳、旋转、闪烁等装饰性效果

---

## UI Requirements

无。动画系统本身不产生UI。它是其他UI系统的工具。

---

## Acceptance Criteria

- **GIVEN** 一个 HTML 元素，**WHEN** 调用 `animate(element, 'fadeIn', { duration: 600 })`，**THEN** 元素在 600ms 内从 `opacity: 0` 过渡到 `opacity: 1`。
- **GIVEN** 一个动画正在播放，**WHEN** 调用 `cancelAll()`，**THEN** 所有动画立即完成，元素跳到最终状态。
- **GIVEN** 多个动画步骤，**WHEN** 调用 `animateSequence(steps)`，**THEN** 动画按顺序依次执行，每个完成后才开始下一个。
- **GIVEN** 元素不在 DOM 中，**WHEN** 调用 `animate(element, 'fadeIn')`，**THEN** Promise 立即 resolve，不执行动画。
- **GIVEN** 全局速度倍率为 2.0，**WHEN** 执行 600ms 动画，**THEN** 实际时长为 300ms。
- **GIVEN** 全局速度倍率为 0.5，**WHEN** 执行 600ms 动画，**THEN** 实际时长为 1200ms。

---

## Open Questions

1. **是否需要支持 Web Animations API 作为 CSS transitions 的替代？** — MVP阶段不需要，CSS transitions 足够。后续可添加。
2. **是否需要动画事件回调（onStart, onComplete）？** — MVP阶段不需要，使用 Promise 即可。
3. **是否需要支持动画预加载（预创建 CSS 规则）？** — MVP阶段不需要。
