# 选择与分支系统 (Choice & Branching System)

> **Status**: In Design
> **Author**: Claude Code + User
> **Last Updated**: 2026-06-04
> **Implements Pillar**: 有意义的选择 — 每个选择都有可见的后果

## Overview

选择与分支系统是TextAdventure的"灵魂"——它管理玩家在游戏中做出的每一个选择，并根据选择将故事导航到正确的分支。它负责：评估条件分支、处理变量设置、记录选择历史、触发场景跳转。

这是原型验证的核心系统——原型已验证基本的选择流程可行，但高级特性（条件分支、变量系统）需要进一步设计。

---

## Player Fantasy

玩家感受到的是"我的选择很重要"——每个决定都会影响故事走向，每个分支都通向不同的命运。玩家在做出选择前会认真权衡，因为知道选择有后果。

---

## Detailed Design

### Core Rules

1. **选择呈现**：从解析器获取当前场景的选择列表，过滤掉不满足条件的选择，将剩余选择传递给渲染引擎。

2. **条件评估**：选择可以附带条件表达式：
   ```
   - [有钥匙时才能看到的选项](#secret-room) <!-- if has_key -->
   ```
   条件表达式支持：
   - 布尔变量：`if has_key`
   - 数值比较：`if trust_level > 3`
   - 存在性检查：`if visited(bookshelf)`
   - 逻辑运算：`if has_key AND read_letter`

3. **选择执行**：玩家点击选择按钮后：
   - 记录选择到状态管理器
   - 执行变量设置指令（如有）
   - 触发场景跳转到目标场景

4. **变量设置**：场景中可以包含变量设置指令：
   ```
   <!-- set has_key = true -->
   <!-- set trust_level += 1 -->
   ```
   在场景渲染时执行这些指令。

5. **选择历史记录**：每次选择记录到状态管理器，包含：
   - 选择发生的场景ID
   - 选择的文本描述
   - 选择指向的目标场景ID
   - 选择时间戳

6. **禁用选择**：不满足条件的选择显示为禁用状态（灰色，不可点击），让玩家知道有隐藏内容。

### States and Transitions

| 状态 | 描述 | 触发条件 |
|------|------|---------|
| **Waiting** | 等待玩家选择 | 选择按钮渲染完成 |
| **Processing** | 处理选择 | 玩家点击选择按钮 |
| **Transitioning** | 场景跳转中 | 选择处理完成 |

### Interactions with Other Systems

| 系统 | 接口 | 数据流向 |
|------|------|---------|
| Markdown分支解析器 | 获取选择列表和条件 | 解析器 → 选择系统 |
| 状态管理器 | 记录选择、查询变量 | 双向 |
| 叙事渲染引擎 | 触发场景跳转 | 选择系统 → 渲染引擎 |

**接口定义**：

```javascript
// 获取当前场景的有效选择（过滤条件）
function getAvailableChoices(sceneData: SceneData, state: StateManager): ChoiceData[]

// 执行选择
function executeChoice(choice: ChoiceData): Promise<void>

// 评估条件表达式
function evaluateCondition(condition: string, state: StateManager): boolean

// 执行变量设置
function executeVariableSets(variableSets: VariableSet[], state: StateManager): void
```

---

## Formulas

### 条件评估

条件表达式的评估规则：

`result = evaluate(condition_expression)`

**变量类型和操作：**
| 变量类型 | 支持的操作 | 示例 |
|---------|-----------|------|
| boolean | 直接检查 | `if has_key` |
| number | `>`, `<`, `>=`, `<=`, `==`, `!=` | `if trust_level > 3` |
| string | `==`, `!=` | `if name == "Alice"` |
| array | `includes()` | `if visited_rooms.includes("door")` |

**逻辑运算：**
| 运算符 | 说明 | 示例 |
|--------|------|------|
| AND | 逻辑与 | `if has_key AND read_letter` |
| OR | 逻辑或 | `if has_key OR has_lockpick` |
| NOT | 逻辑非 | `if NOT visited(door)` |

**输出范围：** `true` 或 `false`
**示例：** `has_key = true, read_letter = false` → `has_key AND read_letter` → `false`

---

## Edge Cases

- **如果所有选择都不满足条件**：显示"没有可用的选择"提示。这是故事设计问题，不是引擎bug。
- **如果条件表达式语法错误**：记录警告日志，该选择视为无条件（始终可用）。
- **如果变量设置的目标变量不存在**：创建该变量。
- **如果变量设置使用未定义的变量**：视为 0（数值）或 false（布尔）。
- **如果玩家快速连续点击多个选择**：只处理第一个点击，后续点击忽略。

---

## Dependencies

| 方向 | 系统 | 关系 | 接口 |
|------|------|------|------|
| 上游 | Markdown分支解析器 | 硬依赖 | 获取选择列表和条件 |
| 上游 | 状态管理器 | 硬依赖 | 记录选择、查询变量 |
| 下游 | 叙事渲染引擎 | 硬依赖 | 触发场景跳转 |

---

## Tuning Knobs

| 参数 | 默认值 | 说明 |
|------|--------|------|
| `showDisabledChoices` | true | 是否显示不满足条件的选择（灰色禁用状态） |
| `clickCooldown` | 500ms | 防止快速连续点击的冷却时间 |
| `enableConditions` | true | 是否启用条件分支 |
| `enableVariableSets` | true | 是否启用变量设置 |

---

## Acceptance Criteria

- **GIVEN** 场景有3个选择，其中1个有条件 `if has_key`，**WHEN** `has_key = false`，**THEN** `getAvailableChoices()` 返回2个选择。
- **GIVEN** 场景有3个选择，其中1个有条件 `if has_key`，**WHEN** `has_key = true`，**THEN** `getAvailableChoices()` 返回3个选择。
- **GIVEN** 玩家点击选择按钮，**WHEN** `executeChoice(choice)`，**THEN** 选择记录到状态管理器，场景跳转到目标场景。
- **GIVEN** 条件表达式 `if trust_level > 3`，**WHEN** `trust_level = 5`，**THEN** `evaluateCondition()` 返回 `true`。
- **GIVEN** 变量设置 `<!-- set has_key = true -->`，**WHEN** 场景渲染，**THEN** `has_key` 变量被设置为 `true`。
- **GIVEN** 玩家快速连续点击两个选择，**WHEN** 第一个选择正在处理，**THEN** 第二个点击被忽略。
