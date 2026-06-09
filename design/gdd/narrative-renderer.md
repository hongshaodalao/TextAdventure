# 叙事渲染引擎 (Narrative Rendering Engine)

> **Status**: In Design
> **Author**: Claude Code + User
> **Last Updated**: 2026-06-04
> **Implements Pillar**: 阅读愉悦 — 文字的呈现方式决定阅读体验

## Overview

叙事渲染引擎是TextAdventure的"面子"——它将解析后的场景数据转化为玩家在屏幕上看到的文字。它负责：文字排版、段落动画、能量层级切换、场景转换、自动滚动。美术圣经的所有视觉参数（字号、行高、颜色、动画时长）都在这里实现。

这是玩家直接感知的核心系统——"阅读愉悦"支柱的实现者。

---

## Player Fantasy

玩家感受到的是"文字在纸上呼吸"——界面退隐，故事浮现。每个场景的文字像翻书一样自然出现，选择按钮在恰当的时刻邀请玩家做出决定。

---

## Detailed Design

### Core Rules

1. **文字渲染**：将场景文字按段落分割，每段作为一个独立的 DOM 元素渲染。支持以下文字类型：
   - 普通段落：`<p>` 标签，使用正文样式
   - 对话：使用斜体 + 左侧缩进（来自美术圣经）
   - 系统文字：使用系统信息色 #6B7B8D

2. **能量层级控制**：根据当前场景内容自动切换能量层级：
   - Level 1（低语）：环境描写、旁白文字
   - Level 2（叙述）：核心叙事、对话
   - Level 3（决断）：选择按钮出现时
   - Level 4（回响）：选择后果揭示时

3. **段落动画**：根据能量层级使用不同的动画参数（来自美术圣经）：
   - Level 1-2：段落整体淡入，400-600ms
   - Level 3：选项逐个淡入，每个300ms，间隔200ms
   - Level 4：段落逐段淡入，每段800ms，间隔400ms

4. **场景转换**：
   - 旧场景淡出（800ms）
   - 留白（600ms）
   - 新场景淡入（800ms）
   - 总时长约 2.2 秒

5. **自动滚动**：新段落出现时自动滚动，保持阅读位置在视口30%处。

6. **场景标题**：显示当前场景的显示名称（来自 `getSceneDisplayName()`）。

### Interactions with Other Systems

| 系统 | 接口 | 数据流向 |
|------|------|---------|
| Markdown分支解析器 | 接收场景数据 | 解析器 → 渲染引擎 |
| 动画系统 | 调用动画接口 | 渲染引擎 → 动画系统 |
| 选择与分支系统 | 接收选择列表 | 选择系统 → 渲染引擎 |
| 响应式布局 | 获取断点信息 | 布局 → 渲染引擎 |
| 状态管理器 | 获取当前场景 | 状态管理器 → 渲染引擎 |

**接口定义**：

```javascript
// 渲染场景
function renderScene(sceneData: SceneData): Promise<void>

// 渲染选择按钮
function renderChoices(choices: ChoiceData[]): Promise<void>

// 显示场景转换动画
function transitionToScene(newSceneData: SceneData): Promise<void>

// 显示结局
function renderEnding(endingData: SceneData): Promise<void>

// 更新能量层级
function setEnergyLevel(level: number): void

// 清空当前内容
function clear(): void
```

---

## Formulas

无。渲染引擎不涉及数学计算。所有视觉参数来自美术圣经。

---

## Edge Cases

- **如果场景文字为空**：显示空白区域，不报错。
- **如果场景没有选择**：不渲染选择区域。如果场景不是结局，标记为"死胡同"。
- **如果动画播放过程中新场景到达**：取消当前动画，立即开始新场景渲染。
- **如果页面不可见（标签页被隐藏）**：暂停动画，页面可见后恢复。

---

## Dependencies

| 方向 | 系统 | 关系 | 接口 |
|------|------|------|------|
| 上游 | Markdown分支解析器 | 硬依赖 | 接收场景数据 |
| 上游 | 动画系统 | 硬依赖 | 调用动画接口 |
| 上游 | 响应式布局 | 软依赖 | 获取断点信息 |
| 上游 | 状态管理器 | 软依赖 | 获取当前场景 |
| 下游 | 选择与分支系统 | 软依赖 | 渲染选择按钮 |

---

## Tuning Knobs

| 参数 | 默认值 | 说明 |
|------|--------|------|
| `paragraphDelay` | 100ms | 段落之间的默认延迟 |
| `autoScrollEnabled` | true | 是否启用自动滚动 |
| `autoScrollPosition` | 0.3 | 自动滚动目标位置（视口百分比） |
| `transitionDuration` | 2200ms | 场景转换总时长 |

---

## Acceptance Criteria

- **GIVEN** 一个包含3个段落的场景，**WHEN** 调用 `renderScene(sceneData)`，**THEN** 3个段落依次淡入显示。
- **GIVEN** 2个选择按钮，**WHEN** 调用 `renderChoices(choices)`，**THEN** 按钮逐个淡入，间隔200ms。
- **GIVEN** 场景转换，**WHEN** 调用 `transitionToScene(newScene)`，**THEN** 旧场景淡出 → 留白 → 新场景淡入，总时长约2.2秒。
- **GIVEN** 能量层级为 Level 4，**WHEN** 渲染段落，**THEN** 每段淡入800ms，间隔400ms。
