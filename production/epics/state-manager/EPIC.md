# Epic: 状态管理器

> **Layer**: Foundation
> **GDD**: design/gdd/state-manager.md
> **Architecture Module**: 状态管理器
> **Status**: Complete
> **Stories**: Not yet created — run `/create-stories state-manager`

## Overview

状态管理器是TextAdventure引擎的数据核心，负责追踪玩家在游戏过程中做出的所有选择、访问过的场景、发现的结局，以及任何需要跨场景持久化的变量。它是"选择有后果"这一核心承诺的技术基础。

## Governing ADRs

| ADR | Decision Summary | Engine Risk |
|-----|-----------------|-------------|
| ADR-0004: 存档数据格式和版本迁移策略 | 定义了 state 快照结构（choiceHistory, visitedScenes, discoveredEndings, variables） | LOW |

## GDD Requirements

| TR-ID | Requirement | ADR Coverage |
|-------|-------------|--------------|
| TR-state-001 | 内存键值存储（游戏变量） | ADR-0004 ✅ |
| TR-state-002 | 选择历史有序列表 | ADR-0004 ✅ |
| TR-state-003 | 已访问场景 Set | ADR-0004 ✅ |
| TR-state-004 | 已发现结局 Set | ADR-0004 ✅ |
| TR-state-005 | 快照/恢复（存档支持） | ADR-0004 ✅ |
| TR-state-006 | maxHistorySize 限制（1000） | ADR-0004 ✅ |

## Definition of Done

This epic is complete when:
- All stories are implemented, reviewed, and closed via `/story-done`
- All acceptance criteria from `design/gdd/state-manager.md` are verified
- All Logic stories have passing test files in `tests/unit/state-manager/`
- StateManager can record choices, track visits, manage variables, and produce/restore snapshots

## Stories

| # | Story | Type | Status | ADR |
|---|-------|------|--------|-----|
| 001 | 选择历史记录 | Logic | Ready | ADR-0004 |
| 002 | 场景和结局追踪 | Logic | Ready | ADR-0004 |
| 003 | 游戏变量存储 | Logic | Ready | ADR-0004 |
| 004 | 快照与重置 | Logic | Ready | ADR-0004 |

## Next Step

Run `/story-readiness` on each story, then `/dev-story` to begin implementation.
