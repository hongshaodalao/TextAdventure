# ADR-0001: 项目文件结构和模块加载策略

## Status
Accepted

## Date
2026-06-04

## Engine Compatibility

| Field | Value |
|-------|-------|
| **Engine** | Custom Web (vanilla JavaScript ES2024+) |
| **Domain** | Core — 项目结构、模块加载 |
| **Knowledge Risk** | LOW — vanilla JS 和 Web APIs 在 LLM 训练数据范围内 |
| **References Consulted** | `docs/engine-reference/web/VERSION.md` |
| **Post-Cutoff APIs Used** | None |
| **Verification Required** | None |

## ADR Dependencies

| Field | Value |
|-------|-------|
| **Depends On** | None（这是第一个ADR） |
| **Enables** | ADR-0002（错误处理全局策略）、ADR-0003（Markdown分支语法）、ADR-0004（存档数据格式）、ADR-0005（DOM渲染架构）、ADR-0006（CSS架构） |
| **Blocks** | 所有MVP系统的实现 |
| **Ordering Note** | 这是基础ADR，所有其他ADR依赖于此 |

## Context

### Problem Statement
TextAdventure 项目需要一个清晰的文件结构和模块加载策略。9个MVP系统模块需要正确组织在文件系统中，并能互相引用。项目使用 vanilla JavaScript（无框架），目标平台是现代浏览器。

### Constraints
- 不引入构建工具（Vite、webpack等）— 保持零依赖
- 浏览器原生 ES 模块支持（Chrome 120+, Firefox 120+, Safari 17+, Edge 120+）
- 文件结构需要支持未来的扩展（更多故事、更多系统）
- 开发体验要好——修改代码后能快速看到效果

### Requirements
- 9个系统模块必须能正确导入/导出
- HTML 入口点必须能加载所有模块
- 文件命名必须遵循 kebab-case 规范（来自 technical-preferences.md）
- 静态资源（故事文件、CSS）必须能被正确加载

## Decision

**采用原生 ES 模块 + 静态文件方案**。不使用任何构建工具或打包器。

### 文件结构

```
src/
├── index.html                    # 主入口点
├── css/
│   ├── variables.css             # CSS 自定义属性（设计变量）
│   ├── base.css                  # 重置和基础样式
│   ├── layout.css                # 响应式布局
│   ├── typography.css            # 排版样式
│   ├── animation.css             # 动画定义
│   ├── components.css            # UI 组件样式
│   └── main.css                  # 主样式文件（@import 其他）
├── js/
│   ├── app.js                    # 应用入口（初始化所有系统）
│   ├── core/
│   │   ├── story-loader.js       # 故事加载器
│   │   ├── markdown-parser.js    # Markdown分支解析器
│   │   ├── state-manager.js      # 状态管理器
│   │   └── save-system.js        # 存档系统
│   ├── feature/
│   │   └── choice-system.js      # 选择与分支系统
│   ├── presentation/
│   │   ├── narrative-renderer.js # 叙事渲染引擎
│   │   ├── animation-system.js   # 动画系统
│   │   └── responsive-layout.js  # 响应式布局
│   ├── infrastructure/
│   │   └── error-handler.js      # 错误处理
│   └── utils/
│       └── constants.js          # 全局常量
└── stories/
    └── dark-room.md              # 示例故事文件
```

### 模块加载策略

**入口点**：`index.html` 使用 `<script type="module" src="js/app.js">` 加载应用。

**模块导入**：使用相对路径的 ES 模块导入：
```javascript
// js/app.js
import { StoryLoader } from './core/story-loader.js';
import { MarkdownParser } from './core/markdown-parser.js';
import { StateManager } from './core/state-manager.js';
// ...
```

**导出模式**：每个模块导出一个类或一组函数：
```javascript
// js/core/story-loader.js
export class StoryLoader {
  async loadStory(storyId) { /* ... */ }
  async listStories() { /* ... */ }
}
```

**CSS 加载**：使用 `<link rel="stylesheet" href="css/main.css">`，`main.css` 使用 `@import` 引入其他 CSS 文件。

**故事文件加载**：使用 `fetch()` 从 `stories/` 目录加载 `.md` 文件。

### 初始化顺序

