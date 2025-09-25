import { UserProfile } from '@/store/user';

// 模拟API调用
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const userApi = {
  async getProfile(): Promise<UserProfile> {
    await delay(1000); // 模拟网络延迟
    
    return {
      id: '1',
      name: 'CodeGeek',
      email: 'codegeek@example.com',
      avatar: '/avatar.jpg',
      bio: '前微软研发 | 8年老码农 | 分享有趣的开源项目和编程相关的知识。专注于现代Web技术栈，特别是基于NextJS的全栈解决方案。',
      location: '中国，北京',
      website: 'https://codegeek.example.com',
      githubUrl: 'https://github.com/codegeek',
      twitterUrl: 'https://twitter.com/codegeek_dev',
      linkedinUrl: 'https://linkedin.com/in/codegeek',
    };
  },

  async updateProfile(data: Partial<UserProfile>): Promise<UserProfile> {
    await delay(800);
    
    // 模拟更新操作
    const currentProfile = await this.getProfile();
    return {
      ...currentProfile,
      ...data,
    };
  },
};
