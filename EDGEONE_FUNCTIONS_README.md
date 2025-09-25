# EdgeOne Pages Functions - 博客数据API

基于[EdgeOne Pages Functions文档](https://edgeone.ai/zh/document/187317862488723456)实现的博客数据API系统，展示了Edge Functions和Node Functions两种函数类型的使用方法。

## 🚀 项目结构

```
├── edge-functions/
│   └── blog-data.js          # Edge Function - 超低延迟博客API
├── node-functions/
│   └── blog-advanced.js      # Node Function - 高级博客API
├── src/
│   ├── utils/blogApi.ts      # API客户端工具
│   └── app/blog-demo/        # 演示页面
```

## ⚡ Edge Functions

**位置**: `/edge-functions/blog-data.js`

### 特性
- 🌍 全球边缘节点部署
- ⚡ 毫秒级冷启动
- 🚀 超低延迟访问
- 📊 高并发处理能力

### API端点
```javascript
GET /edge-functions/blog-data
```

### 支持的查询参数
- `id` - 获取特定文章
- `tag` - 按标签筛选
- `search` - 关键词搜索
- `featured` - 获取精选文章 (`true`)
- `limit` - 限制返回数量

### 使用示例
```javascript
// 获取所有文章
const response = await fetch('/edge-functions/blog-data');

// 获取精选文章
const response = await fetch('/edge-functions/blog-data?featured=true&limit=5');

// 搜索文章
const response = await fetch('/edge-functions/blog-data?search=React&limit=10');

// 获取特定文章
const response = await fetch('/edge-functions/blog-data?id=react-hooks');
```

## 🚀 Node Functions

**位置**: `/node-functions/blog-advanced.js`

### 特性
- 🖥️ 完整Node.js兼容性
- 📊 复杂数据处理
- ⏰ 支持长计算时间
- 🔍 高级查询功能

### API端点
```javascript
GET /node-functions/blog-advanced
```

### 支持的查询参数
- `id` - 获取特定文章
- `tag` - 按标签筛选
- `search` - 高级搜索
- `category` - 按分类筛选
- `featured` - 精选文章筛选
- `sort` - 排序方式 (`date`, `likes`, `views`, `comments`)
- `order` - 排序顺序 (`asc`, `desc`)
- `page` - 分页页码
- `limit` - 每页数量
- `analytics` - 包含统计数据 (`true`)

### 使用示例
```javascript
// 高级查询 - 按点赞数排序
const response = await fetch('/node-functions/blog-advanced?sort=likes&order=desc&analytics=true');

// 分页查询
const response = await fetch('/node-functions/blog-advanced?page=2&limit=5');

// 获取统计分析
const response = await fetch('/node-functions/blog-advanced?analytics=true&limit=0');

// 高级搜索
const response = await fetch('/node-functions/blog-advanced?search=性能优化&sort=views&order=desc');
```

## 🎯 API客户端工具

**位置**: `/src/utils/blogApi.ts`

提供了三个级别的API客户端：

### 1. EdgeBlogAPI - Edge Function专用
```typescript
import { EdgeBlogAPI } from '@/utils/blogApi';

// 获取所有文章
const posts = await EdgeBlogAPI.getAllPosts();

// 获取精选文章
const featured = await EdgeBlogAPI.getFeaturedPosts(5);

// 搜索文章
const searchResults = await EdgeBlogAPI.searchPosts('React');
```

### 2. NodeBlogAPI - Node Function专用
```typescript
import { NodeBlogAPI } from '@/utils/blogApi';

// 高级查询
const posts = await NodeBlogAPI.getPosts({
  sort: 'likes',
  order: 'desc',
  analytics: true
});

// 获取统计数据
const analytics = await NodeBlogAPI.getAnalytics();
```

### 3. BlogAPI - 统一接口（推荐）
```typescript
import BlogAPI from '@/utils/blogApi';

// 自动选择最适合的函数类型
const posts = await BlogAPI.getPosts({ featured: true });

// 智能搜索
const results = await BlogAPI.search('AI编程', { advanced: true });

// 获取分析数据（自动使用Node Function）
const analytics = await BlogAPI.getAnalytics();
```

## 🎮 在线演示

访问 `/blog-demo` 页面查看完整的功能演示，包括：

- ⚡ Edge Functions演示
- 🚀 Node Functions演示  
- 🎯 统一API演示
- 📊 实时响应数据展示
- ⏱️ 性能对比分析

## 📊 技术特性对比

| 特性 | Edge Functions | Node Functions |
|------|----------------|----------------|
| **运行位置** | 全球边缘节点 | 云中心 |
| **冷启动时间** | 毫秒级 | 相对较长 |
| **延迟性能** | 极低 | 较低 |
| **运行时环境** | Edge Runtime | Node.js Runtime |
| **适用场景** | 高并发、延迟敏感、短执行时间 | 深度依赖Node.js生态、复杂数据处理、较长执行时间 |

## 🔧 部署配置

### EdgeOne Pages配置

根据EdgeOne Pages文档，Functions会被自动识别和部署：

1. **Edge Functions**: 放置在 `./edge-functions/` 目录
2. **Node Functions**: 放置在 `./node-functions/` 目录

### 函数格式

所有函数都遵循EdgeOne Pages标准格式：

```javascript
export default function onRequest(context) {
  // 处理请求逻辑
  return new Response(jsonData, {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*'
    }
  });
}
```

## 🛡️ 错误处理

API客户端包含完整的错误处理机制：

```typescript
import { BlogAPIError } from '@/utils/blogApi';

try {
  const data = await BlogAPI.getPosts();
} catch (error) {
  if (error instanceof BlogAPIError) {
    console.error(`API Error: ${error.message} (Status: ${error.status})`);
  }
}
```

## 🔄 缓存策略

- **Edge Functions**: 5分钟缓存，适合高频访问
- **Node Functions**: 10分钟缓存，适合计算密集型操作

## 📈 性能优化

### Edge Functions优化
- 使用全球边缘节点
- 毫秒级响应时间
- 自动扩缩容

### Node Functions优化  
- 复杂数据处理
- 高级统计功能
- 完整的Node.js生态支持

## 📚 参考文档

- [EdgeOne Pages Functions概览](https://edgeone.ai/zh/document/187317862488723456)
- [Edge Functions文档](https://edgeone.ai/zh/document/187317955530207232)
- [Node Functions文档](https://edgeone.ai/zh/document/187318055541846016)

---

通过这个实现，你可以充分体验EdgeOne Pages Functions的强大功能，并根据不同的业务场景选择最适合的函数类型。