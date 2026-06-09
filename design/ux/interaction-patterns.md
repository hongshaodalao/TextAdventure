# Interaction Pattern Library

> **Status**: In Design
> **Author**: user + ux-designer
> **Last Updated**: 2026-06-05
> **Template**: Interaction Pattern Library

---

## Overview

TextAdventure 是一个极简文字冒险引擎，交互模式围绕"阅读→选择→分支"的核心循环设计。所有模式遵循以下原则：

- **触控优先**：所有可交互元素最小 48×48px，支持鼠标和触控
- **动画即反馈**：使用 ADR-0006 定义的 CSS 变量（`--duration-*`、`--ease-*`）
- **无障碍基础**：所有交互支持键盘导航，禁用状态不依赖颜色区分

**输入方式**：Mouse/Keyboard + Touch（全支持）
**平台**：Web / 浏览器（桌面 + 平板 + 手机）

---

## Pattern Catalog

| # | Pattern Name | Category | Used In | GDD Source |
|---|-------------|----------|---------|------------|
| 1 | Text Fade-In | Feedback | 叙事渲染引擎 | narrative-renderer.md |
| 2 | Choice Button | Input | 选择与分支系统 | choice-system.md |
| 3 | Disabled Choice | Input | 选择与分支系统 | choice-system.md |
| 4 | Scene Transition | Navigation | 叙事渲染引擎 | narrative-renderer.md |
| 5 | Auto Scroll | Navigation | 叙事渲染引擎 | narrative-renderer.md |
| 6 | Error Toast | Feedback | 错误处理 | error-handling.md |
| 7 | Error Modal | Modal | 错误处理 | error-handling.md |
| 8 | Retry Button | Input | 错误处理 | error-handling.md |
| 9 | Save Slot | Data Display | 存档系统 | save-system.md |
| 10 | Loading Indicator | Feedback | 故事加载器 | story-loader.md |

---

## Patterns

### 1. Text Fade-In

**Category**: Feedback
**Used In**: 叙事渲染引擎, 叙事渲染引擎（结局）

**Description**: 场景文字以段落为单位逐个淡入显示。根据能量层级使用不同的动画参数，控制阅读节奏。

**Specification**:
- 每个段落作为独立 DOM 元素，使用 CSS `opacity` + `transform` 过渡
- 能量层级映射：
  - Level 1（低语）：段落整体淡入，600ms，ease-out
  - Level 2（叙述）：段落整体淡入，400ms，ease-out
  - Level 3（决断）：选项逐个淡入，每个 300ms，间隔 200ms
  - Level 4（回响）：段落逐段淡入，每段 800ms，间隔 400ms
- 使用 ADR-0007 定义的 `animate(element, 'fadeIn', options)` 接口
- 全局速度倍率通过 `duration × speedMultiplier` 实现

**Accessibility**:
- 动画期间文字不可读时，屏幕阅读器仍可访问完整文本
- 提供 `prefers-reduced-motion` 媒体查询支持：禁用动画，直接显示

**When to Use**: 场景加载后、选择后果揭示后
**When NOT to Use**: 系统消息、错误提示（使用更快的过渡）

**Reference GDD**: animation-system.md §能量层级动画映射, narrative-renderer.md §段落动画

---

### 2. Choice Button

**Category**: Input
**Used In**: 选择与分支系统

**Description**: 玩家做出选择的交互按钮。支持鼠标点击和触控 tap，有明确的视觉反馈。

**Specification**:
- 最小尺寸：48×48px（触控目标要求）
- 样式：使用 ADR-0006 的 `--color-accent` 强调色，`--radius-present` 圆角
- 状态变化：
  - 默认：`--bg-present` 背景，`--color-text` 文字
  - 悬停/聚焦：`--bg-emphasis` 背景，`--border-emphasis` 边框
  - 按下：轻微缩放 `scale(0.98)`，100ms
  - 禁用：见 Disabled Choice 模式
- 点击后触发 `executeChoice(choice)` → 状态管理器记录 → 场景转换
- 点击冷却：500ms 内忽略重复点击（防误触）
- 使用 ADR-0005 的事件委托模式：在容器上监听 click，通过 `data-index` 识别按钮

**Accessibility**:
- `role="button"` + `tabindex="0"`
- 键盘 Enter/Space 触发
- 焦点指示器：`outline: 2px solid --color-accent`
- 屏幕阅读器：按钮文字即选择文本

**When to Use**: 场景渲染完成后，玩家需要做出选择时
**When NOT to Use**: 结局场景（无选择）、系统操作（使用标准按钮）

**Reference GDD**: choice-system.md §选择呈现, responsive-layout.md §触控目标

---

### 3. Disabled Choice

**Category**: Input
**Used In**: 选择与分支系统

