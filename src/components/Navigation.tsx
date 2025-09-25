'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useTheme } from './ThemeProvider';

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme, toggleTheme, isLoading } = useTheme();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setIsMenuOpen(false);
  };

  const themeText = theme === 'codegeek' ? '晓刘主题' : 'CodeGeek主题';
  const navTitle = theme === 'xiaoliu' ? (
    <div className="flex items-center">
      <div className="w-8 h-8 rounded-full flex items-center justify-center mr-2 text-black font-bold glow-xl bg-neon-blue">
        XL
      </div>
      <span className="gradient-text-xl">程序员晓刘</span>
    </div>
  ) : (
    <>
      <i className="fas fa-code mr-2"></i>CodeGeek
    </>
  );

  return (
    <nav 
      className={`fixed top-0 w-full z-50 glass transition-all duration-300 ${
        isScrolled ? 'bg-dark-bg/95 backdrop-blur-20' : 'bg-white/10 backdrop-blur-10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              {navTitle}
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="hover:text-primary transition-colors duration-300"
            >
              首页
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-primary transition-colors duration-300"
            >
              关于
            </button>
            <button
              onClick={() => scrollToSection('blog')}
              className="hover:text-primary transition-colors duration-300"
            >
              博客
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="hover:text-primary transition-colors duration-300"
            >
              项目
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="hover:text-primary transition-colors duration-300"
            >
              联系
            </button>
            <button
              onClick={toggleTheme}
              disabled={isLoading}
              className="bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white px-4 py-2 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center disabled:opacity-70"
              title="切换主题 (Ctrl/Cmd + K)"
            >
              <i className="fas fa-palette mr-2"></i>
              <span>{themeText}</span>
            </button>
          </div>
          
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:text-primary"
            >
              <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden bg-dark-surface`}>
        <div className="px-2 pt-2 pb-3 space-y-1">
          <button
            onClick={() => scrollToSection('home')}
            className="block w-full text-left px-3 py-2 hover:text-primary transition-colors duration-300"
          >
            首页
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="block w-full text-left px-3 py-2 hover:text-primary transition-colors duration-300"
          >
            关于
          </button>
          <button
            onClick={() => scrollToSection('blog')}
            className="block w-full text-left px-3 py-2 hover:text-primary transition-colors duration-300"
          >
            博客
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="block w-full text-left px-3 py-2 hover:text-primary transition-colors duration-300"
          >
            项目
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="block w-full text-left px-3 py-2 hover:text-primary transition-colors duration-300"
          >
            联系
          </button>
          <button
            onClick={toggleTheme}
            disabled={isLoading}
            className="block w-full text-left px-3 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-md hover:from-secondary hover:to-primary transition-all duration-300 disabled:opacity-70"
          >
            <i className="fas fa-palette mr-2"></i>
            <span>{themeText}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
