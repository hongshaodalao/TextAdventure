# Accessibility Requirements

> **Status**: In Design
> **Author**: user + ux-designer
> **Last Updated**: 2026-06-05
> **Tier**: WCAG-AA (baseline)

---

## Tier Commitment

TextAdventure 以 **WCAG 2.1 AA** 为无障碍基线。作为纯文字游戏，大部分内容天然无障碍，但仍需确保交互和视觉层面的可访问性。

**Rationale**: 文字冒险的核心是阅读——如果文字不可访问，游戏就失去了意义。WCAG-AA 是 Web 内容的行业标准，且与目标浏览器兼容性一致。

---

## Requirements

### 1. Keyboard Navigation

| Requirement | Level | Details |
|-------------|-------|---------|
| 所有交互元素可 Tab 到达 | AA | 选择按钮、存档位、重试按钮 |
| Tab 顺序符合逻辑 | AA | 从上到下，从左到右（阅读顺序） |
| Enter/Space 激活按钮 | AA | 与鼠标点击等效 |
| ESC 关闭模态框 | AA | Error Modal、确认对话框 |
| 焦点指示器可见 | AA | `outline: 2px solid --color-accent`，不依赖浏览器默认样式 |
| 禁用元素跳过 Tab 顺序 | AA | Disabled Choice 使用 `tabindex="-1"` |

### 2. Screen Reader Support

| Requirement | Level | Details |
|-------------|-------|---------|
| 场景文字可朗读 | A | 段落使用 `<p>` 标签，语义化 HTML |
| 选择按钮有标签 | A | `role="button"` + 按钮文字即选择文本 |
| 禁用状态标注 | AA | `aria-disabled="true"` + 朗读"当前不可用" |
| 加载状态通知 | AA | `aria-busy="true"` + `aria-live="polite"` |
| 错误消息通知 | AA | `role="alert"` + `aria-live="assertive"` |
| 模态框焦点陷阱 | AA | `aria-modal="true"`，焦点在框内循环 |
| 场景转换通知 | AA | 新场景加载后 `aria-live` 通知 |

### 3. Text & Typography

| Requirement | Level | Details |
|-------------|-------|---------|
| 正文最小 16px | AA | 所有断点保持 16px，不缩小 |
| 行高 ≥ 1.5 | AA | 正文行高 1.8（已满足） |
| 颜色对比度 ≥ 4.5:1 | AA | `--color-text` (#3A3530) vs `--color-background` (#F5F0E8) |
| 强调色对比度 ≥ 3:1 | AA | `--color-accent` (#B8860B) vs 背景色 |
| 文字可缩放至 200% | AA | 不使用 `px` 固定容器宽度，使用 `rem`/`em` |

### 4. Color Independence

| Requirement | Level | Details |
|-------------|-------|---------|
| 信息不依赖颜色区分 | A | 禁用选择使用 opacity + 灰色 + 文字说明，不仅靠颜色 |
| 错误状态不只靠红色 | A | 错误图标 + 文字描述 + 颜色 |
| 链接/按钮有非颜色标识 | AA | 按钮有边框/背景，链接有下划线 |

### 5. Motion & Animation

| Requirement | Level | Details |
|-------------|-------|---------|
| `prefers-reduced-motion` 支持 | AA | 检测用户系统偏好，禁用动画时直接显示最终状态 |
| 动画可跳过 | AA | `cancelAll()` 跳过所有排队动画 |
| 无闪烁内容 | A | 无闪烁超过 3 次/秒的动画 |

### 6. Touch & Mobile

| Requirement | Level | Details |
|-------------|-------|---------|
| 触控目标 ≥ 48×48px | AA | 所有按钮、存档位 |
| 触控目标间距 ≥ 8px | AA | 防止误触 |
| 无悬停依赖 | A | 所有功能可通过点击/tap 完成 |

### 7. Cognitive Accessibility

| Requirement | Level | Details |
|-------------|-------|---------|
| 错误消息使用简单语言 | AA | 中文用户友好消息，无技术术语 |
| 操作可撤销 | AA | 存档/读档提供"安全网" |
| 一致的导航模式 | AA | 所有场景使用相同的交互模式 |
| 加载状态有反馈 | AA | 不让用户困惑"发生了什么" |

---

## Implementation Notes

### CSS Implementation

```css
/* 焦点指示器 */
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

/* 减少动画偏好 */
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* 高对比度模式 */
@media (prefers-contrast: high) {
  :root {
    --color-text: #000000;
    --color-background: #FFFFFF;
    --border-present: 2px solid #000000;
  }
}
```

### HTML Semantic Structure

```html
<main role="main" aria-label="故事内容">
  <section aria-live="polite" aria-atomic="false">
    <!-- 场景文字段落 -->
    <p>场景文字...</p>
  </section>
  <nav aria-label="故事选择">
    <!-- 选择按钮 -->
    <button role="button">选择文本</button>
    <button role="button" aria-disabled="true">当前不可用的选择</button>
  </nav>
</main>
```

---

## Testing Checklist

- [ ] Tab 键可到达所有交互元素
- [ ] Enter/Space 可激活所有按钮
- [ ] 屏幕阅读器可朗读所有场景文字
- [ ] 屏幕阅读器正确通知加载状态和错误
- [ ] 禁用选择被正确标注
- [ ] `prefers-reduced-motion` 下无动画
- [ ] 文字缩放 200% 后布局不破坏
- [ ] 颜色对比度工具验证通过（WebAIM Contrast Checker）
- [ ] 触控目标尺寸 ≥ 48×48px（Chrome DevTools 验证）

---

## Open Questions

1. **是否需要支持屏幕阅读器的"跳到选择"快捷键？** — 当前未定义，可作为增强功能。
2. **是否需要支持自定义字体大小？** — 当前固定 16px，可考虑添加设置系统的字体大小选项。
3. **是否需要支持色盲模式？** — 当前配色不依赖红绿区分，色盲风险低。
