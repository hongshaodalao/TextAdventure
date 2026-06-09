# Story 001: 动画执行与队列

> **Epic**: 动画系统
> **Status**: Complete
> **Layer**: Presentation
> **Type**: Logic
> **Estimate**: 3h
> **Manifest Version**: 2026-06-05

## Context

**GDD**: `design/gdd/animation-system.md`
**Requirement**: `TR-anim-001` (CSS transitions), `TR-anim-003` (动画队列), `TR-anim-004` (动画取消)

**ADR Governing Implementation**: ADR-0007: 动画队列

## Acceptance Criteria

- [ ] GIVEN 一个 HTML 元素，WHEN 调用 `animate(element, 'fadeIn', { duration: 600 })`，THEN 元素在 600ms 内从 opacity: 0 过渡到 opacity: 1
- [ ] GIVEN 一个动画正在播放，WHEN 调用 `cancelAll()`，THEN 所有动画立即完成，元素跳到最终状态
- [ ] GIVEN 多个动画步骤，WHEN 调用 `animateSequence(steps)`，THEN 动画按顺序依次执行

## Implementation Notes

- CSS transitions 驱动动画
- Promise 链队列
- cancelAll() 跳到最终状态
- 全局速度倍率
- 页面不可见时暂停

## Test Evidence

**Type**: Logic | **Path**: tests/unit/animation-system/animation_test.js

## Dependencies

- Depends on: None
