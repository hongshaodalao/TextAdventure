# Epic: 故事加载器

> **Layer**: Core
> **GDD**: design/gdd/story-loader.md
> **Architecture Module**: 故事加载器
> **Status**: Complete
> **Stories**: Not yet created — run `/create-stories story-loader`

## Overview

故事加载器是TextAdventure引擎的内容入口。它负责从指定路径加载 Markdown 格式的故事文件，处理加载过程中的各种状态（加载中、成功、失败），并将原始文本内容传递给下游系统（Markdown分支解析器）。

## Governing ADRs

| ADR | Decision Summary | Engine Risk |
|-----|-----------------|-------------|
| ADR-0001: 项目文件结构 | stories/ 目录结构，fetch() 加载 .md 文件 | LOW |
| ADR-0002: 错误处理全局策略 | GameError 类，错误分类和用户友好消息 | LOW |
| ADR-0003: Markdown分支语法 | YAML frontmatter 元数据格式 | LOW |

## GDD Requirements

| TR-ID | Requirement | ADR Coverage |
|-------|-------------|--------------|
| TR-loader-001 | Fetch API 加载 .md 文件 | ADR-0001 ✅ |
| TR-loader-002 | YAML frontmatter 解析 | ADR-0003 ✅ |
| TR-loader-003 | 错误类型定义（StoryNotFoundError 等） | ADR-0002 ✅ |
| TR-loader-004 | 超时处理（默认10秒） | ADR-0002 ✅ |

## Definition of Done

This epic is complete when:
- All stories are implemented, reviewed, and closed via `/story-done`
- All acceptance criteria from `design/gdd/story-loader.md` are verified
- All Logic and Integration stories have passing test files in `tests/`

## Next Step

Run `/create-stories story-loader` to break this epic into implementable stories.
