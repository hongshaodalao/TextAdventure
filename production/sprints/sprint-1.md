# Sprint 1 — 2026-06-05 to 2026-06-12

## Sprint Goal
完成 MVP 全部 9 个系统的实现和集成，使文字冒险引擎可端到端运行。

## Capacity
- Total days: 7
- Buffer (20%): 1.4 days
- Available: 5.6 days

## Tasks

### Must Have (Critical Path)

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 1-1 | 条件评估 (choice-system) | gameplay-programmer | 0.5 | 状态管理器 ✅, Markdown解析器 ✅ | 条件过滤、逻辑运算、visited() 检查 |
| 1-2 | 选择执行 (choice-system) | gameplay-programmer | 0.5 | 1-1 | executeChoice 记录选择、点击冷却 |
| 1-3 | 动画执行与队列 (animation-system) | engine-programmer | 0.5 | None | animate()、cancelAll()、animateSequence() |
| 1-4 | 场景渲染 (narrative-renderer) | ui-programmer | 0.5 | 1-3, Markdown解析器 ✅ | renderScene、renderChoices |
| 1-5 | 场景转换 (narrative-renderer) | gameplay-programmer | 0.5 | 1-4 | transitionToScene (2.2秒动画) |
| 1-6 | 响应式断点 (responsive-layout) | engine-programmer | 0.25 | None | 600px/1024px 断点、48px 触控目标 |

### Should Have

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 2-1 | 端到端集成测试 | qa-tester | 0.5 | 1-1~1-6 | 完整 [start → choice → ending] 循环可玩 |
| 2-2 | 示例故事 "暗室" 集成 | gameplay-programmer | 0.25 | 1-1~1-6 | dark-room.md 在引擎中可完整游玩 |

### Nice to Have

| ID | Task | Owner | Est. Days | Dependencies | Acceptance Criteria |
|----|------|-------|-----------|-------------|-------------------|
| 3-1 | 主菜单 UX 规范 | ux-designer | 0.5 | None | design/ux/main-menu.md |
| 3-2 | 存档 UI 集成 | ui-programmer | 0.5 | 存档系统 ✅ | 游戏内可保存/读取 |

## Carryover from Previous Sprint
None — first sprint.

## Risks

| Risk | Probability | Impact | Mitigation |
|------|------------|--------|------------|
| 动画系统 CSS transition 兼容性 | Low | Medium | 已在 vertical slice 中验证基本可行 |
| 跨模块集成问题 | Medium | Medium | 端到端测试覆盖 |

## Definition of Done

- [ ] All Must Have tasks completed
- [ ] 111+ tests passing
- [ ] 端到端 [start → choice → ending] 循环可玩
- [ ] 示例故事 "暗室" 可完整游玩
- [ ] 响应式布局在桌面和移动端正常
- [ ] QA plan exists
- [ ] Smoke check passed
