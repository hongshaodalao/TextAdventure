# Story 002: 自动存档

> **Epic**: 存档系统
> **Status**: Complete
> **Layer**: Foundation
> **Type**: Integration
> **Estimate**: 1.5h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/save-system.md`
**Requirement**: `TR-save-003` (自动存档)

**ADR Governing Implementation**: ADR-0004: 存档数据格式和版本迁移策略
**ADR Decision Summary**: 自动存档在每次玩家选择时触发，覆盖槽位 0。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: 依赖 Story 001 的 save 实现。

**Control Manifest Rules (Foundation layer)**:
- Required: 自动存档覆盖槽位 0

---

## Acceptance Criteria

- [ ] GIVEN 玩家做出选择，WHEN 自动存档触发，THEN 自动存档槽位更新为当前状态

---

## Implementation Notes

- `autoSave(sceneId, sceneDisplayName)` — 调用 `save(0, sceneId, sceneDisplayName)`
- 由选择与分支系统在 `executeChoice()` 后调用
- 自动存档覆盖旧的自动存档，不计入手动存档位

---

## Out of Scope

- Story 001: 手动存档与读档
- Story 003: 存档错误处理

---

## QA Test Cases

**AC-1**: autoSave 触发
- Given: StateManager 有状态数据
- When: 调用 `autoSave("door", "紧锁的门")`
- Then: `localStorage.getItem("ta_save_0")` 包含当前状态
- Edge cases: 连续多次 autoSave 覆盖

---

## Test Evidence

**Story Type**: Integration
**Required evidence**: `tests/integration/save-system/auto_save_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: Story 001 (手动存档与读档)
- Unlocks: Story 003 (存档错误处理)
