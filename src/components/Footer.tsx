'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';

export function Footer() {
  const { theme } = useTheme();
  
  const currentYear = new Date().getFullYear();
  
  const footerTitle = theme === 'xiaoliu' ? (
    <div className="flex items-center">
      <div className="w-8 h-8 rounded-full flex items-center justify-center mr-2 text-black font-bold bg-neon-blue" style={{boxShadow: '0 0 10px var(--neon-blue)'}}>
        XL
      </div>
      <span className="gradient-text-xl">程序员晓刘</span>
    </div>
  ) : (
    <>
      <i className="fas fa-code mr-2"></i>CodeGeek
    </>
  );

  const footerSubtext = theme === 'xiaoliu' 
    ? '分享技术，点亮未来 ✨' 
    : '© 2024 CodeGeek. 保留所有权利。';

  const socialLinks = [
    { href: '#', icon: 'fab fa-github', label: 'GitHub' },
    { href: '#', icon: 'fab fa-twitter', label: 'Twitter' },
    { href: '#', icon: 'fab fa-linkedin', label: 'LinkedIn' },
    { href: '#', icon: 'fas fa-rss', label: 'RSS' }
  ];

  return (
    <footer className="bg-dark-card py-8 border-t border-gray-700">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
              {footerTitle}
            </div>
            <p className="text-gray-400 text-sm">{footerSubtext}</p>
          </div>
          
          <div className="flex space-x-6">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-gray-400 hover:text-primary transition-colors"
                aria-label={link.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className={`${link.icon} text-xl`}></i>
              </a>
            ))}
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-700 text-center">
          <p className="text-gray-400 text-sm">
            {theme === 'xiaoliu' ? (
              <>
                © {currentYear} 程序员晓刘. 保留所有权利. 由代码与热情驱动{' '}
                <span className="text-neon-blue">❤️</span>
              </>
            ) : (
              `© ${currentYear} CodeGeek. 保留所有权利. 由代码与热情驱动`
            )}
          </p>
          <div className="mt-2 flex justify-center items-center space-x-4 text-xs text-gray-500">
            <span>Built with NextJS</span>
            <span>•</span>
            <span>Powered by TypeScript</span>
            <span>•</span>
            <span>Styled with Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
