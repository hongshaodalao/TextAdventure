# 存档系统 (Save System)

> **Status**: In Design
> **Author**: Claude Code + User
> **Last Updated**: 2026-06-04
> **Implements Pillar**: 可重玩性 — 存档让玩家可以探索不同分支

## Overview

存档系统负责将玩家的游戏状态持久化到浏览器本地存储（localStorage），让玩家可以保存进度、读取存档、管理多个存档位。它基于状态管理器的快照功能，将完整的游戏状态序列化为JSON并存储。

---

## Player Fantasy

玩家感受到的是"我可以随时暂停，下次继续"。存档系统是"安全网"——让玩家放心地探索不同分支，知道进度不会丢失。

---

## Detailed Design

### Core Rules

1. **存档位**：支持多个存档位（默认3个）。每个存档位独立存储。

2. **存档数据格式**：
   ```
   {
     version: 1,                    // 存档格式版本
     storyId: "dark-room",          // 故事ID
     state: { ... },                // 状态管理器的快照
     savedAt: 1234567890,           // 保存时间戳
     playTime: 300,                 // 游玩时间（秒）
     currentScene: "door",          // 当前场景ID
     sceneDisplayName: "紧锁的门"   // 当前场景显示名称
   }
   ```

3. **自动存档**：每次玩家做出选择时自动保存到"自动存档"槽位。自动存档只有一个，会被覆盖。

4. **手动存档**：玩家可以手动保存到指定存档位（1-3号）。手动存档不会被自动覆盖。

5. **读档**：从指定存档位读取数据，恢复状态管理器状态，跳转到存档时的场景。

6. **删除存档**：删除指定存档位的数据。

7. **存档列表**：返回所有存档位的状态（有存档/空槽位），包含存档元数据。

### States and Transitions

| 状态 | 描述 | 触发条件 |
|------|------|---------|
| **Ready** | 存档系统就绪 | 初始状态 |
| **Saving** | 正在保存 | 调用 `save()` |
| **Loading** | 正在读取 | 调用 `load()` |
| **Deleting** | 正在删除 | 调用 `delete()` |

### Interactions with Other Systems

| 系统 | 接口 | 数据流向 |
|------|------|---------|
| 状态管理器 | `getSnapshot()` / `loadSnapshot()` | 双向 |
| 错误处理 | 存档损坏时报告 | 存档系统 → 错误处理 |
| UI框架 | 存档列表、保存/读取操作 | 双向 |

**接口定义**：

```javascript
// 保存到指定存档位
function save(slot: number, sceneId: string, sceneDisplayName: string): void

// 自动存档
function autoSave(sceneId: string, sceneDisplayName: string): void

// 从指定存档位读取
function load(slot: number): SaveData | null

// 删除指定存档位
function deleteSave(slot: number): void

// 获取所有存档位状态
function listSaves(): SaveSlotInfo[]

// 存档数据
interface SaveData {
  version: number
  storyId: string
  state: StateSnapshot
  savedAt: number
  playTime: number
  currentScene: string
  sceneDisplayName: string
}

// 存档位信息
interface SaveSlotInfo {
  slot: number           // 0 = 自动存档, 1-3 = 手动存档
  isEmpty: boolean
  data?: SaveData        // 如果有存档，包含存档数据
}
```

---

## Formulas

无。

---

## Edge Cases

- **如果 localStorage 不可用（隐私模式、存储被禁用）**：抛出 `StorageUnavailableError`，存档功能不可用但游戏仍可玩。
- **如果存档数据格式不兼容（版本不匹配）**：尝试迁移，如果无法迁移则删除损坏的存档，提示玩家。
- **如果存储空间已满**：抛出 `StorageQuotaError`，提示玩家删除旧存档。
- **如果存档数据损坏（JSON解析失败）**：删除损坏的存档，提示玩家。
- **如果读取的存档对应的故事不存在**：提示"该存档对应的故事已被删除"。

---

## Dependencies

| 方向 | 系统 | 关系 | 接口 |
|------|------|------|------|
| 上游 | 状态管理器 | 硬依赖 | `getSnapshot()` / `loadSnapshot()` |
| 下游 | UI框架 | 软依赖 | 存档列表、操作接口 |
| 下游 | 错误处理 | 软依赖 | 存档损坏报告 |

---

## Tuning Knobs

| 参数 | 默认值 | 说明 |
|------|--------|------|
| `maxSlots` | 3 | 手动存档位数量 |
| `enableAutoSave` | true | 是否启用自动存档 |
| `storagePrefix` | "ta_save_" | localStorage键名前缀 |
| `formatVersion` | 1 | 存档格式版本号 |

---

## Acceptance Criteria

- **GIVEN** 玩家在场景 "door"，**WHEN** 调用 `save(1, "door", "紧锁的门")`，**THEN** 存档位1包含正确的存档数据。
- **GIVEN** 玩家做出选择，**WHEN** 自动存档触发，**THEN** 自动存档槽位更新为当前状态。
- **GIVEN** 存档位1有存档，**WHEN** 调用 `load(1)`，**THEN** 返回存档数据，状态管理器恢复到存档时的状态。
- **GIVEN** 存档位2为空，**WHEN** 调用 `load(2)`，**THEN** 返回 `null`。
- **GIVEN** 调用 `listSaves()`，**WHEN** 有自动存档和1个手动存档，**THEN** 返回4个存档位信息（1个自动+3个手动）。
- **GIVEN** localStorage不可用，**WHEN** 调用 `save()`，**THEN** 抛出 `StorageUnavailableError`。
