# Story 001: 手动存档与读档

> **Epic**: 存档系统
> **Status**: Complete
> **Layer**: Foundation
> **Type**: Integration
> **Estimate**: 3h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/save-system.md`
**Requirement**: `TR-save-001` (localStorage 持久化), `TR-save-004` (多存档位)

**ADR Governing Implementation**: ADR-0004: 存档数据格式和版本迁移策略
**ADR Decision Summary**: 存档使用版本化 JSON 格式，localStorage 键名前缀 `ta_save_`，支持 4 个槽位（0=自动, 1-3=手动）。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: localStorage API，所有目标浏览器支持。

**Control Manifest Rules (Foundation layer)**:
- Required: 版本化 JSON 存档格式，localStorage 键名前缀 `ta_save_`
- Forbidden: IndexedDB

---

## Acceptance Criteria

- [ ] GIVEN 玩家在场景 "door"，WHEN 调用 `save(1, "door", "紧锁的门")`，THEN 存档位1包含正确的存档数据
- [ ] GIVEN 存档位1有存档，WHEN 调用 `load(1)`，THEN 返回存档数据，状态管理器恢复到存档时的状态
- [ ] GIVEN 存档位2为空，WHEN 调用 `load(2)`，THEN 返回 `null`
- [ ] GIVEN 调用 `listSaves()`，WHEN 有自动存档和1个手动存档，THEN 返回4个存档位信息（1个自动+3个手动）

---

## Implementation Notes

- `save(slot, sceneId, sceneDisplayName)` — 构建 SaveData 对象，JSON.stringify 后存入 `ta_save_${slot}`
- `load(slot)` — 从 `ta_save_${slot}` 读取，JSON.parse，检查 version，调用 stateManager.loadSnapshot()
- `deleteSave(slot)` — localStorage.removeItem(`ta_save_${slot}`)
- `listSaves()` — 遍历 0-3 槽位，返回 SaveSlotInfo[]（isEmpty, data）
- SaveData 格式: `{ version, storyId, state, savedAt, playTime, currentScene, sceneDisplayName }`

---

## Out of Scope

- Story 002: 自动存档
- Story 003: 存档错误处理

---

## QA Test Cases

**AC-1**: save 存档
- Given: StateManager 有状态数据
- When: 调用 `save(1, "door", "紧锁的门")`
- Then: `localStorage.getItem("ta_save_1")` 返回有效 JSON，包含 version, storyId, state
- Edge cases: 覆盖已有存档、存档位 0-3

**AC-2**: load 读档
- Given: 存档位1有有效存档
- When: 调用 `load(1)`
- Then: 返回 SaveData 对象，stateManager 状态恢复
- Edge cases: 存档格式版本不匹配

**AC-3**: load 空槽位
- Given: 存档位2为空
- When: 调用 `load(2)`
- Then: 返回 null

**AC-4**: listSaves 列表
- Given: 有自动存档和1个手动存档
- When: 调用 `listSaves()`
- Then: 返回长度为4的数组，槽位0有数据，槽位1有数据，槽位2-3为空

---

## Test Evidence

**Story Type**: Integration
**Required evidence**: `tests/integration/save-system/save_load_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: 状态管理器 Epic (Complete)
- Unlocks: Story 002 (自动存档)
