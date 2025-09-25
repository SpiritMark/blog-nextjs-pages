/**
 * 博客API客户端工具
 * 封装对EdgeOne Pages Functions的调用
 */

// API响应接口
export interface ApiResponse {
  success: boolean;
  data: any;
  timestamp?: string;
  processingTime?: string;
  source?: string;
  error?: string;
  message?: string;
}

// API配置
const API_CONFIG = {
  // Edge Function - 超低延迟，适合高并发访问
  EDGE_FUNCTION_URL: '/edge-functions/blog-data',
  // Node Function - 完整Node.js兼容性，适合复杂数据处理
  NODE_FUNCTION_URL: '/node-functions/blog-advanced',
  // 默认超时时间
  TIMEOUT: 10000
};

// 错误类型定义
export class BlogAPIError extends Error {
  constructor(
    message: string,
    public status?: number,
    public code?: string,
    public details?: any
  ) {
    super(message);
    this.name = 'BlogAPIError';
  }
}

// 请求配置接口
interface RequestConfig {
  timeout?: number;
  headers?: Record<string, string>;
}

// 通用请求函数
async function request<T>(
  url: string, 
  params: Record<string, string | number | boolean> = {},
  config: RequestConfig = {}
): Promise<T> {
  const searchParams = new URLSearchParams();
  
  // 构建查询参数
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      searchParams.append(key, String(value));
    }
  });
  
  const queryString = searchParams.toString();
  const fullUrl = queryString ? `${url}?${queryString}` : url;
  
  // 设置超时
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, config.timeout || API_CONFIG.TIMEOUT);
  
  try {
    const response = await fetch(fullUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...config.headers
      },
      signal: controller.signal
    });
    
    clearTimeout(timeoutId);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new BlogAPIError(
        errorData.message || `HTTP ${response.status}: ${response.statusText}`,
        response.status,
        errorData.code,
        errorData
      );
    }
    
    const data = await response.json();
    return data;
    
  } catch (error) {
    clearTimeout(timeoutId);
    
    if (error instanceof Error && error.name === 'AbortError') {
      throw new BlogAPIError('Request timeout', 408, 'TIMEOUT');
    }
    
    if (error instanceof BlogAPIError) {
      throw error;
    }
    
    const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
    throw new BlogAPIError(
      errorMessage,
      500,
      'UNKNOWN_ERROR',
      error
    );
  }
}

// Edge Function API 客户端
export class EdgeBlogAPI {
  /**
   * 获取所有博客文章（Edge Function）
   * 适合高并发、低延迟场景
   */
  static async getAllPosts(options: {
    tag?: string;
    search?: string;
    featured?: boolean;
    limit?: number;
  } = {}) {
    const params: Record<string, string | number | boolean> = { ...options };
    
    if (options.featured !== undefined) {
      params.featured = options.featured ? 'true' : 'false';
    }
    
    return request<ApiResponse>(API_CONFIG.EDGE_FUNCTION_URL, params);
  }
  
  /**
   * 根据ID获取特定博客文章（Edge Function）
   */
  static async getPostById(id: string) {
    return request<ApiResponse>(API_CONFIG.EDGE_FUNCTION_URL, { id });
  }
  
  /**
   * 获取精选文章（Edge Function）
   */
  static async getFeaturedPosts(limit?: number) {
    const params: Record<string, string | number | boolean> = {
      featured: 'true'
    };
    
    if (limit !== undefined) {
      params.limit = limit;
    }
    
    return request<ApiResponse>(API_CONFIG.EDGE_FUNCTION_URL, params);
  }
  
  /**
   * 搜索文章（Edge Function）
   */
  static async searchPosts(query: string, options: {
    tag?: string;
    limit?: number;
  } = {}) {
    return request<ApiResponse>(API_CONFIG.EDGE_FUNCTION_URL, {
      search: query,
      ...options
    });
  }
}

// Node Function API 客户端
export class NodeBlogAPI {
  /**
   * 获取博客文章（Node Function）
   * 支持复杂查询和分析功能
   */
  static async getPosts(options: {
    tag?: string;
    search?: string;
    category?: string;
    featured?: boolean;
    sort?: 'date' | 'likes' | 'views' | 'comments';
    order?: 'asc' | 'desc';
    page?: number;
    limit?: number;
    analytics?: boolean;
  } = {}) {
    const params: Record<string, string | number | boolean> = {
      ...options
    };
    
    if (options.featured !== undefined) {
      params.featured = options.featured ? 'true' : 'false';
    }
    
    if (options.analytics !== undefined) {
      params.analytics = options.analytics ? 'true' : 'false';
    }
    
    return request<ApiResponse>(API_CONFIG.NODE_FUNCTION_URL, params);
  }
  
  /**
   * 根据ID获取特定博客文章（Node Function）
   */
  static async getPostById(id: string) {
    return request<ApiResponse>(API_CONFIG.NODE_FUNCTION_URL, { id });
  }
  
  /**
   * 获取博客统计数据（Node Function）
   */
  static async getAnalytics() {
    return request<ApiResponse>(API_CONFIG.NODE_FUNCTION_URL, {
      analytics: 'true',
      limit: 0 // 获取全部数据进行统计
    });
  }
  
  /**
   * 高级搜索（Node Function）
   */
  static async advancedSearch(query: string, options: {
    category?: string;
    sort?: 'date' | 'likes' | 'views' | 'comments';
    order?: 'asc' | 'desc';
    page?: number;
    limit?: number;
  } = {}) {
    return request<ApiResponse>(API_CONFIG.NODE_FUNCTION_URL, {
      search: query,
      ...options
    });
  }
}

// 统一API客户端（自动选择最适合的函数类型）
export class BlogAPI {
  /**
   * 获取文章列表 - 优先使用Edge Function
   */
  static async getPosts(options: {
    tag?: string;
    search?: string;
    featured?: boolean;
    limit?: number;
    useAdvanced?: boolean; // 强制使用Node Function
  } = {}) {
    if (options.useAdvanced) {
      return NodeBlogAPI.getPosts(options);
    }
    return EdgeBlogAPI.getAllPosts(options);
  }
  
  /**
   * 获取单篇文章 - 优先使用Edge Function
   */
  static async getPost(id: string, useAdvanced = false) {
    if (useAdvanced) {
      return NodeBlogAPI.getPostById(id);
    }
    return EdgeBlogAPI.getPostById(id);
  }
  
  /**
   * 搜索文章 - 自动选择合适的函数
   */
  static async search(query: string, options: {
    advanced?: boolean;
    limit?: number;
  } = {}) {
    if (options.advanced) {
      return NodeBlogAPI.advancedSearch(query, { limit: options.limit });
    }
    return EdgeBlogAPI.searchPosts(query, { limit: options.limit });
  }
  
  /**
   * 获取精选文章 - 使用Edge Function
   */
  static async getFeatured(limit?: number) {
    return EdgeBlogAPI.getFeaturedPosts(limit);
  }
  
  /**
   * 获取分析数据 - 使用Node Function
   */
  static async getAnalytics() {
    return NodeBlogAPI.getAnalytics();
  }
}

// 导出默认客户端
export default BlogAPI;