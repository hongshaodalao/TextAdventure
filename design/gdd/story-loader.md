# 故事加载器 (Story Loader)

> **Status**: In Design
> **Author**: Claude Code + User
> **Last Updated**: 2026-06-04
> **Implements Pillar**: 叙事清晰 — 加载失败会破坏叙事体验

## Overview

故事加载器是TextAdventure引擎的内容入口。它负责从指定路径加载 Markdown 格式的故事文件，处理加载过程中的各种状态（加载中、成功、失败），并将原始文本内容传递给下游系统（Markdown分支解析器）。

这是一个纯基础设施系统——玩家不直接与它交互，但它的可靠性直接影响玩家体验：加载失败意味着故事无法开始。

---

## Player Fantasy

无。这是纯基础设施层，玩家体验的是它所启用的下游系统（叙事渲染、选择分支），而非加载器本身。

---

## Detailed Design

### Core Rules

1. **加载入口**：故事加载器接受一个故事标识符（story ID），将其解析为文件路径，使用 Fetch API 加载对应的 `.md` 文件。

2. **加载流程**：
   - 接收故事ID（如 `"dark-room"`）
   - 拼接路径：`stories/{storyId}.md`
   - 使用 Fetch API 发起 GET 请求
   - 检查 HTTP 状态码（200 = 成功，404 = 故事不存在，5xx = 服务器错误）
   - 成功时返回原始 Markdown 文本
   - 失败时抛出结构化错误

3. **返回格式**：加载成功时返回一个标准化的故事内容对象：
   ```
   {
     id: "dark-room",           // 故事ID
     raw: "...",                // 原始 Markdown 文本
     loadedAt: 1234567890,      // 加载时间戳
     size: 12345                // 内容大小（字节）
   }
   ```

4. **故事发现**：加载器提供一个 `listStories()` 方法，扫描 `stories/` 目录下的所有 `.md` 文件，返回可用故事列表。用于故事选择界面。

5. **故事元数据**：支持从 Markdown 文件的 YAML frontmatter 中提取元数据（标题、作者、描述、预计游玩时间）。格式：
   ```markdown
   ---
   title: 暗室
   author: AI
   description: 你在一间黑暗的房间里醒来...
   estimatedTime: 15min
   ---
   ```

### States and Transitions

| 状态 | 描述 | 触发条件 |
|------|------|---------|
| **Idle** | 等待加载请求 | 初始状态 / 加载完成后 |
| **Loading** | 正在加载文件 | 调用 `load(storyId)` |
| **Success** | 加载成功，内容可用 | Fetch 返回 200 + 有效内容 |
| **Error** | 加载失败 | 网络错误 / 404 / 5xx / 内容为空 |
| **Listing** | 正在扫描故事列表 | 调用 `listStories()` |

**状态转换规则**：
- Idle → Loading：调用 `load(storyId)`
- Loading → Success：Fetch 成功，内容非空
- Loading → Error：Fetch 失败 / 状态码非 2xx / 内容为空
- Error → Idle：错误被消费后回到空闲
- Success → Idle：内容被下游系统消费后回到空闲
- Idle → Listing：调用 `listStories()`
- Listing → Idle：列表返回后回到空闲

### Interactions with Other Systems

**上游依赖**：无（基础系统）

**下游被依赖**：

| 系统 | 接口 | 数据流向 |
|------|------|---------|
| Markdown分支解析器 | `load(storyId)` → 故事内容对象 | 故事加载器 → 解析器 |
| 故事选择界面 | `listStories()` → 故事元数据列表 | 故事加载器 → 选择界面 |
| 错误处理 | 错误事件/回调 | 故事加载器 → 错误处理 |

**接口定义**：

```javascript
// 加载单个故事
async function loadStory(storyId: string): Promise<StoryContent>

// 列出所有可用故事
async function listStories(): Promise<StoryMetadata[]>

// 故事内容对象
interface StoryContent {
  id: string;
  raw: string;           // 原始 Markdown 文本
  metadata: StoryMetadata;
  loadedAt: number;      // Date.now() 时间戳
  size: number;          // 字节数
}

// 故事元数据
interface StoryMetadata {
  id: string;
  title: string;
  author?: string;
  description?: string;
  estimatedTime?: string; // 如 "15min"
}
```

