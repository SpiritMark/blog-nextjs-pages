'use client';

import React from 'react';

export function ProjectsSection() {
  const projects = [
    {
      title: 'CodeShare Platform',
      description: '一个现代化的代码分享平台，支持实时协作编辑、语法高亮、版本控制等功能。使用React + Node.js + Socket.io构建。',
      technologies: [
        { name: 'React', color: 'bg-primary bg-opacity-20 text-primary' },
        { name: 'Node.js', color: 'bg-green-500 bg-opacity-20 text-green-400' },
        { name: 'Socket.io', color: 'bg-blue-500 bg-opacity-20 text-blue-400' },
        { name: 'MongoDB', color: 'bg-purple-500 bg-opacity-20 text-purple-400' }
      ],
      stars: 234,
      forks: 56,
      github: '#',
      demo: '#'
    },
    {
      title: 'AI Code Assistant',
      description: '基于机器学习的智能代码助手，能够自动完成代码、检测错误、优化性能。集成了多种AI模型，支持多种编程语言。',
      technologies: [
        { name: 'Python', color: 'bg-yellow-500 bg-opacity-20 text-yellow-400' },
        { name: 'TensorFlow', color: 'bg-purple-500 bg-opacity-20 text-purple-400' },
        { name: 'FastAPI', color: 'bg-blue-500 bg-opacity-20 text-blue-400' },
        { name: 'Docker', color: 'bg-green-500 bg-opacity-20 text-green-400' }
      ],
      stars: 189,
      forks: 32,
      github: '#',
      demo: '#'
    },
    {
      title: 'DevTools Dashboard',
      description: '开发者工具集合面板，整合了项目管理、性能监控、日志分析等功能。提供直观的可视化界面和强大的数据分析能力。',
      technologies: [
        { name: 'Vue.js', color: 'bg-primary bg-opacity-20 text-primary' },
        { name: 'Express', color: 'bg-green-500 bg-opacity-20 text-green-400' },
        { name: 'Redis', color: 'bg-red-500 bg-opacity-20 text-red-400' },
        { name: 'ElasticSearch', color: 'bg-orange-500 bg-opacity-20 text-orange-400' }
      ],
      stars: 167,
      forks: 28,
      github: '#',
      demo: '#'
    },
    {
      title: 'Mobile App Toolkit',
      description: '跨平台移动应用开发工具包，提供了丰富的UI组件、动画效果和原生模块。支持React Native和Flutter双框架。',
      technologies: [
        { name: 'React Native', color: 'bg-blue-500 bg-opacity-20 text-blue-400' },
        { name: 'Flutter', color: 'bg-blue-400 bg-opacity-20 text-blue-300' },
        { name: 'TypeScript', color: 'bg-gray-500 bg-opacity-20 text-gray-400' },
        { name: 'Dart', color: 'bg-green-500 bg-opacity-20 text-green-400' }
      ],
      stars: 298,
      forks: 67,
      github: '#',
      demo: '#'
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            精选项目
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            展示一些令人兴奋的开源项目和技术探索
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="glass rounded-xl p-6 transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                <div className="flex space-x-2">
                  <a 
                    href={project.github} 
                    className="text-gray-400 hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fab fa-github text-xl"></i>
                  </a>
                  <a 
                    href={project.demo} 
                    className="text-gray-400 hover:text-primary transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <i className="fas fa-external-link-alt text-xl"></i>
                  </a>
                </div>
              </div>
              
              <p className="text-gray-400 mb-4">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, techIndex) => (
                  <span 
                    key={techIndex} 
                    className={`${tech.color} px-3 py-1 rounded-full text-sm`}
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center text-sm text-gray-400">
                <i className="fas fa-star mr-2"></i>
                <span>{project.stars} stars</span>
                <i className="fas fa-code-branch ml-4 mr-2"></i>
                <span>{project.forks} forks</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
