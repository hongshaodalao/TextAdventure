# Story 003: 故事列表发现

> **Epic**: 故事加载器
> **Status**: Complete
> **Layer**: Core
> **Type**: Integration
> **Estimate**: 1.5h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/story-loader.md`
**Requirement**: `TR-loader-001` (Fetch API)

**ADR Governing Implementation**: ADR-0001: 项目文件结构
**ADR Decision Summary**: stories/ 目录下的 .md 文件。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: Fetch API。

**Control Manifest Rules (Core layer)**:
- Required: 使用原生 ES 模块
- Forbidden: 无

---

## Acceptance Criteria

- [ ] GIVEN stories/ 目录下有多个 .md 文件，WHEN 调用 `listStories()`，THEN 返回所有故事的元数据列表，按文件名字母排序

---

## Implementation Notes

- `listStories()` — 扫描 stories/ 目录下的所有 .md 文件
- 返回 StoryMetadata[] 按文件名排序
- 跳过非 .md 文件
- 无 stories/ 目录时返回空数组

---

## Out of Scope

- Story 001: 加载故事文件
- Story 002: YAML frontmatter 解析

---

## QA Test Cases

**AC-1**: listStories
- Given: stories/ 目录下有 dark-room.md, another-story.md
- When: 调用 `listStories()`
- Then: 返回长度为 2 的数组，按字母排序

---

## Test Evidence

**Story Type**: Integration
**Required evidence**: `tests/integration/story-loader/list_stories_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: Story 001 (加载故事文件)
- Unlocks: None
