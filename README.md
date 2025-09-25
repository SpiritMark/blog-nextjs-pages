# NextJS TypeScript Ant Design Redux Storybook Starter

前微软研发工程师打造的现代化NextJS全栈项目模板。8年开发经验沉淀，集成TypeScript、Ant Design、Redux、Storybook等最新技术栈，分享有趣的开源项目和编程相关的知识。

## ✨ 特性

- ⚡ **NextJS 14**: 使用最新的App Router和服务端组件，8年实战经验优化
- 🔷 **TypeScript**: 完整的类型安全支持，微软技术栈深度应用
- 🎨 **Ant Design**: 企业级UI组件库，专业界面设计
- 🔄 **Redux Toolkit**: 现代化的状态管理解决方案
- 📚 **Storybook**: 组件开发和文档，提升开发效率
- 🌊 **Tailwind CSS**: 原子化CSS框架，快速响应式设计
- 🌙 **双主题切换**: CodeGeek主题 ⇄ 程序员晓刘霓虹主题
- 👤 **个性化头像**: 使用自定义头像，统一应用到所有头像相关的地方
- 📱 **响应式设计**: 完美适配桌面端和移动端
- ⚡ **性能优化**: SSR/SSG、代码分割、图片优化
- 🔍 **SEO友好**: 完整的SEO优化和元数据
- 🧪 **测试支持**: Jest + Testing Library
- 📝 **完整博客系统**: 文章列表、详情、评论功能
- 🎯 **开发体验**: ESLint、Prettier、热重载

## 🚀 快速开始

1. **克隆项目**
   ```bash
   git clone <your-repo-url>
   cd nextjs-ts-antd-redux-storybook-starter
   ```

2. **安装依赖**
   ```bash
   npm install
   # 或者
   yarn install
   # 或者
   pnpm install
   ```

3. **启动开发服务器**
   ```bash
   npm run dev
   # 或者
   yarn dev
   # 或者
   pnpm dev
   ```

4. **打开浏览器**
   访问 [http://localhost:3000](http://localhost:3000) 查看应用

5. **启动Storybook（可选）**
   ```bash
   npm run storybook
   ```
   访问 [http://localhost:6006](http://localhost:6006) 查看组件文档

## 📁 项目结构

```
├── src/
│   ├── app/                    # NextJS App Router页面
│   │   ├── layout.tsx         # 根布局
│   │   ├── page.tsx           # 主页
│   │   ├── globals.css        # 全局样式
│   │   └── blog/              # 博客页面
│   │       ├── page.tsx       # 博客列表
│   │       └── [slug]/        # 博客详情
│   ├── components/            # React组件
│   │   ├── Navigation.tsx     # 导航栏
│   │   ├── HeroSection.tsx    # 首页英雄区域
│   │   ├── BlogSection.tsx    # 博客区域
│   │   └── ...               # 其他组件
│   ├── store/                 # Redux状态管理
│   │   ├── index.ts          # Store配置
│   │   ├── rootReducers.ts   # 根Reducer
│   │   └── user/             # 用户模块
│   ├── api/                   # API接口
│   ├── utils/                 # 工具函数
│   ├── types/                 # TypeScript类型定义
│   └── styles/                # 样式文件
├── public/                    # 静态资源
├── .storybook/               # Storybook配置
├── package.json              # 依赖配置
├── tsconfig.json             # TypeScript配置
├── next.config.js            # NextJS配置
├── tailwind.config.js        # Tailwind CSS配置
└── README.md                 # 项目说明
```

## 🎨 设计特色

### 首页 (index.html)
- **英雄区域**: 带有打字机效果的标题动画
- **关于我**: 个人技能展示卡片
- **博客预览**: 最新文章卡片展示
- **项目展示**: 开源项目和技术栈
- **联系表单**: 交互式联系方式

### 博客文章页面
- **进度条**: 阅读进度可视化
- **目录导航**: 自动生成的文章大纲
- **代码高亮**: 语法高亮和代码复制功能
- **评论系统**: 模拟评论功能
- **相关文章**: 推荐阅读

## 🛠️ 技术栈

- **HTML5**: 语义化标签
- **Tailwind CSS**: 实用优先的CSS框架
- **JavaScript (ES6+)**: 现代JavaScript特性
- **Font Awesome**: 图标库
- **Prism.js**: 代码语法高亮

## 💡 功能特性

### 主题切换功能 🎨
- ✅ **双主题支持**: CodeGeek经典主题 ⇄ 程序员晓刘霓虹主题
- ✅ **一键切换**: 导航栏主题按钮，支持桌面和移动端
- ✅ **键盘快捷键**: `Ctrl/Cmd + K` 快速切换
- ✅ **Loading动画**: 美观的切换过渡效果
- ✅ **智能记忆**: 自动保存并恢复用户的主题选择
- ✅ **完全重建**: 每个主题都有独特的配色、头像、文案
- ✅ **切换反馈**: 主题切换成功提示
- ✅ **防重复操作**: 切换过程中的防抖处理

### 交互功能
- ✅ 平滑滚动导航
- ✅ 移动端响应式菜单
- ✅ 粒子动画背景
- ✅ 鼠标跟随光标效果
- ✅ 滚动触发动画
- ✅ 代码复制功能
- ✅ 表单提交处理
- ✅ 点赞和分享功能

### 视觉效果
- ✅ 渐变背景和玻璃拟态效果
- ✅ 悬停动画和过渡效果
- ✅ 打字机文本动画
- ✅ 浮动元素动画
- ✅ 发光按钮效果
- ✅ 进度指示器

## 📱 响应式设计

- **桌面端** (1024px+): 完整功能和布局
- **平板端** (768px-1023px): 优化的双列布局
- **移动端** (320px-767px): 单列布局，移动优先设计

## 🎯 浏览器支持

- ✅ Chrome (推荐)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ IE11+ (部分功能可能不支持)

## 🔧 自定义配置

### 颜色主题
在HTML文件的`<script>`标签中修改Tailwind配置：

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        'primary': '#6366f1',      // 主色调
        'secondary': '#8b5cf6',    // 次要色调
        'accent': '#06b6d4',       // 强调色
        'dark-bg': '#0f172a',      // 深色背景
        'dark-surface': '#1e293b', // 深色表面
        'dark-card': '#334155'     // 深色卡片
      }
    }
  }
}
```

### 动画效果
在`script.js`中自定义动画参数：

```javascript
// 粒子生成频率
setInterval(createParticle, 300); // 毫秒

// 内存缓存大小
this.maxMemoryItems = 1000;

// 动画持续时间
const duration = Math.random() * 3000 + 2000;
```

## 📈 性能优化

- **CDN资源**: 使用CDN加载外部库
- **图片优化**: 使用适当的图片格式和尺寸
- **代码压缩**: 生产环境建议压缩CSS和JS
- **缓存策略**: 合理设置缓存头
- **懒加载**: 大图片和非关键资源延迟加载

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

- [Tailwind CSS](https://tailwindcss.com/) - 优秀的CSS框架
- [Font Awesome](https://fontawesome.com/) - 丰富的图标库
- [Prism.js](https://prismjs.com/) - 代码语法高亮
- 所有为开源社区做出贡献的开发者们

## 📞 联系方式

- 邮箱: codegeek@example.com
- GitHub: [@codegeek](https://github.com/codegeek)
- Twitter: [@codegeek_dev](https://twitter.com/codegeek_dev)

---

⭐ 如果这个项目对你有帮助，请给它一个星标！
