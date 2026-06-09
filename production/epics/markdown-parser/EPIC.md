# Epic: Markdown分支解析器

> **Layer**: Core
> **GDD**: design/gdd/markdown-parser.md
> **Architecture Module**: Markdown分支解析器
> **Status**: Complete
> **Stories**: Not yet created — run `/create-stories markdown-parser`

## Overview

Markdown分支解析器是TextAdventure引擎的核心——它将人类可读的Markdown故事文件解析为机器可处理的场景树。每个场景包含文字内容和选择分支，解析器将这些结构化为节点图，供叙事渲染引擎和选择与分支系统使用。

## Governing ADRs

| ADR | Decision Summary | Engine Risk |
|-----|-----------------|-------------|
| ADR-0001: 项目文件结构 | ES 模块导入策略 | LOW |
| ADR-0002: 错误处理全局策略 | 解析错误的 GameError 处理 | LOW |
| ADR-0003: Markdown分支语法 | 场景/结局/选择/条件/变量语法规范 | LOW |

## GDD Requirements

| TR-ID | Requirement | ADR Coverage |
|-------|-------------|--------------|
| TR-parser-001 | 场景/结局/选择语法解析 | ADR-0003 ✅ |
| TR-parser-002 | 树形结构构建 + 循环引用检测 | ADR-0003 ✅ |
| TR-parser-003 | 条件表达式提取 | ADR-0003 ✅ |
| TR-parser-004 | 变量设置指令提取 | ADR-0003 ✅ |

## Definition of Done

This epic is complete when:
- All stories are implemented, reviewed, and closed via `/story-done`
- All acceptance criteria from `design/gdd/markdown-parser.md` are verified
- All Logic stories have passing test files in `tests/`

## Next Step

Run `/create-stories markdown-parser` to break this epic into implementable stories.
