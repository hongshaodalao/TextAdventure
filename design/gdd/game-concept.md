# Game Concept: TextAdventure — AI故事互动小说引擎

*Created: 2026-06-04*
*Status: Draft*

---

## Elevator Pitch

> 这是一个**AI驱动的互动小说引擎**——用AI生成故事，然后自动转化为Web端可玩的文字冒险游戏。玩家通过做选择来推进叙事，每次选择都有可见的后果，每次重玩都能发现新的故事分支。

---

## Core Identity

| Aspect | Detail |
| ---- | ---- |
| **Genre** | 互动小说 / 文字冒险 (Interactive Fiction / Text Adventure) |
| **Platform** | Web / 浏览器 |
| **Target Audience** | 叙事爱好者、互动小说玩家、独立游戏社区 |
| **Player Count** | 单人 (Single-player) |
| **Session Length** | 15-30分钟（单个故事）|
| **Monetization** | 待定（可考虑免费+付费故事包）|
| **Estimated Scope** | 小型（2-3周，独立开发者）|
| **Comparable Titles** | Twine, Choice of Games, 生命线 (Lifeline), 80天 (80 Days) |

---

## Core Fantasy

你是一个故事的参与者，而非旁观者。每一个选择都塑造着叙事的走向，每一个分支都通向不同的命运。你不是在"读"故事——你是在"活"故事。

这个幻想的独特之处在于：故事由AI生成，意味着每次体验都可能不同。你无法预测下一步会发生什么，因为故事本身是新鲜的。

---

## Unique Hook

> **像 Twine 一样玩，AND ALSO 像 AI 一样写——故事由人工智能生成，你来做出选择。**

这个hook通过了"and also"测试：传统互动小说需要人工编写整个分支树（耗时数月），而TextAdventure通过AI生成故事内容，将创作周期从数月缩短到数分钟，同时保持叙事质量。

---

## Player Experience Analysis (MDA Framework)

### Target Aesthetics (What the player FEELS)

| Aesthetic | Priority | How We Deliver It |
| ---- | ---- | ---- |
| **Sensation** (感官愉悦) | N/A | 纯文字媒介，不依赖视觉/听觉刺激 |
| **Fantasy** (角色扮演) | 2 | 玩家通过选择代入角色身份 |
| **Narrative** (叙事戏剧) | **1** | 核心体验——引人入胜的故事弧线 |
| **Challenge** (挑战精通) | N/A | 不设解谜或技能挑战 |
| **Fellowship** (社交连接) | N/A | 单人体验 |
| **Discovery** (探索发现) | **2** | 分支路径、隐藏结局、不同选择的后果 |
| **Expression** (自我表达) | 3 | 通过选择表达个人价值观和决策风格 |
| **Submission** (放松沉浸) | 3 | 低压力的阅读体验，按自己的节奏推进 |

### Key Dynamics (Emergent player behaviors)

- **重玩探索**：玩家通关后会想"如果当时选了另一边会怎样"，驱动重玩
- **选择权衡**：玩家在重大选择前会认真思考，因为知道选择有后果
- **故事分享**：玩家会分享自己经历的故事结局，引发讨论

### Core Mechanics (Systems we build)

1. **Markdown分支解析器** — 解析带选择语法的Markdown故事文件
2. **叙事渲染引擎** — 将故事文本以舒适的排版呈现，支持过渡动画
3. **选择与分支系统** — 处理玩家选择，导航到正确的分支路径
4. **状态管理器** — 追踪玩家的选择历史，支持条件分支和变量
5. **存档系统** — 本地存储游戏进度，支持多存档位

---

## Player Motivation Profile

### Primary Psychological Needs Served

| Need | How This Game Satisfies It | Strength |
| ---- | ---- | ---- |
| **Autonomy** (自主性) | 每个选择都影响叙事走向，玩家感觉掌控故事 | **Core** |
| **Competence** (胜任感) | 通过理解故事逻辑获得"看透"的满足感 | Supporting |
| **Relatedness** (关联性) | 与故事角色产生情感连接 | **Core** |

### Player Type Appeal (Bartle Taxonomy)

- [x] **Achievers** (成就者) — 追求"完美通关"，解锁所有结局，收集所有分支路径
- [x] **Explorers** (探索者) — 发现隐藏内容、不同结局、故事中的秘密
- [ ] **Socializers** (社交者) — 单人体验，社交需求有限
- [ ] **Killers/Competitors** (竞争者) — 不适用

### Flow State Design

