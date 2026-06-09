# Story 002: 场景和结局追踪

> **Epic**: 状态管理器
> **Status**: Complete
> **Layer**: Foundation
> **Type**: Logic
> **Estimate**: 1.5h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05
> **Status**: In Progress

## Context

**GDD**: `design/gdd/state-manager.md`
**Requirement**: `TR-state-003` (已访问场景 Set), `TR-state-004` (已发现结局 Set)

**ADR Governing Implementation**: ADR-0004: 存档数据格式和版本迁移策略
**ADR Decision Summary**: 已访问场景和已发现结局使用 Set 数据结构存储，支持快速查询。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: 纯 JS Set 操作，无引擎依赖。

**Control Manifest Rules (Foundation layer)**:
- Required: 使用原生 ES 模块
- Forbidden: 无

---

## Acceptance Criteria

*From GDD `design/gdd/state-manager.md`:*

- [ ] GIVEN 玩家访问了场景 "door"，WHEN 调用 `recordVisit("door")`，THEN `hasVisited("door")` 返回 `true`
- [ ] GIVEN 玩家到达结局 "ending-freedom"，WHEN 调用 `recordEnding("ending-freedom")`，THEN `hasDiscoveredEnding("ending-freedom")` 返回 `true`

---

## Implementation Notes

*From ADR-0004:*

- `visitedScenes` 使用 `Set<string>` 存储
- `discoveredEndings` 使用 `Set<string>` 存储
- `getVisitedScenes()` 和 `getDiscoveredEndings()` 返回副本（`new Set(this.xxx)`）
- `hasVisited()` 和 `hasDiscoveredEnding()` 直接调用 `Set.has()`

---

## Out of Scope

- Story 001: 选择历史记录
- Story 003: 游戏变量存储
- Story 004: 快照与重置

---

## QA Test Cases

**AC-1**: recordVisit 记录场景访问
- Given: 空的 StateManager 实例
- When: 调用 `recordVisit("door")`
- Then: `hasVisited("door")` 返回 `true`，`hasVisited("window")` 返回 `false`
- Edge cases: 重复访问同一场景、访问空字符串

**AC-2**: recordEnding 记录结局发现
- Given: 空的 StateManager 实例
- When: 调用 `recordEnding("ending-freedom")`
- Then: `hasDiscoveredEnding("ending-freedom")` 返回 `true`，`hasDiscoveredEnding("ending-trapped")` 返回 `false`
- Edge cases: 重复记录同一结局

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/state-manager/visit_tracking_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: None
- Unlocks: Story 004 (快照与重置)

---

## Completion Notes
**Completed**: 2026-06-05
**Criteria**: 2/2 passing
**Deviations**: None
**Test Evidence**: Logic: tests/unit/state-manager/visit_tracking_test.js (12/12 pass)
**Code Review**: APPROVED
