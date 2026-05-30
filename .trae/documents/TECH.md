## 1. 架构设计

纯前端单页应用，无后端，数据存储在浏览器localStorage中。

```mermaid
graph TD
    A["浏览器"] --> B["index.html 入口"]
    B --> C["style.css 样式层"]
    B --> D["app.js 逻辑层"]
    D --> E["localStorage 数据层"]
    D --> F["Canvas API 饼图渲染"]
    D --> G["Blob API JSON导出"]
```

## 2. 技术选型

- **前端**：纯原生 HTML5 + CSS3 + JavaScript (ES6+)，**不使用任何框架或库**
- **数据存储**：浏览器 localStorage
- **图表**：原生 Canvas API 绘制饼图
- **文件导出**：Blob + URL.createObjectURL API
- **初始化工具**：无，直接创建静态文件

**说明**：用户明确要求「纯原生JS，不用库」，因此不使用React/Vue等框架，也不使用任何第三方库。

## 3. 文件结构

| 文件 | 用途 |
|------|------|
| `/index.html` | 页面结构，包含所有DOM元素 |
| `/style.css` | 所有样式定义，CSS变量主题系统 |
| `/app.js` | 应用逻辑：数据管理、CRUD、搜索筛选、饼图绘制、导出 |

## 4. 数据模型

### 4.1 题目数据结构

```javascript
{
  id: string,           // 唯一标识，UUID或时间戳
  problemId: string,    // LeetCode题号，如 "1"、"206"
  title: string,        // 题名，如 "两数之和"
  difficulty: string,   // 难度："Easy" | "Medium" | "Hard"
  tags: string[],       // 分类标签数组，如 ["数组", "哈希表"]
  solution: string,     // 解题思路文本
  timeComplexity: string,  // 时间复杂度，如 "O(n)"
  spaceComplexity: string, // 空间复杂度，如 "O(1)"
  lastReviewDate: string,  // 最近复习日期，ISO格式 "YYYY-MM-DD"
  mastery: number       // 掌握程度 1-5
}
```

### 4.2 localStorage 键名

- `algorithm_solutions`：存储所有题目的JSON数组

## 5. 核心功能模块

### 5.1 数据管理模块
- `loadData()`: 从localStorage读取数据
- `saveData()`: 保存数据到localStorage
- `generateId()`: 生成唯一ID

### 5.2 CRUD模块
- `addProblem(data)`: 新增题目
- `updateProblem(id, data)`: 更新题目
- `deleteProblem(id)`: 删除题目
- `getProblem(id)`: 获取单题详情

### 5.3 搜索筛选模块
- `searchProblems(keyword)`: 按题号或题名搜索
- `filterByTags(tags)`: 按标签筛选（多选，AND逻辑）
- `getAllTags()`: 获取所有已使用的标签

### 5.4 统计模块
- `getDifficultyStats()`: 统计各难度题目数量
- `drawPieChart(canvas, data)`: Canvas绘制难度分布饼图

### 5.5 导出模块
- `exportToJson()`: 导出所有数据为JSON文件下载

## 6. 数据初始化

首次打开页面时，如果localStorage中无数据，可自动注入3-5条示例题目数据，帮助用户快速理解使用方式。