- **Onboarding curve**：第一个故事从简单选择开始，逐步引入更复杂的分支
- **Difficulty scaling**：通过故事复杂度递增（更多分支点、更长的叙事弧线）
- **Feedback clarity**：选择后立即看到叙事变化，结局时展示关键选择的回顾
- **Recovery from failure**：没有"失败"状态——每个结局都是有效的故事体验

---

## Core Loop

### Moment-to-Moment (30 seconds)
玩家阅读一段故事文字 → 看到2-3个选择选项 → 在心里权衡每个选项的可能后果 → 做出选择 → 下一段文字以舒适的过渡出现，展示选择的即时影响。

这个循环的核心满足感来自**选择的重量感**——玩家需要感觉每个决定都有意义。

### Short-Term (5-15 minutes)
玩家推进一个完整的场景（scene），经历3-5个选择点。每个场景有明确的起承转合，在场景结尾看到自己选择的初步后果。"再看一个场景"的心理驱动持续前进。

### Session-Level (30-120 minutes)
玩家完成一个完整的故事或章节，到达一个结局。会话结束时展示：关键选择回顾、已解锁的结局统计、"还有X个结局未发现"的提示。悬念和好奇心驱动下次重玩。

### Long-Term Progression
玩家体验不同的故事（通过AI流水线生成），发现不同故事之间的主题呼应，掌握"读懂选择背后含义"的技巧。长期目标是解锁所有故事的所有结局。

### Retention Hooks
- **Curiosity**：未发现的分支路径、"如果当时选了另一边"的好奇心
- **Investment**：已解锁的结局进度、对故事角色的情感投入
- **Mastery**：理解叙事结构、预测选择后果的能力增长

---

## Game Pillars

### Pillar 1: 有意义的选择 (Meaningful Choices)
每个选择都有可见的后果，玩家感觉自己的决定很重要。

*Design test*：当我们争论要不要加一个选择时，如果它不影响任何后续叙事，就不要加。

### Pillar 2: 叙事清晰 (Narrative Clarity)
玩家始终理解故事在讲什么、自己处于什么位置、为什么要做这个选择。

*Design test*：如果玩家困惑"我为什么要选这个"，说明叙事不够清晰。

### Pillar 3: 阅读愉悦 (Reading Pleasure)
文字本身要有质量，阅读体验要舒适（字体、排版、节奏）。

*Design test*：如果一段文字删掉后不影响玩家体验，说明它不够好。

### Pillar 4: 可重玩性 (Replayability)
玩家有动力体验不同的选择路径，发现隐藏内容。

*Design test*：如果玩家通关后不想重玩，说明分支设计失败了。

### Anti-Pillars (What This Game Is NOT)

- **NOT 解谜游戏**：不设文字谜题或逻辑挑战——会分散对叙事的注意力
- **NOT 动作游戏**：不追求紧张刺激的节奏——会破坏阅读沉浸感
- **NOT 开放世界**：不追求无限制的探索自由——会稀释叙事焦点

---

## Inspiration and References

| Reference | What We Take From It | What We Do Differently | Why It Matters |
| ---- | ---- | ---- | ---- |
| Twine | 分支叙事结构、Web端呈现 | 用AI生成内容而非人工编写 | 验证AI生成互动小说的可行性 |
| Choice of Games | 选择驱动的叙事设计、重玩价值 | 更轻量的引擎，更快的内容生产 | 验证市场对互动小说的需求 |
| 生命线 (Lifeline) | 实时叙事、情感连接 | Web端而非移动端，AI生成而非固定脚本 | 验证文字冒险的情感吸引力 |

**Non-game inspirations**：
- 黑镜：潘达斯奈基 (Black Mirror: Bandersnatch) — 互动叙事的影视参考
- 选择你自己的冒险 (Choose Your Own Adventure) 系列书籍 — 分支叙事的文学源头

---

## Target Player Profile

| Attribute | Detail |
| ---- | ---- |
| **Age range** | 18-35 |
| **Gaming experience** | 休闲到中核 (Casual to Mid-core) |
| **Time availability** | 15-30分钟的碎片时间，或周末的较长会话 |
| **Platform preference** | Web/浏览器——低门槛，无需下载 |
| **Current games they play** | Twine游戏、Choice of Games系列、独立叙事游戏 |
| **What they're looking for** | 引人入胜的故事体验，有意义的选择，低压力的娱乐 |
| **What would turn them away** | 文字质量差、选择没有后果、界面不友好 |

---

## Technical Considerations

