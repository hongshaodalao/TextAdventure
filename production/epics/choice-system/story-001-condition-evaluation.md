# Story 001: 条件评估

> **Epic**: 选择与分支系统
> **Status**: Complete
> **Layer**: Feature
> **Type**: Logic
> **Estimate**: 2h
> **Manifest Version**: 2026-06-05

## Context

**GDD**: `design/gdd/choice-system.md`
**Requirement**: `TR-choice-001` (条件评估), `TR-choice-002` (逻辑运算)

**ADR Governing Implementation**: ADR-0003: Markdown分支语法

## Acceptance Criteria

- [ ] GIVEN 场景有3个选择，其中1个有条件 `if has_key`，WHEN `has_key = false`，THEN `getAvailableChoices()` 返回2个选择
- [ ] GIVEN 条件表达式 `if trust_level > 3`，WHEN `trust_level = 5`，THEN `evaluateCondition()` 返回 `true`

## Implementation Notes

- 支持: boolean, number 比较, string 比较, visited() 检查
- 逻辑运算: AND, OR, NOT
- 条件语法错误时视为无条件（始终可用）

## Test Evidence

**Type**: Logic | **Path**: tests/unit/choice-system/condition_test.js

## Dependencies

- Depends on: 状态管理器 Epic (Complete), Markdown解析器 Epic (Complete)