```javascript
// js/app.js
import { ErrorHandler } from './infrastructure/error-handler.js';
import { StateManager } from './core/state-manager.js';
import { ResponsiveLayout } from './presentation/responsive-layout.js';
import { AnimationSystem } from './presentation/animation-system.js';
import { StoryLoader } from './core/story-loader.js';
import { MarkdownParser } from './core/markdown-parser.js';
import { NarrativeRenderer } from './presentation/narrative-renderer.js';
import { ChoiceSystem } from './feature/choice-system.js';
import { SaveSystem } from './core/save-system.js';

async function init() {
  // 1. 错误处理 — 最先初始化
  const errorHandler = new ErrorHandler();

  // 2. 状态管理器
  const stateManager = new StateManager();

  // 3. 响应式布局
  const responsiveLayout = new ResponsiveLayout();

  // 4. 动画系统
  const animationSystem = new AnimationSystem();

  // 5. 故事加载器
  const storyLoader = new StoryLoader();

  // 6. Markdown分支解析器
  const parser = new MarkdownParser();

  // 7. 叙事渲染引擎
  const renderer = new NarrativeRenderer(animationSystem, responsiveLayout);

  // 8. 选择与分支系统
  const choiceSystem = new ChoiceSystem(stateManager);

  // 9. 存档系统
  const saveSystem = new SaveSystem(stateManager);

  // 加载并渲染故事
  const story = await storyLoader.loadStory('dark-room');
  const storyData = parser.parse(story.raw);
  await renderer.renderScene(storyData.scenes[storyData.rootSceneId]);
}

init().catch(err => {
  console.error('Fatal initialization error:', err);
});
```

---

## Alternatives Considered

### Alternative 1: Vite 开发服务器 + 原生ES模块

- **Description**: 开发时使用 Vite 提供热重载和模块解析，生产时打包为静态文件
- **Pros**: 开发体验好（热重载）、自动 CSS 处理、TypeScript 支持
- **Cons**: 引入了构建工具依赖、增加了项目复杂度、需要 Node.js 环境
- **Rejection Reason**: 项目规模小（9个模块），原生 ES 模块已足够。引入构建工具增加的复杂度不值得。

### Alternative 2: 打包工具（esbuild/webpack）

- **Description**: 开发和生产都使用打包工具，将所有模块打包为单个或少量文件
- **Pros**: 减少 HTTP 请求、支持代码分割、兼容性更好
- **Cons**: 需要构建步骤、增加项目复杂度、调试不如原生模块直观
- **Rejection Reason**: 文字冒险游戏的模块数量少（9个），原生加载性能已足够。打包工具的收益不明显。

---

## Consequences

### Positive
- 零依赖——不需要 npm install、不需要构建步骤
- 开发简单——修改文件后刷新浏览器即可看到效果
- 调试直观——浏览器开发者工具直接显示源文件
- 部署简单——直接将文件复制到任何静态文件服务器

### Negative
- 没有热重载——修改后需要手动刷新浏览器
- 没有 TypeScript 支持——如果后续需要，需要引入构建工具
- 没有代码分割——所有模块在首次加载时全部加载（对小项目影响不大）

### Risks
- **模块路径错误**：如果文件移动，导入路径需要手动更新。缓解：使用一致的目录结构，避免深层嵌套。
- **浏览器兼容性**：极老的浏览器不支持 ES 模块。缓解：目标浏览器（Chrome 120+）已完全支持。

---

## GDD Requirements Addressed

| GDD System | Requirement | How This ADR Addresses It |
|------------|-------------|--------------------------|
| 所有系统 | 模块组织和导入 | 定义了 src/ 目录结构和 ES 模块导入策略 |
| 故事加载器 | Fetch API 加载 .md 文件 | stories/ 目录结构和 fetch() 路径 |
| 响应式布局 | CSS 媒体查询 | css/ 目录结构和 CSS 文件组织 |

---

## Performance Implications

- **CPU**: 无额外开销——原生 ES 模块由浏览器引擎处理
- **Memory**: 无额外开销——没有运行时框架
- **Load Time**: 9个 JS 文件 + 7个 CSS 文件 = 16个 HTTP 请求。对现代浏览器影响极小。
- **Network**: 无——纯静态文件

---

## Migration Plan

无需迁移——这是新项目的第一个决策。

---

## Validation Criteria

- 所有9个系统模块能正确导入/导出
- `index.html` 能成功加载 `app.js` 并初始化所有系统
- 故事文件能通过 `fetch()` 正确加载
- CSS 样式能正确应用
- 在 Chrome、Firefox、Safari、Edge 最新版本中正常运行

---

## Related Decisions

- ADR-0002: 错误处理全局策略（依赖此ADR）
- ADR-0003: Markdown分支语法完整规范（依赖此ADR）
- ADR-0004: 存档数据格式和版本迁移策略（依赖此ADR）
- ADR-0005: DOM渲染架构和组件通信模式（依赖此ADR）
- ADR-0006: CSS架构和设计变量系统（依赖此ADR）
