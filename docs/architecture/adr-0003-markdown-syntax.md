# ADR-0003: Markdown分支语法完整规范

## Status
Accepted

## Date
2026-06-04

## Engine Compatibility

| Field | Value |
|-------|-------|
| **Engine** | Custom Web (vanilla JavaScript ES2024+) |
| **Domain** | Core — 解析、数据格式 |
| **Knowledge Risk** | LOW |
| **References Consulted** | `docs/engine-reference/web/VERSION.md` |
| **Post-Cutoff APIs Used** | None |
| **Verification Required** | None |

## ADR Dependencies

| Field | Value |
|-------|-------|
| **Depends On** | ADR-0001（项目文件结构） |
| **Enables** | ADR-0004（存档数据格式）、ADR-0005（DOM渲染架构） |
| **Blocks** | Markdown分支解析器的实现 |
| **Ordering Note** | 语法规范必须在解析器实现前确定 |

## Context

### Problem Statement
TextAdventure 需要一种人类可读、机器可解析的 Markdown 分支语法。原型已验证基本语法可行，但需要正式规范来支持条件分支、变量设置等高级特性。

### Constraints
- 语法必须是有效的 Markdown（可以在 GitHub、VS Code 中正常显示）
- 语法必须足够简单，让非程序员也能编写故事
- 解析器必须能处理循环引用
- 支持条件分支和变量系统

### Requirements
- 定义场景、结局、选择的标准语法
- 定义条件分支语法
- 定义变量设置语法
- 定义 YAML frontmatter 元数据格式
- 处理循环引用和错误情况

## Decision

**采用基于 Markdown 标题和列表的分支语法**，辅以 HTML 注释实现条件和变量。

### 完整语法规则

#### 1. YAML Frontmatter（可选）

```markdown
---
title: 暗室
author: AI
description: 你在一间黑暗的房间里醒来...
estimatedTime: 15min
---
```

#### 2. 场景定义

使用二级标题 + `场景:` 前缀：

```markdown
## 场景: scene-id

场景的文字内容。可以包含多个段落。

支持**粗体**、*斜体*、`代码`等标准 Markdown 格式。
```

- 场景ID必须是唯一的
- 场景ID使用 kebab-case（如 `dark-room`、`take-key`）
- 场景ID只能包含小写字母、数字和连字符

#### 3. 结局定义

使用二级标题 + `结局:` 前缀：

```markdown
## 结局: ending-id

结局的文字内容。

**结局：结局名称**
```

- 结局是一种特殊场景，没有选择按钮
- 结局ID也必须唯一

#### 4. 选择定义

使用 Markdown 无序列表 + 链接语法：

```markdown
- [选择文本](#target-scene-id)
```

- 选择文本是玩家看到的文字
- 目标场景ID必须存在（否则标记为无效）
- 每个场景可以有 0-5 个选择（0个 = 死胡同或结局）

#### 5. 条件分支（扩展语法）

使用 HTML 注释标记条件：

```markdown
- [有钥匙时才能看到的选项](#secret-room) <!-- if has_key -->
- [信任度大于3时的选项](#ally-ending) <!-- if trust_level > 3 -->
- [去过书架的选项](#bookshelf-hint) <!-- if visited(bookshelf) -->
- [复合条件](#complex-ending) <!-- if has_key AND read_letter -->
```

支持的条件语法：
| 语法 | 说明 | 示例 |
|------|------|------|
| `if variable` | 布尔变量检查 | `if has_key` |
| `if variable > N` | 数值比较 | `if trust_level > 3` |
| `if variable == "value"` | 字符串比较 | `if name == "Alice"` |
| `if visited(id)` | 场景访问检查 | `if visited(bookshelf)` |
| `AND` | 逻辑与 | `if has_key AND read_letter` |
| `OR` | 逻辑或 | `if has_key OR has_lockpick` |
| `NOT` | 逻辑非 | `if NOT visited(door)` |

#### 6. 变量设置（扩展语法）

使用 HTML 注释标记变量设置：

```markdown
<!-- set has_key = true -->
<!-- set trust_level += 1 -->
<!-- set visited_rooms = ["start", "door"] -->
```

支持的赋值语法：
| 语法 | 说明 | 示例 |
|------|------|------|
| `set key = value` | 直接赋值 | `set has_key = true` |
| `set key += N` | 数值增加 | `set trust_level += 1` |
| `set key -= N` | 数值减少 | `set health -= 10` |

变量类型由值自动推断：
- `true` / `false` → boolean
- 数字 → number
- 带引号的字符串 → string
- 方括号数组 → array

#### 7. 注释

标准 HTML 注释，不会显示给玩家：

```markdown
<!-- 这是一个注释，不会显示 -->
```

