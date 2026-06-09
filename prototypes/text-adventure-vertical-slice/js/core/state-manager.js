// VERTICAL SLICE - NOT FOR PRODUCTION
// Validation Question: 一个从零开始的玩家，能否在3分钟内体验到"我的选择塑造了故事"的核心幻想？
// Date: 2026-06-05

export class StateManager {
  constructor() {
    this.reset();
  }

  reset() {
    this.choiceHistory = [];
    this.visitedScenes = new Set();
    this.discoveredEndings = new Set();
    this.variables = {};
  }

  recordChoice(sceneId, choiceText, targetId) {
    this.choiceHistory.push({ scene: sceneId, choice: choiceText, target: targetId, timestamp: Date.now() });
  }

  recordVisit(sceneId) {
    this.visitedScenes.add(sceneId);
  }

  recordEnding(endingId) {
    this.discoveredEndings.add(endingId);
  }

  setVariable(key, value) {
    if (value === undefined) {
      delete this.variables[key];
    } else {
      this.variables[key] = value;
    }
  }

  getVariable(key) {
    return this.variables[key];
  }

  getChoiceHistory() {
    return [...this.choiceHistory];
  }

  getVisitedScenes() {
    return new Set(this.visitedScenes);
  }

  hasVisited(sceneId) {
    return this.visitedScenes.has(sceneId);
  }

  getDiscoveredEndings() {
    return new Set(this.discoveredEndings);
  }

  hasDiscoveredEnding(endingId) {
    return this.discoveredEndings.has(endingId);
  }

  getSnapshot() {
    return {
      choiceHistory: [...this.choiceHistory],
      visitedScenes: [...this.visitedScenes],
      discoveredEndings: [...this.discoveredEndings],
      variables: { ...this.variables }
    };
  }

  loadSnapshot(snapshot) {
    if (!snapshot || typeof snapshot !== 'object') return;
    this.choiceHistory = snapshot.choiceHistory || [];
    this.visitedScenes = new Set(snapshot.visitedScenes || []);
    this.discoveredEndings = new Set(snapshot.discoveredEndings || []);
    this.variables = snapshot.variables || {};
  }
}
