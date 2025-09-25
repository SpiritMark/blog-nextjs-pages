/**
 * EdgeOne Pages Edge Function - 博客数据API
 * 基于EdgeOne Pages Functions文档实现
 * 提供超低延迟和毫秒级冷启动，适合高并发的博客数据访问
 */

// 博客数据 - 从原有组件中提取
const blogPosts = [
  {
    id: 'react-hooks',
    title: '深入理解React Hooks的工作原理',
    date: '2024年9月20日',
    readTime: '8分钟阅读',
    description: 'React Hooks改变了我们编写组件的方式，本文将深入探讨Hooks的实现原理，以及如何正确使用它们来构建更优雅的React应用。从useState到useEffect，从自定义Hook到性能优化，我们将一步步揭开Hooks的神秘面纱。',
    tags: ['React', 'JavaScript', 'Frontend'],
    author: 'CodeGeek',
    featured: true,
    likes: 128,
    comments: 23,
    content: `
# 深入理解React Hooks的工作原理

React Hooks自2018年推出以来，彻底改变了我们编写React组件的方式。本文将深入探讨Hooks的工作原理，以及如何正确使用它们来构建更优雅的React应用。

## 什么是React Hooks？

React Hooks是React 16.8引入的新特性，它允许我们在函数组件中使用state和其他React特性，而无需编写class组件。

### 为什么需要Hooks？

在Hooks出现之前，我们需要使用class组件来管理state和生命周期方法。使用Hooks，我们可以将其简化为更简洁的函数组件。

## 内置Hooks详解

### useState Hook

\`useState\`是最基本的Hook，用于在函数组件中添加state。

### useEffect Hook

\`useEffect\`用于处理副作用，相当于\`componentDidMount\`、\`componentDidUpdate\`和\`componentWillUnmount\`的组合。

## 自定义Hooks

自定义Hook是复用状态逻辑的强大方式，让我们可以提取组件逻辑到可复用的函数中。

## 总结

React Hooks提供了一种更简洁、更灵活的方式来编写React组件。通过理解Hooks的工作原理和最佳实践，我们可以写出更易维护、更高性能的React应用。
    `
  },
  {
    id: 'nodejs-performance',
    title: 'Node.js性能优化实战指南',
    date: '2024年9月18日',
    readTime: '12分钟阅读',
    description: '在高并发场景下，Node.js的性能优化变得至关重要。本文将从多个维度分析性能瓶颈，并提供实用的优化策略。包括内存管理、事件循环优化、数据库连接池、缓存策略等。',
    tags: ['Node.js', 'Performance', 'Backend'],
    author: 'CodeGeek',
    featured: true,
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

## 事件循环优化

理解事件循环是Node.js性能优化的基础。避免阻塞事件循环是提升性能的关键。

## 内存管理优化

避免内存泄漏，合理使用缓存，是Node.js应用稳定运行的重要保障。

## 总结

Node.js性能优化是一个系统性工程，需要从多个维度进行考虑。通过系统性的优化，可以显著提升Node.js应用的性能表现。
    `
  },
  {
    id: 'ai-coding',
    title: 'AI辅助编程：未来已来',
    date: '2024年9月15日',
    readTime: '15分钟阅读',
    description: '随着ChatGPT和GitHub Copilot的普及，AI辅助编程已经成为现实。让我们探讨如何充分利用AI工具提高开发效率，以及AI编程的未来发展趋势。',
    tags: ['AI', 'Programming', 'Tools'],
    author: 'CodeGeek',
    featured: false,
    likes: 156,
    comments: 42,
    content: `
# AI辅助编程：未来已来

随着ChatGPT、GitHub Copilot等AI工具的普及，AI辅助编程已经从科幻变为现实。本文将深入探讨AI编程工具的现状、应用场景以及未来发展趋势。

## AI编程工具概览

### GitHub Copilot

GitHub Copilot是第一个大规模商业化的AI编程助手，能够根据注释和上下文生成高质量的代码。

## AI编程的优势

### 1. 提高开发效率

AI可以快速生成样板代码，让开发者专注于核心业务逻辑。

### 2. 代码质量提升

AI可以帮助识别和修复代码问题，提供更好的编程实践建议。

## AI编程最佳实践

### 1. 明确的提示词工程

好的提示词是获得高质量AI代码的关键。

### 2. 代码审查和验证

AI生成的代码需要人工审查和测试验证。

## 总结

AI辅助编程已经成为现代软件开发的重要工具。正确使用AI工具可以显著提高开发效率和代码质量。
    `
  },
  {
    id: 'typescript-best-practices',
    title: 'TypeScript最佳实践指南',
    date: '2024年9月12日',
    readTime: '10分钟阅读',
    description: 'TypeScript已经成为现代前端开发的标配。本文整理了TypeScript开发中的最佳实践，帮助你写出更安全、更易维护的代码。',
    tags: ['TypeScript', 'JavaScript', 'Best Practices'],
    author: 'CodeGeek',
    featured: false,
    likes: 87,
    comments: 15
  },
  {
    id: 'docker-microservices',
    title: 'Docker与微服务架构实践',
    date: '2024年9月10日',
    readTime: '14分钟阅读',
    description: '微服务架构已经成为大型应用的主流选择。本文将介绍如何使用Docker构建和部署微服务，包括容器化、服务发现、负载均衡等关键技术。',
    tags: ['Docker', 'Microservices', 'DevOps'],
    author: 'CodeGeek',
    featured: false,
    likes: 112,
    comments: 28
  },
  {
    id: 'web-performance',
    title: 'Web性能优化完全指南',
    date: '2024年9月8日',
    readTime: '16分钟阅读',
    description: '网站性能直接影响用户体验和SEO排名。本文从多个角度深入分析Web性能优化策略，包括资源优化、关键渲染路径、缓存策略等。',
    tags: ['Performance', 'Web', 'Frontend'],
    author: 'CodeGeek',
    featured: false,
    likes: 203,
    comments: 35
  }
];

export default function onRequest(context) {
  const url = new URL(context.request.url);
  const searchParams = url.searchParams;
  
  // 设置CORS头部，支持跨域访问
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'public, max-age=300' // 5分钟缓存
  };

  // 处理OPTIONS预检请求
  if (context.request.method === 'OPTIONS') {
    return new Response(null, { 
      status: 204,
      headers 
    });
  }

  try {
    // 获取查询参数
    const id = searchParams.get('id');
    const tag = searchParams.get('tag');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');
    const limit = parseInt(searchParams.get('limit')) || null;

    let result = blogPosts;

    // 按ID获取特定文章
    if (id) {
      const post = blogPosts.find(p => p.id === id);
      if (!post) {
        return new Response(JSON.stringify({ 
          error: 'Post not found',
          message: `没有找到ID为 ${id} 的文章` 
        }), {
          status: 404,
          headers
        });
      }
      return new Response(JSON.stringify({
        success: true,
        data: post,
        timestamp: new Date().toISOString(),
        source: 'EdgeOne Pages Edge Function'
      }), {
        status: 200,
        headers
      });
    }

    // 按标签筛选
    if (tag && tag !== 'all') {
      result = result.filter(post => post.tags.some(t => 
        t.toLowerCase().includes(tag.toLowerCase())
      ));
    }

    // 按关键词搜索
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(post => 
        post.title.toLowerCase().includes(searchLower) ||
        post.description.toLowerCase().includes(searchLower) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchLower))
      );
    }

    // 只返回精选文章
    if (featured === 'true') {
      result = result.filter(post => post.featured);
    }

    // 限制返回数量
    if (limit && limit > 0) {
      result = result.slice(0, limit);
    }

    // 按日期排序（最新的在前）
    result.sort((a, b) => new Date(b.date) - new Date(a.date));

    // 构建响应数据
    const responseData = {
      success: true,
      data: result,
      total: result.length,
      filters: {
        tag: tag || null,
        search: search || null,
        featured: featured === 'true',
        limit: limit
      },
      timestamp: new Date().toISOString(),
      source: 'EdgeOne Pages Edge Function',
      performance: {
        runtime: 'Edge Runtime',
        location: 'Global Edge Nodes',
        coldStart: 'Millisecond Level'
      }
    };

    return new Response(JSON.stringify(responseData), {
      status: 200,
      headers
    });

  } catch (error) {
    // 错误处理
    return new Response(JSON.stringify({
      success: false,
      error: 'Internal Server Error',
      message: error.message,
      timestamp: new Date().toISOString(),
      source: 'EdgeOne Pages Edge Function'
    }), {
      status: 500,
      headers
    });
  }
}