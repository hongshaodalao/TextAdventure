# ADR-0006: CSS架构和设计变量系统

## Status
Accepted

## Date
2026-06-04

## Engine Compatibility

| Field | Value |
|-------|-------|
| **Engine** | Custom Web (vanilla JavaScript ES2024+) |
| **Domain** | Presentation — CSS、样式 |
| **Knowledge Risk** | LOW |
| **References Consulted** | `docs/engine-reference/web/VERSION.md` |
| **Post-Cutoff APIs Used** | None |
| **Verification Required** | None |

## ADR Dependencies

| Field | Value |
|-------|-------|
| **Depends On** | ADR-0001（项目文件结构） |
| **Enables** | 叙事渲染引擎、动画系统、响应式布局的样式实现 |
| **Blocks** | 所有UI相关系统的样式 |
| **Ordering Note** | CSS架构必须在UI实现前确定 |

## Context

### Problem Statement
TextAdventure 需要一套 CSS 架构来管理样式、设计变量和响应式布局。美术圣经已定义了完整的视觉参数，需要将这些参数转化为可维护的 CSS 代码。

### Constraints
- 纯 CSS，无预处理器（Sass、Less）
- 需要支持 CSS 自定义属性（变量）
- 需要支持响应式布局
- 需要支持动画和过渡

### Requirements
- 定义 CSS 文件组织方式
- 定义设计变量系统
- 定义响应式断点实现
- 定义动画类命名规范

## Decision

**采用 CSS 自定义属性 + 分文件组织 + BEM-like 命名规范**。

### CSS 文件组织

```
src/css/
├── variables.css     # 设计变量（颜色、字号、间距等）
├── base.css          # CSS 重置和基础样式
├── layout.css        # 响应式布局（断点、容器）
├── typography.css    # 排版样式（字体、行高、段落）
├── animation.css     # 动画定义（淡入、淡出、滑动）
├── components.css    # UI 组件（按钮、对话框、提示）
└── main.css          # 主文件（@import 其他所有文件）
```

### 设计变量系统

```css
/* variables.css */
:root {
  /* ─── 色彩系统 ─── */
  --color-text: #3A3530;           /* 主文字色（深棕灰） */
  --color-background: #F5F0E8;     /* 背景色（象牙纸张） */
  --color-accent: #B8860B;         /* 强调色（暖琥珀） */
  --color-system: #6B7B8D;         /* 系统信息色（静蓝灰） */
  --color-error: #8B4513;          /* 错误色（静红棕） */

  /* ─── 排版 ─── */
  --font-primary: 'Source Han Serif SC', 'Noto Serif SC', Georgia, serif;
  --text-body: 1rem;               /* 16px */
  --text-l1: 1.75rem;              /* 28px - 游戏标题 */
  --text-l2: 1.5rem;               /* 24px - 章节标题 */
  --text-l3: 1rem;                 /* 16px - 正文 */
  --text-l4: 1rem;                 /* 16px - 对话（斜体） */
  --text-l5: 0.875rem;             /* 14px - 系统信息 */
  --text-l6: 0.75rem;              /* 12px - 脚注 */
  --leading-body: 1.8;             /* 正文行高 */
  --leading-choice: 1.6;           /* 选择按钮行高 */

  /* ─── 间距 ─── */
  --spacing-paragraph: 1.2em;      /* 段落间距 */
  --spacing-choice: 12px;          /* 选择按钮间距 */
  --spacing-scene: 32px;           /* 场景间距 */
  --spacing-chapter: 48px;         /* 章节间距 */

  /* ─── 形状语言 ─── */
  --border-whisper: 1px solid rgba(0,0,0,0.08);
  --border-present: 1px solid rgba(0,0,0,0.15);
  --border-emphasis: 1.5px solid rgba(0,0,0,0.25);
  --bg-whisper: rgba(0,0,0,0.03);
  --bg-present: rgba(0,0,0,0.06);
  --bg-emphasis: rgba(0,0,0,0.10);
  --radius-whisper: 2px;
  --radius-present: 4px;
  --radius-emphasis: 6px;

  /* ─── 动画 ─── */
  --duration-quick: 200ms;
  --duration-normal: 400ms;
  --duration-slow: 600ms;
  --duration-dramatic: 800ms;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);

  /* ─── 布局 ─── */
  --max-width: 680px;              /* 文本区域最大宽度 */
  --sidebar-width: 300px;          /* 侧边栏宽度 */
}
```

### 响应式断点

