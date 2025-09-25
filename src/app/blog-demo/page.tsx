'use client';

import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import BlogAPI, { EdgeBlogAPI, NodeBlogAPI, BlogAPIError, ApiResponse } from '@/utils/blogApi';

export default function BlogDemoPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'edge' | 'node' | 'unified'>('edge');

  // Edge Function 演示功能
  const edgeFunctions = {
    getAllPosts: async () => {
      setLoading(true);
      try {
        const data = await EdgeBlogAPI.getAllPosts();
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    },
    
    getFeatured: async () => {
      setLoading(true);
      try {
        const data = await EdgeBlogAPI.getFeaturedPosts(2);
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    },
    
    searchPosts: async () => {
      setLoading(true);
      try {
        const data = await EdgeBlogAPI.searchPosts('React', { limit: 5 });
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    },
    
    getById: async () => {
      setLoading(true);
      try {
        const data = await EdgeBlogAPI.getPostById('react-hooks');
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    }
  };

  // Node Function 演示功能
  const nodeFunctions = {
    getAdvancedPosts: async () => {
      setLoading(true);
      try {
        const data = await NodeBlogAPI.getPosts({
          sort: 'likes',
          order: 'desc',
          limit: 5,
          analytics: true
        });
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    },
    
    getAnalytics: async () => {
      setLoading(true);
      try {
        const data = await NodeBlogAPI.getAnalytics();
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    },
    
    advancedSearch: async () => {
      setLoading(true);
      try {
        const data = await NodeBlogAPI.advancedSearch('性能 优化', {
          sort: 'views',
          order: 'desc',
          limit: 3
        });
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    },
    
    getPaginated: async () => {
      setLoading(true);
      try {
        const data = await NodeBlogAPI.getPosts({
          page: 1,
          limit: 2,
          sort: 'date',
          analytics: true
        });
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    }
  };

  // 统一API演示功能
  const unifiedFunctions = {
    smartGetPosts: async () => {
      setLoading(true);
      try {
        const data = await BlogAPI.getPosts({
          featured: true,
          limit: 3
        });
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    },
    
    smartSearch: async () => {
      setLoading(true);
      try {
        const data = await BlogAPI.search('AI 编程', {
          advanced: true,
          limit: 5
        });
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    },
    
    getWithAnalytics: async () => {
      setLoading(true);
      try {
        const data = await BlogAPI.getAnalytics();
        setResult(data);
        setError(null);
      } catch (err) {
        handleError(err);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleError = (err: unknown) => {
    if (err instanceof BlogAPIError) {
      setError(`${err.name}: ${err.message} (Status: ${err.status || 'Unknown'})`);
    } else if (err instanceof Error) {
      setError(`Error: ${err.message}`);
    } else {
      setError('Unknown error occurred');
    }
    setResult(null);
  };

  const formatJson = (obj: any) => {
    return JSON.stringify(obj, null, 2);
  };

  return (
    <>
      <Navigation />
      
      <main className="min-h-screen bg-gradient-to-br from-dark-bg via-slate-900 to-dark-bg text-white pt-24">
        {/* 头部介绍 */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              EdgeOne Pages Functions 演示
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
              基于EdgeOne Pages Functions文档实现的博客数据API，支持Edge Functions和Node Functions两种类型
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto text-left">
              <div className="glass p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-primary mb-3">Edge Functions</h3>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li>✅ 超低延迟访问</li>
                  <li>✅ 毫秒级冷启动</li>
                  <li>✅ 全球边缘节点</li>
                  <li>✅ 高并发处理</li>
                </ul>
              </div>
              <div className="glass p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-secondary mb-3">Node Functions</h3>
                <ul className="text-sm text-gray-300 space-y-2">
                  <li>✅ 完整Node.js兼容性</li>
                  <li>✅ 复杂数据处理</li>
                  <li>✅ 长计算时间支持</li>
                  <li>✅ 丰富的Node.js生态</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 功能演示区域 */}
        <section className="py-12">
          <div className="max-w-6xl mx-auto px-4">
            {/* Tab导航 */}
            <div className="flex justify-center mb-8">
              <div className="bg-dark-surface p-1 rounded-lg">
                {[
                  { key: 'edge', label: 'Edge Functions', icon: '⚡' },
                  { key: 'node', label: 'Node Functions', icon: '🚀' },
                  { key: 'unified', label: 'Unified API', icon: '🎯' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`px-6 py-3 rounded-md font-medium transition-all duration-200 ${
                      activeTab === tab.key
                        ? 'bg-primary text-white'
                        : 'text-gray-400 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    {tab.icon} {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* 功能按钮区域 */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold mb-6">
                  {activeTab === 'edge' && '⚡ Edge Functions 演示'}
                  {activeTab === 'node' && '🚀 Node Functions 演示'}
                  {activeTab === 'unified' && '🎯 统一API演示'}
                </h3>

                {/* Edge Functions 按钮 */}
                {activeTab === 'edge' && (
                  <div className="space-y-3">
                    <button
                      onClick={edgeFunctions.getAllPosts}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">获取所有文章</div>
                      <div className="text-sm text-gray-400">超低延迟获取博客列表</div>
                    </button>
                    
                    <button
                      onClick={edgeFunctions.getFeatured}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">获取精选文章</div>
                      <div className="text-sm text-gray-400">快速获取推荐内容</div>
                    </button>
                    
                    <button
                      onClick={edgeFunctions.searchPosts}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">搜索文章</div>
                      <div className="text-sm text-gray-400">搜索 &apos;React&apos; 相关文章</div>
                    </button>
                    
                    <button
                      onClick={edgeFunctions.getById}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">获取特定文章</div>
                      <div className="text-sm text-gray-400">获取React Hooks文章详情</div>
                    </button>
                  </div>
                )}

                {/* Node Functions 按钮 */}
                {activeTab === 'node' && (
                  <div className="space-y-3">
                    <button
                      onClick={nodeFunctions.getAdvancedPosts}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">高级查询</div>
                      <div className="text-sm text-gray-400">按点赞数排序，包含分析数据</div>
                    </button>
                    
                    <button
                      onClick={nodeFunctions.getAnalytics}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">获取统计分析</div>
                      <div className="text-sm text-gray-400">复杂数据统计和分析</div>
                    </button>
                    
                    <button
                      onClick={nodeFunctions.advancedSearch}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">高级搜索</div>
                      <div className="text-sm text-gray-400">搜索&apos;性能 优化&apos;并按浏览量排序</div>
                    </button>
                    
                    <button
                      onClick={nodeFunctions.getPaginated}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">分页查询</div>
                      <div className="text-sm text-gray-400">分页获取数据，包含统计信息</div>
                    </button>
                  </div>
                )}

                {/* 统一API按钮 */}
                {activeTab === 'unified' && (
                  <div className="space-y-3">
                    <button
                      onClick={unifiedFunctions.smartGetPosts}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">智能获取文章</div>
                      <div className="text-sm text-gray-400">自动选择最适合的函数类型</div>
                    </button>
                    
                    <button
                      onClick={unifiedFunctions.smartSearch}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">智能搜索</div>
                      <div className="text-sm text-gray-400">根据需求选择Edge或Node函数</div>
                    </button>
                    
                    <button
                      onClick={unifiedFunctions.getWithAnalytics}
                      disabled={loading}
                      className="w-full glass p-4 rounded-lg text-left hover:bg-gray-700 transition-colors disabled:opacity-50"
                    >
                      <div className="font-semibold">获取分析数据</div>
                      <div className="text-sm text-gray-400">使用Node函数获取复杂统计</div>
                    </button>
                  </div>
                )}
              </div>

              {/* 结果显示区域 */}
              <div className="space-y-4">
                <h3 className="text-2xl font-bold mb-6">📊 API 响应结果</h3>
                
                <div className="glass p-6 rounded-xl h-96 overflow-auto">
                  {loading && (
                    <div className="flex items-center justify-center h-full">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                      <span className="ml-3 text-gray-400">正在请求数据...</span>
                    </div>
                  )}
                  
                  {error && (
                    <div className="text-red-400 p-4 bg-red-900/20 rounded-lg">
                      <h4 className="font-semibold mb-2">❌ 错误信息:</h4>
                      <pre className="text-sm whitespace-pre-wrap">{error}</pre>
                    </div>
                  )}
                  
                  {result && !loading && !error && (
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-green-400">✅ 请求成功</h4>
                        {result.processingTime && (
                          <span className="text-sm text-gray-400">
                            处理时间: {result.processingTime}
                          </span>
                        )}
                      </div>
                      <pre className="text-xs text-gray-300 whitespace-pre-wrap">
                        {formatJson(result)}
                      </pre>
                    </div>
                  )}
                  
                  {!result && !loading && !error && (
                    <div className="flex items-center justify-center h-full text-gray-400">
                      点击上方按钮开始测试API功能
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 技术说明 */}
        <section className="py-12 bg-dark-surface">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-8">🎯 技术特性对比</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-600">
                    <th className="p-4 font-semibold">特性</th>
                    <th className="p-4 font-semibold text-primary">Edge Functions</th>
                    <th className="p-4 font-semibold text-secondary">Node Functions</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-gray-700">
                    <td className="p-4 font-medium">运行位置</td>
                    <td className="p-4">全球边缘节点</td>
                    <td className="p-4">云中心</td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="p-4 font-medium">冷启动时间</td>
                    <td className="p-4 text-green-400">毫秒级</td>
                    <td className="p-4 text-yellow-400">相对较长</td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="p-4 font-medium">延迟性能</td>
                    <td className="p-4 text-green-400">极低</td>
                    <td className="p-4 text-yellow-400">较低</td>
                  </tr>
                  <tr className="border-b border-gray-700">
                    <td className="p-4 font-medium">运行时环境</td>
                    <td className="p-4">Edge Runtime</td>
                    <td className="p-4">Node.js Runtime</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium">适用场景</td>
                    <td className="p-4">高并发、延迟敏感、短执行时间</td>
                    <td className="p-4">深度依赖Node.js生态、复杂数据处理、较长执行时间</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </>
  );
}