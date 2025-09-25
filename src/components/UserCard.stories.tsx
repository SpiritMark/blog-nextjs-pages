import type { Meta, StoryObj } from '@storybook/react';
import { UserCard } from './UserCard';

const meta: Meta<typeof UserCard> = {
  title: 'Components/UserCard',
  component: UserCard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '用户卡片组件，展示用户头像、姓名、职位和简介信息。支持不同尺寸和显示模式。',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: '头像尺寸',
    },
    showDetails: {
      control: { type: 'boolean' },
      description: '是否显示用户详细信息',
    },
    name: {
      control: { type: 'text' },
      description: '用户姓名',
    },
    title: {
      control: { type: 'text' },
      description: '用户职位',
    },
    bio: {
      control: { type: 'text' },
      description: '用户简介',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    name: 'CodeGeek',
    title: '前微软研发 | 8年老码农',
    bio: '分享有趣的开源项目和编程相关的知识',
    size: 'medium',
    showDetails: true,
  },
};

export const Small: Story = {
  args: {
    name: 'CodeGeek',
    title: '前微软研发工程师',
    bio: '8年全栈开发经验，NextJS专家',
    size: 'small',
    showDetails: true,
  },
};

export const Large: Story = {
  args: {
    name: 'CodeGeek',
    title: '前微软研发 | 8年老码农',
    bio: '分享有趣的开源项目和编程相关的知识。专注NextJS全栈解决方案，构建高性能Web应用。',
    size: 'large',
    showDetails: true,
  },
};

export const AvatarOnly: Story = {
  args: {
    name: 'CodeGeek',
    title: '前微软研发 | 8年老码农',
    bio: '分享有趣的开源项目和编程相关的知识',
    size: 'medium',
    showDetails: false,
  },
};

export const ProgrammerXiaoLiu: Story = {
  args: {
    name: '程序员晓刘',
    title: '前微软研发 | NextJS专家',
    bio: '8年老码农，专注NextJS全栈解决方案，分享有趣的开源项目',
    size: 'medium',
    showDetails: true,
  },
};
