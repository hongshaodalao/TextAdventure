# Epic: 响应式布局

> **Layer**: Presentation
> **GDD**: design/gdd/responsive-layout.md
> **Architecture Module**: 响应式布局
> **Status**: Complete
> **Stories**: Not yet created — run `/create-stories responsive-layout`

## Overview

响应式布局系统确保TextAdventure在不同屏幕尺寸和设备上都有良好的阅读和交互体验。通过CSS媒体查询和布局约束，让文字冒险在桌面、平板、手机上都能舒适地阅读。

## Governing ADRs

| ADR | Decision Summary | Engine Risk |
|-----|-----------------|-------------|
| ADR-0006: CSS架构 | 响应式断点和 CSS 变量 | LOW |

## GDD Requirements

| TR-ID | Requirement | ADR Coverage |
|-------|-------------|--------------|
| TR-layout-001 | CSS 媒体查询（600px/1024px 断点） | ADR-0006 ✅ |
| TR-layout-002 | 触控目标最小 48px | ADR-0006 ✅ |

## Stories

| # | Story | Type | Status | ADR |
|---|-------|------|--------|-----|
| 001 | 响应式断点 | Config/Data | Ready | ADR-0006 |

## Next Step

Run `/create-stories responsive-layout` to break this epic into implementable stories.
