# TextAdventure — Master Architecture

## Document Status

- **Version**: 1.0
- **Last Updated**: 2026-06-04
- **Engine**: Custom Web (HTML5 / CSS3 / JavaScript ES2024+)
- **GDDs Covered**: 9 MVP systems
- **ADRs Referenced**: 6 (ADR-0001 ~ ADR-0006)
- **Technical Director Sign-Off**: [待签核]
- **Lead Programmer Feasibility**: [待审查]

---

## Engine Knowledge Gap Summary

| Field | Value |
|-------|-------|
| **Engine** | Custom Web (vanilla JavaScript) |
| **Risk Level** | LOW — vanilla JS 和 Web APIs 在 LLM 训练数据范围内 |
| **Post-Cutoff Risk** | 无 — Web 标准向后兼容 |
| **Knowledge Gaps** | 无 |

所有技术领域均为 LOW 风险，无需特殊验证。

---

## Technical Requirements Baseline

从 9 个 GDD 中提取，共 35 个技术需求。

| Req ID | GDD | System | Requirement | Domain |
|--------|-----|--------|-------------|--------|
| TR-loader-001 | story-loader.md | 故事加载器 | Fetch API 加载 .md 文件 | Core |
| TR-loader-002 | story-loader.md | 故事加载器 | YAML frontmatter 解析 | Core |
| TR-loader-003 | story-loader.md | 故事加载器 | 错误类型定义（StoryNotFoundError 等） | Core |
| TR-loader-004 | story-loader.md | 故事加载器 | 超时处理（默认10秒） | Core |
| TR-parser-001 | markdown-parser.md | Markdown分支解析器 | 场景/结局/选择语法解析 | Core |
| TR-parser-002 | markdown-parser.md | Markdown分支解析器 | 树形结构构建 + 循环引用检测 | Core |
| TR-parser-003 | markdown-parser.md | Markdown分支解析器 | 条件表达式提取 | Core |
| TR-parser-004 | markdown-parser.md | Markdown分支解析器 | 变量设置指令提取 | Core |
| TR-renderer-001 | narrative-renderer.md | 叙事渲染引擎 | DOM 文字渲染（段落、对话、系统文字） | Presentation |
| TR-renderer-002 | narrative-renderer.md | 叙事渲染引擎 | 能量层级控制（Level 0-4） | Presentation |
| TR-renderer-003 | narrative-renderer.md | 叙事渲染引擎 | 自动滚动到视口 30% | Presentation |
| TR-renderer-004 | narrative-renderer.md | 叙事渲染引擎 | 场景转换动画（2.2秒） | Presentation |
| TR-choice-001 | choice-system.md | 选择与分支系统 | 条件评估（boolean/number/string/array） | Core |
| TR-choice-002 | choice-system.md | 选择与分支系统 | 逻辑运算（AND/OR/NOT） | Core |
| TR-choice-003 | choice-system.md | 选择与分支系统 | 点击冷却（500ms） | Core |
| TR-choice-004 | choice-system.md | 选择与分支系统 | 禁用选择显示 | Core |
| TR-state-001 | state-manager.md | 状态管理器 | 内存键值存储（游戏变量） | Foundation |
| TR-state-002 | state-manager.md | 状态管理器 | 选择历史有序列表 | Foundation |
| TR-state-003 | state-manager.md | 状态管理器 | 已访问场景 Set | Foundation |
| TR-state-004 | state-manager.md | 状态管理器 | 已发现结局 Set | Foundation |
| TR-state-005 | state-manager.md | 状态管理器 | 快照/恢复（存档支持） | Foundation |
| TR-state-006 | state-manager.md | 状态管理器 | maxHistorySize 限制（1000） | Foundation |
| TR-save-001 | save-system.md | 存档系统 | localStorage 持久化 | Foundation |
| TR-save-002 | save-system.md | 存档系统 | 存档格式版本管理 | Foundation |
| TR-save-003 | save-system.md | 存档系统 | 自动存档（每次选择时） | Foundation |
| TR-save-004 | save-system.md | 存档系统 | 多存档位（默认3个手动+1个自动） | Foundation |
| TR-anim-001 | animation-system.md | 动画系统 | CSS transitions/animations | Presentation |
| TR-anim-002 | animation-system.md | 动画系统 | 能量层级动画映射 | Presentation |
| TR-anim-003 | animation-system.md | 动画系统 | 动画队列 | Presentation |
| TR-anim-004 | animation-system.md | 动画系统 | 动画取消 | Presentation |
| TR-layout-001 | responsive-layout.md | 响应式布局 | CSS 媒体查询（600px/1024px 断点） | Presentation |
| TR-layout-002 | responsive-layout.md | 响应式布局 | 触控目标最小 48px | Presentation |
| TR-error-001 | error-handling.md | 错误处理 | 错误分类（loading/parsing/state/runtime） | Foundation |
| TR-error-002 | error-handling.md | 错误处理 | 用户友好错误消息 | Foundation |
| TR-error-003 | error-handling.md | 错误处理 | 重试机制（最多3次） | Foundation |

