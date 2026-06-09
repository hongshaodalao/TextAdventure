# Story 001: 场景和选择解析

> **Epic**: Markdown分支解析器
> **Status**: Complete
> **Layer**: Core
> **Type**: Logic
> **Estimate**: 3h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/markdown-parser.md`
**Requirement**: `TR-parser-001` (场景/结局/选择语法解析), `TR-parser-002` (树形结构构建 + 循环引用检测)

**ADR Governing Implementation**: ADR-0003: Markdown分支语法
**ADR Decision Summary**: 场景标记 `## 场景: id`，结局标记 `## 结局: id`，选择标记 `- [text](#target)`。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: 纯字符串解析，无引擎依赖。

**Control Manifest Rules (Core layer)**:
- Required: 使用原生 ES 模块
- Forbidden: 无

---

## Acceptance Criteria

- [ ] GIVEN 包含3个场景和选择的Markdown，WHEN 调用 `parse(markdown)`，THEN 返回包含3个场景的 StoryData
- [ ] GIVEN 选择指向不存在的场景，WHEN 解析，THEN 记录警告日志，选择保留但标记为无效
- [ ] GIVEN 循环引用（A→B→A），WHEN 解析，THEN 正常构建节点图，`buildTree()` 使用"↩"标记避免无限递归

---

## Implementation Notes

- 逐行解析：检测 `## 场景:` / `## 结局:` 标记，收集 body
- 选择解析：`- [text](#target)` 正则匹配
- 循环引用：`buildTree()` 使用 visited Set 防止无限递归
- 根场景：没有被任何选择指向的场景

---

## Out of Scope

- Story 002: 条件分支和变量解析

---

## QA Test Cases

**AC-1**: parse 基本场景
- Given: 包含 3 个场景的 Markdown
- When: 调用 `parse(markdown)`
- Then: 返回 StoryData，scenes 包含 3 个条目

**AC-2**: 无效选择目标
- Given: 选择指向不存在的场景
- When: 解析
- Then: 选择保留，标记为无效

**AC-3**: 循环引用
- Given: A→B→A 的引用结构
- When: 解析并调用 buildTree()
- Then: 使用"↩"标记，不无限递归

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/markdown-parser/parse_scenes_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: 故事加载器 Epic (Story 001)
- Unlocks: Story 002 (条件分支和变量解析)
