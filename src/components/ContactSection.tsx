'use client';

import React, { useState } from 'react';
import { message } from 'antd';

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      message.error('请填写所有必填字段');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // 模拟发送过程
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      message.success('消息发送成功！我会尽快回复您。');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      message.error('发送失败，请稍后重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: 'fas fa-envelope',
      title: '邮箱',
      content: 'codegeek@example.com'
    },
    {
      icon: 'fab fa-github',
      title: 'GitHub',
      content: 'github.com/codegeek'
    },
    {
      icon: 'fab fa-twitter',
      title: 'Twitter',
      content: '@codegeek_dev'
    },
    {
      icon: 'fab fa-linkedin',
      title: 'LinkedIn',
      content: 'linkedin.com/in/codegeek'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-t from-dark-surface to-transparent">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            联系我
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            有任何问题或想法？让我们开始对话吧！
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
                  <i className={`${info.icon} text-white`}></i>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{info.title}</h3>
                  <p className="text-gray-400">{info.content}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="glass p-8 rounded-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  姓名 *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-dark-card text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="请输入您的姓名"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  邮箱 *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-dark-card text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors"
                  placeholder="请输入您的邮箱地址"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  消息 *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  required
                  className="w-full bg-dark-card text-white border border-gray-600 rounded-lg px-4 py-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-none"
                  placeholder="请输入您想说的话..."
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-white py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    发送中...
                  </>
                ) : (
                  '发送消息'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