---

## System Layer Map

```
┌─────────────────────────────────────────────────────────────┐
│  PRESENTATION LAYER                                         │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────────────┐ │
│  │ 响应式布局    │ │ 动画系统      │ │ 叙事渲染引擎         │ │
│  └──────────────┘ └──────────────┘ └──────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│  FEATURE LAYER                                              │
│  ┌──────────────────────────────┐                           │
│  │ 选择与分支系统                │                           │
│  └──────────────────────────────┘                           │
├─────────────────────────────────────────────────────────────┤
│  CORE LAYER                                                 │
│  ┌──────────────┐ ┌──────────────────────┐                  │
│  │ 故事加载器    │ │ Markdown分支解析器    │                  │
│  └──────────────┘ └──────────────────────┘                  │
├─────────────────────────────────────────────────────────────┤
│  FOUNDATION LAYER                                           │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────────────┐ │
│  │ 状态管理器    │ │ 存档系统      │ │ 错误处理             │ │
│  └──────────────┘ └──────────────┘ └──────────────────────┘ │
├─────────────────────────────────────────────────────────────┤
│  PLATFORM LAYER                                             │
│  ┌──────────────────────────────────────────────────────┐   │
│  │ 浏览器 (DOM API, Fetch API, localStorage, CSS)        │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Layer Assignment

| 系统 | 层级 | 理由 |
|------|------|------|
| 状态管理器 | Foundation | 所有系统依赖的数据核心 |
| 存档系统 | Foundation | 依赖状态管理器，提供持久化 |
| 错误处理 | Foundation | 全局错误捕获，所有系统可用 |
| 故事加载器 | Core | 内容入口，依赖 Fetch API |
| Markdown分支解析器 | Core | 依赖故事加载器，被渲染和选择系统依赖 |
| 选择与分支系统 | Feature | 依赖解析器和状态管理器，驱动游戏流程 |
| 叙事渲染引擎 | Presentation | 依赖解析器和动画系统，直接操作 DOM |
| 动画系统 | Presentation | CSS/JS 动画，被渲染引擎和 UI 使用 |
| 响应式布局 | Presentation | CSS 媒体查询，被渲染引擎和 UI 使用 |

---

## Module Ownership

### Foundation Layer

| Module | Owns | Exposes | Consumes | Engine APIs |
|--------|------|---------|----------|-------------|
| 状态管理器 | 选择历史、已访问场景、已发现结局、游戏变量 | `recordChoice()`, `getVariable()`, `getSnapshot()`, `loadSnapshot()` | 无 | 无（纯 JS 内存） |
| 存档系统 | localStorage 中的存档数据 | `save()`, `load()`, `listSaves()`, `autoSave()` | 状态管理器的 `getSnapshot()` / `loadSnapshot()` | `localStorage.getItem/setItem/removeItem` |
| 错误处理 | 错误分类、错误消息模板 | `handleError()`, `getErrorMessages()` | 无 | `window.onerror`, `console.error` |

### Core Layer

| Module | Owns | Exposes | Consumes | Engine APIs |
|--------|------|---------|----------|-------------|
| 故事加载器 | 故事文件缓存（MVP不需要） | `loadStory()`, `listStories()` | 无 | `fetch()` |
| Markdown分支解析器 | 解析后的场景树 | `parse()`, `getScene()`, `buildTree()` | 故事加载器的 `StoryContent`, 状态管理器的 `getVariable()` | 无（纯字符串解析） |

### Feature Layer

| Module | Owns | Exposes | Consumes | Engine APIs |
|--------|------|---------|----------|-------------|
| 选择与分支系统 | 当前可用选择列表 | `getAvailableChoices()`, `executeChoice()` | 解析器的 `SceneData`, 状态管理器的 `recordChoice()` / `getVariable()` | 无 |

### Presentation Layer

| Module | Owns | Exposes | Consumes | Engine APIs |
|--------|------|---------|----------|-------------|
| 叙事渲染引擎 | DOM 中的故事内容区域 | `renderScene()`, `renderChoices()`, `transitionToScene()` | 解析器的 `SceneData`, 动画系统的 `animate()` | `document.createElement`, `element.innerHTML`, `element.classList`, `scrollIntoView` |
| 动画系统 | 动画队列 | `animate()`, `animateSequence()`, `cancelAll()` | 无 | `element.style.transition`, `requestAnimationFrame` |
| 响应式布局 | 当前断点状态 | `getCurrentBreakpoint()` | 无 | `window.matchMedia`, CSS 媒体查询 |

---

## Data Flow

### 1. 游戏启动流程

```
index.html 加载
    │
    ├─→ 故事加载器.loadStory("dark-room")
    │       │
    │       ├─→ fetch("stories/dark-room.md")
    │       │       │
    │       │       └─→ 返回 Markdown 文本
    │       │
    │       └─→ 解析 YAML frontmatter
    │               │
    │               └─→ 返回 StoryContent { id, raw, metadata }
    │
    ├─→ Markdown分支解析器.parse(raw)
    │       │
    │       ├─→ 解析场景/结局/选择语法
    │       ├─→ 提取条件和变量设置指令
    │       ├─→ 构建场景字典
    │       └─→ 返回 StoryData { scenes, rootSceneId, metadata }
    │
    ├─→ 状态管理器初始化（空状态）
    │
    ├─→ 叙事渲染引擎.renderScene(scenes["start"])
    │       │
    │       ├─→ 创建 DOM 元素（段落、标题）
    │       ├─→ 动画系统.animate(段落, 'fadeIn', {duration: 400})
    │       └─→ 自动滚动到视口 30%
    │
    └─→ 选择与分支系统.getAvailableChoices(scenes["start"])
            │
            ├─→ 过滤不满足条件的选择
            └─→ 叙事渲染引擎.renderChoices(choices)
                    │
                    └─→ 动画系统.animate(按钮, 'fadeIn', {duration: 300, delay: 200})
