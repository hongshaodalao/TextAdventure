# Sprint 2 — 2026-06-06 to 2026-06-13

## Sprint Goal
扩展内容和 UI——添加更多故事、主菜单、故事选择界面，使引擎支持多故事管理。

## Capacity
- Total days: 7
- Buffer (20%): 1.4 days
- Available: 5.6 days

## Tasks

### Must Have (Critical Path)

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 1-1 | 主菜单界面 | ui-programmer | 1 | None | 显示游戏标题、开始按钮、读档按钮 |
| 1-2 | 故事选择界面 | ui-programmer | 1 | 1-1, 故事加载器 ✅ | 显示可用故事列表，点击加载故事 |
| 1-3 | AI 生成第二个故事 | gameplay-programmer | 0.5 | Markdown解析器 ✅ | 新故事可在引擎中完整游玩 |
| 1-4 | 多故事端到端测试 | qa-tester | 0.5 | 1-2, 1-3 | 切换故事、存档隔离 |

### Should Have

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 2-1 | 设置系统 UI | ui-programmer | 0.5 | None | 动画速度、字体大小设置 |
| 2-2 | 结局统计面板 | ui-programmer | 0.5 | 状态管理器 ✅ | 显示已发现结局数 |
| 2-3 | 故事元数据显示 | gameplay-programmer | 0.25 | 1-2 | 显示标题、作者、预计时间 |

### Nice to Have

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 3-1 | 键盘快捷键 | engine-programmer | 0.25 | None | 数字键选择、空格继续 |
| 3-2 | 深色模式 | ui-programmer | 0.25 | None | CSS 变量切换主题 |
| 3-3 | 故事进度指示 | gameplay-programmer | 0.25 | 状态管理器 ✅ | 显示当前进度百分比 |

## Carryover from Previous Sprint

| Task | Reason | New Estimate |
|------|--------|-------------|
| 主菜单 UX 规范 | Sprint 1 Nice to Have，未实现 | 0.5 days |

## Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| AI 生成故事质量不稳定 | Medium | Medium | 人工审核和润色 |
| 多故事存档隔离 | Low | Low | 存档已按 storyId 隔离 |

## Definition of Done

- [ ] All Must Have tasks completed
- [ ] 至少 2 个故事可游玩
- [ ] 主菜单可正常导航
- [ ] 故事选择界面可加载不同故事
- [ ] 120+ tests passing
- [ ] QA plan exists
