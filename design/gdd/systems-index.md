# Systems Index: TextAdventure — AI故事互动小说引擎

> **Status**: Draft
> **Created**: 2026-06-04
> **Last Updated**: 2026-06-04
> **Source Concept**: design/gdd/game-concept.md

---

## Overview

TextAdventure 是一个Web端文字冒险引擎，核心循环是：加载故事 → 渲染文字 → 玩家选择 → 分支推进 → 到达结局。游戏需要14个系统来支撑这个循环，从底层的文件加载和动画系统，到上层的UI框架和无障碍支持。MVP阶段需要9个系统来验证核心假设："玩家会感觉选择有意义。"

---

## Systems Enumeration

| # | System Name | Category | Priority | Status | Design Doc | Depends On |
|---|-------------|----------|----------|--------|------------|------------|
| 1 | 故事加载器 | Core | MVP | Designed | [design/gdd/story-loader.md](story-loader.md) | — |
| 2 | Markdown分支解析器 | Core | MVP | Designed | [design/gdd/markdown-parser.md](markdown-parser.md) | 故事加载器 |
| 3 | 叙事渲染引擎 | Core | MVP | Designed | [design/gdd/narrative-renderer.md](narrative-renderer.md) | Markdown分支解析器, 动画系统, 响应式布局 |
| 4 | 选择与分支系统 | Core | MVP | Designed | [design/gdd/choice-system.md](choice-system.md) | Markdown分支解析器, 状态管理器 |
| 5 | 状态管理器 | Core | MVP | Designed | [design/gdd/state-manager.md](state-manager.md) | — |
| 6 | 存档系统 | Persistence | MVP | Designed | [design/gdd/save-system.md](save-system.md) | 状态管理器 |
| 7 | 动画系统 | Presentation | MVP | Designed | [design/gdd/animation-system.md](animation-system.md) | — |
| 8 | 响应式布局 | Infrastructure | MVP | Designed | [design/gdd/responsive-layout.md](responsive-layout.md) | — |
| 9 | 错误处理 | Infrastructure | MVP | Designed | [design/gdd/error-handling.md](error-handling.md) | — |
| 10 | UI框架 | Presentation | Vertical Slice | Not Started | — | 动画系统, 响应式布局 |
| 11 | 统计追踪器 | Meta | Alpha | Not Started | — | 状态管理器 |
| 12 | 设置系统 | Persistence | Alpha | Not Started | — | — |
| 13 | 故事选择界面 | UI | Alpha | Not Started | — | UI框架, 故事加载器 |
| 14 | 无障碍支持 | Infrastructure | Full Vision | Not Started | — | UI框架, 响应式布局 |

---

## Categories

| Category | Description | Systems |
|----------|-------------|---------|
| **Core** | 核心引擎——故事解析、渲染、选择、状态 | 故事加载器, Markdown分支解析器, 叙事渲染引擎, 选择与分支系统, 状态管理器 |
| **Persistence** | 数据持久化——存档和设置 | 存档系统, 设置系统 |
| **Presentation** | 表现层——动画和UI框架 | 动画系统, UI框架 |
| **Infrastructure** | 基础设施——布局、错误处理、无障碍 | 响应式布局, 错误处理, 无障碍支持 |
| **UI** | 玩家界面——故事选择 | 故事选择界面 |
| **Meta** | 元系统——统计追踪 | 统计追踪器 |

---

## Priority Tiers

| Tier | Definition | Systems | Count |
|------|------------|---------|-------|
| **MVP** | 核心循环必需——没有这些，无法测试"是否有趣" | 故事加载器, Markdown分支解析器, 叙事渲染引擎, 选择与分支系统, 状态管理器, 存档系统, 动画系统, 响应式布局, 错误处理 | 9 |
| **Vertical Slice** | 完整体验必需——一个故事的完整游玩流程 | UI框架 | 1 |
| **Alpha** | 多故事管理——扩展到多个故事 | 统计追踪器, 设置系统, 故事选择界面 | 3 |
| **Full Vision** | 锦上添花——无障碍和高级功能 | 无障碍支持 | 1 |

