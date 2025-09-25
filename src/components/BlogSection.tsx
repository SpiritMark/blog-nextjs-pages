'use client';

import React from 'react';
import Link from 'next/link';

export function BlogSection() {
  const blogPosts = [
    {
      id: 'react-hooks',
      title: '深入理解React Hooks的工作原理',
      date: '2024年9月20日',
      readTime: '8分钟阅读',
      description: 'React Hooks改变了我们编写组件的方式，本文将深入探讨Hooks的实现原理，以及如何正确使用它们来构建更优雅的React应用...',
      tag: 'React',
      tagColor: 'bg-blue-500',
      icon: 'fab fa-react',
      likes: 128,
      comments: 23,
      gradient: 'from-primary to-secondary'
    },
    {
      id: 'nodejs-performance',
      title: 'Node.js性能优化实战指南',
      date: '2024年9月18日',
      readTime: '12分钟阅读',
      description: '在高并发场景下，Node.js的性能优化变得至关重要。本文将从多个维度分析性能瓶颈，并提供实用的优化策略...',
      tag: 'Node.js',
      tagColor: 'bg-green-500',
      icon: 'fab fa-node-js',
      likes: 95,
      comments: 18,
      gradient: 'from-green-500 to-blue-600'
    },
    {
      id: 'ai-coding',
      title: 'AI辅助编程：未来已来',
      date: '2024年9月15日',
      readTime: '15分钟阅读',
      description: '随着ChatGPT和GitHub Copilot的普及，AI辅助编程已经成为现实。让我们探讨如何充分利用AI工具提高开发效率...',
      tag: 'AI',
      tagColor: 'bg-purple-500',
      icon: 'fas fa-robot',
      likes: 156,
      comments: 42,
      gradient: 'from-purple-500 to-pink-600'
    }
  ];

  const openBlogPost = (postId: string) => {
    // 这里可以路由到博客详情页
    if (typeof window !== 'undefined') {
      window.open(`/blog/${postId}`, '_blank');
    }
  };

  return (
    <section id="blog" className="py-20 bg-gradient-to-b from-transparent to-dark-surface">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            最新博客
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            分享技术心得，记录成长历程
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article 
              key={post.id}
              className="blog-card glass rounded-xl overflow-hidden transform hover:scale-105 transition-all duration-300 cursor-pointer"
              onClick={() => openBlogPost(post.id)}
            >
              <div className={`h-48 bg-gradient-to-br ${post.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                <div className="absolute bottom-4 left-4">
                  <i className={`${post.icon} text-4xl text-white`}></i>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm">
                    {post.tag}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-400 mb-3">
                  <i className="far fa-calendar mr-2"></i>
                  <span>{post.date}</span>
                  <i className="far fa-clock ml-4 mr-2"></i>
                  <span>{post.readTime}</span>
                </div>
                
                <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-3">
                  {post.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm text-gray-400">
                    <span className="flex items-center">
                      <i className="far fa-heart mr-1"></i> {post.likes}
                    </span>
                    <span className="flex items-center">
                      <i className="far fa-comment mr-1"></i> {post.comments}
                    </span>
                  </div>
                  <span className="text-primary text-sm font-semibold">阅读更多</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Link href="/blog" className="inline-flex items-center bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105">
            查看更多文章
            <i className="fas fa-arrow-right ml-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
