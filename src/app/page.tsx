'use client';

import React from 'react';
import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { AboutSection } from '@/components/AboutSection';
import { BlogSection } from '@/components/BlogSection';
import { ProjectsSection } from '@/components/ProjectsSection';
import { ContactSection } from '@/components/ContactSection';
import { Footer } from '@/components/Footer';
import { ThemeLoading } from '@/components/ThemeLoading';
import { BackToTop } from '@/components/BackToTop';
import { ParticleBackground } from '@/components/ParticleBackground';
import { CursorEffect } from '@/components/CursorEffect';

export default function HomePage() {
  return (
    <>
      <ThemeLoading />
      <Navigation />
      <ParticleBackground />
      <CursorEffect />
      
      <main>
        <HeroSection />
        <AboutSection />
        <BlogSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      
      <Footer />
      <BackToTop />
    </>
  );
}
