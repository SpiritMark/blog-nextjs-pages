'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');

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
      comments: 23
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
      comments: 18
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
      comments: 42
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

  const allTags = ['all', ...Array.from(new Set(blogPosts.flatMap(post => post.tags)))];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === 'all' || post.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <>
      <Navigation />
      
      <main className="min-h-screen bg-gradient-to-br from-dark-bg via-slate-900 to-dark-bg text-white pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-gradient-to-r from-primary/20 to-secondary/20">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              技术博客
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              分享前沿技术、开发经验和编程思考
            </p>
          </div>
        </section>

        {/* Search and Filter */}
        <section className="py-8 bg-dark-surface">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                <input
                  type="text"
                  placeholder="搜索文章..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-dark-card text-white pl-10 pr-4 py-3 rounded-lg border border-gray-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedTag === tag
                        ? 'bg-primary text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    {tag === 'all' ? '全部' : tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Posts */}
        {featuredPosts.length > 0 && selectedTag === 'all' && !searchQuery && (
          <section className="py-12">
            <div className="max-w-6xl mx-auto px-4">
              <h2 className="text-3xl font-bold mb-8 text-white">精选文章</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {featuredPosts.map(post => (
                  <Link key={post.id} href={`/blog/${post.id}`} className="group">
                    <article className="glass rounded-xl overflow-hidden transform hover:scale-105 transition-all duration-300">
                      <div className="h-48 bg-gradient-to-br from-primary to-secondary relative">
                        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                        <div className="absolute top-4 left-4">
                          <span className="bg-white bg-opacity-20 text-white px-3 py-1 rounded-full text-sm font-medium">
                            精选
                          </span>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-yellow-300 transition-colors">
                            {post.title}
                          </h3>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center text-sm text-gray-400 mb-3">
                          <span>{post.date}</span>
                          <span className="mx-2">•</span>
                          <span>{post.readTime}</span>
                        </div>
                        <p className="text-gray-300 text-sm line-clamp-3">
                          {post.description}
                        </p>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* All Posts */}
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-white">
              所有文章 ({filteredPosts.length})
            </h2>
            
            {filteredPosts.length === 0 ? (
              <div className="text-center py-12">
                <i className="fas fa-search text-4xl text-gray-400 mb-4"></i>
                <p className="text-gray-400 text-lg">没有找到相关文章</p>
              </div>
            ) : (
              <div className="grid gap-8">
                {filteredPosts.map(post => (
                  <Link key={post.id} href={`/blog/${post.id}`} className="group">
                    <article className="glass rounded-xl p-6 transform hover:scale-[1.02] transition-all duration-300">
                      <div className="flex flex-col md:flex-row gap-6">
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                            {post.title}
                          </h3>
                          
                          <div className="flex items-center text-sm text-gray-400 mb-4">
                            <span>{post.author}</span>
                            <span className="mx-2">•</span>
                            <span>{post.date}</span>
                            <span className="mx-2">•</span>
                            <span>{post.readTime}</span>
                          </div>
                          
                          <p className="text-gray-300 mb-4 line-clamp-3">
                            {post.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex flex-wrap gap-2">
                              {post.tags.map(tag => (
                                <span 
                                  key={tag}
                                  className="bg-primary bg-opacity-20 text-primary px-2 py-1 rounded text-xs"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                            
                            <div className="flex items-center space-x-4 text-sm text-gray-400">
                              <span className="flex items-center">
                                <i className="far fa-heart mr-1"></i> {post.likes}
                              </span>
                              <span className="flex items-center">
                                <i className="far fa-comment mr-1"></i> {post.comments}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}