```css
/* layout.css */
/* 移动端优先 */
.story-container {
  width: 100%;
  padding: 0 16px;
  margin-top: 8vh;
  margin-bottom: 15vh;
}

/* 平板 */
@media (min-width: 600px) {
  .story-container {
    padding: 0 24px;
    margin-top: 10vh;
    margin-bottom: 20vh;
  }
}

/* 桌面 */
@media (min-width: 1024px) {
  .story-container {
    max-width: var(--max-width);
    margin-left: auto;
    margin-right: auto;
    margin-top: 15vh;
    margin-bottom: 30vh;
  }
}
```

### 动画类命名

```css
/* animation.css */
.fade-in {
  animation: fadeIn var(--duration-slow) var(--ease-out) forwards;
}

.fade-out {
  animation: fadeOut var(--duration-slow) var(--ease-out) forwards;
}

.slide-in-right {
  animation: slideInRight var(--duration-normal) var(--ease-out) forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeOut {
  from { opacity: 1; }
  to { opacity: 0; }
}

@keyframes slideInRight {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
```

### 组件样式命名（BEM-like）

```css
/* components.css */
.choice-button { }
.choice-button--default { }    /* 默认状态 */
.choice-button--hover { }      /* 悬停状态 */
.choice-button--active { }     /* 激活状态 */
.choice-button--disabled { }   /* 禁用状态 */

.toast { }
.toast--info { }
.toast--warning { }
.toast--error { }
```

---

## Alternatives Considered

### Alternative 1: CSS 预处理器（Sass/Less）

- **Description**: 使用 Sass 或 Less 编写 CSS
- **Pros**: 支持嵌套、变量、混合、函数
- **Cons**: 需要构建步骤、增加项目复杂度
- **Rejection Reason**: CSS 自定义属性已能满足需求，不需要构建步骤

### Alternative 2: CSS-in-JS

- **Description**: 在 JavaScript 中动态生成样式
- **Pros**: 样式与组件紧耦合、动态样式方便
- **Cons**: 增加运行时开销、调试困难
- **Rejection Reason**: 文字冒险的样式是静态的，不需要动态生成

### Alternative 3: 原子化 CSS（Tailwind）

- **Description**: 使用 Tailwind 的原子化类名
- **Pros**: 开发速度快、样式复用
- **Cons**: HTML 类名冗长、需要构建步骤
- **Rejection Reason**: 项目规模小，不需要原子化 CSS 的复用优势

---

## Consequences

### Positive
- CSS 自定义属性是浏览器原生，无需构建
- 分文件组织便于维护
- 设计变量集中管理，修改方便
- 响应式断点清晰

### Negative
- CSS 自定义属性在极老浏览器中不支持（目标浏览器已支持）
- 没有 CSS 预处理器的嵌套和混合功能
- 文件数量较多（7个 CSS 文件）

### Risks
- **变量命名冲突**：不同文件可能使用相同的变量名。缓解：使用一致的命名前缀（--color-、--text-、--spacing-）。
- **样式优先级混乱**：多个文件可能覆盖同一属性。缓解：使用一致的 CSS 选择器优先级，避免 !important。

---

## GDD Requirements Addressed

| GDD System | Requirement | How This ADR Addresses It |
|------------|-------------|--------------------------|
| 响应式布局.md | CSS 媒体查询（600px/1024px 断点） | 定义了响应式断点实现 |
| 响应式布局.md | 触控目标最小 48px | 在 components.css 中定义 |
| 动画系统.md | CSS transitions/animations | 定义了动画类和变量 |
| 叙事渲染引擎.md | 文字排版 | 定义了排版变量和样式 |
| 美术圣经 | 所有视觉参数 | 将美术圣经参数转化为 CSS 变量 |

---

## Performance Implications

- **CPU**: CSS 解析和渲染开销极小
- **Memory**: CSS 对象模型占用很小
- **Load Time**: 7个 CSS 文件的总大小很小（<10KB）
- **Network**: 无影响（静态文件）

---

## Migration Plan

无需迁移——这是新项目的决策。

---

## Validation Criteria

- 所有美术圣经的视觉参数都能通过 CSS 变量访问
- 响应式布局在桌面、平板、手机上正确工作
- 动画能正确触发和完成
- 组件样式符合 BEM-like 命名规范

---

## Related Decisions

- ADR-0001: 项目文件结构（此ADR依赖）
- ADR-0005: DOM渲染架构（样式控制）
- 美术圣经（视觉参数来源）
