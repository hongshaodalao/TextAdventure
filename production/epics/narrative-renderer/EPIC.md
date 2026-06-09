# Epic: 叙事渲染引擎

> **Layer**: Presentation
> **GDD**: design/gdd/narrative-renderer.md
> **Architecture Module**: 叙事渲染引擎
> **Status**: Complete
> **Stories**: Not yet created — run `/create-stories narrative-renderer`

## Overview

叙事渲染引擎将解析后的场景数据转化为玩家在屏幕上看到的文字。它负责：文字排版、段落动画、能量层级切换、场景转换、自动滚动。

## Governing ADRs

| ADR | Decision Summary | Engine Risk |
|-----|-----------------|-------------|
| ADR-0005: DOM渲染架构 | 直接 DOM 操作 + CustomEvent 通信 | LOW |
| ADR-0006: CSS架构 | CSS 变量和 BEM-like 命名 | LOW |
| ADR-0007: 动画队列 | Promise 链队列 + CSS transitions | LOW |

## GDD Requirements

| TR-ID | Requirement | ADR Coverage |
|-------|-------------|--------------|
| TR-renderer-001 | DOM 文字渲染 | ADR-0005 ✅ |
| TR-renderer-002 | 能量层级控制 | ADR-0005 ✅ |
| TR-renderer-003 | 自动滚动到视口 30% | ADR-0007 ✅ |
| TR-renderer-004 | 场景转换动画（2.2秒） | ADR-0005 ✅ |

## Stories

| # | Story | Type | Status | ADR |
|---|-------|------|--------|-----|
| 001 | 场景渲染 | Integration | Ready | ADR-0005 |
| 002 | 场景转换 | Visual/Feel | Ready | ADR-0007 |

## Next Step

Run `/create-stories narrative-renderer` to break this epic into implementable stories.
