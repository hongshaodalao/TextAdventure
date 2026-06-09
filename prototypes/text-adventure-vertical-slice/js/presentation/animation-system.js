// VERTICAL SLICE - NOT FOR PRODUCTION
// Validation Question: 一个从零开始的玩家，能否在3分钟内体验到"我的选择塑造了故事"的核心幻想？
// Date: 2026-06-05

export class AnimationSystem {
  constructor() {
    this.queue = Promise.resolve();
    this.queueSize = 0;
    this.isCancelled = false;
    this.speedMultiplier = 1.0;
    this.activeAnimations = new Set();
    this._paused = false;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this._pauseAll();
      } else {
        this._resumeAll();
      }
    });
  }

  animate(element, type, options = {}) {
    if (!element || !element.isConnected) return Promise.resolve();

    const task = () => this._executeAnimation(element, type, options);
    this.queue = this.queue.then(task);
    this.queueSize++;

    if (this.queueSize > 50) {
      console.warn('[AnimationSystem] Queue size exceeded 50');
    }

    return new Promise((resolve) => {
      this.queue = this.queue.then(() => resolve());
    });
  }

  animateSequence(animations) {
    return animations.reduce(
      (chain, step) => chain.then(() => this.animate(step.element, step.type, step.options)),
      Promise.resolve()
    );
  }

  cancelAll() {
    this.isCancelled = true;
    this.activeAnimations.forEach(({ element, type }) => {
      this._jumpToFinalState(element, type);
    });
    this.activeAnimations.clear();
    this.queueSize = 0;
    this.queue = Promise.resolve();
    this.isCancelled = false;
  }

  isAnimating() {
    return this.activeAnimations.size > 0;
  }

  _executeAnimation(element, type, options) {
    return new Promise(async (resolve) => {
      if (this.isCancelled) {
        this._jumpToFinalState(element, type);
        resolve();
        return;
      }

      const duration = (options.duration || 400) * this.speedMultiplier;
      const delay = (options.delay || 0) * this.speedMultiplier;
      const easing = options.easing || 'cubic-bezier(0.16, 1, 0.3, 1)';

      const initialState = this._getInitialState(type, options);
      Object.assign(element.style, initialState);
      element.style.display = '';

      // 确保浏览器先绘制初始状态
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

      element.style.transition = `all ${duration}ms ${easing} ${delay}ms`;

      const finalState = this._getFinalState(type);
      Object.assign(element.style, finalState);

      const record = { element, type };
      this.activeAnimations.add(record);

      const onEnd = () => {
        element.removeEventListener('transitionend', onEnd);
        element.style.transition = '';
        this.activeAnimations.delete(record);
        this.queueSize = Math.max(0, this.queueSize - 1);
        resolve();
      };

      element.addEventListener('transitionend', onEnd, { once: true });

      setTimeout(() => {
        if (this.activeAnimations.has(record)) onEnd();
      }, duration + delay + 100);
    });
  }

  _getInitialState(type, options) {
    const base = { opacity: '0' };
    switch (type) {
      case 'fadeIn': return { ...base, transform: `translateY(${options.translateY || 20}px)` };
      case 'fadeOut': return { opacity: '1' };
      case 'slideIn': return { ...base, transform: `translateX(${options.translateX || 100}%)` };
      case 'slideOut': return { opacity: '1', transform: 'translateX(0)' };
      case 'scale': return { ...base, transform: 'scale(0.95)' };
      default: return base;
    }
  }

  _getFinalState(type) {
    switch (type) {
      case 'fadeIn': return { opacity: '1', transform: 'translateY(0)' };
      case 'fadeOut': return { opacity: '0' };
      case 'slideIn': return { opacity: '1', transform: 'translateX(0)' };
      case 'slideOut': return { opacity: '0', transform: 'translateX(100%)' };
      case 'scale': return { opacity: '1', transform: 'scale(1)' };
      default: return { opacity: '1' };
    }
  }

  _jumpToFinalState(element, type) {
    element.style.transition = 'none';
    Object.assign(element.style, this._getFinalState(type));
  }

  _pauseAll() {
    this._paused = true;
    this.activeAnimations.forEach(({ element }) => {
      const computed = getComputedStyle(element);
      element.style.transition = 'none';
      element.dataset.pausedOpacity = computed.opacity;
      element.dataset.pausedTransform = computed.transform;
    });
  }

  _resumeAll() {
    this._paused = false;
    this.activeAnimations.forEach(({ element, type }) => {
      element.style.transition = '';
      Object.assign(element.style, this._getFinalState(type));
    });
  }
}
