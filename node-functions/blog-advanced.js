/**
 * EdgeOne Pages Node Function - 高级博客数据API
 * 基于EdgeOne Pages Functions文档实现
 * 提供完整的Node.js兼容性，支持复杂数据处理和长计算时间
 * 适合深度依赖Node.js生态的业务场景
 */

const fs = require('fs');
const path = require('path');

// 博客数据（在实际应用中可以从数据库获取）
const blogDatabase = [
  {
    id: 'react-hooks',
    title: '深入理解React Hooks的工作原理',
    date: '2024年9月20日',
    publishedAt: '2024-09-20T10:00:00Z',
    readTime: '8分钟阅读',
    description: 'React Hooks改变了我们编写组件的方式，本文将深入探讨Hooks的实现原理，以及如何正确使用它们来构建更优雅的React应用。',
    tags: ['React', 'JavaScript', 'Frontend'],
    author: 'CodeGeek',
    featured: true,
    likes: 128,
    comments: 23,
    views: 1842,
    status: 'published',
    seoKeywords: ['React Hooks', 'useState', 'useEffect', 'JavaScript'],
    category: 'frontend'
  },
  {
    id: 'nodejs-performance',
    title: 'Node.js性能优化实战指南',
    date: '2024年9月18日',
    publishedAt: '2024-09-18T14:30:00Z',
    readTime: '12分钟阅读',
    description: '在高并发场景下，Node.js的性能优化变得至关重要。本文将从多个维度分析性能瓶颈，并提供实用的优化策略。',
    tags: ['Node.js', 'Performance', 'Backend'],
    author: 'CodeGeek',
    featured: true,
    likes: 95,
    comments: 18,
    views: 1523,
    status: 'published',
    seoKeywords: ['Node.js', '性能优化', 'EventLoop', '内存管理'],
    category: 'backend'
  },
  {
    id: 'ai-coding',
    title: 'AI辅助编程：未来已来',
    date: '2024年9月15日',
    publishedAt: '2024-09-15T09:15:00Z',
    readTime: '15分钟阅读',
    description: '随着ChatGPT和GitHub Copilot的普及，AI辅助编程已经成为现实。探讨如何充分利用AI工具提高开发效率。',
    tags: ['AI', 'Programming', 'Tools'],
    author: 'CodeGeek',
    featured: false,
    likes: 156,
    comments: 42,
    views: 2087,
    status: 'published',
    seoKeywords: ['AI编程', 'GitHub Copilot', 'ChatGPT', '人工智能'],
    category: 'tools'
  }
];

// 模拟数据库查询延迟
const simulateAsyncOperation = (ms = 100) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// 统计分析功能
const generateAnalytics = (posts) => {
  const totalViews = posts.reduce((sum, post) => sum + (post.views || 0), 0);
  const totalLikes = posts.reduce((sum, post) => sum + (post.likes || 0), 0);
  const totalComments = posts.reduce((sum, post) => sum + (post.comments || 0), 0);
  
  const categoryStats = posts.reduce((acc, post) => {
    acc[post.category] = (acc[post.category] || 0) + 1;
    return acc;
  }, {});
  
  const tagStats = posts.reduce((acc, post) => {
    post.tags.forEach(tag => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {});
  
  return {
    total: posts.length,
    totalViews,
    totalLikes,
    totalComments,
    avgLikes: Math.round(totalLikes / posts.length),
    avgComments: Math.round(totalComments / posts.length),
    categoryDistribution: categoryStats,
    popularTags: Object.entries(tagStats)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([tag, count]) => ({ tag, count }))
  };
};

// 搜索引擎功能
const searchPosts = (posts, query) => {
  if (!query) return posts;
  
  const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 0);
  
  return posts.filter(post => {
    const searchableContent = [
      post.title,
      post.description,
      ...post.tags,
      ...post.seoKeywords,
      post.author,
      post.category
    ].join(' ').toLowerCase();
    
    return searchTerms.every(term => searchableContent.includes(term));
  });
};

