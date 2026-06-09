# Story 002: 条件分支和变量解析

> **Epic**: Markdown分支解析器
> **Status**: Complete
> **Layer**: Core
> **Type**: Logic
> **Estimate**: 2h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/markdown-parser.md`
**Requirement**: `TR-parser-003` (条件表达式提取), `TR-parser-004` (变量设置指令提取)

**ADR Governing Implementation**: ADR-0003: Markdown分支语法
**ADR Decision Summary**: 条件分支 `<!-- if condition -->`，变量设置 `<!-- set key = value -->`。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: 纯字符串解析，无引擎依赖。

**Control Manifest Rules (Core layer)**:
- Required: 使用原生 ES 模块
- Forbidden: 无

---

## Acceptance Criteria

- [ ] GIVEN 条件分支 `<!-- if has_key -->`，WHEN 解析，THEN 选择数据中包含 `condition: "has_key"`
- [ ] GIVEN 变量设置 `<!-- set has_key = true -->`，WHEN 解析，THEN 场景数据中包含 `variableSets: [{ key: "has_key", value: true }]`

---

## Implementation Notes

- 条件提取：正则 `<!-- if (.+?) -->`，存入 choice.condition
- 变量提取：正则 `<!-- set (\w+)\s*=\s*(.+?) -->`，存入 scene.variableSets
- 值类型推断：true/false → boolean，数字 → number，带引号 → string

---

## Out of Scope

- Story 001: 场景和选择解析

---

## QA Test Cases

**AC-1**: 条件分支
- Given: `- [选项](#target) <!-- if has_key -->`
- When: 解析
- Then: choice.condition = "has_key"

**AC-2**: 变量设置
- Given: `<!-- set has_key = true -->`
- When: 解析
- Then: scene.variableSets = [{ key: "has_key", value: true }]

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/markdown-parser/conditions_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: Story 001 (场景和选择解析)
- Unlocks: None
