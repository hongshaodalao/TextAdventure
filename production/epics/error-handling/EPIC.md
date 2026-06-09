# Epic: 错误处理

> **Layer**: Foundation
> **GDD**: design/gdd/error-handling.md
> **Architecture Module**: 错误处理
> **Status**: Complete
> **Stories**: Not yet created — run `/create-stories error-handling`

## Overview

错误处理系统负责捕获、分类和优雅地处理游戏运行时可能出现的各种错误。它的核心原则是：错误不能让游戏崩溃，也不能让玩家困惑。每个错误都有一个用户友好的提示和一个明确的恢复路径。

## Governing ADRs

| ADR | Decision Summary | Engine Risk |
|-----|-----------------|-------------|
| ADR-0002: 错误处理全局策略 | 定义了 GameError 类、ErrorCategory 枚举、ErrorHandler 全局捕获、重试机制 | LOW |

## GDD Requirements

| TR-ID | Requirement | ADR Coverage |
|-------|-------------|--------------|
| TR-error-001 | 错误分类（loading/parsing/state/runtime） | ADR-0002 ✅ |
| TR-error-002 | 用户友好错误消息 | ADR-0002 ✅ |
| TR-error-003 | 重试机制（最多3次） | ADR-0002 ✅ |

## Definition of Done

This epic is complete when:
- All stories are implemented, reviewed, and closed via `/story-done`
- All acceptance criteria from `design/gdd/error-handling.md` are verified
- All Logic stories have passing test files in `tests/unit/error-handling/`
- ErrorHandler correctly captures, classifies, and displays errors
- Retry mechanism works for loading errors (max 3 retries with backoff)

## Stories

| # | Story | Type | Status | ADR |
|---|-------|------|--------|-----|
| 001 | 错误分类与用户消息 | Logic | Ready | ADR-0002 |
| 002 | 重试机制 | Logic | Ready | ADR-0002 |

## Next Step

Run `/story-readiness` on each story, then `/dev-story` to begin implementation.
