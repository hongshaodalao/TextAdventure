# 状态管理器 (State Manager)

> **Status**: In Design
> **Author**: Claude Code + User
> **Last Updated**: 2026-06-04
> **Implements Pillar**: 有意义的选择 — 追踪选择历史是"选择有后果"的基础

## Overview

状态管理器是TextAdventure引擎的数据核心。它负责追踪玩家在游戏过程中做出的所有选择、访问过的场景、发现的结局，以及任何需要跨场景持久化的变量。

这是一个纯基础设施系统——玩家不直接与它交互，但它是"选择有后果"这一核心承诺的技术基础。没有状态管理器，游戏无法记住玩家的决定，分支叙事就失去了意义。

---

## Player Fantasy

无。这是纯基础设施层。玩家体验的是它所启用的下游系统（选择与分支系统、存档系统、统计追踪器），而非状态管理器本身。

---

## Detailed Design

### Core Rules

1. **选择历史**：状态管理器维护一个有序的玩家选择历史列表。每次玩家做出选择，记录：
   ```
   {
     scene: "start",           // 选择发生的场景ID
     choice: "走向门口",       // 选择的文本描述
     target: "door",           // 选择指向的目标场景ID
     timestamp: 1234567890     // 选择时间戳
   }
   ```

2. **已访问场景**：维护一个 Set，记录玩家访问过的所有场景ID。用于：
   - 树形结构侧边栏中高亮已访问节点
   - 判断是否是"新"场景（首次访问）

3. **已发现结局**：维护一个 Set，记录玩家到达过的所有结局ID。用于：
   - 统计追踪器显示"已发现 X/Y 个结局"
   - 可重玩性支柱的实现

4. **游戏变量**：维护一个键值对存储，用于条件分支。格式：
   ```
   {
     "has_key": true,          // 布尔变量
     "read_letter": true,      // 布尔变量
     "trust_level": 3,         // 数值变量
     "visited_rooms": ["start", "door", "window"]  // 数组变量
   }
   ```
   变量由故事脚本通过特殊语法设置（如 `<!-- set has_key = true -->`），由条件分支系统查询。

5. **状态重置**：提供 `reset()` 方法，清空所有状态（选择历史、已访问场景、已发现结局、游戏变量）。用于重新开始游戏。

6. **状态快照**：提供 `getSnapshot()` 方法，返回当前完整状态的可序列化对象。用于存档系统。

7. **状态恢复**：提供 `loadSnapshot(snapshot)` 方法，从快照恢复状态。用于读档系统。

### States and Transitions

| 状态 | 描述 | 触发条件 |
|------|------|---------|
| **Empty** | 无任何状态数据 | 初始状态 / reset() 后 |
| **Active** | 有选择历史，游戏进行中 | 第一次 `recordChoice()` 后 |
| **Completed** | 到达至少一个结局 | 第一次 `recordEnding()` 后 |
| **Snapshot** | 状态已快照化 | 调用 `getSnapshot()` 后 |

**状态转换规则**：
- Empty → Active：玩家做出第一个选择
- Active → Completed：玩家到达第一个结局
- Completed → Active：玩家重置后重新开始（保留已发现结局）
- Any → Snapshot：调用 `getSnapshot()`
- Snapshot → Any：调用 `loadSnapshot()` 恢复到之前的状态

### Interactions with Other Systems

**上游依赖**：无（基础系统）

**下游被依赖**：

| 系统 | 接口 | 数据流向 |
|------|------|---------|
| 选择与分支系统 | `recordChoice()` / `getChoiceHistory()` / `getVariable()` | 双向 |
| 存档系统 | `getSnapshot()` / `loadSnapshot()` | 双向 |
| 统计追踪器 | `getVisitedScenes()` / `getDiscoveredEndings()` | 状态管理器 → 统计 |
| Markdown分支解析器 | `getVariable()` | 状态管理器 → 解析器 |

**接口定义**：

```javascript
// 记录玩家选择
function recordChoice(sceneId: string, choiceText: string, targetId: string): void

// 记录场景访问
function recordVisit(sceneId: string): void

// 记录结局发现
function recordEnding(endingId: string): void

// 设置游戏变量
function setVariable(key: string, value: any): void

// 获取游戏变量
function getVariable(key: string): any

// 获取选择历史
function getChoiceHistory(): ChoiceRecord[]

// 获取已访问场景
function getVisitedScenes(): Set<string>

// 获取已发现结局
function getDiscoveredEndings(): Set<string>

// 检查场景是否已访问
function hasVisited(sceneId: string): boolean

// 检查结局是否已发现
function hasDiscoveredEnding(endingId: string): boolean

// 获取完整状态快照
function getSnapshot(): StateSnapshot

// 从快照恢复状态
function loadSnapshot(snapshot: StateSnapshot): void

// 重置所有状态
function reset(): void
```