**Description**: 不满足条件的选择显示为禁用状态，让玩家知道有隐藏内容但当前无法选择。

**Specification**:
- 视觉：灰色文字（`--color-system`），灰色边框，`opacity: 0.5`
- 不可点击：`pointer-events: none`，`tabindex="-1"`（跳过键盘导航）
- 可选显示：通过 `showDisabledChoices` 参数控制（默认 true）
- 屏幕阅读器：`aria-disabled="true"`，朗读"当前不可用"
- 条件满足后自动变为可用状态（重新渲染时更新）

**Accessibility**:
- 禁用按钮不参与 Tab 顺序（`tabindex="-1"`）
- 如果显示，屏幕阅读器标注"需要满足条件才能选择"

**When to Use**: 条件分支中不满足条件的选择
**When NOT to Use**: 所有条件都满足时（不显示禁用项）

**Reference GDD**: choice-system.md §禁用选择, ADR-0006 §组件样式

---

### 4. Scene Transition

**Category**: Navigation
**Used In**: 叙事渲染引擎

**Description**: 从一个场景切换到另一个场景时的过渡动画。

**Specification**:
- 三阶段动画：
  1. 旧场景淡出：800ms，`opacity: 1 → 0`
  2. 留白停顿：600ms
  3. 新场景淡入：800ms，`opacity: 0 → 1`
- 总时长约 2.2 秒
- 使用 ADR-0007 的 `animateSequence()` 顺序执行
- 动画期间禁用所有交互（防止玩家在动画中点击）
- 章节切换使用更长的动画：旧章节淡出 800ms → 分隔线淡入 400ms → 停顿 1000ms → 新标题淡入 800ms（约 3 秒）

**Accessibility**:
- `prefers-reduced-motion`：跳过动画，直接切换
- 动画期间屏幕阅读器可读取新场景内容

**When to Use**: 玩家做出选择后跳转到新场景
**When NOT to Use**: 首次加载（使用 Text Fade-In）、错误恢复（直接切换）

**Reference GDD**: narrative-renderer.md §场景转换, animation-system.md §场景转换动画

---

### 5. Auto Scroll

**Category**: Navigation
**Used In**: 叙事渲染引擎

**Description**: 新内容出现时自动滚动页面，保持阅读位置在视口 30% 处。

**Specification**:
- 目标位置：视口高度的 30%（`window.innerHeight * 0.3`）
- 使用 `window.scrollTo({ behavior: 'smooth' })` 平滑滚动
- 触发时机：
  - `renderScene()` 完成后 → 滚动到场景首段
  - `transitionToScene()` 完成后 → 滚动到新场景首段
  - `renderChoices()` 完成后 → 滚动到选择区域
- 如果用户手动滚动（`scroll` 事件），暂停自动滚动 3 秒
- 移动端：确保选择按钮在视口内可见

**Accessibility**:
- 自动滚动不干扰屏幕阅读器的焦点位置
- 提供"跳到选择"快捷键（可选）

**When to Use**: 场景渲染/转换完成后
**When NOT to Use**: 用户正在手动滚动时（暂停自动滚动）

**Reference GDD**: narrative-renderer.md §自动滚动, ADR-0007 §自动滚动策略

---

### 6. Error Toast

**Category**: Feedback
**Used In**: 错误处理

**Description**: 中等严重度错误的轻量提示，自动消失。

**Specification**:
- 位置：屏幕顶部居中，或底部居中（移动端）
- 内容：用户友好的中文错误消息（来自 ADR-0002 的 ERROR_MESSAGES）
- 样式：`--color-error` 背景，白色文字，`--radius-present` 圆角
- 动画：从上方滑入 300ms，3 秒后自动淡出
- 可手动关闭：点击 × 按钮
- 同时只显示一个 toast，新 toast 替换旧 toast

**Accessibility**:
- `role="alert"` + `aria-live="polite"`
- 屏幕阅读器自动朗读
- 关闭按钮可键盘操作

**When to Use**: 解析警告、非致命错误
**When NOT to Use**: 致命错误（使用 Error Modal）、加载失败（使用 Retry Button）

**Reference GDD**: error-handling.md §用户友好消息, ADR-0002 §handleError

---

### 7. Error Modal

**Category**: Modal
**Used In**: 错误处理

**Description**: 高严重度错误的阻断式对话框，需要玩家操作才能继续。

**Specification**:
- 居中模态框，半透明黑色遮罩
- 内容：错误图标 + 用户友好消息 + 操作按钮
- 按钮：根据错误类型动态生成
  - 状态错误：["重新开始", "刷新页面"]
  - 存档损坏：["确定"]（确认后重置状态）
- 焦点陷阱：Tab 键在模态框内循环
- ESC 键关闭（如果可恢复）

