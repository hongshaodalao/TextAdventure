# ADR-0002: 错误处理全局策略

## Status
Accepted

## Date
2026-06-04

## Engine Compatibility

| Field | Value |
|-------|-------|
| **Engine** | Custom Web (vanilla JavaScript ES2024+) |
| **Domain** | Core — 错误处理 |
| **Knowledge Risk** | LOW |
| **References Consulted** | `docs/engine-reference/web/VERSION.md` |
| **Post-Cutoff APIs Used** | None |
| **Verification Required** | None |

## ADR Dependencies

| Field | Value |
|-------|-------|
| **Depends On** | ADR-0001（项目文件结构） |
| **Enables** | 所有系统的错误处理实现 |
| **Blocks** | 所有MVP系统的实现 |
| **Ordering Note** | 必须在其他系统实现前确定错误处理模式 |

## Context

### Problem Statement
TextAdventure 的9个系统模块都可能产生错误（网络失败、解析错误、存档损坏等）。需要一个统一的错误处理策略，让错误不会崩溃游戏，也不会让玩家困惑。

### Constraints
- 纯 vanilla JS，无框架提供的错误边界
- 浏览器环境，可以使用 `window.onerror` 和 `console.error`
- 错误消息必须是中文（面向中文用户）

### Requirements
- 所有系统都能抛出结构化错误
- 错误处理系统能分类和显示用户友好消息
- 致命错误不能崩溃游戏，提供刷新选项

## Decision

**采用集中式错误处理器 + 结构化错误对象模式**。

### 错误分类

```javascript
// 错误类别
const ErrorCategory = {
  LOADING: 'loading',    // 网络/文件加载错误
  PARSING: 'parsing',    // Markdown解析错误
  STATE: 'state',        // 状态/存档错误
  RUNTIME: 'runtime'     // JavaScript运行时错误
};

// 错误严重度
const ErrorSeverity = {
  LOW: 'low',            // 可忽略，跳过即可
  MEDIUM: 'medium',      // 需要提示用户
  HIGH: 'high',          // 需要重置状态
  CRITICAL: 'critical'   // 致命错误，需要刷新
};
```

### 结构化错误对象

```javascript
class GameError extends Error {
  constructor(category, severity, message, technical, context = {}) {
    super(message);
    this.category = category;
    this.severity = severity;
    this.message = message;           // 用户友好的中文消息
    this.technical = technical;       // 开发者详细信息
    this.context = context;           // 相关上下文
    this.recoverable = severity !== 'critical';
  }
}
```

### 全局错误捕获

```javascript
// js/infrastructure/error-handler.js
export class ErrorHandler {
  constructor() {
    // 捕获未处理的 Promise rejection
    window.addEventListener('unhandledrejection', (event) => {
      this.handleError(event.reason);
      event.preventDefault();
    });

    // 捕获未处理的 JavaScript 错误
    window.onerror = (message, source, lineno, colno, error) => {
      this.handleError(error || new Error(message));
      return true; // 阻止默认行为
    };
  }

  handleError(error) {
    // 1. 记录到控制台
    console.error('[GameError]', error.category, error.technical || error.message);

    // 2. 根据严重度决定恢复策略
    switch (error.severity) {
      case 'low':
        // 跳过，不提示用户
        break;
      case 'medium':
        this.showToast(error.message);
        break;
      case 'high':
        this.showModal(error.message, ['重新开始', '刷新页面']);
        break;
      case 'critical':
        this.showErrorPage(error.message);
        break;
    }
  }
}
```

### 重试机制

对于加载类错误（`ErrorCategory.LOADING`），提供自动重试 + 用户手动重试的组合策略：

```javascript
// 重试配置
const RETRY_CONFIG = {
  maxRetries: 3,           // 最大重试次数
  retryDelay: 1000,        // 重试间隔（ms）
  backoffMultiplier: 1.5   // 退避倍率（每次重试延迟递增）
};

// 重试逻辑（在 ErrorHandler 中实现）
async handleLoadingError(error, retryFn) {
  const retryState = { attempts: 0 };

  // 显示重试 UI
  const showRetryUI = () => {
    this.showToast(`${error.message} (第${retryState.attempts}次重试)`, {
      actions: retryState.attempts < RETRY_CONFIG.maxRetries
        ? [{ label: '重试', onClick: attemptRetry }]
        : [{ label: '选择其他故事', onClick: () => this.showStorySelector() }]
    });
  };

  const attemptRetry = async () => {
    retryState.attempts++;
    const delay = RETRY_CONFIG.retryDelay * Math.pow(RETRY_CONFIG.backoffMultiplier, retryState.attempts - 1);
    await new Promise(r => setTimeout(r, delay));

    try {
      return await retryFn();
    } catch (retryError) {
      showRetryUI();
    }
  };

  showRetryUI();
}
```