```

### 2. 玩家选择流程

```
玩家点击选择按钮
    │
    ├─→ 选择与分支系统.executeChoice(choice)
    │       │
    │       ├─→ 状态管理器.recordChoice(scene, choice, target)
    │       ├─→ 状态管理器.recordVisit(target)
    │       ├─→ 执行变量设置指令（如有）
    │       │       └─→ 状态管理器.setVariable(key, value)
    │       │
    │       └─→ 存档系统.autoSave(target, displayName)
    │               │
    │               ├─→ 状态管理器.getSnapshot()
    │               └─→ localStorage.setItem("ta_save_auto", JSON.stringify(data))
    │
    └─→ 叙事渲染引擎.transitionToScene(newScene)
            │
            ├─→ 动画系统.animate(旧内容, 'fadeOut', {duration: 800})
            ├─→ 等待 600ms
            ├─→ 清空旧内容
            ├─→ 创建新 DOM 元素
            └─→ 动画系统.animate(新内容, 'fadeIn', {duration: 800})
```

### 3. 存档/读档流程

```
【存档】
玩家点击存档按钮
    │
    ├─→ 存档系统.save(slot, sceneId, displayName)
    │       │
    │       ├─→ 状态管理器.getSnapshot()
    │       ├─→ 构建 SaveData { version, storyId, state, savedAt, ... }
    │       └─→ localStorage.setItem("ta_save_" + slot, JSON.stringify(data))

【读档】
玩家点击读档按钮
    │
    ├─→ 存档系统.load(slot)
    │       │
    │       ├─→ localStorage.getItem("ta_save_" + slot)
    │       ├─→ JSON.parse → SaveData
    │       ├─→ 检查 version 兼容性
    │       └─→ 状态管理器.loadSnapshot(data.state)
    │
    └─→ 叙事渲染引擎.renderScene(scenes[data.currentScene])
