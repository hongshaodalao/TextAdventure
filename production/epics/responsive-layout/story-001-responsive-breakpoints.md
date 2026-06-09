# Story 001: 响应式断点

> **Epic**: 响应式布局
> **Status**: Complete
> **Layer**: Presentation
> **Type**: Config/Data
> **Estimate**: 1h
> **Manifest Version**: 2026-06-05

## Context

**GDD**: `design/gdd/responsive-layout.md`
**Requirement**: `TR-layout-001` (CSS 媒体查询), `TR-layout-002` (触控目标)

**ADR Governing Implementation**: ADR-0006: CSS架构

## Acceptance Criteria

- [ ] GIVEN 桌面浏览器（1920x1080），WHEN 打开游戏，THEN 文本区域宽度为 680px，居中显示
- [ ] GIVEN 手机浏览器（375x667），WHEN 打开游戏，THEN 文本区域宽度为 100%，左右边距 16px
- [ ] GIVEN 移动端，WHEN 查看选择按钮，THEN 按钮高度至少 48px

## Implementation Notes

- 断点: Mobile < 600px, Tablet 600-1024px, Desktop > 1024px
- 移动端优先: 默认样式为移动端
- 文本区域最大宽度: 680px（桌面端居中）

## Test Evidence

**Type**: Config/Data | **Path**: production/qa/smoke-responsive.md

## Dependencies

- Depends on: None
