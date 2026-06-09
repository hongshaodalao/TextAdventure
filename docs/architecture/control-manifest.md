# Control Manifest

> **Engine**: Custom Web (vanilla JavaScript ES2024+)
> **Last Updated**: 2026-06-05
> **Manifest Version**: 2026-06-05
> **ADRs Covered**: ADR-0001, ADR-0002, ADR-0003, ADR-0004, ADR-0005, ADR-0006, ADR-0007
> **Status**: Active — regenerate with `/create-control-manifest update` when ADRs change

This manifest is a programmer's quick-reference extracted from all Accepted ADRs,
technical preferences, and engine reference docs. For the reasoning behind each
rule, see the referenced ADR.

---

## Foundation Layer Rules

*Applies to: 状态管理器, 存档系统, 错误处理*

### Required Patterns

- **使用原生 ES 模块** — `<script type="module">` 加载，相对路径导入，无构建工具 — source: ADR-0001
- **GameError 类 + ErrorCategory 枚举** — 所有系统通过 GameError 抛出结构化错误 — source: ADR-0002
- **ErrorHandler 全局捕获** — `window.onerror` + `unhandledrejection` 双重捕获 — source: ADR-0002
- **ERROR_MESSAGES 中文映射** — 用户友好错误消息集中管理 — source: ADR-0002
- **重试机制** — 加载错误最多 3 次重试，间隔递增（1000ms → 1500ms → 2250ms）— source: ADR-0002
- **版本化 JSON 存档格式** — 包含 `version` 字段，增量迁移策略 — source: ADR-0004
- **localStorage 键名前缀 `ta_save_`** — 0=自动存档，1-3=手动存档 — source: ADR-0004
- **自动存档** — 每次玩家选择时触发，覆盖槽位 0 — source: ADR-0004

### Forbidden Approaches

- **Never 让每个系统自行处理错误** — 会导致错误消息风格不统一 — source: ADR-0002
- **Never 使用 IndexedDB** — localStorage 的 5MB 已足够，IndexedDB API 过重 — source: ADR-0004

### Performance Guardrails

- **存档系统**: JSON 序列化/反序列化开销极小，数据量小 — source: ADR-0004

---

## Core Layer Rules

*Applies to: 故事加载器, Markdown分支解析器*

### Required Patterns

- **场景标记**: `## 场景: scene-id` — kebab-case ID，只能包含小写字母、数字和连字符 — source: ADR-0003
- **结局标记**: `## 结局: ending-id` — 特殊场景，无选择按钮 — source: ADR-0003
- **选择标记**: `- [选择文本](#target-scene-id)` — 标准 Markdown 链接语法 — source: ADR-0003
- **条件分支**: `<!-- if condition -->` — 支持 boolean/number/string/array + AND/OR/NOT — source: ADR-0003
- **变量设置**: `<!-- set key = value -->` — 支持 `=`, `+=`, `-=` — source: ADR-0003
- **YAML frontmatter** — 可选，提取 title/author/description/estimatedTime — source: ADR-0003

### Forbidden Approaches

- **Never 使用自定义 DSL** — Markdown 更通用，学习成本低 — source: ADR-0003
- **Never 使用 JSON 作为故事格式** — 人类可读性差，不适合编写叙事内容 — source: ADR-0003
- **Never 使用 Twee 格式** — Markdown 更通用 — source: ADR-0003

---

## Feature Layer Rules

*Applies to: 选择与分支系统*

> 当前无 Feature 层专属规则。选择与分支系统的规则由 Core 层（条件语法）和 Presentation 层（事件委托）共同约束。

---

## Presentation Layer Rules

*Applies to: 叙事渲染引擎, 动画系统, 响应式布局*

### Required Patterns

- **直接 DOM 操作** — 使用 `document.createElement` + `textContent`，不使用 innerHTML 插入用户内容 — source: ADR-0005
- **DocumentFragment 批量操作** — 减少重排 — source: ADR-0005
- **CustomEvent 组件通信** — `document.dispatchEvent(new CustomEvent(...))` — source: ADR-0005
- **事件委托** — 在容器上监听 click，通过 `data-index` 识别按钮 — source: ADR-0005
- **CSS 自定义属性** — `:root` 中定义设计变量 — source: ADR-0006
- **分文件 CSS 组织** — variables.css / base.css / layout.css / typography.css / animation.css / components.css / main.css — source: ADR-0006
- **BEM-like 命名** — `.choice-button--default`, `.toast--error` — source: ADR-0006
- **移动端优先响应式** — 默认移动端样式，`@media (min-width: ...)` 适配更大屏幕 — source: ADR-0006
- **CSS transitions 驱动动画** — 不使用 JS 逐帧动画 — source: ADR-0007
- **Promise 链队列** — `animate()` 返回 Promise，队列通过 `.then()` 链接 — source: ADR-0007
- **cancelAll() 跳到最终状态** — `transition: none` + 设置最终 CSS 值 — source: ADR-0007
- **自动滚动到视口 30%** — `window.scrollTo({ behavior: 'smooth' })` — source: ADR-0007

### Forbidden Approaches

- **Never 使用 innerHTML 插入用户内容** — XSS 风险，使用 textContent — source: ADR-0005
- **Never 实现虚拟 DOM** — 文字冒险 DOM 操作量很小，不需要 — source: ADR-0005
- **Never 使用 CSS 预处理器** — CSS 自定义属性已足够 — source: ADR-0006
- **Never 使用 Web Animations API** — CSS transitions 已足够，API 过重 — source: ADR-0007

### Performance Guardrails

- **动画队列**: 最多 50 个动画排队，超出时 console.warn — source: ADR-0007
- **全局速度倍率**: `duration × speedMultiplier`，范围 0.5-2.0 — source: ADR-0007

---

## Global Rules (All Layers)

### Naming Conventions

| Element | Convention | Example |
|---------|-----------|---------|
| Classes | N/A (vanilla JS) | — |
| Variables | camelCase | `currentScene`, `playerChoice` |
| Functions | camelCase | `loadStory()`, `handleChoice()` |
| Constants | UPPER_SNAKE_CASE | `MAX_CHOICES`, `TRANSITION_DURATION` |
| Files | kebab-case | `story-parser.js`, `scene-renderer.js` |
| CSS Classes | kebab-case | `story-text`, `choice-button` |
| HTML IDs | kebab-case | `story-container`, `choice-panel` |

### Performance Budgets

| Target | Value |
|--------|-------|
| Framerate | 60fps (CSS animations/transitions) |
| Frame budget | 16.6ms |
| Draw calls | N/A (DOM-based rendering) |
| Memory ceiling | < 50MB |

### Approved Libraries / Addons

- **None** — 零依赖项目，不引入任何第三方库

### Forbidden APIs (Custom Web ES2024+)

无已废弃 API。所有使用的 API 均为标准 Web API：
- Fetch API, localStorage, DOM API, CSS Custom Properties, CustomEvent, ES Modules

### Cross-Cutting Constraints

- **渐进增强** — 核心功能不依赖高级 API。localStorage 不可用时游戏仍可玩 — source: ADR-0001
- **事件驱动解耦** — 系统间通过事件/回调通信，不直接引用 — source: ADR-0005
- **数据与表现分离** — 状态管理器持有所有游戏状态，渲染引擎只负责显示 — source: architecture.md
- **防御性编程** — 所有外部输入都经过验证。解析错误不崩溃，降级处理 — source: architecture.md
- **Web 原生优先** — 不引入框架或构建工具 — source: ADR-0001
