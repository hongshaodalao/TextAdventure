# Story 002: 重试机制

> **Epic**: 错误处理
> **Status**: Complete
> **Layer**: Foundation
> **Type**: Logic
> **Estimate**: 2h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/error-handling.md`
**Requirement**: `TR-error-003` (重试机制)

**ADR Governing Implementation**: ADR-0002: 错误处理全局策略
**ADR Decision Summary**: 加载错误最多 3 次重试，间隔递增（1000ms → 1500ms → 2250ms），3 次后显示"选择其他故事"。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: setTimeout 用于重试延迟。

**Control Manifest Rules (Foundation layer)**:
- Required: 重试机制 — 加载错误最多 3 次重试，间隔递增
- Forbidden: 无

---

## Acceptance Criteria

- [ ] GIVEN 重试3次后仍然失败，WHEN 加载错误，THEN 显示"选择其他故事"选项

---

## Implementation Notes

- RETRY_CONFIG: `{ maxRetries: 3, retryDelay: 1000, backoffMultiplier: 1.5 }`
- handleLoadingError(error, retryFn): 显示重试 UI，调用 attemptRetry
- 重试间隔: 1000ms → 1500ms → 2250ms
- 3 次后: 按钮变为"选择其他故事"
- 404 错误不重试，直接显示"选择其他故事"

---

## Out of Scope

- Story 001: 错误分类与用户消息

---

## QA Test Cases

**AC-1**: 重试机制
- Given: 加载错误，已重试 3 次
- When: 第 3 次重试仍失败
- Then: 显示"选择其他故事"按钮，不再显示重试按钮

**AC-2**: 重试间隔递增
- Given: 加载错误
- When: 连续重试
- Then: 重试间隔分别为 1000ms, 1500ms, 2250ms

**AC-3**: 404 不重试
- Given: HTTP 404 错误
- When: handleError() 被调用
- Then: 直接显示"选择其他故事"，不显示重试按钮

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/error-handling/retry_mechanism_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: Story 001 (错误分类与用户消息)
- Unlocks: None
