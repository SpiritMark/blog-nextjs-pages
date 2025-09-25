'use client';

import React, { useEffect, useState } from 'react';
import { useTheme } from './ThemeProvider';

export function HeroSection() {
  const { theme } = useTheme();
  const [titleText, setTitleText] = useState('CodeGeek');
  const [subtitleText, setSubtitleText] = useState('程序员的技术分享平台');

  useEffect(() => {
    // 根据主题设置不同的内容
    if (theme === 'xiaoliu') {
      setTitleText('Hello, World!');
      setSubtitleText('我是 程序员晓刘');
    } else {
      setTitleText('CodeGeek');
      setSubtitleText('程序员的技术分享平台');
    }
  }, [theme]);

  const scrollToSection = (id: string) => {
    if (typeof window === 'undefined') return;
    
    const element = document.getElementById(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="hero-section min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 code-bg opacity-20"></div>
      
      {/* 浮动粒子 */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-2 h-2 bg-primary rounded-full animate-ping"></div>
        <div className="absolute top-40 right-20 w-1 h-1 bg-secondary rounded-full animate-ping" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-32 left-1/4 w-1.5 h-1.5 bg-accent rounded-full animate-ping" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-1/3 w-1 h-1 bg-primary rounded-full animate-ping" style={{animationDelay: '3s'}}></div>
      </div>
      
      <div className="max-w-4xl mx-auto text-center px-4 relative z-10">
        <div className="mb-8">
          <h1 className={`text-5xl md:text-7xl font-bold mb-6 ${
            theme === 'xiaoliu' 
              ? 'text-white' 
              : 'bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-gradient'
          }`}>
            {titleText}
          </h1>
          
          <div className={`text-xl md:text-2xl font-mono mb-8 ${
            theme === 'xiaoliu'
              ? 'text-center'
              : 'typewriter text-gray-300'
          }`}>
            {theme === 'xiaoliu' ? (
              <span className="gradient-text-xl">{subtitleText}</span>
            ) : (
              subtitleText
            )}
          </div>
        </div>
        
        <p className={`text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed ${
          theme === 'xiaoliu' 
            ? 'text-center text-gray-300' 
            : 'text-gray-400'
        }`}>
          {theme === 'xiaoliu' ? (
            <>
              前微软研发 | 8年老码农 | 分享有趣的开源项目和编程相关的知识
              <br />
              <span className="text-neon-blue">专注NextJS全栈解决方案</span> ✨
            </>
          ) : (
            <>
              前微软研发工程师，8年全栈开发经验。本站采用 <span className="text-primary font-semibold">NextJS 技术栈</span> 构建，
              集成TypeScript + Ant Design + Redux + Tailwind CSS。分享现代Web开发的最佳实践。
            </>
          )}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => scrollToSection('blog')}
            className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 animate-glow"
          >
            开始阅读
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="border-2 border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            查看项目
          </button>
        </div>
      </div>
      
      {/* 浮动技术图标 */}
      <div className="absolute top-1/4 left-8 animate-float" style={{animationDelay: '0.5s'}}>
        <div className="glass p-4 rounded-lg text-primary">
          <i className="fab fa-js-square text-3xl"></i>
        </div>
      </div>
      <div className="absolute top-1/3 right-8 animate-float" style={{animationDelay: '1s'}}>
        <div className="glass p-4 rounded-lg text-secondary">
          <i className="fab fa-react text-3xl"></i>
        </div>
      </div>
      <div className="absolute bottom-1/4 left-1/4 animate-float" style={{animationDelay: '1.5s'}}>
        <div className="glass p-4 rounded-lg text-accent">
          <i className="fab fa-python text-3xl"></i>
        </div>
      </div>
      <div className="absolute bottom-1/3 right-1/4 animate-float" style={{animationDelay: '2s'}}>
        <div className="glass p-4 rounded-lg text-primary">
          <i className="fab fa-node-js text-3xl"></i>
        </div>
      </div>
    </section>
  );
}
