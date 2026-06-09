# Story 001: 加载故事文件

> **Epic**: 故事加载器
> **Status**: Complete
> **Layer**: Core
> **Type**: Integration
> **Estimate**: 2h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/story-loader.md`
**Requirement**: `TR-loader-001` (Fetch API 加载 .md 文件), `TR-loader-003` (错误类型定义)

**ADR Governing Implementation**: ADR-0001: 项目文件结构
**ADR Decision Summary**: 使用 Fetch API 从 stories/ 目录加载 .md 文件。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: Fetch API，所有目标浏览器支持。

**Control Manifest Rules (Core layer)**:
- Required: 使用原生 ES 模块，GameError 类
- Forbidden: 无

---

## Acceptance Criteria

- [ ] GIVEN 一个有效的故事ID，WHEN 调用 `loadStory(storyId)`，THEN 返回包含 id、raw、metadata、loadedAt、size 的 StoryContent 对象
- [ ] GIVEN 一个不存在的故事ID，WHEN 调用 `loadStory(storyId)`，THEN 抛出 StoryNotFoundError
- [ ] GIVEN 网络断开，WHEN 调用 `loadStory(storyId)`，THEN 抛出 NetworkError

---

## Implementation Notes

- `loadStory(storyId)` — fetch(`stories/${storyId}.md`)，检查 HTTP 状态码
- 返回格式: `{ id, raw, metadata, loadedAt, size }`
- 404 → StoryNotFoundError (GameError, category=LOADING, severity=MEDIUM)
- 网络错误 → NetworkError (GameError, category=LOADING, severity=MEDIUM)
- 超时 → 使用 AbortController，10 秒超时

---

## Out of Scope

- Story 002: YAML frontmatter 解析
- Story 003: 故事列表发现

---

## QA Test Cases

**AC-1**: loadStory 成功
- Given: stories/ 目录下有 dark-room.md
- When: 调用 `loadStory("dark-room")`
- Then: 返回 StoryContent 对象，包含 raw 字段
- Edge cases: 大文件、空文件

**AC-2**: loadStory 不存在
- Given: stories/ 目录下无 nonexistent.md
- When: 调用 `loadStory("nonexistent")`
- Then: 抛出 GameError，category=LOADING

**AC-3**: loadStory 超时
- Given: fetch 请求超过 10 秒
- When: 调用 `loadStory("slow-story")`
- Then: 抛出 GameError，message 包含"超时"

---

## Test Evidence

**Story Type**: Integration
**Required evidence**: `tests/integration/story-loader/load_story_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: 状态管理器 Epic (Complete)
- Unlocks: Story 002 (YAML frontmatter)
