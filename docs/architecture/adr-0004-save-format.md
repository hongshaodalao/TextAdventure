# ADR-0004: 存档数据格式和版本迁移策略

## Status
Accepted

## Date
2026-06-04

## Engine Compatibility

| Field | Value |
|-------|-------|
| **Engine** | Custom Web (vanilla JavaScript ES2024+) |
| **Domain** | Core — 数据持久化 |
| **Knowledge Risk** | LOW |
| **References Consulted** | `docs/engine-reference/web/VERSION.md` |
| **Post-Cutoff APIs Used** | None |
| **Verification Required** | None |

## ADR Dependencies

| Field | Value |
|-------|-------|
| **Depends On** | ADR-0001（项目文件结构）、ADR-0003（Markdown语法，变量类型） |
| **Enables** | 存档系统的实现 |
| **Blocks** | 存档系统、状态管理器的序列化 |
| **Ordering Note** | 存档格式必须在存档系统实现前确定 |

## Context

### Problem Statement
TextAdventure 需要将游戏状态持久化到 localStorage。存档数据需要支持版本管理，以便未来格式升级时能兼容旧存档。

### Constraints
- localStorage 有 ~5MB 容量限制
- localStorage 只能存储字符串
- 存档格式需要向前兼容
- 需要支持多个存档位（3个手动 + 1个自动）

### Requirements
- 定义 JSON 存档格式
- 定义版本号管理策略
- 定义向前兼容的迁移策略
- 支持自动存档和手动存档

## Decision

**采用版本化 JSON 格式 + 增量迁移策略**。

### 存档数据结构

```javascript
{
  "version": 1,                    // 存档格式版本号
  "storyId": "dark-room",          // 故事ID
  "state": {
    "choiceHistory": [             // 选择历史
      {
        "scene": "start",
        "choice": "走向门口",
        "target": "door",
        "timestamp": 1717500000000
      }
    ],
    "visitedScenes": ["start", "door", "window"],  // 已访问场景
    "discoveredEndings": [],       // 已发现结局
    "variables": {                 // 游戏变量
      "has_key": true,
      "trust_level": 3
    }
  },
  "savedAt": 1717500060000,        // 保存时间戳
  "playTime": 300,                 // 游玩时间（秒）
  "currentScene": "door",          // 当前场景ID
  "sceneDisplayName": "紧锁的门"   // 当前场景显示名称
}
```

### localStorage 键名规范

```
ta_save_0    → 自动存档（槽位0）
ta_save_1    → 手动存档1
ta_save_2    → 手动存档2
ta_save_3    → 手动存档3
```

键名前缀 `ta_save_` 避免与其他应用冲突。

### 版本迁移策略

```javascript
const MIGRATIONS = {
  // 版本0 → 版本1：初始版本，无需迁移
  1: (data) => data,

  // 版本1 → 版本2：示例迁移
  // 2: (data) => {
  //   data.state.newField = 'default';
  //   data.version = 2;
  //   return data;
  // },
};

function migrate(data) {
  let current = data.version || 1;
  while (MIGRATIONS[current + 1]) {
    data = MIGRATIONS[current + 1](data);
    current++;
  }
  return data;
}
```

迁移规则：
- 每个版本号对应一个迁移函数
- 迁移是增量的（v1→v2→v3，不是v1→v3）
- 迁移失败时删除损坏的存档，提示玩家
- 新增字段必须有默认值

### 自动存档策略

- 每次玩家做出选择时自动保存到槽位0
- 自动存档覆盖旧的自动存档
- 自动存档不计入手动存档位数量

---

## Alternatives Considered

### Alternative 1: 无版本管理

- **Description**: 存档格式固定，不支持升级
- **Pros**: 实现简单
- **Cons**: 格式变更会导致所有旧存档失效
- **Rejection Reason**: 游戏开发过程中格式可能调整，需要兼容性

### Alternative 2: IndexedDB

- **Description**: 使用 IndexedDB 代替 localStorage
- **Pros**: 容量更大、支持结构化数据
- **Cons**: API 更复杂、异步操作、对小项目过重
- **Rejection Reason**: 文字冒险的存档数据很小，localStorage 的 5MB 已足够

---

## Consequences

### Positive
- 版本化格式支持未来升级
- 增量迁移策略简单可靠
- localStorage API 简单易用
- 键名规范避免冲突

### Negative
- localStorage 有容量限制（~5MB）
- localStorage 在隐私模式下可能不可用
- JSON 序列化/反序列化有性能开销

### Risks
- **存档损坏**：JSON 解析失败。缓解：解析失败时删除损坏存档，提示玩家。
- **版本迁移失败**：迁移函数抛出错误。缓解：迁移失败时删除存档，提示玩家。
- **存储不可用**：隐私模式或存储被禁用。缓解：捕获异常，存档功能不可用但游戏仍可玩。

---

## GDD Requirements Addressed

| GDD System | Requirement | How This ADR Addresses It |
|------------|-------------|--------------------------|
| 存档系统.md | localStorage 持久化 | 定义了 localStorage 键名和数据格式 |
| 存档系统.md | 存档格式版本管理 | 定义了版本号和迁移策略 |
| 存档系统.md | 多存档位 | 定义了4个槽位（0=自动, 1-3=手动） |
| 状态管理器.md | 快照/恢复 | 定义了 state 对象结构 |

---

## Performance Implications

- **CPU**: JSON 序列化/反序列化开销极小（数据量小）
- **Memory**: 存档数据在内存中很小
- **Load Time**: localStorage 读取几乎瞬间完成
- **Network**: 无影响

---

## Migration Plan

无需迁移——这是新项目的决策。

---

## Validation Criteria

- 能正确保存和读取存档数据
- 自动存档在每次选择时触发
- 版本迁移能正确处理格式升级
- 存档损坏时能优雅降级

---

## Related Decisions

- ADR-0001: 项目文件结构（此ADR依赖）
- ADR-0003: Markdown语法（变量类型定义）
- ADR-0002: 错误处理（存档错误处理）
