# Concept Prototype Report: TextAdventure — 暗室

> **Date**: 2026-06-04
> **Prototype Path**: HTML
> **Concept File**: design/gdd/game-concept.md

---

## Hypothesis

如果用Markdown分支语法写一个带选择的故事，玩家会感觉选择有意义——通过玩家在做出重大选择前停顿思考来验证。

---

## Riskiest Assumption Tested

Markdown分支语法的设计——语法是否足够表达有意义的叙事分支，同时保持易用性。这是整个项目的地基：如果语法无法表达有深度的分支，整个概念就不成立。

---

## Approach

构建了一个单一HTML文件原型，包含：
- Markdown分支语法解析器（支持场景、选择、结局标记）
- Web渲染引擎（深色主题、文字淡入动画、选择按钮交互）
- 示例故事"暗室"（约10个场景，3-5个选择点，2个结局）

**Path chosen:** HTML
**Reason for path:** 文字冒险天然适合浏览器，无时序敏感性，双击即可打开测试。

**Shortcuts taken (intentional):**
- 硬编码所有内容（无外部文件加载）
- 无存档/读档功能
- 无过渡动画（仅淡入效果）
- 无音效
- 示例故事较短（约5分钟游戏时长）

---

## Result

**假设验证：确认** — 玩家确实感觉选择有意义。

**最佳时刻：权衡选择的时刻** — 玩家在两个选项间犹豫不决，说明选择足够重要以至于需要认真思考。这是"选择有重量感"的直接体现。

**最糟糕时刻：信息不足导致困惑** — 在某些选择点，玩家感觉缺乏足够信息来做出明智决定。这表明故事需要在选择前提供更多上下文。

**意外发现：没有特别意外的地方** — 原型行为符合预期。

---

## Metrics

| Metric | Value |
|--------|-------|
| Path used | HTML |
| Iterations to playable | 1 (one-shot) |
| Prototype duration | ~30分钟 |
| Playtesters | 1 internal |
| Feel assessment | 选择有重量感，权衡时刻是核心体验 |
| Hypothesis verdict | CONFIRMED |

---

## Recommendation: PROCEED

概念验证通过。Markdown分支语法能够有效表达有意义的叙事分支，Web渲染引擎提供了舒适的阅读体验，玩家在选择时确实感受到了重量感。虽然存在"信息不足导致困惑"的问题，但这是故事设计层面的问题，不是引擎或语法的问题——通过在选择前提供更多上下文可以解决。

---

## If Proceeding

**Core tuning values discovered:**
- 选择前需要足够的上下文信息，否则玩家会感到困惑
- 权衡时刻是核心体验，需要保留和强化
- 2-3个选项是最优数量，太多会分散注意力

**Assumptions confirmed:**
- Markdown分支语法可以有效表达叙事分支
- Web渲染提供了足够的阅读舒适度
- 选择驱动的叙事能创造沉浸感

**Assumptions disproved:**
- 无重大假设被推翻

**Emergent mechanics:**
- 选择回顾功能（结局时展示玩家的所有选择）是有效的反馈机制
- 场景标题显示有助于玩家定位自己在故事中的位置

> Note: HTML路径验证了概念可行性。如果需要验证更精细的阅读体验（如打字机效果、更复杂的动画），可以考虑后续的Engine路径原型。

**Next steps:**
1. `/design-review design/gdd/game-concept.md`
2. `/gate-check`
3. `/map-systems`
4. `/design-system [story-parser]` — 将Markdown分支语法正式化为GDD

---

## Lessons Learned

- **What assumptions were broken by actually building this?**
  没有重大假设被推翻。Markdown分支语法的设计思路是可行的。

- **What surprised us that didn't show up in the brainstorm?**
  "信息不足导致困惑"这个问题在概念阶段没有被充分考虑。需要在GDD中明确"选择前上下文"的设计规范。

- **What would we test differently next time?**
  会准备更长的故事（15-30分钟）来测试更复杂的分支结构和状态追踪。

---

> *Prototype code location: `prototypes/textadventure-concept/`*
> *This code is throwaway. Never refactor into production.*
