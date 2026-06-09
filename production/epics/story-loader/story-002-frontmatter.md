# Story 002: YAML Frontmatter 解析

> **Epic**: 故事加载器
> **Status**: Complete
> **Layer**: Core
> **Type**: Logic
> **Estimate**: 1.5h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/story-loader.md`
**Requirement**: `TR-loader-002` (YAML frontmatter 解析)

**ADR Governing Implementation**: ADR-0003: Markdown分支语法
**ADR Decision Summary**: 支持 YAML frontmatter 提取 title、author、description、estimatedTime。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: 纯字符串解析，无引擎依赖。

**Control Manifest Rules (Core layer)**:
- Required: 使用原生 ES 模块
- Forbidden: 无

---

## Acceptance Criteria

- [ ] GIVEN 一个包含 YAML frontmatter 的 Markdown 文件，WHEN 加载，THEN 正确解析 title、author、description、estimatedTime 字段
- [ ] GIVEN 一个没有 YAML frontmatter 的 Markdown 文件，WHEN 加载，THEN 使用故事ID作为默认标题，正文正常返回

---

## Implementation Notes

- Frontmatter 格式: `---\ntitle: ...\nauthor: ...\n---`
- 解析方式: 正则匹配 `^---\n([\s\S]*?)\n---`，逐行解析 key: value
- 无 frontmatter 时: metadata = `{ id: storyId, title: storyId }`
- frontmatter 格式错误时: 忽略，使用默认值

---

## Out of Scope

- Story 001: 加载故事文件
- Story 003: 故事列表发现

---

## QA Test Cases

**AC-1**: 有 frontmatter
- Given: 包含 `---\ntitle: 暗室\nauthor: AI\n---` 的文件
- When: 加载并解析
- Then: metadata.title = "暗室", metadata.author = "AI"

**AC-2**: 无 frontmatter
- Given: 纯 Markdown 文件（无 frontmatter）
- When: 加载并解析
- Then: metadata.title = storyId

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/story-loader/frontmatter_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: Story 001 (加载故事文件)
- Unlocks: Story 003 (故事列表发现)
