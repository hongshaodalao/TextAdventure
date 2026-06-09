# Story 004: 快照与重置

> **Epic**: 状态管理器
> **Status**: Complete
> **Layer**: Foundation
> **Type**: Logic
> **Estimate**: 2h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05
> **Status**: In Progress

## Context

**GDD**: `design/gdd/state-manager.md`
**Requirement**: `TR-state-005` (快照/恢复)

**ADR Governing Implementation**: ADR-0004: 存档数据格式和版本迁移策略
**ADR Decision Summary**: 快照格式包含 choiceHistory、visitedScenes、discoveredEndings、variables 四个字段。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: 纯 JS 对象操作，无引擎依赖。

**Control Manifest Rules (Foundation layer)**:
- Required: 使用原生 ES 模块
- Forbidden: 无

---

## Acceptance Criteria

*From GDD `design/gdd/state-manager.md`:*

- [ ] GIVEN 调用 `getSnapshot()`，WHEN 调用 `loadSnapshot(snapshot)`，THEN 所有状态恢复到快照时的状态
- [ ] GIVEN 调用 `reset()`，WHEN 检查所有状态，THEN 选择历史为空、已访问场景为空、已发现结局为空、游戏变量为空

---

## Implementation Notes

*From ADR-0004:*

- `getSnapshot()` 返回可序列化对象：`{ choiceHistory, visitedScenes, discoveredEndings, variables }`
- `visitedScenes` 和 `discoveredEndings` 从 Set 转为 Array（`[...this.visitedScenes]`）
- `loadSnapshot()` 从快照恢复：Array 转回 Set，对象直接赋值
- `loadSnapshot()` 验证快照格式，无效快照抛出 `InvalidSnapshotError`
- `reset()` 清空所有状态：空数组、空 Set、空对象

---

## Out of Scope

- Story 001: 选择历史记录
- Story 002: 场景和结局追踪
- Story 003: 游戏变量存储

---

## QA Test Cases

**AC-1**: getSnapshot / loadSnapshot round-trip
- Given: StateManager 实例，已记录选择、访问、变量
- When: 调用 `getSnapshot()` 获取快照，创建新实例，调用 `loadSnapshot(snapshot)`
- Then: 新实例的所有状态与原实例一致
- Edge cases: 空状态快照、包含特殊字符的变量

**AC-2**: reset 清空所有状态
- Given: StateManager 实例，已记录选择、访问、结局、变量
- When: 调用 `reset()`
- Then: `getChoiceHistory()` 返回空数组，`getVisitedScenes()` 返回空 Set，`getDiscoveredEndings()` 返回空 Set，所有变量为 undefined
- Edge cases: 多次 reset、reset 后继续使用

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/state-manager/snapshot_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: Story 001, 002, 003 (所有状态操作必须先实现)
- Unlocks: 存档系统 Epic

---

## Completion Notes
**Completed**: 2026-06-05
**Criteria**: 2/2 passing
**Deviations**: None
**Test Evidence**: Logic: tests/unit/state-manager/snapshot_test.js (13/13 pass)
**Code Review**: APPROVED