export default async function onRequest(context) {
  const url = new URL(context.request.url);
  const searchParams = url.searchParams;
  
  // 设置响应头
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Cache-Control': 'public, max-age=600', // 10分钟缓存（Node Function适合更长的缓存）
    'X-Powered-By': 'EdgeOne Pages Node Function',
    'X-Runtime': 'Node.js Runtime'
  };

  // 处理OPTIONS预检请求
  if (context.request.method === 'OPTIONS') {
    return new Response(null, { 
      status: 204,
      headers 
    });
  }

  try {
    const startTime = Date.now();
    
    // 模拟数据库查询延迟
    await simulateAsyncOperation(50);
    
    // 获取查询参数
    const id = searchParams.get('id');
    const tag = searchParams.get('tag');
    const search = searchParams.get('search');
    const category = searchParams.get('category');
    const featured = searchParams.get('featured');
    const sort = searchParams.get('sort') || 'date'; // date, likes, views, comments
    const order = searchParams.get('order') || 'desc'; // asc, desc
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    const includeAnalytics = searchParams.get('analytics') === 'true';

    let result = [...blogDatabase];

    // 按ID获取特定文章
    if (id) {
      const post = result.find(p => p.id === id);
      if (!post) {
        return new Response(JSON.stringify({ 
          success: false,
          error: 'Post not found',
          message: `没有找到ID为 ${id} 的文章`,
          timestamp: new Date().toISOString()
        }), {
          status: 404,
          headers
        });
      }
      
      // 模拟增加阅读量
      post.views = (post.views || 0) + 1;
      
      return new Response(JSON.stringify({
        success: true,
        data: post,
        timestamp: new Date().toISOString(),
        processingTime: `${Date.now() - startTime}ms`,
        source: 'EdgeOne Pages Node Function'
      }), {
        status: 200,
        headers
      });
    }

    // 按分类筛选
    if (category && category !== 'all') {
      result = result.filter(post => post.category === category);
    }

    // 按标签筛选
    if (tag && tag !== 'all') {
      result = result.filter(post => post.tags.some(t => 
        t.toLowerCase().includes(tag.toLowerCase())
      ));
    }

    // 搜索功能
    if (search) {
      result = searchPosts(result, search);
    }

    // 只返回精选文章
    if (featured === 'true') {
      result = result.filter(post => post.featured);
    }

    // 排序
    result.sort((a, b) => {
      let aValue, bValue;
      
      switch (sort) {
        case 'likes':
          aValue = a.likes || 0;
          bValue = b.likes || 0;
          break;
        case 'views':
          aValue = a.views || 0;
          bValue = b.views || 0;
          break;
        case 'comments':
          aValue = a.comments || 0;
          bValue = b.comments || 0;
          break;
        case 'date':
        default:
          aValue = new Date(a.publishedAt || a.date);
          bValue = new Date(b.publishedAt || b.date);
          break;
      }
      
      return order === 'asc' ? aValue - bValue : bValue - aValue;
    });

    // 分页
    const total = result.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedResult = result.slice(startIndex, endIndex);

    // 构建响应数据
    const responseData = {
      success: true,
      data: paginatedResult,
      pagination: {
        current: page,
        total: Math.ceil(total / limit),
        limit,
        count: paginatedResult.length,
        totalItems: total,
        hasNext: endIndex < total,
        hasPrev: page > 1
      },
      filters: {
        id,
        tag,
        search,
        category,
        featured: featured === 'true',
        sort,
        order
      },
      timestamp: new Date().toISOString(),
      processingTime: `${Date.now() - startTime}ms`,
      source: 'EdgeOne Pages Node Function',
      serverInfo: {
        runtime: 'Node.js Runtime',
        location: 'Cloud Center',
        features: ['Full Node.js compatibility', 'Long computation time', 'Complex data processing']
      }
    };

    // 可选的分析数据
    if (includeAnalytics) {
      responseData.analytics = generateAnalytics(result);
    }

    return new Response(JSON.stringify(responseData), {
      status: 200,
      headers: {
        ...headers,
        'X-Total-Count': total.toString(),
        'X-Processing-Time': `${Date.now() - startTime}ms`
      }
    });

  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      error: 'Internal Server Error',
      message: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined,
      timestamp: new Date().toISOString(),
      source: 'EdgeOne Pages Node Function'
    }), {
      status: 500,
      headers
    });
  }
}