```

### 4. 错误处理流程

```
任何系统抛出错误
    │
    ├─→ 错误处理.handleError(error)
    │       │
    │       ├─→ 分类错误（loading/parsing/state/runtime）
    │       ├─→ 确定严重度（low/medium/high/critical）
    │       ├─→ 选择恢复策略
    │       │       ├─→ 低：跳过内容，显示警告
    │       │       ├─→ 中：显示重试按钮
    │       │       ├─→ 高：重置状态，提示玩家
    │       │       └─→ 极高：显示错误页面，提供刷新
    │       │
    │       └─→ console.error(完整错误上下文)
    │
    └─→ UI 显示用户友好错误消息
```

### 5. 初始化顺序

```
1. 错误处理          — 最先初始化，捕获所有后续错误
2. 状态管理器        — 初始化空状态
3. 响应式布局        — 检测断点
4. 动画系统          — 初始化动画队列
5. 故事加载器        — 加载故事文件
6. Markdown分支解析器 — 解析故事内容
7. 叙事渲染引擎      — 渲染第一个场景
8. 选择与分支系统    — 渲染选择按钮
9. 存档系统          — 检查是否有自动存档
```

---

## API Boundaries

### 状态管理器 (StateManager)

```javascript
class StateManager {
  // 选择历史
  recordChoice(sceneId, choiceText, targetId)
  getChoiceHistory() → ChoiceRecord[]

  // 场景追踪
  recordVisit(sceneId)
  getVisitedScenes() → Set<string>
  hasVisited(sceneId) → boolean

  // 结局追踪
  recordEnding(endingId)
  getDiscoveredEndings() → Set<string>
  hasDiscoveredEnding(endingId) → boolean

  // 游戏变量
  setVariable(key, value)
  getVariable(key) → any

  // 快照
  getSnapshot() → StateSnapshot
  loadSnapshot(snapshot)