---

## Formulas

无。状态管理器不涉及数学计算。

---

## Edge Cases

- **如果 `recordChoice()` 被调用时 sceneId 为空**：忽略该记录，不抛出错误。防御性编程。
- **如果 `setVariable()` 的 value 是 `undefined`**：删除该变量（等同于 `deleteVariable(key)`）。
- **如果 `getVariable()` 查询不存在的变量**：返回 `undefined`，不抛出错误。
- **如果 `loadSnapshot()` 接收到格式错误的快照**：抛出 `InvalidSnapshotError`，不修改当前状态。
- **如果 `loadSnapshot()` 接收到的快照来自不同版本的状态管理器**：尝试兼容性恢复，如果无法恢复则抛出 `VersionMismatchError`。
- **如果玩家在同一个场景做出多次选择**（如回到同一场景选择不同选项）：每次选择都记录，历史按时间顺序排列。
- **如果状态数据超过 localStorage 容量限制（~5MB）**：抛出 `StorageQuotaError`。MVP阶段不处理——由存档系统负责。

---

## Dependencies

| 方向 | 系统 | 关系 | 接口 |
|------|------|------|------|
| 上游 | 无 | — | — |
| 下游 | 选择与分支系统 | 硬依赖 | `recordChoice()` / `getVariable()` |
| 下游 | 存档系统 | 硬依赖 | `getSnapshot()` / `loadSnapshot()` |
| 下游 | 统计追踪器 | 软依赖 | `getVisitedScenes()` / `getDiscoveredEndings()` |
| 下游 | Markdown分支解析器 | 软依赖 | `getVariable()` 用于条件分支 |

---

## Tuning Knobs

| 参数 | 默认值 | 范围 | 说明 |
|------|--------|------|------|
| `maxHistorySize` | 1000 | 100-10000 | 选择历史的最大记录数，超出后丢弃最早的记录 |
| `maxVariables` | 100 | 10-1000 | 游戏变量的最大数量 |
| `enableTimestamp` | true | true/false | 是否记录选择的时间戳（禁用可减少存储开销） |

---

## Visual/Audio Requirements

无。纯基础设施系统，无视觉或音频需求。

---

## UI Requirements

无。状态管理器本身不产生UI。

---

## Acceptance Criteria

- **GIVEN** 玩家在场景 "start" 选择了 "走向门口"，**WHEN** 调用 `recordChoice("start", "走向门口", "door")`，**THEN** `getChoiceHistory()` 返回包含该记录的数组。
- **GIVEN** 玩家访问了场景 "door"，**WHEN** 调用 `recordVisit("door")`，**THEN** `hasVisited("door")` 返回 `true`。
- **GIVEN** 玩家到达结局 "ending-freedom"，**WHEN** 调用 `recordEnding("ending-freedom")`，**THEN** `hasDiscoveredEnding("ending-freedom")` 返回 `true`。
- **GIVEN** 设置变量 `setVariable("has_key", true)`，**WHEN** 调用 `getVariable("has_key")`，**THEN** 返回 `true`。
- **GIVEN** 查询不存在的变量，**WHEN** 调用 `getVariable("nonexistent")`，**THEN** 返回 `undefined`。
- **GIVEN** 调用 `getSnapshot()`，**WHEN** 调用 `loadSnapshot(snapshot)`，**THEN** 所有状态恢复到快照时的状态。
- **GIVEN** 调用 `reset()`，**WHEN** 检查所有状态，**THEN** 选择历史为空、已访问场景为空、已发现结局为空、游戏变量为空。
- **GIVEN** 选择历史超过 `maxHistorySize`，**WHEN** 记录新选择，**THEN** 最早的选择记录被丢弃，新记录被添加。

---

## Open Questions

1. **游戏变量是否需要类型系统？** — MVP阶段使用 JavaScript 原生类型（boolean、number、string、array）。后续可添加类型验证。
2. **状态管理器是否需要事件系统？** — MVP阶段不需要。后续可添加 `onChange` 回调，供UI系统监听状态变化。
3. **是否需要支持撤销/重做？** — MVP阶段不需要。后续可添加 `undo()` / `redo()` 方法。
