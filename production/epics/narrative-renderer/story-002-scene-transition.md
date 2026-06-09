# Story 002: 场景转换

> **Epic**: 叙事渲染引擎
> **Status**: Complete
> **Layer**: Presentation
> **Type**: Visual/Feel
> **Estimate**: 2h
> **Manifest Version**: 2026-06-05

## Context

**GDD**: `design/gdd/narrative-renderer.md`
**Requirement**: `TR-renderer-004` (场景转换动画)

**ADR Governing Implementation**: ADR-0007: 动画队列

## Acceptance Criteria

- [ ] GIVEN 场景转换，WHEN 调用 `transitionToScene(newScene)`，THEN 旧场景淡出 → 留白 → 新场景淡入，总时长约2.2秒

## Implementation Notes

- 旧场景淡出 800ms → 留白 600ms → 新场景淡入 800ms
- 使用 ADR-0007 的 animateSequence()
- prefers-reduced-motion: 跳过动画，直接切换

## Test Evidence

**Type**: Visual/Feel | **Path**: production/qa/evidence/scene-transition-evidence.md

## Dependencies

- Depends on: Story 001 (场景渲染)
