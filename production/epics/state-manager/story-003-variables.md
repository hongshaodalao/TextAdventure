# Story 003: 游戏变量存储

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
**Requirement**: `TR-state-001` (内存键值存储)

**ADR Governing Implementation**: ADR-0004: 存档数据格式和版本迁移策略
**ADR Decision Summary**: 游戏变量使用键值对存储，支持 boolean、number、string、array 类型。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: 纯 JS 对象操作，无引擎依赖。

**Control Manifest Rules (Foundation layer)**:
- Required: 使用原生 ES 模块
- Forbidden: 无

---

## Acceptance Criteria

*From GDD `design/gdd/state-manager.md`:*

- [ ] GIVEN 设置变量 `setVariable("has_key", true)`，WHEN 调用 `getVariable("has_key")`，THEN 返回 `true`
- [ ] GIVEN 查询不存在的变量，WHEN 调用 `getVariable("nonexistent")`，THEN 返回 `undefined`

---

## Implementation Notes

*From ADR-0004:*

- `variables` 使用普通对象 `{}` 存储
- `setVariable(key, value)` — 如果 `value` 为 `undefined`，删除该变量
- `getVariable(key)` — 对不存在的 key 返回 `undefined`
- 变量类型由值自动推断：`true/false` → boolean，数字 → number，带引号字符串 → string，方括号数组 → array
- `maxVariables` 默认 100，超出时记录警告

---

## Out of Scope

- Story 001: 选择历史记录
- Story 002: 场景和结局追踪
- Story 004: 快照与重置

---

## QA Test Cases

**AC-1**: setVariable 设置变量
- Given: 空的 StateManager 实例
- When: 调用 `setVariable("has_key", true)`
- Then: `getVariable("has_key")` 返回 `true`
- Edge cases: 设置 number、string、array 类型变量

**AC-2**: getVariable 查询不存在的变量
- Given: 空的 StateManager 实例
- When: 调用 `getVariable("nonexistent")`
- Then: 返回 `undefined`
- Edge cases: 查询已删除的变量

**AC-3**: setVariable(undefined) 删除变量
- Given: 已设置 `setVariable("has_key", true)`
- When: 调用 `setVariable("has_key", undefined)`
- Then: `getVariable("has_key")` 返回 `undefined`

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/state-manager/variables_test.js` — must exist and pass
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
**Test Evidence**: Logic: tests/unit/state-manager/variables_test.js (10/10 pass)
**Code Review**: APPROVED
