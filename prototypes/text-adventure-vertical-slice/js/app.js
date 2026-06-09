// VERTICAL SLICE - NOT FOR PRODUCTION
// Validation Question: 一个从零开始的玩家，能否在3分钟内体验到"我的选择塑造了故事"的核心幻想？
// Date: 2026-06-05

import { ErrorHandler } from './infrastructure/error-handler.js';
import { StateManager } from './core/state-manager.js';
import { ResponsiveLayout } from './presentation/responsive-layout.js';
import { AnimationSystem } from './presentation/animation-system.js';
import { StoryLoader } from './core/story-loader.js';
import { MarkdownParser } from './core/markdown-parser.js';
import { NarrativeRenderer } from './presentation/narrative-renderer.js';
import { ChoiceSystem } from './feature/choice-system.js';

class App {
  constructor() {
    this.errorHandler = new ErrorHandler();
    this.stateManager = new StateManager();
    this.responsiveLayout = new ResponsiveLayout();
    this.animationSystem = new AnimationSystem();
    this.storyLoader = new StoryLoader();
    this.parser = new MarkdownParser();
    this.renderer = new NarrativeRenderer(this.animationSystem, this.responsiveLayout);
    this.choiceSystem = new ChoiceSystem(this.stateManager);
    this.renderer.setChoiceSystem(this.choiceSystem);

    this.currentSceneData = null;
    this.storyData = null;

    this._bindChoiceEvents();
  }

  async start() {
    try {
      const story = await this.storyLoader.loadStory('dark-room');
      this.storyData = this.parser.parse(story.raw);

      const rootScene = this.storyData.scenes[this.storyData.rootSceneId];
      await this._showScene(rootScene);
    } catch (error) {
      this.errorHandler.handleError(error);
    }
  }

  async _showScene(sceneData) {
    this.currentSceneData = sceneData;
    this.stateManager.recordVisit(sceneData.id);

    // 执行变量设置
    if (sceneData.variableSets) {
      for (const vs of sceneData.variableSets) {
        this.stateManager.setVariable(vs.key, vs.value);
      }
    }

    if (sceneData.isEnding) {
      this.stateManager.recordEnding(sceneData.id);
      await this.renderer.renderScene(sceneData);
      return;
    }

    await this.renderer.renderScene(sceneData);

    const allChoices = this.parser.getScene(sceneData.id)?.choices || [];
    const availableChoices = this.choiceSystem.getAvailableChoices(sceneData);

    // 标记禁用选择
    const displayChoices = allChoices.map(c => ({
      ...c,
      disabled: !availableChoices.find(ac => ac.target === c.target)
    }));

    await this.renderer.renderChoices(displayChoices);
  }

  _bindChoiceEvents() {
    const container = document.getElementById('choices-container');
    container.addEventListener('click', async (e) => {
      const button = e.target.closest('.choice-button');
      if (!button || button.getAttribute('aria-disabled') === 'true') return;

      const targetId = button.dataset.target;
      const choiceText = button.textContent;
      const choice = { text: choiceText, target: targetId };

      await this.choiceSystem.executeChoice(choice, this.currentSceneData);

      const nextScene = this.storyData.scenes[targetId];
      if (!nextScene) {
        this.errorHandler.showToast(`场景 "${targetId}" 不存在`);
        return;
      }

      if (nextScene.isEnding) {
        await this.renderer.transitionToScene(nextScene);
        this.stateManager.recordEnding(nextScene.id);
      } else {
        await this.renderer.transitionToScene(nextScene);
        await this._showScene(nextScene);
      }
    });
  }
}

// 启动应用
const app = new App();
app.start();
