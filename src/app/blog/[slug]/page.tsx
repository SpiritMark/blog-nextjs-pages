'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { message } from 'antd';

interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  content: string;
  tags: string[];
  author: string;
  likes: number;
  comments: number;
}

interface Comment {
  id: string;
  author: string;
  content: string;
  date: string;
  avatar?: string;
}

export default function BlogDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const [post, setPost] = useState<BlogPost | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState({ author: '', content: '' });
  const [readingProgress, setReadingProgress] = useState(0);

  // 模拟博客数据
  const blogData: { [key: string]: BlogPost } = {
    'react-hooks': {
      id: 'react-hooks',
      title: '深入理解React Hooks的工作原理',
      date: '2024年9月20日',
      readTime: '8分钟阅读',
      author: 'CodeGeek',
      tags: ['React', 'JavaScript', 'Frontend'],
      likes: 128,
      comments: 23,
      content: `
# 深入理解React Hooks的工作原理

React Hooks自2018年推出以来，彻底改变了我们编写React组件的方式。本文将深入探讨Hooks的工作原理，以及如何正确使用它们来构建更优雅的React应用。

## 什么是React Hooks？

React Hooks是React 16.8引入的新特性，它允许我们在函数组件中使用state和其他React特性，而无需编写class组件。

### 为什么需要Hooks？

在Hooks出现之前，我们需要使用class组件来管理state和生命周期方法：

\`\`\`javascript
class Counter extends React.Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidMount() {
    document.title = \`You clicked \${this.state.count} times\`;
  }

  componentDidUpdate() {
    document.title = \`You clicked \${this.state.count} times\`;
  }

  render() {
    return (
      <div>
        <p>You clicked {this.state.count} times</p>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Click me
        </button>
      </div>
    );
  }
}
\`\`\`

使用Hooks，我们可以将其简化为：

\`\`\`javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`You clicked \${count} times\`;
  });

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}
\`\`\`

## 内置Hooks详解

### useState Hook

\`useState\`是最基本的Hook，用于在函数组件中添加state：

\`\`\`javascript
const [state, setState] = useState(initialState);
\`\`\`

**工作原理：**
- 返回一个数组，包含当前state值和更新函数
- 初始state只在首次渲染时使用
- 更新函数可以接受新值或更新函数

### useEffect Hook

\`useEffect\`用于处理副作用，相当于\`componentDidMount\`、\`componentDidUpdate\`和\`componentWillUnmount\`的组合：

\`\`\`javascript
useEffect(() => {
  // 副作用逻辑
  return () => {
    // 清理逻辑
  };
}, [dependencies]);
\`\`\`

**重要概念：**
- 依赖数组控制effect的执行时机
- 空数组表示只在mount和unmount时执行
- 省略数组表示每次渲染都执行

### useContext Hook

\`useContext\`简化了Context的使用：

\`\`\`javascript
const ThemeContext = React.createContext();

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button className={theme}>Themed Button</button>;
}
\`\`\`

## 自定义Hooks

自定义Hook是复用状态逻辑的强大方式：

\`\`\`javascript
function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);
  
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);
  
  return { count, increment, decrement, reset };
}

function Counter() {
  const { count, increment, decrement, reset } = useCounter();
  
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
\`\`\`

## Hooks使用规则

1. **只在最顶层调用Hooks**：不要在循环、条件判断或嵌套函数中调用
2. **只在React函数中调用Hooks**：在函数组件或自定义Hook中使用

## 性能优化

### useMemo和useCallback

\`\`\`javascript
function ExpensiveComponent({ items, filter }) {
  const filteredItems = useMemo(() => {
    return items.filter(item => item.includes(filter));
  }, [items, filter]);

  const handleClick = useCallback((id) => {
    // 处理点击
  }, []);

  return (
    <div>
      {filteredItems.map(item => 
        <Item key={item.id} onClick={handleClick} />
      )}
    </div>
  );
}
\`\`\`

## 总结

React Hooks提供了一种更简洁、更灵活的方式来编写React组件。通过理解Hooks的工作原理和最佳实践，我们可以写出更易维护、更高性能的React应用。

**关键要点：**
- Hooks让函数组件具备了class组件的所有能力
- 自定义Hook是复用逻辑的最佳方式
- 遵循Hooks规则确保代码的可预测性
- 合理使用优化Hook提升性能

希望这篇文章能帮助你更好地理解和使用React Hooks！
      `
    },
    'nodejs-performance': {
      id: 'nodejs-performance',
      title: 'Node.js性能优化实战指南',
      date: '2024年9月18日',
      readTime: '12分钟阅读',
      author: 'CodeGeek',
      tags: ['Node.js', 'Performance', 'Backend'],
      likes: 95,
      comments: 18,
      content: `
# Node.js性能优化实战指南

在高并发场景下，Node.js的性能优化变得至关重要。本文将从多个维度分析性能瓶颈，并提供实用的优化策略。

## 性能分析基础

### 性能指标

1. **响应时间**：请求到响应的时间
2. **吞吐量**：单位时间内处理的请求数
3. **内存使用**：应用占用的内存量
4. **CPU使用率**：处理器使用情况

### 性能监控工具

\`\`\`javascript
// 使用内置工具监控性能
const { performance } = require('perf_hooks');

const start = performance.now();
// 执行代码
const end = performance.now();
console.log(\`执行时间: \${end - start}ms\`);
\`\`\`

## 事件循环优化

### 理解事件循环

Node.js的单线程模型依赖事件循环来处理异步操作：

\`\`\`javascript
// 避免阻塞事件循环
function badExample() {
  // 同步操作会阻塞事件循环
  for (let i = 0; i < 1000000; i++) {
    // 计算密集型操作
  }
}

function goodExample() {
  // 使用setImmediate分片处理
  function processChunk(i, callback) {
    if (i >= 1000000) return callback();
    
    // 处理一小块数据
    for (let j = 0; j < 1000; j++, i++) {
      // 处理逻辑
    }
    
    setImmediate(() => processChunk(i, callback));
  }
  
  processChunk(0, () => console.log('完成'));
}
\`\`\`

## 内存管理优化

### 避免内存泄漏

\`\`\`javascript
// 内存泄漏示例
const express = require('express');
const app = express();

// 错误：全局变量累积
let requests = [];

app.get('/api/data', (req, res) => {
  requests.push(req); // 内存泄漏
  res.json({ data: 'example' });
});

// 正确：及时清理
const LRU = require('lru-cache');
const cache = new LRU({ max: 1000, ttl: 1000 * 60 * 10 });

app.get('/api/data', (req, res) => {
  const key = req.url;
  let data = cache.get(key);
  
  if (!data) {
    data = generateData();
    cache.set(key, data);
  }
  
  res.json(data);
});
\`\`\`

### 对象池模式

\`\`\`javascript
class ObjectPool {
  constructor(createFn, resetFn, maxSize = 100) {
    this.create = createFn;
    this.reset = resetFn;
    this.pool = [];
    this.maxSize = maxSize;
  }

  acquire() {
    if (this.pool.length > 0) {
      return this.pool.pop();
    }
    return this.create();
  }

  release(obj) {
    if (this.pool.length < this.maxSize) {
      this.reset(obj);
      this.pool.push(obj);
    }
  }
}

// 使用示例
const bufferPool = new ObjectPool(
  () => Buffer.alloc(1024),
  (buffer) => buffer.fill(0),
  50
);
\`\`\`

## 数据库优化

### 连接池管理

\`\`\`javascript
const mysql = require('mysql2/promise');

// 配置连接池
const pool = mysql.createPool({
  host: 'localhost',
  user: 'user',
  password: 'password',
  database: 'mydb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  acquireTimeout: 60000,
  timeout: 60000
});

// 使用连接池
async function queryData(sql, params) {
  try {
    const [rows] = await pool.execute(sql, params);
    return rows;
  } catch (error) {
    console.error('数据库查询错误:', error);
    throw error;
  }
}
\`\`\`

### 查询优化

\`\`\`javascript
// 批量查询优化
async function getUsersWithPosts(userIds) {
  // 错误：N+1查询问题
  const users = await User.findByIds(userIds);
  for (const user of users) {
    user.posts = await Post.findByUserId(user.id);
  }
  
  // 正确：批量查询
  const users = await User.findByIds(userIds);
  const allPosts = await Post.findByUserIds(userIds);
  
  // 组织数据
  const postsMap = new Map();
  allPosts.forEach(post => {
    if (!postsMap.has(post.userId)) {
      postsMap.set(post.userId, []);
    }
    postsMap.get(post.userId).push(post);
  });
  
  users.forEach(user => {
    user.posts = postsMap.get(user.id) || [];
  });
  
  return users;
}
\`\`\`

## 缓存策略

### Redis缓存

\`\`\`javascript
const redis = require('redis');
const client = redis.createClient();

// 缓存中间件
function cacheMiddleware(duration) {
  return async (req, res, next) => {
    const key = req.originalUrl;
    
    try {
      const cached = await client.get(key);
      if (cached) {
        return res.json(JSON.parse(cached));
      }
      
      // 劫持res.json方法
      const originalJson = res.json;
      res.json = function(data) {
        client.setex(key, duration, JSON.stringify(data));
        originalJson.call(this, data);
      };
      
      next();
    } catch (error) {
      next();
    }
  };
}

app.get('/api/users', cacheMiddleware(300), async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});
\`\`\`

### 内存缓存

\`\`\`javascript
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 600 });

function memoize(fn, keyGenerator) {
  return async (...args) => {
    const key = keyGenerator ? keyGenerator(...args) : JSON.stringify(args);
    
    let result = cache.get(key);
    if (result === undefined) {
      result = await fn(...args);
      cache.set(key, result);
    }
    
    return result;
  };
}

// 使用示例
const getCachedUser = memoize(
  async (userId) => await User.findById(userId),
  (userId) => \`user:\${userId}\`
);
\`\`\`

## 代码分割与懒加载

\`\`\`javascript
// 动态加载模块
async function processData(type, data) {
  let processor;
  
  switch (type) {
    case 'image':
      processor = await import('./processors/imageProcessor');
      break;
    case 'video':
      processor = await import('./processors/videoProcessor');
      break;
    default:
      processor = await import('./processors/defaultProcessor');
  }
  
  return processor.default.process(data);
}
\`\`\`

## 监控和调试

### 性能监控

\`\`\`javascript
const cluster = require('cluster');
const numCPUs = require('os').cpus().length;

if (cluster.isMaster) {
  console.log(\`主进程 \${process.pid} 正在运行\`);
  
  // 衍生工作进程
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  
  cluster.on('exit', (worker, code, signal) => {
    console.log(\`工作进程 \${worker.process.pid} 已退出\`);
    cluster.fork(); // 重启进程
  });
} else {
  // 工作进程运行应用
  require('./app.js');
  console.log(\`工作进程 \${process.pid} 已启动\`);
}
\`\`\`

## 总结

Node.js性能优化是一个系统性工程，需要从多个维度进行考虑：

1. **事件循环优化**：避免阻塞操作
2. **内存管理**：防止内存泄漏，合理使用缓存
3. **数据库优化**：连接池、查询优化
4. **缓存策略**：多层缓存提升响应速度
5. **集群部署**：充分利用多核CPU

通过系统性的优化，可以显著提升Node.js应用的性能表现。
      `
    },
    'ai-coding': {
      id: 'ai-coding',
      title: 'AI辅助编程：未来已来',
      date: '2024年9月15日',
      readTime: '15分钟阅读',
      author: 'CodeGeek',
      tags: ['AI', 'Programming', 'Tools'],
      likes: 156,
      comments: 42,
      content: `
# AI辅助编程：未来已来

随着ChatGPT、GitHub Copilot等AI工具的普及，AI辅助编程已经从科幻变为现实。本文将深入探讨AI编程工具的现状、应用场景以及未来发展趋势。

## AI编程工具概览

### GitHub Copilot

GitHub Copilot是第一个大规模商业化的AI编程助手：

\`\`\`javascript
// Copilot可以根据注释生成代码
// Create a function to calculate fibonacci numbers
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Generate a REST API endpoint for user management
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashedPassword
    });
    res.status(201).json({ user: { id: user.id, name, email } });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
\`\`\`

### ChatGPT/Claude编程应用

\`\`\`python
# 使用AI解决复杂算法问题
def longest_common_subsequence(text1, text2):
    """
    使用动态规划解决最长公共子序列问题
    ChatGPT可以生成这样的算法实现
    """
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i-1] == text2[j-1]:
                dp[i][j] = dp[i-1][j-1] + 1
            else:
                dp[i][j] = max(dp[i-1][j], dp[i][j-1])
    
    return dp[m][n]
\`\`\`

## AI编程的优势

### 1. 提高开发效率

\`\`\`typescript
// AI可以快速生成样板代码
interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

class UserService {
  private users: User[] = [];

  async createUser(userData: Omit<User, 'id' | 'createdAt'>): Promise<User> {
    const user: User = {
      id: generateId(),
      ...userData,
      createdAt: new Date()
    };
    this.users.push(user);
    return user;
  }

  async getUserById(id: string): Promise<User | null> {
    return this.users.find(user => user.id === id) || null;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | null> {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) return null;
    
    this.users[userIndex] = { ...this.users[userIndex], ...updates };
    return this.users[userIndex];
  }

  async deleteUser(id: string): Promise<boolean> {
    const userIndex = this.users.findIndex(user => user.id === id);
    if (userIndex === -1) return false;
    
    this.users.splice(userIndex, 1);
    return true;
  }
}
\`\`\`

### 2. 代码质量提升

AI可以帮助识别和修复代码问题：

\`\`\`javascript
// AI可以发现并修复的常见问题

// 原始代码（有问题）
function processUsers(users) {
  var result = [];
  for (var i = 0; i < users.length; i++) {
    if (users[i].age > 18) {
      result.push({
        name: users[i].name,
        email: users[i].email,
        isAdult: true
      });
    }
  }
  return result;
}

// AI优化后的代码
function processUsers(users) {
  return users
    .filter(user => user.age > 18)
    .map(user => ({
      name: user.name,
      email: user.email,
      isAdult: true
    }));
}
\`\`\`

### 3. 学习新技术

AI可以快速生成学习示例：

\`\`\`react
// React Hooks学习示例
import React, { useState, useEffect, useCallback } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(\`/api/users/\${userId}\`);
      if (!response.ok) throw new Error('用户不存在');
      const userData = await response.json();
      setUser(userData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (loading) return <div>加载中...</div>;
  if (error) return <div>错误: {error}</div>;
  if (!user) return <div>用户不存在</div>;

  return (
    <div className="user-profile">
      <h1>{user.name}</h1>
      <p>邮箱: {user.email}</p>
      <button onClick={fetchUser}>刷新</button>
    </div>
  );
}
\`\`\`

## AI编程最佳实践

### 1. 明确的提示词工程

\`\`\`
// 好的提示词示例
"请用TypeScript编写一个React组件，实现以下功能：
1. 显示用户列表
2. 支持分页（每页10条）
3. 支持按名字搜索
4. 使用自定义Hook管理状态
5. 包含适当的错误处理和加载状态
6. 使用Tailwind CSS进行样式设计"
\`\`\`

### 2. 代码审查和验证

\`\`\`javascript
// AI生成的代码需要人工审查
function calculateTax(income, deductions) {
  // AI可能生成正确的逻辑，但需要验证边界情况
  if (income <= 0) return 0;
  
  const taxableIncome = Math.max(0, income - deductions);
  
  // 累进税率计算
  let tax = 0;
  if (taxableIncome > 50000) {
    tax += (taxableIncome - 50000) * 0.3;
    tax += 20000 * 0.2;
    tax += 30000 * 0.1;
  } else if (taxableIncome > 30000) {
    tax += (taxableIncome - 30000) * 0.2;
    tax += 30000 * 0.1;
  } else if (taxableIncome > 0) {
    tax += taxableIncome * 0.1;
  }
  
  return Math.round(tax * 100) / 100; // 保留两位小数
}

// 需要添加测试用例验证
console.assert(calculateTax(0, 0) === 0, "零收入测试失败");
console.assert(calculateTax(25000, 5000) === 2000, "基础税率测试失败");
console.assert(calculateTax(100000, 10000) === 21000, "累进税率测试失败");
\`\`\`

### 3. 增量开发方法

\`\`\`javascript
// 第一步：基础结构
class TaskManager {
  constructor() {
    this.tasks = [];
  }
}

// 第二步：添加基础功能
class TaskManager {
  constructor() {
    this.tasks = [];
  }
  
  addTask(title, description) {
    const task = {
      id: Date.now(),
      title,
      description,
      completed: false,
      createdAt: new Date()
    };
    this.tasks.push(task);
    return task;
  }
}

// 第三步：添加高级功能
class TaskManager {
  // ... 前面的代码

  filterTasks(filter) {
    switch (filter) {
      case 'completed':
        return this.tasks.filter(task => task.completed);
      case 'pending':
        return this.tasks.filter(task => !task.completed);
      default:
        return this.tasks;
    }
  }
  
  sortTasks(by = 'createdAt') {
    return [...this.tasks].sort((a, b) => {
      if (by === 'title') return a.title.localeCompare(b.title);
      return new Date(b[by]) - new Date(a[by]);
    });
  }
}
\`\`\`

## 局限性和注意事项

### 1. 安全性考虑

\`\`\`javascript
// AI可能生成不安全的代码
// 错误示例
app.get('/user/:id', (req, res) => {
  const query = \`SELECT * FROM users WHERE id = \${req.params.id}\`;
  // SQL注入风险
  db.query(query, (err, result) => {
    res.json(result);
  });
});

// 正确做法
app.get('/user/:id', (req, res) => {
  const query = 'SELECT * FROM users WHERE id = ?';
  db.query(query, [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ error: '服务器错误' });
    res.json(result);
  });
});
\`\`\`

### 2. 性能优化

AI生成的代码可能不是最优的：

\`\`\`javascript
// AI可能生成的代码
function findDuplicates(arr) {
  const duplicates = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !duplicates.includes(arr[i])) {
        duplicates.push(arr[i]);
      }
    }
  }
  return duplicates;
}

// 优化后的版本
function findDuplicates(arr) {
  const seen = new Set();
  const duplicates = new Set();
  
  for (const item of arr) {
    if (seen.has(item)) {
      duplicates.add(item);
    } else {
      seen.add(item);
    }
  }
  
  return Array.from(duplicates);
}
\`\`\`

## 未来展望

### 1. 更智能的代码生成

未来的AI编程工具将能够：
- 理解更复杂的业务逻辑
- 生成更高质量的代码
- 自动进行性能优化
- 集成测试生成

### 2. 全流程开发支持

\`\`\`yaml
# AI可能支持的完整开发流程
项目规划:
  - 需求分析
  - 架构设计
  - 技术选型

开发阶段:
  - 代码生成
  - 单元测试
  - 文档生成

部署运维:
  - CI/CD配置
  - 监控设置
  - 性能分析
\`\`\`

## 总结

AI辅助编程已经成为现代软件开发的重要工具。虽然还存在一些局限性，但正确使用AI工具可以显著提高开发效率和代码质量。

**关键建议：**
1. 学会与AI协作，而不是完全依赖
2. 始终验证和测试AI生成的代码
3. 注意安全性和性能问题
4. 保持学习和更新知识的习惯

AI编程的未来充满可能，让我们拥抱这个技术变革，成为更高效的开发者！
      `
    }
  };

  useEffect(() => {
    // 根据slug获取文章数据
    if (slug && blogData[slug]) {
      setPost(blogData[slug]);
      
      // 模拟评论数据
      setComments([
        {
          id: '1',
          author: '前端小李',
          content: '这篇文章写得太好了！对我帮助很大，特别是关于性能优化的部分。',
          date: '2024年9月21日 14:30'
        },
        {
          id: '2',
          author: '后端老王',
          content: '作者的技术功底很深厚，期待更多这样的深度文章。',
          date: '2024年9月21日 16:45'
        }
      ]);
    }

    // 监听滚动进度
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / documentHeight) * 100;
      setReadingProgress(Math.min(progress, 100));
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  const handleLike = () => {
    setIsLiked(!isLiked);
    if (post) {
      setPost({
        ...post,
        likes: isLiked ? post.likes - 1 : post.likes + 1
      });
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.author.trim() || !newComment.content.trim()) {
      message.error('请填写姓名和评论内容');
      return;
    }

    const comment: Comment = {
      id: Date.now().toString(),
      author: newComment.author.trim(),
      content: newComment.content.trim(),
      date: new Date().toLocaleString('zh-CN'),
    };

    setComments([comment, ...comments]);
    setNewComment({ author: '', content: '' });
    message.success('评论发表成功！');
  };

  if (!post) {
    return (
      <>
        <Navigation />
        <div className="min-h-screen bg-gradient-to-br from-dark-bg via-slate-900 to-dark-bg text-white pt-24 flex items-center justify-center">
          <div className="text-center">
            <i className="fas fa-exclamation-circle text-4xl text-gray-400 mb-4"></i>
            <h1 className="text-2xl font-bold mb-2">文章未找到</h1>
            <p className="text-gray-400 mb-4">抱歉，您访问的文章不存在或已被删除。</p>
            <Link href="/blog" className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/80 transition-colors">
              返回博客列表
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navigation />
      
      {/* 阅读进度条 */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-700 z-50">
        <div 
          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-150"
          style={{ width: `${readingProgress}%` }}
        />
      </div>
      
      <main className="min-h-screen bg-gradient-to-br from-dark-bg via-slate-900 to-dark-bg text-white pt-24">
        <article className="max-w-4xl mx-auto px-4 py-12">
          {/* 文章头部 */}
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-center gap-4 text-gray-400 mb-6">
              <span className="flex items-center">
                <i className="fas fa-user mr-2"></i>
                {post.author}
              </span>
              <span className="flex items-center">
                <i className="far fa-calendar mr-2"></i>
                {post.date}
              </span>
              <span className="flex items-center">
                <i className="far fa-clock mr-2"></i>
                {post.readTime}
              </span>
            </div>
            
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {post.tags.map(tag => (
                <span 
                  key={tag}
                  className="bg-primary bg-opacity-20 text-primary px-3 py-1 rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>
          
          {/* 文章内容 */}
          <div className="prose prose-invert max-w-none mb-12">
            <div 
              className="text-gray-300 leading-relaxed"
              dangerouslySetInnerHTML={{ 
                __html: post.content
                  .replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre class="bg-gray-900 p-4 rounded-lg overflow-x-auto my-4"><code class="text-gray-300">$2</code></pre>')
                  .replace(/`([^`]+)`/g, '<code class="bg-gray-700 px-2 py-1 rounded text-sm">$1</code>')
                  .replace(/^## (.+)$/gm, '<h2 class="text-2xl font-bold text-white mt-8 mb-4">$1</h2>')
                  .replace(/^### (.+)$/gm, '<h3 class="text-xl font-semibold text-gray-200 mt-6 mb-3">$1</h3>')
                  .replace(/^# (.+)$/gm, '<h1 class="text-3xl font-bold text-white mt-8 mb-6">$1</h1>')
                  .replace(/\n\n/g, '</p><p class="mb-4">')
                  .replace(/^\* (.+)$/gm, '<li class="mb-2">$1</li>')
                  .replace(/^(\d+)\. (.+)$/gm, '<li class="mb-2">$2</li>')
              }}
            />
          </div>
          
          {/* 文章互动 */}
          <div className="border-t border-gray-700 pt-8 mb-12">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <button
                  onClick={handleLike}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all duration-300 ${
                    isLiked 
                      ? 'bg-red-500 text-white' 
                      : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                  }`}
                >
                  <i className={`${isLiked ? 'fas' : 'far'} fa-heart`}></i>
                  <span>{post.likes}</span>
                </button>
                
                <span className="flex items-center space-x-2 text-gray-400">
                  <i className="far fa-comment"></i>
                  <span>{comments.length}</span>
                </span>
              </div>
              
              <div className="flex items-center space-x-3">
                <button className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
                  <i className="fab fa-twitter"></i>
                </button>
                <button className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
                  <i className="fab fa-weibo"></i>
                </button>
                <button className="p-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
                  <i className="fas fa-link"></i>
                </button>
              </div>
            </div>
          </div>
          
          {/* 评论区 */}
          <section className="mb-12">
            <h3 className="text-2xl font-bold mb-6">评论 ({comments.length})</h3>
            
            {/* 添加评论表单 */}
            <form onSubmit={handleAddComment} className="glass p-6 rounded-xl mb-8">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="您的姓名"
                  value={newComment.author}
                  onChange={(e) => setNewComment(prev => ({ ...prev, author: e.target.value }))}
                  className="bg-dark-card text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              <textarea
                placeholder="写下您的评论..."
                value={newComment.content}
                onChange={(e) => setNewComment(prev => ({ ...prev, content: e.target.value }))}
                rows={4}
                className="w-full bg-dark-card text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none mb-4"
              />
              <button
                type="submit"
                className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/80 transition-colors"
              >
                发表评论
              </button>
            </form>
            
            {/* 评论列表 */}
            <div className="space-y-6">
              {comments.map(comment => (
                <div key={comment.id} className="glass p-6 rounded-xl">
                  <div className="flex items-center mb-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold mr-4">
                      {comment.author.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <div className="font-semibold text-white">{comment.author}</div>
                      <div className="text-sm text-gray-400">{comment.date}</div>
                    </div>
                  </div>
                  <p className="text-gray-300">{comment.content}</p>
                </div>
              ))}
            </div>
          </section>
          
          {/* 返回链接 */}
          <div className="text-center">
            <Link 
              href="/blog" 
              className="inline-flex items-center bg-gray-700 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              返回博客列表
            </Link>
          </div>
        </article>
      </main>
      
      <Footer />
    </>
  );
}