**Accessibility**:
- `role="dialog"` + `aria-modal="true"`
- 焦点自动移到模态框
- 关闭后焦点恢复到之前的位置
- 屏幕阅读器朗读错误消息

**When to Use**: 存档损坏、致命错误、需要玩家确认的状态重置
**When NOT to Use**: 可自动恢复的错误（使用 Toast 或静默处理）

**Reference GDD**: error-handling.md §降级策略, ADR-0002 §severity-based 恢复

---

### 8. Retry Button

**Category**: Input
**Used In**: 错误处理, 故事加载器

**Description**: 加载失败时的重试操作，支持最多 3 次重试。

**Specification**:
- 显示在错误提示下方
- 样式：与 Choice Button 一致（`--color-accent` 强调色）
- 重试间隔递增：1000ms → 1500ms → 2250ms
- 重试期间显示加载状态（Loading Indicator）
- 3 次重试后按钮变为"选择其他故事"
- 404 错误不显示重试按钮，直接显示"选择其他故事"

**Accessibility**:
- `role="button"` + `tabindex="0"`
- 重试期间 `aria-busy="true"`
- 屏幕阅读器：朗读"重试中，第 X 次"

**When to Use**: 网络错误、超时、服务器错误
**When NOT to Use**: 404 错误（故事不存在）、解析错误

**Reference GDD**: error-handling.md §重试机制, ADR-0002 §重试机制

---

### 9. Save Slot

**Category**: Data Display
**Used In**: 存档系统

**Description**: 存档位的显示和操作界面。

**Specification**:
- 显示 4 个存档位：0（自动存档）+ 1-3（手动存档）
- 每个存档位显示：
  - 槽位编号
  - 故事标题
  - 当前场景名称
  - 保存时间（相对时间，如"3分钟前"）
  - 游玩时间（格式化为"XX分XX秒"）
- 空槽位显示"空存档位"
- 操作：
  - 点击非空槽位 → 读档确认对话框
  - 点击空槽位 → 保存到该槽位
  - 长按/右键非空槽位 → 删除确认（可选）
- 自动存档位（0）不显示删除操作

**Accessibility**:
- 每个槽位 `role="button"` + `aria-label` 包含完整信息
- 键盘导航：Tab 切换槽位，Enter 确认
- 删除操作需要二次确认

**When to Use**: 游戏内菜单、暂停界面
**When NOT to Use**: 首次启动（无存档数据）

**Reference GDD**: save-system.md §存档列表, ADR-0004 §存档数据结构

---

### 10. Loading Indicator

**Category**: Feedback
**Used In**: 故事加载器

**Description**: 加载过程中的状态指示。

**Specification**:
- 形式：简约文字提示"加载中..." 或脉动的省略号动画
- 位置：内容区域居中
- 动画：省略号逐个出现，循环播放
- 超时提示：超过 5 秒后显示"仍在加载..."
- 与 Retry Button 配合：加载失败后替换为重试界面

**Accessibility**:
- `aria-busy="true"` + `aria-live="polite"`
- 屏幕阅读器：朗读"正在加载故事"

**When to Use**: Fetch 请求进行中
**When NOT to Use**: 短暂操作（<500ms）不显示

**Reference GDD**: story-loader.md §States and Transitions

---

## Gaps & Patterns Needed

以下模式在当前 GDD 中有需求但尚未详细定义：

| Pattern | Source | Gap Description |
|---------|--------|-----------------|
| Save/Load Menu | save-system.md | 存档/读档的完整菜单界面设计 |
| Story Selector | story-loader.md | 故事选择界面（Alpha 阶段） |
| Settings Panel | settings-system.md | 设置面板（Alpha 阶段，GDD 未设计） |
| Tree Sidebar | ADR-0005 | 侧边栏树形导航（ADR 定义了 DOM 但 GDD 未设计） |

> **Note**: 树形侧边栏在 ADR-0005 中被定义为 DOM 结构的一部分（`<div id="sidebar">`），但无任何 GDD 定义其设计和交互。这是一个架构→设计的缺口。

---

## Open Questions

1. **Player journey map not yet created**. Template available at `.claude/docs/templates/player-journey.md`. Run `/ux-design` Phase 2b or create it manually to establish player context for these patterns.

2. **Accessibility tier not yet defined**. Consider WCAG-AA as a baseline. Run `/gate-check` to see whether this blocks any phase gates.

3. **树形侧边栏是否在 MVP 范围内？** ADR-0005 定义了 sidebar DOM 结构，但 systems-index.md 将"故事选择界面"列为 Alpha 阶段。需要确认侧边栏是否为 MVP 必需。

4. **存档/读档界面应该在游戏内还是独立页面？** 当前 GDD 未定义存档菜单的入口和布局。

5. **设置系统（动画速度、音量等）的界面设计** — settings-system.md 尚未编写 GDD。
