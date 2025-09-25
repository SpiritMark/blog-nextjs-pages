import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CodeGeek - 前微软研发 | NextJS技术博客',
  description: '前微软研发工程师，8年老码农分享有趣的开源项目和编程知识。本站采用NextJS技术栈构建，专注全栈解决方案分享。',
  keywords: ['程序员', '微软', 'NextJS', 'TypeScript', 'React', '技术博客', '全栈开发', 'Ant Design', 'Tailwind CSS'],
  authors: [{ name: 'CodeGeek', url: 'https://codegeek.example.com' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#6366f1',
  icons: {
    icon: '/avatar.jpg',
    apple: '/avatar.jpg',
  },
  openGraph: {
    title: 'CodeGeek - 前微软研发 | NextJS技术博客',
    description: '前微软研发工程师，8年老码农分享有趣的开源项目和编程知识。本站采用NextJS技术栈构建，专注全栈解决方案分享。',
    type: 'website',
    locale: 'zh_CN',
    siteName: 'CodeGeek Tech Blog',
    images: [
      {
        url: '/avatar.jpg',
        width: 800,
        height: 600,
        alt: 'CodeGeek Avatar',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'CodeGeek - 前微软研发 | NextJS技术博客',
    description: '前微软研发工程师，8年老码农分享有趣的开源项目和编程知识。NextJS全栈解决方案专家。',
    images: ['/avatar.jpg'],
    creator: '@codegeek_dev',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" className="scroll-smooth">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <script src="https://cdn.tailwindcss.com" async />
      </head>
      <body className={`${inter.className} bg-gradient-to-br from-dark-bg via-slate-900 to-dark-bg text-white theme-transition`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
