/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静态导出配置 - 专为EdgeOne Pages优化
  output: 'export',
  trailingSlash: true,
  
  // 性能优化
  reactStrictMode: true,
  swcMinify: true,
  
  // 静态资源配置
  images: {
    unoptimized: true,
  },
  
  // 禁用服务端相关功能以减小包体积
  experimental: {},
  
  // 简化webpack配置
  webpack: (config, { dev, isServer }) => {
    if (!dev && !isServer) {
      // 优化包体积
      config.optimization.usedExports = true;
      config.optimization.sideEffects = false;
    }
    return config;
  },
}

module.exports = nextConfig