### 完整示例

```markdown
---
title: 暗室
author: AI
description: 你在一间黑暗的房间里醒来...
estimatedTime: 15min
---

## 场景: start

你在一间黑暗的房间里醒来。空气中弥漫着潮湿和寒冷的气息。

你什么都不记得——不知道自己是谁，不知道为什么在这里。

<!-- set visited_start = true -->

- [走向门口](#door)
- [走向窗户](#window)
- [查看书架](#bookshelf)

## 场景: door

你走向门口，伸手触摸到冰冷的金属门把手。

门是锁着的。

- [尝试撞门](#break-door) <!-- if NOT has_key -->
- [用钥匙开门](#use-key) <!-- if has_key -->
- [回到房间中央](#start)

## 场景: bookshelf

你走向书架。上面有一本书和一个抽屉。

- [打开抽屉](#open-drawer)
- [继续看书](#read-more)
- [回到房间中央](#start)

## 场景: open-drawer

你拉开抽屉，发现一把旧钥匙。

<!-- set has_key = true -->

- [继续探索](#start)

## 结局: ending-freedom

你用钥匙打开了门，走了出去。

你不记得自己是谁，但你知道——你自由了。

**结局：自由之路**
```

---

## Alternatives Considered

### Alternative 1: 自定义 DSL（领域特定语言）

- **Description**: 设计一套专门的分支叙事语法（如 Ink、Yarn Spinner）
- **Pros**: 表达力强、专门为分支叙事设计
- **Cons**: 需要编写完整的解析器、学习成本高、不能在 Markdown 编辑器中预览
- **Rejection Reason**: Markdown 语法更通用，学习成本低，且可以在任何 Markdown 编辑器中查看

### Alternative 2: JSON 数据格式

- **Description**: 使用 JSON 定义场景和选择
- **Pros**: 易于解析、结构清晰
- **Cons**: 人类可读性差、不适合编写长文本、需要专门的编辑器
- **Rejection Reason**: 文字冒险的核心是文字，JSON 不适合编写叙事内容

### Alternative 3: Twine 格式（Twee）

- **Description**: 使用 Twine 的 Twee 格式
- **Pros**: 成熟的格式、有现成的工具支持
- **Cons**: 需要学习 Twee 语法、不如 Markdown 通用
- **Rejection Reason**: Markdown 更通用，且项目不需要 Twine 的所有功能

---

## Consequences

### Positive
- 语法是标准 Markdown，可以在任何 Markdown 编辑器中查看和编辑
- 学习成本低，非程序员也能编写故事
- 条件和变量使用 HTML 注释，不影响 Markdown 渲染
- 原型已验证基本语法可行

### Negative
- HTML 注释语法不够直观（比专门的 DSL 差）
- 条件表达式的解析需要正则表达式，可能有边界情况
- 循环引用需要特殊处理

### Risks
- **语法歧义**：某些 Markdown 格式可能与分支语法冲突。缓解：使用明确的前缀（`## 场景:`、`## 结局:`）减少歧义。
- **解析性能**：大故事文件（>100个场景）的解析可能较慢。缓解：解析是一次性操作，且文字冒险文件通常不大。

---

## GDD Requirements Addressed

| GDD System | Requirement | How This ADR Addresses It |
|------------|-------------|--------------------------|
| Markdown分支解析器.md | 场景/结局/选择语法 | 定义了 `## 场景:`、`## 结局:`、`- [text](#id)` 语法 |
| Markdown分支解析器.md | 条件分支 | 定义了 `<!-- if condition -->` 语法 |
| Markdown分支解析器.md | 变量设置 | 定义了 `<!-- set key = value -->` 语法 |
| Markdown分支解析器.md | 循环引用处理 | 规范了循环引用的处理策略 |
| 选择与分支系统.md | 条件评估 | 定义了条件表达式语法和评估规则 |

---

## Performance Implications

- **CPU**: 解析是一次性操作，对性能影响极小
- **Memory**: 解析后的场景树存储在内存中，文字冒险的场景数量有限
- **Load Time**: 解析时间可忽略不计
- **Network**: 无影响

---

## Migration Plan

无需迁移——这是新项目的决策。原型中的语法与本规范一致。

---

## Validation Criteria

- 能解析包含场景、结局、选择的标准故事文件
- 能正确处理条件分支和变量设置
- 能检测和处理循环引用
- 能处理语法错误（降级处理，不崩溃）
- 解析结果与原型行为一致

---

## Related Decisions

- ADR-0001: 项目文件结构（此ADR依赖）
- ADR-0002: 错误处理（解析错误处理）
- ADR-0004: 存档数据格式（变量序列化）
- ADR-0005: DOM渲染架构（场景数据渲染）
