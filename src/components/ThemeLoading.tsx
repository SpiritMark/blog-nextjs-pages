'use client';

import React from 'react';
import { useTheme } from './ThemeProvider';

export function ThemeLoading() {
  const { isLoading, theme } = useTheme();

  if (!isLoading) return null;

  return (
    <div className="theme-loading active">
      <div className="loading-spinner"></div>
      <div className="loading-text">
        正在切换到{theme === 'xiaoliu' ? 'CodeGeek' : '程序员晓刘'}主题...
      </div>
    </div>
  );
}
