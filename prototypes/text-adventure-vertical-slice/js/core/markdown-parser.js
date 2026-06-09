// VERTICAL SLICE - NOT FOR PRODUCTION
// Date: 2026-06-05

import { GameError, ErrorCategory, ErrorSeverity } from '../infrastructure/error-handler.js';

export class MarkdownParser {
  constructor() {
    this.scenes = {};
    this.rootSceneId = null;
  }

  parse(markdown) {
    this.scenes = {};

    try {
      // 移除 frontmatter
      const content = markdown.replace(/^---\n[\s\S]*?\n---\n?/, '');

      // 按行解析
      const lines = content.split('\n');
      let currentScene = null;
      let currentBody = [];

      for (const line of lines) {
        const headerMatch = line.match(/^## (场景|结局): (\S+)/);

        if (headerMatch) {
          // 保存上一个场景
          if (currentScene) {
            this.scenes[currentScene.id] = this._parseSceneBlock(
              currentScene.id, currentBody.join('\n').trim(), currentScene.isEnding
            );
          }

          // 开始新场景
          currentScene = {
            id: headerMatch[2],
            isEnding: headerMatch[1] === '结局'
          };
          currentBody = [];
        } else if (currentScene) {
          currentBody.push(line);
        }
      }

      // 保存最后一个场景
      if (currentScene) {
        this.scenes[currentScene.id] = this._parseSceneBlock(
          currentScene.id, currentBody.join('\n').trim(), currentScene.isEnding
        );
      }

      if (Object.keys(this.scenes).length === 0) {
        throw new GameError(ErrorCategory.PARSING, ErrorSeverity.HIGH,
          '故事文件没有找到任何场景', 'No scenes found in markdown');
      }

      this.rootSceneId = this._findRootScene();

      return {
        scenes: this.scenes,
        rootSceneId: this.rootSceneId,
        metadata: {}
      };
    } catch (error) {
      if (error instanceof GameError) throw error;
      throw new GameError(ErrorCategory.PARSING, ErrorSeverity.HIGH,
        '故事解析失败', error.message);
    }
  }

  _parseSceneBlock(id, body, isEnding) {
    const lines = body.split('\n');
    const textLines = [];
    const choices = [];
    const variableSets = [];

    for (const line of lines) {
      const trimmed = line.trim();

      // 选择标记: - [text](#target) 或 - [text](#target) <!-- if condition -->
      const choiceMatch = trimmed.match(/^- \[(.+?)\]\(#([\w-]+)\)/);
      if (choiceMatch) {
        const choice = { text: choiceMatch[1], target: choiceMatch[2] };
        const conditionMatch = trimmed.match(/<!-- if (.+?) -->/);
        if (conditionMatch) choice.condition = conditionMatch[1].trim();
        choices.push(choice);
        continue;
      }

      // 变量设置: <!-- set key = value -->
      const setMatch = trimmed.match(/^<!-- set (\w+)\s*=\s*(.+?) -->$/);
      if (setMatch) {
        variableSets.push({ key: setMatch[1], value: this._parseValue(setMatch[2].trim()) });
        continue;
      }

      // 普通文字（跳过空行和HTML注释）
      if (trimmed && !trimmed.startsWith('<!--')) {
        textLines.push(trimmed);
      }
    }

    return { id, text: textLines.join('\n'), choices, isEnding, variableSets };
  }

  _parseValue(raw) {
    if (raw === 'true') return true;
    if (raw === 'false') return false;
    if (/^\d+$/.test(raw)) return parseInt(raw, 10);
    if (/^\d+\.\d+$/.test(raw)) return parseFloat(raw);
    if (raw.startsWith('"') && raw.endsWith('"')) return raw.slice(1, -1);
    return raw;
  }

  _findRootScene() {
    // 如果存在 'start' 场景，直接使用它
    if (this.scenes['start']) return 'start';

    // 否则找没有被任何选择指向的场景
    const targets = new Set();
    for (const scene of Object.values(this.scenes)) {
      for (const choice of scene.choices) {
        targets.add(choice.target);
      }
    }
    for (const id of Object.keys(this.scenes)) {
      if (!targets.has(id)) return id;
    }
    return Object.keys(this.scenes)[0];
  }

  getScene(sceneId) {
    return this.scenes[sceneId] || null;
  }

  getAllScenes() {
    return { ...this.scenes };
  }

  getRootSceneId() {
    return this.rootSceneId;
  }
}
