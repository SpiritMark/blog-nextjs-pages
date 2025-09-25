'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'codegeek' | 'xiaoliu';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>('codegeek');
  const [isLoading, setIsLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  const applyTheme = (newTheme: Theme) => {
    // 确保只在客户端运行
    if (typeof window !== 'undefined') {
      const html = document.documentElement;
      const body = document.body;
      
      if (newTheme === 'xiaoliu') {
        html.classList.add('xiaoliu-theme');
        body.classList.add('xiaoliu-theme');
      } else {
        html.classList.remove('xiaoliu-theme');
        body.classList.remove('xiaoliu-theme');
      }
    }
  };

  useEffect(() => {
    // 标记组件已挂载
    setMounted(true);
    
    // 从localStorage读取保存的主题，确保只在客户端运行
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as Theme;
      if (savedTheme && (savedTheme === 'codegeek' || savedTheme === 'xiaoliu')) {
        setTheme(savedTheme);
        applyTheme(savedTheme);
      }
    }
  }, []);

  const toggleTheme = async () => {
    if (isLoading) return;
    
    setIsLoading(true);
    
    // 延迟切换，显示loading效果
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const newTheme: Theme = theme === 'codegeek' ? 'xiaoliu' : 'codegeek';
    setTheme(newTheme);
    applyTheme(newTheme);
    
    // 保存到localStorage，确保只在客户端运行
    if (typeof window !== 'undefined') {
      localStorage.setItem('theme', newTheme);
    }
    
    // 延迟结束loading
    setTimeout(() => {
      setIsLoading(false);
    }, 800);
  };

  // 在挂载完成之前，使用默认主题防止hydration不匹配
  if (!mounted) {
    return (
      <ThemeContext.Provider value={{ theme: 'codegeek', toggleTheme: () => {}, isLoading: false }}>
        {children}
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isLoading }}>
      {children}
    </ThemeContext.Provider>
  );
}