---

## Formulas

无。故事加载器不涉及数学计算。

---

## Edge Cases

- **如果故事文件不存在（404）**：抛出 `StoryNotFoundError`，包含故事ID和建议的可用故事列表。
- **如果网络断开**：抛出 `NetworkError`，包含重试建议。不自动重试——由调用方决定。
- **如果文件为空（0字节）**：抛出 `EmptyStoryError`，提示文件可能存在但内容为空。
- **如果 YAML frontmatter 格式错误**：忽略 frontmatter，使用故事ID作为默认标题，继续加载正文。
- **如果故事文件超大（>1MB）**：正常加载，但在返回对象中标记 `sizeWarning: true`。不阻断加载——大故事是合法的。
- **如果 Fetch 请求超时（>10秒）**：抛出 `TimeoutError`。超时时间可通过调用方配置。
- **如果同时发起多个加载请求**：每个请求独立处理，互不干扰。后发的请求不会取消先发的请求。
- **如果 `listStories()` 扫描到非 `.md` 文件**：跳过非 Markdown 文件，不报错。

---

## Dependencies

| 方向 | 系统 | 关系 | 接口 |
|------|------|------|------|
| 上游 | 无 | — | — |
| 下游 | Markdown分支解析器 | 硬依赖 | `load(storyId)` 返回故事内容 |
| 下游 | 故事选择界面 | 硬依赖 | `listStories()` 返回元数据列表 |
| 下游 | 错误处理 | 软依赖 | 错误事件/回调 |

---

## Tuning Knobs

| 参数 | 默认值 | 范围 | 说明 |
|------|--------|------|------|
| `fetchTimeout` | 10000ms | 1000-30000ms | Fetch 请求超时时间 |
| `storiesPath` | `"stories/"` | 任意路径 | 故事文件的根目录路径 |
| `fileExtension` | `".md"` | 任意扩展名 | 故事文件的扩展名 |
| `maxFileSize` | 1048576 (1MB) | 1024-10485760 | 触发 sizeWarning 的文件大小阈值 |

---

## Visual/Audio Requirements

无。纯基础设施系统，无视觉或音频需求。

---

## UI Requirements

无。故事加载器本身不产生UI。它的输出（故事列表、加载状态）由下游UI系统（故事选择界面）消费。

---

## Acceptance Criteria

- **GIVEN** 一个有效的故事ID，**WHEN** 调用 `loadStory(storyId)`，**THEN** 返回包含 `id`、`raw`、`metadata`、`loadedAt`、`size` 的 StoryContent 对象。
- **GIVEN** 一个不存在的故事ID，**WHEN** 调用 `loadStory(storyId)`，**THEN** 抛出 `StoryNotFoundError`，错误消息包含故事ID。
- **GIVEN** 网络断开，**WHEN** 调用 `loadStory(storyId)`，**THEN** 抛出 `NetworkError`。
- **GIVEN** 一个包含 YAML frontmatter 的 Markdown 文件，**WHEN** 加载，**THEN** 正确解析 `title`、`author`、`description`、`estimatedTime` 字段。
- **GIVEN** 一个没有 YAML frontmatter 的 Markdown 文件，**WHEN** 加载，**THEN** 使用故事ID作为默认标题，正文正常返回。
- **GIVEN** `stories/` 目录下有多个 `.md` 文件，**WHEN** 调用 `listStories()`，**THEN** 返回所有故事的元数据列表，按文件名字母排序。
- **GIVEN** 一个超过1MB的故事文件，**WHEN** 加载，**THEN** 正常返回内容，`sizeWarning` 标记为 `true`。
- **GIVEN** Fetch 请求超过10秒未响应，**WHEN** 加载，**THEN** 抛出 `TimeoutError`。

---

## Open Questions

1. **故事文件应该打包在应用中还是从服务器动态加载？** — MVP阶段先用静态文件打包（`stories/` 目录），后续可扩展为服务器动态加载。
2. **是否需要支持故事文件的版本管理？** — MVP阶段不需要，后续可添加 `version` 字段到 frontmatter。
3. **是否需要缓存已加载的故事？** — MVP阶段不需要，每次加载都重新 Fetch。后续可添加 localStorage 缓存。
