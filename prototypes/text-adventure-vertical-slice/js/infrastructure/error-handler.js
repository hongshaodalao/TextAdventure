// VERTICAL SLICE - NOT FOR PRODUCTION
// Validation Question: 一个从零开始的玩家，能否在3分钟内体验到"我的选择塑造了故事"的核心幻想？
// Date: 2026-06-05

export const ErrorCategory = {
  LOADING: 'loading',
  PARSING: 'parsing',
  STATE: 'state',
  RUNTIME: 'runtime'
};

export const ErrorSeverity = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  CRITICAL: 'critical'
};

export class GameError extends Error {
  constructor(category, severity, message, technical, context = {}) {
    super(message);
    this.category = category;
    this.severity = severity;
    this.message = message;
    this.technical = technical;
    this.context = context;
    this.recoverable = severity !== 'critical';
  }
}

const ERROR_MESSAGES = {
  story_not_found: '找不到这个故事，请检查故事列表。',
  network_error: '网络连接失败，请检查网络后重试。',
  timeout_error: '加载超时，请稍后重试。',
  empty_story: '故事文件为空，请选择其他故事。',
  no_scenes: '故事文件格式错误，没有找到任何场景。',
  invalid_syntax: '故事内容格式有误，正在尝试继续...',
  save_corrupted: '存档数据已损坏，需要重新开始。',
  storage_unavailable: '存储不可用，游戏进度无法保存。',
  unknown_error: '游戏遇到了一个意外错误，请刷新页面重试。'
};

export class ErrorHandler {
  constructor() {
    this.retryConfig = { maxRetries: 3, retryDelay: 1000, backoffMultiplier: 1.5 };

    window.addEventListener('unhandledrejection', (event) => {
      this.handleError(event.reason);
      event.preventDefault();
    });

    window.onerror = (message, source, lineno, colno, error) => {
      this.handleError(error || new Error(message));
      return true;
    };
  }

  handleError(error) {
    const gameError = error instanceof GameError ? error : new GameError(
      ErrorCategory.RUNTIME, ErrorSeverity.CRITICAL, error.message, error.stack
    );

    console.error('[GameError]', gameError.category, gameError.technical || gameError.message);

    switch (gameError.severity) {
      case 'low':
        break;
      case 'medium':
        this.showToast(gameError.message);
        break;
      case 'high':
      case 'critical':
        this.showErrorPage(gameError.message);
        break;
    }
  }

  showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.setAttribute('role', 'alert');
    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 3000);
  }

  showErrorPage(message) {
    const container = document.getElementById('story-container');
    if (container) {
      container.innerHTML = `<p class="system">${message}</p>`;
    }
  }

  getErrorMessage(key) {
    return ERROR_MESSAGES[key] || ERROR_MESSAGES.unknown_error;
  }
}