重试策略：
- 加载错误（网络断开、超时、5xx）：显示重试按钮，最多 3 次
- 每次重试间隔递增：1000ms → 1500ms → 2250ms
- 3 次重试后仍失败：显示"选择其他故事"按钮，引导用户返回故事列表
- 404 错误（故事不存在）：不重试，直接显示"选择其他故事"
- 解析错误、状态错误、运行时错误：不重试，直接按严重度处理

### 用户友好消息映射

```javascript
const ERROR_MESSAGES = {
  // 加载错误
  story_not_found: '找不到这个故事，请检查故事列表。',
  network_error: '网络连接失败，请检查网络后重试。',
  timeout_error: '加载超时，请稍后重试。',
  empty_story: '故事文件为空，请选择其他故事。',

  // 解析错误
  no_scenes: '故事文件格式错误，没有找到任何场景。',
  invalid_syntax: '故事内容格式有误，正在尝试继续...',
  cycle_detected: '故事存在循环引用，已自动处理。',

  // 状态错误
  save_corrupted: '存档数据已损坏，需要重新开始。',
  storage_unavailable: '存储不可用，游戏进度无法保存。',
  storage_full: '存储空间已满，请删除旧存档。',

  // 运行时错误
  unknown_error: '游戏遇到了一个意外错误，请刷新页面重试。'
};
```

---

## Alternatives Considered

### Alternative 1: 每个系统自行处理错误

- **Description**: 每个系统内部 try-catch，自行决定如何显示错误
- **Pros**: 每个系统最了解自己的错误
- **Cons**: 错误处理逻辑分散，不一致的用户体验，难以维护
- **Rejection Reason**: 会导致错误消息风格不统一，某些系统可能忘记处理错误

### Alternative 2: 错误边界组件（React风格）

- **Description**: 使用类似 React Error Boundary 的模式包装每个系统
- **Pros**: 隔离性好，一个系统崩溃不影响其他系统
- **Cons**: 需要框架支持，vanilla JS 实现复杂
- **Rejection Reason**: 项目使用 vanilla JS，不引入框架

---

## Consequences

### Positive
- 统一的错误处理入口，一致的用户体验
- 错误分类清晰，便于调试
- 用户友好消息集中管理，易于修改

### Negative
- 所有系统都需要通过 ErrorHandler 抛出错误，增加了一层间接性
- 全局错误捕获可能捕获到不相关的错误

### Risks
- **错误循环**：错误处理本身可能抛出错误。缓解：ErrorHandler 内部使用 try-catch 包裹，出错时使用 window.onerror 兜底。
- **错误遗漏**：某些错误可能没有被正确捕获。缓解：使用 window.onerror 和 unhandledrejection 双重捕获。

---

## GDD Requirements Addressed

| GDD System | Requirement | How This ADR Addresses It |
|------------|-------------|--------------------------|
| 错误处理.md | 错误分类（loading/parsing/state/runtime） | 定义了 ErrorCategory 枚举 |
| 错误处理.md | 用户友好错误消息 | 定义了 ERROR_MESSAGES 映射表 |
| 错误处理.md | 降级策略 | 定义了基于 severity 的恢复策略 |
| 错误处理.md | 重试机制（最多3次） | 定义了 RETRY_CONFIG 和 handleLoadingError 重试逻辑 |
| 故事加载器.md | StoryNotFoundError, NetworkError 等 | GameError 类支持这些错误类型 |
| 存档系统.md | StorageUnavailableError, StorageQuotaError | GameError 类支持这些错误类型 |

---

## Performance Implications

- **CPU**: 全局错误监听器开销极小
- **Memory**: GameError 对象很小，不影响内存
- **Load Time**: 无影响
- **Network**: 无影响

---

## Migration Plan

无需迁移——这是新项目的决策。

---

## Validation Criteria

- 所有系统都能通过 ErrorHandler 抛出和处理错误
- 用户看到的错误消息是中文且友好
- 致命错误不会崩溃游戏，提供刷新选项
- console.error 输出完整的开发者信息
- 加载错误显示重试按钮，最多重试 3 次
- 3 次重试后仍失败，显示"选择其他故事"选项
- 404 错误不重试，直接显示"选择其他故事"
- 重试间隔递增（1000ms → 1500ms → 2250ms）

---

## Related Decisions

- ADR-0001: 项目文件结构（此ADR依赖）
- ADR-0003: Markdown分支语法（解析错误处理）
- ADR-0004: 存档数据格式（存档错误处理）
