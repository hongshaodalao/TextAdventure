# Story 003: 存档错误处理

> **Epic**: 存档系统
> **Status**: Complete
> **Layer**: Foundation
> **Type**: Logic
> **Estimate**: 2h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/save-system.md`
**Requirement**: `TR-save-002` (存档格式版本管理)

**ADR Governing Implementation**: ADR-0004: 存档数据格式和版本迁移策略
**ADR Decision Summary**: 存档格式支持版本号和增量迁移，迁移失败时删除损坏存档。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: localStorage API 异常处理。

**Control Manifest Rules (Foundation layer)**:
- Required: 版本化 JSON 格式，增量迁移策略
- Forbidden: 无

---

## Acceptance Criteria

- [ ] GIVEN localStorage 不可用（隐私模式），WHEN 调用 `save()`，THEN 抛出 `StorageUnavailableError`
- [ ] GIVEN 存档数据损坏（JSON解析失败），WHEN 读档，THEN 删除损坏存档，提示玩家
- [ ] GIVEN 存档格式版本不匹配，WHEN 读档，THEN 尝试迁移，失败时删除存档

---

## Implementation Notes

- localStorage 不可用检测: try/catch 包裹 `localStorage.setItem` 调用
- JSON 解析失败: try/catch 包裹 `JSON.parse`，失败时 `deleteSave(slot)`
- 版本迁移: `migrate(data)` 函数，增量执行 MIGRATIONS 对象中的迁移函数
- 错误通过 GameError 抛出，category: ErrorCategory.STATE

---

## Out of Scope

- Story 001: 手动存档与读档
- Story 002: 自动存档

---

## QA Test Cases

**AC-1**: localStorage 不可用
- Given: localStorage 被禁用或抛出异常
- When: 调用 `save(1, "door", "紧锁的门")`
- Then: 抛出 StorageUnavailableError

**AC-2**: 存档损坏
- Given: localStorage 中有无效 JSON 数据
- When: 调用 `load(1)`
- Then: 删除损坏存档，返回 null 或抛出错误

**AC-3**: 版本迁移
- Given: 存档版本为 0，当前版本为 1
- When: 调用 `load(1)`
- Then: 迁移成功，返回更新后的存档数据

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/save-system/save_errors_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: Story 001 (手动存档与读档)
- Unlocks: None
