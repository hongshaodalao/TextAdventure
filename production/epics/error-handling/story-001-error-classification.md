# Story 001: 错误分类与用户消息

> **Epic**: 错误处理
> **Status**: Complete
> **Layer**: Foundation
> **Type**: Logic
> **Estimate**: 2h
> **Manifest Version**: 2026-06-05
> **Last Updated**: 2026-06-05

## Context

**GDD**: `design/gdd/error-handling.md`
**Requirement**: `TR-error-001` (错误分类), `TR-error-002` (用户友好错误消息)

**ADR Governing Implementation**: ADR-0002: 错误处理全局策略
**ADR Decision Summary**: 集中式 ErrorHandler + GameError 结构化错误对象，severity-based 恢复策略。

**Engine**: Custom Web (vanilla JavaScript ES2024+) | **Risk**: LOW
**Engine Notes**: window.onerror + unhandledrejection 双重捕获。

**Control Manifest Rules (Foundation layer)**:
- Required: GameError 类 + ErrorCategory 枚举，ErrorHandler 全局捕获，ERROR_MESSAGES 中文映射
- Forbidden: 每个系统自行处理错误

---

## Acceptance Criteria

- [ ] GIVEN 故事文件不存在，WHEN 加载失败，THEN 显示"故事加载失败"提示
- [ ] GIVEN Markdown语法错误，WHEN 解析失败，THEN 显示"故事内容格式有误"警告
- [ ] GIVEN 存档数据损坏，WHEN 读档失败，THEN 重置为默认状态，提示"存档数据已损坏"

---

## Implementation Notes

- GameError 类: `{ category, severity, message, technical, context, recoverable }`
- ErrorCategory: LOADING, PARSING, STATE, RUNTIME
- ErrorSeverity: LOW, MEDIUM, HIGH, CRITICAL
- ERROR_MESSAGES 映射表: 中文用户友好消息
- ErrorHandler.handleError(): 根据 severity 选择恢复策略
  - LOW: 跳过，不提示
  - MEDIUM: showToast()
  - HIGH: showModal()
  - CRITICAL: showErrorPage()

---

## Out of Scope

- Story 002: 重试机制

---

## QA Test Cases

**AC-1**: 加载错误消息
- Given: GameError(category=LOADING, severity=MEDIUM)
- When: handleError() 被调用
- Then: 显示"故事加载失败"toast 消息

**AC-2**: 解析错误消息
- Given: GameError(category=PARSING, severity=MEDIUM)
- When: handleError() 被调用
- Then: 显示"故事内容格式有误"警告

**AC-3**: 状态错误消息
- Given: GameError(category=STATE, severity=HIGH)
- When: handleError() 被调用
- Then: 显示模态框，包含重置选项

---

## Test Evidence

**Story Type**: Logic
**Required evidence**: `tests/unit/error-handling/error_classification_test.js` — must exist and pass
**Status**: [ ] Not yet created

---

## Dependencies

- Depends on: None
- Unlocks: Story 002 (重试机制)
