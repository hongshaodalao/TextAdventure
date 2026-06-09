# Epic: 存档系统

> **Layer**: Foundation
> **GDD**: design/gdd/save-system.md
> **Architecture Module**: 存档系统
> **Status**: Complete
> **Stories**: Not yet created — run `/create-stories save-system`

## Overview

存档系统负责将玩家的游戏状态持久化到浏览器本地存储（localStorage），让玩家可以保存进度、读取存档、管理多个存档位。它基于状态管理器的快照功能，将完整的游戏状态序列化为JSON并存储。

## Governing ADRs

| ADR | Decision Summary | Engine Risk |
|-----|-----------------|-------------|
| ADR-0004: 存档数据格式和版本迁移策略 | 定义了 JSON 存档格式、版本号管理、增量迁移策略、localStorage 键名规范 | LOW |

## GDD Requirements

| TR-ID | Requirement | ADR Coverage |
|-------|-------------|--------------|
| TR-save-001 | localStorage 持久化 | ADR-0004 ✅ |
| TR-save-002 | 存档格式版本管理 | ADR-0004 ✅ |
| TR-save-003 | 自动存档（每次选择时） | ADR-0004 ✅ |
| TR-save-004 | 多存档位（默认3个手动+1个自动） | ADR-0004 ✅ |

## Definition of Done

This epic is complete when:
- All stories are implemented, reviewed, and closed via `/story-done`
- All acceptance criteria from `design/gdd/save-system.md` are verified
- All Logic stories have passing test files in `tests/unit/save-system/`
- SaveSystem can save, load, auto-save, and list saves correctly
- Version migration works for format upgrades

## Stories

| # | Story | Type | Status | ADR |
|---|-------|------|--------|-----|
| 001 | 手动存档与读档 | Integration | Ready | ADR-0004 |
| 002 | 自动存档 | Integration | Ready | ADR-0004 |
| 003 | 存档错误处理 | Logic | Ready | ADR-0004 |

## Next Step

Run `/story-readiness` on each story, then `/dev-story` to begin implementation.
