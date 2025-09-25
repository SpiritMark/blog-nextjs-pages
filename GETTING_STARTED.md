# 快速开始指南

欢迎使用NextJS TypeScript技术博客项目！本指南将帮助您快速启动和运行项目。

## 📋 前置要求

确保您的开发环境已安装以下工具：

- **Node.js**: 18.0.0 或更高版本
- **npm**: 8.0.0 或更高版本（或 yarn、pnpm）
- **Git**: 最新版本

## 🚀 安装和启动

### 1. 克隆项目

```bash
git clone <your-repo-url>
cd nextjs-ts-antd-redux-storybook-starter
```

### 2. 安装依赖

```bash
# 使用 npm
npm install

# 或使用 yarn
yarn install

# 或使用 pnpm
pnpm install
```

### 3. 启动开发服务器

```bash
# 使用 npm
npm run dev

# 或使用 yarn
yarn dev

# 或使用 pnpm
pnpm dev
```

### 4. 访问应用

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

## 🎨 主要功能

### 主题切换
- 点击导航栏的主题按钮切换主题
- 支持 CodeGeek 和程序员晓刘两种主题风格
- 快捷键：`Ctrl/Cmd + K`

### 博客功能
- 访问 `/blog` 查看博客列表
- 点击文章标题查看详情
- 支持搜索和标签筛选
- 文章详情页支持点赞和评论

### 响应式设计
- 完美适配桌面、平板、手机
- 移动端支持汉堡菜单

## 🛠️ 开发命令

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 启动生产服务器
npm run start

# 代码检查
npm run lint

# 代码格式化
npm run lint:fix

# 类型检查
npm run type-check

# 运行测试
npm run test

# 启动 Storybook
npm run storybook

# 构建 Storybook
npm run build-storybook
```

## 📁 关键文件说明

### 页面文件
- `src/app/page.tsx` - 主页
- `src/app/layout.tsx` - 根布局
- `src/app/blog/page.tsx` - 博客列表页
- `src/app/blog/[slug]/page.tsx` - 博客详情页

### 组件文件
- `src/components/Navigation.tsx` - 导航栏
- `src/components/HeroSection.tsx` - 首页英雄区域
- `src/components/ThemeProvider.tsx` - 主题管理
- `src/components/BlogSection.tsx` - 博客区域

### 配置文件
- `next.config.js` - NextJS 配置
- `tailwind.config.js` - Tailwind CSS 配置
- `tsconfig.json` - TypeScript 配置
- `package.json` - 项目依赖和脚本

## 🎯 自定义配置

### 修改主题色彩

编辑 `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'primary': '#your-color',    // 主色调
        'secondary': '#your-color',  // 次要色调
        'accent': '#your-color',     // 强调色
      }
    }
  }
}
```

### 添加新页面

1. 在 `src/app/` 目录下创建新文件夹
2. 添加 `page.tsx` 文件
3. 导出默认的 React 组件

### 修改博客内容

编辑 `src/app/blog/[slug]/page.tsx` 中的 `blogData` 对象添加新文章。

## 🔧 故障排除

### 依赖安装问题

```bash
# 清除缓存
npm cache clean --force

# 删除 node_modules 重新安装
rm -rf node_modules
npm install
```

### 端口占用问题

```bash
# 使用不同端口启动
npm run dev -- -p 3001
```

### TypeScript 错误

```bash
# 重新生成类型声明
npm run type-check
```

## 📚 进一步学习

- [NextJS 官方文档](https://nextjs.org/docs)
- [TypeScript 手册](https://www.typescriptlang.org/docs/)
- [Ant Design 组件库](https://ant.design/components/overview-cn)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [Redux Toolkit 指南](https://redux-toolkit.js.org/)

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支：`git checkout -b feature/amazing-feature`
3. 提交更改：`git commit -m 'Add amazing feature'`
4. 推送到分支：`git push origin feature/amazing-feature`
5. 提交 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

---

🎉 **恭喜！** 您已经成功启动了NextJS技术博客项目！

如果遇到任何问题，请查看[GitHub Issues](https://github.com/your-repo/issues)或创建新的issue。
