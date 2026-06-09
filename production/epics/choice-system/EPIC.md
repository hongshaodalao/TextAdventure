# Epic: 选择与分支系统

> **Layer**: Feature
> **GDD**: design/gdd/choice-system.md
> **Architecture Module**: 选择与分支系统
> **Status**: Complete
> **Stories**: Not yet created — run `/create-stories choice-system`

## Overview

选择与分支系统管理玩家在游戏中做出的每一个选择，并根据选择将故事导航到正确的分支。它负责：评估条件分支、处理变量设置、记录选择历史、触发场景跳转。

## Governing ADRs

| ADR | Decision Summary | Engine Risk |
|-----|-----------------|-------------|
| ADR-0003: Markdown分支语法 | 条件表达式语法和评估规则 | LOW |
| ADR-0005: DOM渲染架构 | 事件委托策略 | LOW |

## GDD Requirements

| TR-ID | Requirement | ADR Coverage |
|-------|-------------|--------------|
| TR-choice-001 | 条件评估（boolean/number/string/array） | ADR-0003 ✅ |
| TR-choice-002 | 逻辑运算（AND/OR/NOT） | ADR-0003 ✅ |
| TR-choice-003 | 点击冷却（500ms） | ADR-0005 ✅ |
| TR-choice-004 | 禁用选择显示 | ADR-0005 ✅ |

## Stories

| # | Story | Type | Status | ADR |
|---|-------|------|--------|-----|
| 001 | 条件评估 | Logic | Ready | ADR-0003 |
| 002 | 选择执行 | Integration | Ready | ADR-0005 |

## Next Step

Run `/create-stories choice-system` to break this epic into implementable stories.