  // 重置
  reset()
}
```

**不变量**:
- `getChoiceHistory()` 始终按时间顺序返回
- `getVisitedScenes()` 始终包含当前场景
- `getVariable(key)` 对不存在的 key 返回 `undefined`
- `setVariable(key, undefined)` 等同于删除该变量

### 故事加载器 (StoryLoader)

```javascript
class StoryLoader {
  loadStory(storyId) → Promise<StoryContent>
  listStories() → Promise<StoryMetadata[]>
}
```

**不变量**:
- `loadStory()` 成功时始终返回包含 `id`, `raw`, `metadata`, `loadedAt`, `size` 的对象
- `loadStory()` 失败时始终抛出 `StoryNotFoundError`, `NetworkError`, `TimeoutError`, 或 `EmptyStoryError`
- `listStories()` 始终按文件名字母排序返回

### Markdown分支解析器 (MarkdownParser)

```javascript
class MarkdownParser {
  parse(markdown) → StoryData
  getScene(sceneId) → SceneData | null
  getAllScenes() → Record<string, SceneData>
  getRootSceneId() → string
  buildTree() → TreeNode[]
}
```

**不变量**:
- `parse()` 成功时始终返回包含 `scenes`, `rootSceneId`, `metadata` 的对象
- `getScene()` 对不存在的 sceneId 返回 `null`
- `getRootSceneId()` 始终返回没有被任何选择指向的场景ID
- `buildTree()` 使用 "↩" 标记处理循环引用，不会无限递归

### 叙事渲染引擎 (NarrativeRenderer)

```javascript
class NarrativeRenderer {
  renderScene(sceneData) → Promise<void>
  renderChoices(choices) → Promise<void>
  transitionToScene(newSceneData) → Promise<void>
  renderEnding(endingData) → Promise<void>
  setEnergyLevel(level)
  clear()
}
```

**不变量**:
- `renderScene()` 完成后，DOM 中包含场景的所有段落元素
- `renderChoices()` 完成后，DOM 中包含所有可用选择的按钮元素
- `transitionToScene()` 总时长约 2.2 秒（800ms 淡出 + 600ms 留白 + 800ms 淡入）
- `clear()` 后 DOM 中不包含任何故事内容

### 选择与分支系统 (ChoiceSystem)

```javascript
class ChoiceSystem {
  getAvailableChoices(sceneData, stateManager) → ChoiceData[]
  executeChoice(choice) → Promise<void>
  evaluateCondition(condition, stateManager) → boolean
  executeVariableSets(variableSets, stateManager)
}
```

**不变量**:
- `getAvailableChoices()` 始终过滤掉不满足条件的选择
- `evaluateCondition()` 对语法错误的条件返回 `true`（视为无条件）
- `executeChoice()` 执行顺序：记录选择 → 执行变量设置 → 触发场景跳转

### 动画系统 (AnimationSystem)

```javascript
class AnimationSystem {
  animate(element, type, options?) → Promise<void>
  animateSequence(animations) → Promise<void>
  cancelAll()
  isAnimating() → boolean
}
```

**不变量**:
- `animate()` 返回的 Promise 在动画完成时 resolve
- `cancelAll()` 后所有排队的动画立即完成
- 元素不在 DOM 中时 `animate()` 立即 resolve

### 存档系统 (SaveSystem)

```javascript
class SaveSystem {
  save(slot, sceneId, sceneDisplayName)
  autoSave(sceneId, sceneDisplayName)
  load(slot) → SaveData | null
  deleteSave(slot)
  listSaves() → SaveSlotInfo[]
}
```

**不变量**:
- `load()` 对空槽位返回 `null`
- `listSaves()` 始终返回 4 个槽位（0=自动, 1-3=手动）
- `autoSave()` 始终覆盖槽位 0

### 响应式布局 (ResponsiveLayout)

```javascript
class ResponsiveLayout {
  getCurrentBreakpoint() → 'mobile' | 'tablet' | 'desktop'
}
```

**不变量**:
- `getCurrentBreakpoint()` 始终返回当前有效的断点名称
- 窗口大小变化时自动更新

### 错误处理 (ErrorHandler)

```javascript
class ErrorHandler {
  handleError(error)
  getErrorMessage(category, severity) → string
}
```

**不变量**:
- `handleError()` 始终记录到 `console.error()`
- `handleError()` 不会抛出自身错误（使用 `window.onerror` 兜底）
- 用户友好消息始终是中文

---

## Required ADRs

### Foundation Layer（编码前必须创建）

1. **`/architecture-decision "项目文件结构和模块加载策略"`**
   定义 src/ 目录结构、ES 模块导入策略、HTML 入口点。覆盖：TR-loader-001, TR-state-001

2. **`/architecture-decision "错误处理全局策略"`**
   定义全局错误捕获机制、错误上报流程、用户提示组件。覆盖：TR-error-001, TR-error-002, TR-error-003

### Core Layer（核心系统编码前创建）

3. **`/architecture-decision "Markdown分支语法完整规范"`**
   定义正式的语法规则、解析算法、条件表达式语法。覆盖：TR-parser-001, TR-parser-002, TR-parser-003, TR-parser-004

4. **`/architecture-decision "存档数据格式和版本迁移策略"`**
   定义 JSON 存档结构、版本号管理、向前兼容策略。覆盖：TR-save-001, TR-save-002, TR-save-003, TR-save-004

### Presentation Layer（表现层编码前创建）

5. **`/architecture-decision "DOM渲染架构和组件通信模式"`**
   定义 DOM 操作策略、组件间通信方式、事件委托模式。覆盖：TR-renderer-001, TR-renderer-002, TR-anim-001

6. **`/architecture-decision "CSS架构和设计变量系统"`**
   定义 CSS 变量命名、文件组织、响应式断点实现。覆盖：TR-layout-001, TR-layout-002, TR-anim-002

---

## Architecture Principles

1. **渐进增强** — 核心功能不依赖高级 API。localStorage 不可用时游戏仍可玩（无存档）。CSS transitions 不支持时直接跳到最终状态。

2. **事件驱动解耦** — 系统间通过事件/回调通信，不直接引用。错误处理系统是全局事件中心。

3. **数据与表现分离** — 状态管理器持有所有游戏状态，渲染引擎只负责显示。渲染引擎崩溃不会丢失游戏状态。

4. **防御性编程** — 所有外部输入（Fetch 响应、localStorage 数据、用户输入）都经过验证。解析错误不崩溃，降级处理。

5. **Web 原生优先** — 不引入框架或构建工具。使用原生 ES 模块、CSS 变量、Fetch API。最小化依赖。

---

## Open Questions

| ID | Summary | Priority | Resolution Path | Status |
|----|---------|----------|-----------------|--------|
| QQ-001 | ES 模块打包策略（原生 `<script type="module">` vs 打包工具） | High | ADR-0001 | ✅ Resolved |
| QQ-002 | CSS 文件组织方式（单文件 vs 多文件 + @import） | Medium | ADR-0006 | ✅ Resolved |
| QQ-003 | 事件系统实现方式（CustomEvent vs 回调函数） | Medium | ADR-0005 | ✅ Resolved |
