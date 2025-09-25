'use client';

import React from 'react';
import Image from 'next/image';

interface UserCardProps {
  name?: string;
  title?: string;
  bio?: string;
  avatarUrl?: string;
  size?: 'small' | 'medium' | 'large';
  showDetails?: boolean;
}

export function UserCard({ 
  name = 'CodeGeek',
  title = '前微软研发 | 8年老码农',
  bio = '分享有趣的开源项目和编程相关的知识',
  avatarUrl = '/avatar.jpg',
  size = 'medium',
  showDetails = true
}: UserCardProps) {
  const sizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-16 h-16',
    large: 'w-24 h-24'
  };

  const textSizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg'
  };

  return (
    <div className="flex items-center space-x-4 p-4 bg-gray-800 rounded-lg">
      <div className={`${sizeClasses[size]} relative rounded-full overflow-hidden border-2 border-primary`}>
        <Image
          src={avatarUrl}
          alt={`${name} avatar`}
          fill
          className="object-cover"
          priority
        />
      </div>
      
      {showDetails && (
        <div className="flex-1">
          <h3 className={`font-semibold text-white ${textSizeClasses[size]}`}>
            {name}
          </h3>
          <p className={`text-primary ${size === 'small' ? 'text-xs' : 'text-sm'}`}>
            {title}
          </p>
          {size !== 'small' && (
            <p className="text-gray-400 text-sm mt-1">
              {bio}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
