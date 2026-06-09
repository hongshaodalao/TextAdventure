# Sprint 6 — 2026-06-07 to 2026-06-14

## Sprint Goal
内容扩展和完善——添加更多故事、最近游玩记录、评分系统，完善用户体验。

## Capacity
- Total days: 7
- Buffer (20%): 1.4 days
- Available: 5.6 days

## Tasks

### Must Have (Critical Path)

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 1-1 | 最近游玩记录 | ui-programmer | 0.25 | None | 显示最近游玩的故事 |
| 1-2 | 故事评分系统 | ui-programmer | 0.25 | None | 可对故事评分 |
| 1-3 | AI 生成更多故事 | gameplay-programmer | 1 | None | 8+ 个故事可游玩 |

### Should Have

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 2-1 | 故事编辑器基础 | tools-programmer | 1 | None | 可在浏览器中编辑故事 |
| 2-2 | 故事分享功能 | ui-programmer | 0.5 | None | 可分享故事链接 |
| 2-3 | 性能优化 | engine-programmer | 0.5 | None | 加载速度优化 |

### Nice to Have

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 3-1 | 多语言支持 | localization-lead | 1 | None | 支持中英文 |
| 3-2 | 离线支持 | engine-programmer | 0.5 | None | Service Worker 缓存 |
| 3-3 | 故事导入/导出 | tools-programmer | 0.5 | None | 可导入/导出故事文件 |

## Carryover from Previous Sprint

| Task | Reason | New Estimate |
|------|--------|-------------|
| 最近游玩记录 | Sprint 5 Should Have，未实现 | 0.25 days |
| 故事评分系统 | Sprint 5 Should Have，未实现 | 0.25 days |
| AI 生成更多故事 | Sprint 5 Should Have，未实现 | 1 day |

## Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| 故事编辑器复杂度 | High | Medium | 保持简单，只支持基本编辑 |
| 多语言支持工作量 | Medium | Medium | 先支持中英文，其他语言后续添加 |

## Definition of Done

- [ ] All Must Have tasks completed
- [ ] 最近游玩记录正常显示
- [ ] 评分系统正常工作
- [ ] 至少 8 个故事可游玩
- [ ] QA plan exists
