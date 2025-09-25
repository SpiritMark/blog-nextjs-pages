import React from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

interface Props {
  params: { slug: string }
}

// 为静态导出生成静态参数
export async function generateStaticParams() {
  return [
    { slug: 'ai-coding' },
    { slug: 'react-hooks' },
    { slug: 'nodejs-performance' }
  ];
}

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

## 事件循环优化

理解事件循环是Node.js性能优化的基础。避免阻塞事件循环是提升性能的关键。

## 内存管理优化

避免内存泄漏，合理使用缓存，是Node.js应用稳定运行的重要保障。

## 总结

Node.js性能优化是一个系统性工程，需要从多个维度进行考虑。通过系统性的优化，可以显著提升Node.js应用的性能表现。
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
  }
};

export default function BlogPost({ params }: Props) {
  const { slug } = params;
  const post = blogData[slug];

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
              className="text-gray-300 leading-relaxed space-y-4"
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
                <div className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gray-700 text-gray-300">
                  <i className="far fa-heart"></i>
                  <span>{post.likes}</span>
                </div>
                
                <span className="flex items-center space-x-2 text-gray-400">
                  <i className="far fa-comment"></i>
                  <span>{post.comments}</span>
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