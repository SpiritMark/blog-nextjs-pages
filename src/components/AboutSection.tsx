'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';

export function AboutSection() {
  const { theme } = useTheme();
  
  const skills = theme === 'xiaoliu' ? [
    { icon: 'fas fa-rocket', title: 'NextJS全栈', items: ['NextJS 14 95%', 'App Router 90%', 'SSR/SSG 88%', 'API Routes 92%'], color: 'text-neon-blue' },
    { icon: 'fas fa-palette', title: '前端技术', items: ['React/TypeScript 95%', 'Tailwind CSS 90%', 'Ant Design 85%', 'Redux Toolkit 88%'], color: 'text-neon-blue' },
    { icon: 'fas fa-server', title: '后端架构', items: ['Node.js 90%', 'Serverless 85%', 'RESTful API 92%', 'Database 80%'], color: 'text-neon-blue' },
    { icon: 'fas fa-microsoft', title: '微软技术', items: ['Azure 85%', '.NET Core 80%', 'TypeScript 95%', 'VS Code 98%'], color: 'text-neon-blue' },
    { icon: 'fas fa-code', title: '8年经验', items: ['架构设计 90%', '团队协作 95%', '代码审查 88%', '技术分享 92%'], color: 'text-neon-blue' },
    { icon: 'fas fa-tools', title: '开发工具', items: ['Git/GitHub 95%', 'Docker 82%', 'Vercel 90%', 'Storybook 85%'], color: 'text-neon-blue' }
  ] : [
    { icon: 'fas fa-rocket', title: 'NextJS', desc: 'App Router, SSR/SSG', color: 'text-blue-400' },
    { icon: 'fab fa-js-square', title: 'TypeScript', desc: 'ES6+, 类型安全', color: 'text-yellow-400' },
    { icon: 'fab fa-react', title: 'React 18', desc: 'Hooks, Redux Toolkit', color: 'text-blue-400' },
    { icon: 'fab fa-node-js', title: 'Node.js', desc: 'API开发, Serverless', color: 'text-green-400' },
    { icon: 'fas fa-palette', title: 'Tailwind', desc: 'Ant Design, 响应式', color: 'text-purple-400' },
    { icon: 'fab fa-microsoft', title: 'Microsoft', desc: '8年研发经验', color: 'text-orange-400' }
  ];

  const devName = theme === 'xiaoliu' ? '程序员晓刘' : 'CodeGeek';

  return (
    <section id="about" className="card-section py-20 relative">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            关于我
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            一个热爱技术、追求卓越的全栈开发者
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* 头像部分 */}
          <div className="flex justify-center md:order-1">
            <div className="relative w-64 h-64">
              <div className="absolute inset-0 bg-primary rounded-full opacity-30 animate-pulse"></div>
              <div className="absolute inset-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                <div className="w-56 h-56 rounded-full border-4 border-slate-800 bg-cover bg-center bg-no-repeat" 
                style={{
                  backgroundImage: 'url("/avatar.jpg")'
                }}>
                </div>
              </div>
            </div>
          </div>
          
          <div className="space-y-6 md:order-2">
            <div className="about-card glass p-6 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4 text-primary">
                <i className="fas fa-user-code mr-3"></i>开发者档案
              </h3>
              <div className="space-y-3">
                <p className="text-gray-300"><span className="text-secondary font-semibold">姓名:</span> {devName}</p>
                <p className="text-gray-300"><span className="text-secondary font-semibold">背景:</span> 前微软研发工程师</p>
                <p className="text-gray-300"><span className="text-secondary font-semibold">经验:</span> 8年全栈开发经验</p>
                <p className="text-gray-300"><span className="text-secondary font-semibold">专长:</span> NextJS 全栈解决方案</p>
                <p className="text-gray-300"><span className="text-secondary font-semibold">位置:</span> 中国，北京</p>
              </div>
            </div>
            
            <div className="glass p-6 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4 text-primary">
                <i className="fas fa-heart mr-3"></i>技术热情
              </h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                作为前微软研发工程师，我在8年的编程生涯中积累了丰富的技术经验。
                我热衷于分享有趣的开源项目和编程相关的知识，帮助更多开发者成长。
              </p>
              <p className="text-gray-300 leading-relaxed">
                <span className="text-primary font-semibold">本项目采用NextJS技术栈构建</span>，
                集成了TypeScript、Ant Design、Redux、Tailwind CSS等现代化工具。
                我专注于探索NextJS的全栈解决方案，从SSR优化到API设计，
                致力于构建高性能、可维护的Web应用。
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="skill-card glass p-6 rounded-xl text-center transform hover:scale-105 transition-transform duration-300">
                {theme === 'xiaoliu' ? (
                  <>
                    <div className="flex items-center mb-4">
                      <i className={`${skill.icon} text-2xl mr-3 ${skill.color}`}></i>
                      <h3 className="text-xl font-semibold">{skill.title}</h3>
                    </div>
                    <ul className="space-y-2 text-left">
                      {(skill as any).items.map((item: string, itemIndex: number) => {
                        const [name, percent] = item.split(' ');
                        return (
                          <li key={itemIndex} className="flex justify-between">
                            <span>{name}</span>
                            <span className="text-neon-green">{percent}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                ) : (
                  <>
                    <i className={`${skill.icon} text-4xl mb-4 ${skill.color}`}></i>
                    <h4 className="font-semibold text-lg mb-2">{skill.title}</h4>
                    <p className="text-sm text-gray-400">{(skill as any).desc}</p>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
