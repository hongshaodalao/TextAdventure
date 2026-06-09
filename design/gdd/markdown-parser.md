# Markdown分支解析器 (Markdown Branch Parser)

> **Status**: In Design
> **Author**: Claude Code + User
> **Last Updated**: 2026-06-04
> **Implements Pillar**: 有意义的选择 — 解析分支结构是"选择有后果"的技术基础

## Overview

Markdown分支解析器是TextAdventure引擎的核心——它将人类可读的Markdown故事文件解析为机器可处理的场景树。每个场景包含文字内容和选择分支，解析器将这些结构化为节点图，供叙事渲染引擎和选择与分支系统使用。

这是原型验证的高风险系统——原型已验证基本的场景/选择/分支语法可行，但高级特性（条件分支、变量系统、循环引用处理）需要进一步设计。

---

## Player Fantasy

无。玩家感受到的是"故事有很多分支"，而非解析器本身。

---

## Detailed Design

### Core Rules

1. **Markdown分支语法**：
   - 场景标记：`## 场景: scene-id`
   - 结局标记：`## 结局: ending-id`
   - 选择标记：`- [选择文本](#target-scene-id)`
   - 普通文字：场景标记和选择标记之间的所有非空行

2. **解析输出**：解析器将Markdown转换为场景字典：
   ```
   {
     "scene-id": {
       id: "scene-id",
       text: "场景文字内容...",
       choices: [
         { text: "选择文本", target: "target-scene-id" }
       ],
       isEnding: false
     }
   }
   ```

3. **树形结构构建**：解析完成后，构建场景树：
   - 找到根节点（没有被任何选择指向的场景）
   - 递归构建子节点
   - 处理循环引用（如"回到房间中央"）

4. **条件分支**（扩展语法）：
   ```
   - [有钥匙时才能看到的选项](#secret-room) <!-- if has_key -->
   ```
   解析器提取条件表达式，供选择与分支系统评估。

5. **变量设置**（扩展语法）：
   ```
   <!-- set has_key = true -->
   ```
   解析器提取变量设置指令，供状态管理器执行。

6. **循环引用处理**：当场景A的选择指向场景B，而场景B的选择又指向场景A时：
   - 解析器正常构建节点图（允许循环）
   - 树形渲染时使用"↩ 回到..."标记避免无限递归

### States and Transitions

| 状态 | 描述 | 触发条件 |
|------|------|---------|
| **Ready** | 解析器就绪 | 初始状态 |
| **Parsing** | 正在解析 | 调用 `parse(markdown)` |
| **Parsed** | 解析完成 | 解析成功 |
| **Error** | 解析失败 | 语法错误 |

### Interactions with Other Systems

| 系统 | 接口 | 数据流向 |
|------|------|---------|
| 故事加载器 | 接收原始Markdown文本 | 故事加载器 → 解析器 |
| 叙事渲染引擎 | 提供场景数据 | 解析器 → 渲染引擎 |
| 选择与分支系统 | 提供选择列表和条件 | 解析器 → 选择系统 |
| 状态管理器 | 查询变量值 | 解析器 → 状态管理器 |
| 错误处理 | 报告解析错误 | 解析器 → 错误处理 |

**接口定义**：

```javascript
// 解析Markdown故事
function parse(markdown: string): StoryData

// 获取场景
function getScene(sceneId: string): SceneData | null

// 获取所有场景
function getAllScenes(): Record<string, SceneData>

// 获取根场景ID
function getRootSceneId(): string

// 构建树形结构
function buildTree(): TreeNode[]

// 故事数据
interface StoryData {
  scenes: Record<string, SceneData>
  rootSceneId: string
  metadata: StoryMetadata
}

// 场景数据
interface SceneData {
  id: string
  text: string
  choices: ChoiceData[]
  isEnding: boolean
  conditions?: string[]  // 条件表达式
  variableSets?: VariableSet[]  // 变量设置指令
}

// 选择数据
interface ChoiceData {
  text: string
  target: string
  condition?: string  // 条件表达式（如有）
}

// 变量设置
interface VariableSet {
  key: string
  value: any
}

// 树节点
interface TreeNode {
  id: string
  isEnding: boolean
  choices: { label: string; target: string }[]
  children: TreeNode[]
}
```

---

## Formulas

无。解析器不涉及数学计算。

---

## Edge Cases

- **如果Markdown中没有场景标记**：抛出 `NoScenesError`，提示文件中没有找到任何场景。
- **如果场景ID重复**：使用最后一个定义，覆盖之前的同名场景。记录警告日志。
- **如果选择指向不存在的场景**：记录警告日志，该选择在运行时显示为禁用状态（灰色，不可点击）。
- **如果场景没有选择且不是结局**：标记为"死胡同"场景，记录警告日志。
- **如果YAML frontmatter格式错误**：忽略frontmatter，使用默认元数据。
- **如果Markdown中有HTML注释（非条件/变量语法）**：忽略，不作为内容显示。
- **如果选择文本为空**：使用目标场景ID作为默认文本。

---

## Dependencies

| 方向 | 系统 | 关系 | 接口 |
|------|------|------|------|
| 上游 | 故事加载器 | 硬依赖 | 接收原始Markdown文本 |
| 上游 | 状态管理器 | 软依赖 | 查询变量值（条件分支） |
| 下游 | 叙事渲染引擎 | 硬依赖 | 提供场景数据 |
| 下游 | 选择与分支系统 | 硬依赖 | 提供选择列表 |
| 下游 | 错误处理 | 软依赖 | 报告解析错误 |

---

## Tuning Knobs

| 参数 | 默认值 | 说明 |
|------|--------|------|
| `strictMode` | false | 严格模式下，任何语法错误都抛出异常；非严格模式只记录警告 |
| `maxNestingDepth` | 50 | 树形结构的最大嵌套深度，防止无限递归 |
| `enableConditions` | true | 是否启用条件分支语法 |
| `enableVariableSets` | true | 是否启用变量设置语法 |

---

## Acceptance Criteria

- **GIVEN** 包含3个场景和选择的Markdown，**WHEN** 调用 `parse(markdown)`，**THEN** 返回包含3个场景的 StoryData。
- **GIVEN** 选择指向不存在的场景，**WHEN** 解析，**THEN** 记录警告日志，选择保留但标记为无效。
- **GIVEN** 循环引用（A→B→A），**WHEN** 解析，**THEN** 正常构建节点图，`buildTree()` 使用"↩"标记避免无限递归。
- **GIVEN** 条件分支 `<!-- if has_key -->`，**WHEN** 解析，**THEN** 选择数据中包含 `condition: "has_key"`。
- **GIVEN** 变量设置 `<!-- set has_key = true -->`，**WHEN** 解析，**THEN** 场景数据中包含 `variableSets: [{ key: "has_key", value: true }]`。
- **GIVEN** YAML frontmatter，**WHEN** 解析，**THEN** 正确提取 title、author、description、estimatedTime。