| Consideration | Assessment |
| ---- | ---- |
| **Recommended Engine** | 自定义Web方案（HTML/CSS/JavaScript）— 文字冒险天然适合Web，无需游戏引擎开销 |
| **Key Technical Challenges** | Markdown分支语法设计、分支状态管理、跨浏览器兼容性 |
| **Art Style** | 极简主义——以文字排版为主，辅以微妙的UI动画 |
| **Art Pipeline Complexity** | 极低——主要是CSS样式和字体选择 |
| **Audio Needs** | 极低——可选的环境音效，但非MVP必需 |
| **Networking** | 无——纯客户端体验 |
| **Content Volume** | MVP：1个示例故事（15-30分钟），后续通过AI流水线扩展 |
| **Procedural Systems** | 故事内容由AI生成（oh-story-claudecode），引擎负责解析和呈现 |

---

## Risks and Open Questions

### Design Risks
- **分支收敛风险**：如果玩家感觉不同选择导致的结局差异不够大，会削弱"选择有后果"的核心承诺
- **AI生成质量风险**：AI生成的故事可能不如人工编写的精致，影响叙事体验

### Technical Risks
- **Markdown分支语法**：需要设计足够表达力来支持复杂叙事，又不能太复杂以至于难以解析
- **状态管理复杂度**：随着分支增多，追踪玩家选择历史和条件分支的复杂度会快速增长

### Market Risks
- **受众规模**：文字冒险/互动小说是相对小众的市场
- **竞争**：Twine等成熟工具已有稳固的社区

### Scope Risks
- **引擎开发时间**：自定义Web引擎的开发可能超出预期
- **故事内容质量**：AI生成的故事可能需要大量人工编辑才能达到可玩标准

### Open Questions
- **Markdown分支语法应该多复杂？** — 需要原型验证，找到表达力和易解析性的平衡点
- **AI生成的故事质量是否足够？** — 需要用oh-story-claudecode生成几个样本故事来评估
- **目标用户是否接受AI生成的内容？** — 需要用户调研或小规模测试

---

## MVP Definition

**Core hypothesis**：玩家愿意在Web端玩AI生成的互动小说，并且选择驱动的分支叙事能创造足够的沉浸感和重玩动力。

**Required for MVP**：
1. Markdown分支解析器——能解析带选择语法的故事文件
2. Web叙事渲染引擎——舒适的阅读界面，流畅的选择交互
3. 选择与分支系统——处理玩家选择，导航到正确的故事分支
4. 一个完整的示例故事——验证引擎功能和玩家体验
5. 本地存档——保存/加载游戏进度

**Explicitly NOT in MVP** (defer to later):
- 多故事管理/故事商店
- 故事编辑器/可视化工具
- 音效和背景音乐
- 分享功能（分享结局到社交媒体）
- 统计面板（全局选择统计）

### Scope Tiers (if budget/time shrinks)

| Tier | Content | Features | Timeline |
| ---- | ---- | ---- | ---- |
| **MVP** | 1个示例故事 | 引擎核心 + 基础UI + 存档 | 2-3周 |
| **Vertical Slice** | 2-3个故事 | 引擎 + 过渡动画 + 选择回顾 | 3-4周 |
| **Alpha** | 3-5个故事 | 引擎 + 故事选择界面 + 结局统计 | 4-5周 |
| **Full Vision** | 多个故事 + 故事编辑器 | 全功能 + 分享 + 音效 | 6-8周 |

---

## Visual Identity Anchor

**Selected Direction**: 极简文字美学 (Minimalist Typography)

**One-line visual rule**: 文字就是一切——排版、字体、间距和微妙的动画创造沉浸感，不需要插图。

**Supporting visual principles**:
1. **排版即设计** — 字体选择、行高、段落间距是主要的视觉元素
2. **留白即呼吸** — 充足的空白让文字有呼吸空间，不压迫阅读
3. **动画即反馈** — 淡入淡出、滑动等微妙动画强化选择的重量感

**Color philosophy**: 以高对比度的文字为主（深色背景+浅色文字，或浅色背景+深色文字），用单一强调色标识选择按钮和交互元素。

---

## Next Steps

- [ ] 填写 CLAUDE.md 技术栈（运行 `/setup-engine` 配置自定义Web方案）
- [ ] 创建视觉风格规范（运行 `/art-bible`）
- [ ] 验证概念文档完整性（运行 `/design-review design/gdd/game-concept.md`）
- [ ] 用原型验证核心机制（运行 `/prototype`）
- [ ] 拆解概念为系统（运行 `/map-systems`）
- [ ] 为每个系统编写GDD（运行 `/design-system`）
- [ ] 设计技术架构（运行 `/create-architecture`）
- [ ] 记录关键架构决策（运行 `/architecture-decision (×N)`）
- [ ] 验证架构覆盖率（运行 `/architecture-review`）
- [ ] 验证是否准备好进入制作阶段（运行 `/gate-check`）
