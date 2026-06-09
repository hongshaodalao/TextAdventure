// VERTICAL SLICE - NOT FOR PRODUCTION
// Validation Question: 一个从零开始的玩家，能否在3分钟内体验到"我的选择塑造了故事"的核心幻想？
// Date: 2026-06-05

export class ChoiceSystem {
  constructor(stateManager) {
    this.state = stateManager;
    this.clickCooldown = 500;
    this._lastClick = 0;
  }

  getAvailableChoices(sceneData) {
    if (!sceneData || !sceneData.choices) return [];
    return sceneData.choices.filter(choice => {
      if (!choice.condition) return true;
      return this.evaluateCondition(choice.condition);
    });
  }

  evaluateCondition(condition) {
    try {
      // 复合条件: AND / OR
      if (condition.includes(' AND ')) {
        const parts = condition.split(' AND ');
        return parts.every(p => this.evaluateCondition(p.trim()));
      }
      if (condition.includes(' OR ')) {
        const parts = condition.split(' OR ');
        return parts.some(p => this.evaluateCondition(p.trim()));
      }

      // NOT
      if (condition.startsWith('NOT ')) {
        return !this.evaluateCondition(condition.slice(4));
      }

      // visited(sceneId)
      const visitedMatch = condition.match(/^visited\((\w+)\)$/);
      if (visitedMatch) return this.state.hasVisited(visitedMatch[1]);

      // 数值比较: variable > N
      const compareMatch = condition.match(/^(\w+)\s*(>|<|>=|<=|==|!=)\s*(\d+)$/);
      if (compareMatch) {
        const [, key, op, val] = compareMatch;
        const current = this.state.getVariable(key) || 0;
        switch (op) {
          case '>': return current > Number(val);
          case '<': return current < Number(val);
          case '>=': return current >= Number(val);
          case '<=': return current <= Number(val);
          case '==': return current === Number(val);
          case '!=': return current !== Number(val);
        }
      }

      // 字符串比较: variable == "value"
      const strMatch = condition.match(/^(\w+)\s*==\s*"(.+)"$/);
      if (strMatch) return this.state.getVariable(strMatch[1]) === strMatch[2];

      // 布尔变量: variable
      return !!this.state.getVariable(condition);
    } catch {
      return true; // 条件语法错误时视为无条件
    }
  }

  executeChoice(choice, sceneData) {
    const now = Date.now();
    if (now - this._lastClick < this.clickCooldown) return Promise.resolve();
    this._lastClick = now;

    this.state.recordChoice(sceneData.id, choice.text, choice.target);

    // 执行变量设置
    if (sceneData.variableSets) {
      for (const vs of sceneData.variableSets) {
        this.state.setVariable(vs.key, vs.value);
      }
    }

    return Promise.resolve();
  }
}