---

## Dependency Map

### Foundation Layer (无依赖)

1. **故事加载器** — 使用 Fetch API 加载 Markdown 文件，是所有内容的入口
2. **状态管理器** — 追踪玩家选择历史，是存档和统计的基础
3. **动画系统** — CSS/JS 动画，美术圣经已定义能量层级参数
4. **响应式布局** — CSS 媒体查询，Web 平台必需
5. **错误处理** — 解析/加载失败的优雅降级
6. **设置系统** — 用户偏好管理

### Core Layer (依赖 Foundation)

1. **Markdown分支解析器** — 依赖：故事加载器（需要先加载内容）
2. **存档系统** — 依赖：状态管理器（需要序列化/反序列化状态）

### Feature Layer (依赖 Core)

1. **叙事渲染引擎** — 依赖：Markdown分支解析器, 动画系统, 响应式布局
2. **选择与分支系统** — 依赖：Markdown分支解析器, 状态管理器

### Presentation Layer (依赖 Feature)

1. **UI框架** — 依赖：动画系统, 响应式布局
2. **统计追踪器** — 依赖：状态管理器
3. **无障碍支持** — 依赖：UI框架, 响应式布局

### Meta Layer (依赖 Presentation)

1. **故事选择界面** — 依赖：UI框架, 故事加载器

---

## Recommended Design Order

| Order | System | Priority | Layer | Est. Effort |
|-------|--------|----------|-------|-------------|
| 1 | 故事加载器 | MVP | Foundation | S |
| 2 | 状态管理器 | MVP | Foundation | S |
| 3 | 动画系统 | MVP | Foundation | S |
| 4 | 响应式布局 | MVP | Foundation | S |
| 5 | 错误处理 | MVP | Foundation | S |
| 6 | Markdown分支解析器 | MVP | Core | M |
| 7 | 存档系统 | MVP | Core | S |
| 8 | 叙事渲染引擎 | MVP | Feature | M |
| 9 | 选择与分支系统 | MVP | Feature | M |
| 10 | UI框架 | VS | Presentation | M |
| 11 | 设置系统 | Alpha | Foundation | S |
| 12 | 统计追踪器 | Alpha | Presentation | S |
| 13 | 故事选择界面 | Alpha | Meta | S |
| 14 | 无障碍支持 | Full Vision | Infrastructure | M |

**设计顺序说明**：
- Foundation 层系统可以并行设计（无相互依赖）
- Core 层系统依赖 Foundation，需在其后设计
- Feature 层系统（叙事渲染引擎、选择与分支系统）是核心循环的关键，需在 Core 之后立即设计
- MVP 的 9 个系统应全部在 Vertical Slice 之前完成设计

---

## Circular Dependencies

**无循环依赖。** 所有依赖关系都是单向的。

---

## High-Risk Systems

| System | Risk Type | Risk Description | Mitigation |
|--------|-----------|-----------------|------------|
| Markdown分支解析器 | Design | 分支语法设计——需要足够表达力又不能太复杂 | 已通过原型验证基本可行性，需进一步设计条件分支语法 |
| 叙事渲染引擎 | Technical | 能量层级和动画系统的实现复杂度 | 美术圣经已定义完整参数，需验证CSS实现 |
| 选择与分支系统 | Design | 条件分支和变量系统的设计 | 原型已验证基本选择流程，需设计高级条件逻辑 |

---

## Progress Tracker

| Metric | Count |
|--------|-------|
| Total systems identified | 14 |
| Design docs started | 9 |
| Design docs reviewed | 0 |
| Design docs approved | 0 |
| MVP systems designed | 9/9 |
| Vertical Slice systems designed | 0/1 |

---

## Next Steps

- [ ] Review and approve this systems enumeration
- [ ] Design MVP-tier systems first (use `/design-system [system-name]`)
- [ ] Run `/design-review` on each completed GDD
- [ ] Run `/gate-check pre-production` when MVP systems are designed
- [ ] Validate the highest-risk systems with `/vertical-slice` before committing to Production
