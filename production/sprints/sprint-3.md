# Sprint 3 — 2026-06-06 to 2026-06-13

## Sprint Goal
内容扩展和体验打磨——添加更多故事、深色模式、进度指示，提升整体用户体验。

## Capacity
- Total days: 7
- Buffer (20%): 1.4 days
- Available: 5.6 days

## Tasks

### Must Have (Critical Path)

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 1-1 | AI 生成第三、四个故事 | gameplay-programmer | 1 | None | 4 个故事可完整游玩 |
| 1-2 | 深色模式 | engine-programmer | 0.5 | None | CSS 变量切换主题 |
| 1-3 | 故事进度指示 | gameplay-programmer | 0.25 | 状态管理器 ✅ | 显示当前进度百分比 |
| 1-4 | 故事元数据完善 | gameplay-programmer | 0.25 | 1-1 | 每个故事有完整元数据 |

### Should Have

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 2-1 | 动画效果增强 | engine-programmer | 0.5 | None | 场景转换动画更流畅 |
| 2-2 | 响应式优化 | ui-programmer | 0.5 | None | 移动端体验优化 |
| 2-3 | 错误处理完善 | engine-programmer | 0.25 | None | 更友好的错误提示 |

### Nice to Have

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 3-1 | 故事标签系统 | gameplay-programmer | 0.25 | 1-1 | 故事可按标签筛选 |
| 3-2 | 成就系统 | gameplay-programmer | 0.5 | 状态管理器 ✅ | 特定条件解锁成就 |
| 3-3 | 音效支持 | engine-programmer | 0.5 | None | 背景音乐和音效 |

## Carryover from Previous Sprint

| Task | Reason | New Estimate |
|------|--------|-------------|
| 深色模式 | Sprint 2 Nice to Have，未实现 | 0.5 days |
| 进度指示 | Sprint 2 Nice to Have，未实现 | 0.25 days |

## Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| AI 生成故事质量不稳定 | Medium | Medium | 人工审核和润色 |
| 深色模式对比度问题 | Low | Low | 使用 WCAG 标准验证 |

## Definition of Done

- [ ] All Must Have tasks completed
- [ ] 至少 4 个故事可游玩
- [ ] 深色模式可正常切换
- [ ] 进度指示正确显示
- [ ] QA plan exists
