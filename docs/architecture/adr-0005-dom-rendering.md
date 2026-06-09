# ADR-0005: DOM渲染架构和组件通信模式

## Status
Accepted

## Date
2026-06-04

## Engine Compatibility

| Field | Value |
|-------|-------|
| **Engine** | Custom Web (vanilla JavaScript ES2024+) |
| **Domain** | Presentation — DOM操作、UI |
| **Knowledge Risk** | LOW |
| **References Consulted** | `docs/engine-reference/web/VERSION.md` |
| **Post-Cutoff APIs Used** | None |
| **Verification Required** | None |

## ADR Dependencies

| Field | Value |
|-------|-------|
| **Depends On** | ADR-0001（项目文件结构）、ADR-0003（场景数据格式） |
| **Enables** | 叙事渲染引擎、选择与分支系统的UI实现 |
| **Blocks** | 叙事渲染引擎、动画系统 |
| **Ordering Note** | DOM架构必须在渲染引擎实现前确定 |

## Context

### Problem Statement
TextAdventure 的叙事渲染引擎需要将场景数据渲染为 DOM 元素，并支持动画和交互。需要一个清晰的 DOM 操作策略和组件间通信模式。

### Constraints
- 纯 vanilla JS，无框架（React、Vue等）
- 需要支持动画（CSS transitions）
- 需要支持响应式布局
- 需要高效的 DOM 操作（避免布局抖动）

### Requirements
- 定义 DOM 操作策略
- 定义组件间通信模式
- 定义事件委托策略
- 支持动画和过渡效果

## Decision

**采用直接 DOM 操作 + 自定义事件通信模式**。

### DOM 操作策略

```javascript
// 使用 DocumentFragment 批量操作，减少重排
function renderScene(sceneData) {
  const fragment = document.createDocumentFragment();

  // 创建所有段落元素
  sceneData.text.split('\n').forEach(line => {
    if (line.trim()) {
      const p = document.createElement('p');
      p.textContent = line;
      fragment.appendChild(p);
    }
  });

  // 一次性插入 DOM
  storyContainer.innerHTML = '';
  storyContainer.appendChild(fragment);
}
```

关键原则：
- 使用 `DocumentFragment` 批量操作
- 避免频繁读取布局属性（offsetHeight 等）
- 使用 `textContent` 而非 `innerHTML`（防止 XSS）
- 使用 CSS 类控制样式，不直接操作 style 属性

### 组件通信模式

使用 `CustomEvent` 实现组件间通信：

```javascript
// 发送事件
function emit(eventName, detail) {
  document.dispatchEvent(new CustomEvent(eventName, { detail }));
}

// 监听事件
function on(eventName, callback) {
  document.addEventListener(eventName, (e) => callback(e.detail));
}

// 事件定义
const Events = {
  SCENE_LOADED: 'scene:loaded',       // 场景加载完成
  CHOICE_MADE: 'choice:made',         // 玩家做出选择
  SCENE_TRANSITION: 'scene:transition', // 场景转换开始
  ERROR_OCCURRED: 'error:occurred',   // 错误发生
  SAVE_REQUESTED: 'save:requested',   // 请求存档
  LOAD_REQUESTED: 'load:requested'    // 请求读档
};
```

### 事件委托

对选择按钮使用事件委托，避免为每个按钮绑定事件：

```javascript
// 在选择容器上监听，而非每个按钮
choicesContainer.addEventListener('click', (e) => {
  const button = e.target.closest('.choice-button');
  if (!button) return;

  const choiceIndex = parseInt(button.dataset.index);
  handleChoice(choiceIndex);
});
```

### DOM 结构

```html
<div id="story-container">
  <div id="scene-title"></div>
  <div id="story-text"></div>
  <div id="choices-container"></div>
</div>

<div id="sidebar">
  <div id="tree-container"></div>
</div>
```

---

## Alternatives Considered

### Alternative 1: 虚拟 DOM

- **Description**: 实现简单的虚拟 DOM diff 算法
- **Pros**: 减少不必要的 DOM 操作
- **Cons**: 增加实现复杂度，文字冒险的 DOM 操作量很小
- **Rejection Reason**: 文字冒险的 DOM 操作频率低，直接操作已足够

### Alternative 2: 发布-订阅模式

- **Description**: 实现全局事件总线
- **Pros**: 解耦更彻底
- **Cons**: 增加一层间接性，调试困难
- **Rejection Reason**: CustomEvent 已足够，且可以利用浏览器开发者工具调试

---

## Consequences

### Positive
- 直接 DOM 操作简单直观
- CustomEvent 是浏览器原生 API，无需额外依赖
- 事件委托减少事件监听器数量
- DocumentFragment 批量操作减少重排

### Negative
- 直接 DOM 操作在复杂场景下可能难以维护
- CustomEvent 的事件名是字符串，没有类型检查
- 事件委托需要约定事件名和数据格式

### Risks
- **XSS 风险**：使用 innerHTML 可能导致 XSS。缓解：使用 textContent，不使用 innerHTML 插入用户内容。
- **内存泄漏**：事件监听器未正确移除。缓解：使用事件委托，减少监听器数量。

---

## GDD Requirements Addressed

| GDD System | Requirement | How This ADR Addresses It |
|------------|-------------|--------------------------|
| 叙事渲染引擎.md | DOM 文字渲染 | 定义了 DOM 操作策略和结构 |
| 叙事渲染引擎.md | 能量层级控制 | 通过 CSS 类切换实现 |
| 叙事渲染引擎.md | 自动滚动 | 使用 scrollIntoView API |
| 动画系统.md | CSS transitions | 定义了通过 CSS 类触发动画的策略 |
| 选择与分支系统.md | 选择按钮交互 | 定义了事件委托策略 |

---

## Performance Implications

- **CPU**: DOM 操作开销很小（文字冒险的 DOM 元素数量有限）
- **Memory**: CustomEvent 对象很小
- **Load Time**: 无影响
- **Network**: 无影响

---

## Migration Plan

无需迁移——这是新项目的决策。

---

## Validation Criteria

- 场景文字能正确渲染为 DOM 元素
- 选择按钮能正确响应点击事件
- 动画能正确触发和完成
- 组件间通信通过 CustomEvent 正确工作

---

## Related Decisions

- ADR-0001: 项目文件结构（此ADR依赖）
- ADR-0003: Markdown语法（场景数据格式）
- ADR-0006: CSS架构（样式控制）
- ADR-0002: 错误处理（错误事件）
