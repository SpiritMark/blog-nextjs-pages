'use client';

import React, { useEffect } from 'react';

export function ParticleBackground() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'fixed w-1 h-1 bg-primary rounded-full opacity-50 pointer-events-none z-0';
      particle.style.left = Math.random() * window.innerWidth + 'px';
      particle.style.top = window.innerHeight + 'px';
      
      document.body.appendChild(particle);
      
      const duration = Math.random() * 3000 + 2000;
      const drift = (Math.random() - 0.5) * 100;
      
      particle.animate([
        {
          transform: `translateY(0px) translateX(0px)`,
          opacity: 0.5
        },
        {
          transform: `translateY(-${window.innerHeight + 100}px) translateX(${drift}px)`,
          opacity: 0
        }
      ], {
        duration: duration,
        easing: 'linear'
      }).onfinish = () => {
        particle.remove();
      };
    };

    const interval = setInterval(createParticle, 300);
    
    return () => {
      clearInterval(interval);
    };
  }, []);

  return null;
}
