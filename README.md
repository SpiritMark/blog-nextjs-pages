# CodeGeek - 炫酷程序员博客

一个使用HTML和Tailwind CSS构建的现代化程序员博客网站，具有炫酷的动画效果和响应式设计。

## ✨ 特性

- 🎨 **现代化设计**: 使用Tailwind CSS构建的美观界面
- 🌙 **双主题切换**: CodeGeek主题 ⇄ 程序员晓刘霓虹主题
- 📱 **响应式布局**: 完美适配桌面端和移动端
- ⚡ **动画效果**: 丰富的CSS动画和交互效果
- 🔧 **技术展示**: 展示各种编程技术和项目
- 📝 **博客系统**: 完整的博客文章展示和阅读体验
- 🎯 **性能优化**: 轻量级，加载速度快
- 🔍 **SEO友好**: 良好的搜索引擎优化
- 💾 **主题记忆**: 自动保存用户的主题选择

## 🚀 快速开始

1. **克隆项目**
   ```bash
   git clone <your-repo-url>
   cd nextjs-ts-antd-redux-storybook-starter
   ```

2. **打开主页**
   - 在浏览器中打开 `index.html` 文件
   - 或者使用Live Server扩展在VS Code中运行

3. **体验主题切换**
   - 点击导航栏右侧的"🎨 晓刘主题"按钮切换主题
   - 或使用键盘快捷键 `Ctrl/Cmd + K` 快速切换
   - 移动端可在汉堡菜单中找到主题切换选项

## 📁 项目结构

```
├── index.html              # 主页
├── script.js              # 交互功能和动画
├── blog-react-hooks.html  # React Hooks博客文章
├── blog-nodejs-performance.html  # Node.js性能优化文章
├── blog-ai-coding.html    # AI编程文章
└── README.md              # 项目说明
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
