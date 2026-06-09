# Story 001: 选择历史记录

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
**Requirement**: `TR-state-002` (选择历史有序列表), `TR-state-006` (maxHistorySize 限制)

**ADR Governing Implementation**: ADR-0004: 存档数据格式和版本迁移策略
**ADR Decision Summary**: 选择历史存储为有序数组，每条记录包含 scene、choice、target、timestamp 字段。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: 纯 JS 内存操作，无引擎依赖。

**Control Manifest Rules (Foundation layer)**:
- Required: 使用原生 ES 模块
- Forbidden: 无

---

## Acceptance Criteria

*From GDD `design/gdd/state-manager.md`:*

- [ ] GIVEN 玩家在场景 "start" 选择了 "走向门口"，WHEN 调用 `recordChoice("start", "走向门口", "door")`，THEN `getChoiceHistory()` 返回包含该记录的数组
- [ ] GIVEN 选择历史超过 `maxHistorySize`（默认1000），WHEN 记录新选择，THEN 最早的选择记录被丢弃，新记录被添加

---

## Implementation Notes

*From ADR-0004:*

- 选择历史格式：`{ scene: string, choice: string, target: string, timestamp: number }`
- `timestamp` 使用 `Date.now()`
- `getChoiceHistory()` 返回副本（`[...this.choiceHistory]`），防止外部修改
- `maxHistorySize` 默认 1000，超出时使用 `shift()` 丢弃最早记录
- `enableTimestamp` 参数可控制是否记录时间戳（默认 true）

---

## Out of Scope

- Story 002: 场景和结局追踪
- Story 003: 游戏变量存储
- Story 004: 快照与重置

---

## QA Test Cases

**AC-1**: recordChoice 记录选择
- Given: 空的 StateManager 实例
- When: 调用 `recordChoice("start", "走向门口", "door")`
- Then: `getChoiceHistory()` 返回长度为 1 的数组，包含 `{ scene: "start", choice: "走向门口", target: "door", timestamp: <number> }`
- Edge cases: 多次记录、同一场景多次选择

**AC-2**: maxHistorySize 限制
- Given: StateManager 实例，maxHistorySize = 3
- When: 记录 4 次选择
- Then: `getChoiceHistory()` 返回长度为 3 的数组，最早的选择被丢弃
- Edge cases: maxHistorySize = 1、maxHistorySize = 0

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/state-manager/choice_history_test.js` — must exist and pass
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
**Test Evidence**: Logic: tests/unit/state-manager/choice_history_test.js (10/10 pass)
**Code Review**: APPROVED
