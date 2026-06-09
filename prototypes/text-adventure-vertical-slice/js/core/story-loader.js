// VERTICAL SLICE - NOT FOR PRODUCTION
// Validation Question: 一个从零开始的玩家，能否在3分钟内体验到"我的选择塑造了故事"的核心幻想？
// Date: 2026-06-05

import { GameError, ErrorCategory, ErrorSeverity } from '../infrastructure/error-handler.js';

export class StoryLoader {
  constructor(options = {}) {
    this.storiesPath = options.storiesPath || 'stories/';
    this.fetchTimeout = options.fetchTimeout || 10000;
  }

  async loadStory(storyId) {
    const url = `${this.storiesPath}${storyId}.md`;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), this.fetchTimeout);

      const response = await fetch(url, { signal: controller.signal });
      clearTimeout(timeout);

      if (response.status === 404) {
        throw new GameError(ErrorCategory.LOADING, ErrorSeverity.MEDIUM,
          `故事 "${storyId}" 不存在`, `HTTP 404: ${url}`, { storyId });
      }

      if (!response.ok) {
        throw new GameError(ErrorCategory.LOADING, ErrorSeverity.MEDIUM,
          '故事加载失败', `HTTP ${response.status}: ${url}`, { storyId });
      }

      const raw = await response.text();

      if (!raw || raw.trim().length === 0) {
        throw new GameError(ErrorCategory.LOADING, ErrorSeverity.MEDIUM,
          '故事文件为空', `Empty content: ${url}`, { storyId });
      }

      const metadata = this._parseFrontmatter(raw);

      return {
        id: storyId,
        raw,
        metadata,
        loadedAt: Date.now(),
        size: new Blob([raw]).size
      };
    } catch (error) {
      if (error instanceof GameError) throw error;

      if (error.name === 'AbortError') {
        throw new GameError(ErrorCategory.LOADING, ErrorSeverity.MEDIUM,
          '加载超时', `Timeout after ${this.fetchTimeout}ms: ${url}`, { storyId });
      }

      throw new GameError(ErrorCategory.LOADING, ErrorSeverity.MEDIUM,
        '网络连接失败', error.message, { storyId });
    }
  }

  _parseFrontmatter(raw) {
    const match = raw.match(/^---\n([\s\S]*?)\n---/);
    if (!match) return { id: 'unknown', title: 'Untitled' };

    const lines = match[1].split('\n');
    const meta = {};
    for (const line of lines) {
      const [key, ...valueParts] = line.split(':');
      if (key && valueParts.length) {
        meta[key.trim()] = valueParts.join(':').trim();
      }
    }
    return { id: meta.title || 'unknown', title: meta.title || 'Untitled', ...meta };
  }
}
