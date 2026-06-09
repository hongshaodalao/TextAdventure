// VERTICAL SLICE - NOT FOR PRODUCTION
// Validation Question: 一个从零开始的玩家，能否在3分钟内体验到"我的选择塑造了故事"的核心幻想？
// Date: 2026-06-05

export class NarrativeRenderer {
  constructor(animationSystem, responsiveLayout) {
    this.animation = animationSystem;
    this.layout = responsiveLayout;
    this.storyText = document.getElementById('story-text');
    this.choicesContainer = document.getElementById('choices-container');
    this.storyContainer = document.getElementById('story-container');
  }

  async renderScene(sceneData) {
    this.clear();

    // 重置容器 opacity
    this.storyText.style.opacity = '1';
    this.storyText.style.transition = 'none';

    // 渲染文字段落
    const paragraphs = sceneData.text.split('\n').filter(p => p.trim());
    const fragment = document.createDocumentFragment();

    for (const line of paragraphs) {
      const p = document.createElement('p');
      p.textContent = line;
      p.style.opacity = '1';
      p.style.color = 'var(--color-text)';
      p.style.marginBottom = 'var(--spacing-paragraph)';
      fragment.appendChild(p);
    }

    this.storyText.appendChild(fragment);
    this.autoScroll(this.storyText);
  }

  async renderChoices(choices) {
    this.choicesContainer.innerHTML = '';
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < choices.length; i++) {
      const button = document.createElement('button');
      button.className = 'choice-button';
      button.textContent = choices[i].text;
      button.dataset.index = i;
      button.dataset.target = choices[i].target;

      if (choices[i].disabled) {
        button.setAttribute('aria-disabled', 'true');
        button.tabIndex = -1;
      }

      fragment.appendChild(button);
    }

    this.choicesContainer.appendChild(fragment);
    this.autoScroll(this.choicesContainer);
  }

  async transitionToScene(newSceneData) {
    // 简单过渡：清空旧内容，渲染新场景
    await this.renderScene(newSceneData);
  }

  renderEnding(sceneData) {
    this.renderScene(sceneData);
    const label = document.createElement('p');
    label.className = 'ending-label';
    label.textContent = sceneData.text.includes('结局：') ? '' : '— 完 —';
    this.storyText.appendChild(label);
  }

  autoScroll(targetElement) {
    if (!targetElement) return;
    const viewportHeight = window.innerHeight;
    const targetPosition = viewportHeight * 0.3;
    const elementRect = targetElement.getBoundingClientRect();
    const scrollTo = elementRect.top + window.scrollY - targetPosition;

    window.scrollTo({ top: Math.max(0, scrollTo), behavior: 'smooth' });
  }

  clear() {
    if (this.storyText) this.storyText.innerHTML = '';
    if (this.choicesContainer) this.choicesContainer.innerHTML = '';
  }

  setChoiceSystem(choiceSystem) {
    this._choiceSystem = choiceSystem;
  }
}
