'use client';

import React from 'react';
import { Provider } from 'react-redux';
import { ConfigProvider } from 'antd';
import zhCN from 'antd/locale/zh_CN';
import { store } from '@/store';
import { ThemeProvider } from '@/components/ThemeProvider';

interface ProvidersProps {
  children: React.ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <Provider store={store}>
      <ConfigProvider
        locale={zhCN}
        theme={{
          token: {
            colorPrimary: '#6366f1',
            colorLink: '#6366f1',
            colorSuccess: '#10b981',
            colorWarning: '#f59e0b',
            colorError: '#ef4444',
            borderRadius: 8,
            fontSize: 14,
          },
          components: {
            Button: {
              primaryShadow: '0 2px 0 rgba(99, 102, 241, 0.1)',
            },
            Card: {
              headerBg: 'rgba(255, 255, 255, 0.05)',
            },
          },
        }}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </ConfigProvider>
    </Provider>
  );
}
