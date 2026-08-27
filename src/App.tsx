import React from 'react';
import { Toaster } from 'react-hot-toast';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ExecutionAdvantage } from './components/ExecutionAdvantage';
import { MarketCategories } from './components/MarketCategories';
import { PlatformIntro } from './components/PlatformIntro';
import { WhatWeValue } from './components/WhatWeValue';
import { FounderSection } from './components/FounderSection';
import { CompletePlatform } from './components/CompletePlatform';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const handleOpenContact = () => {
    const el = document.getElementById('contact-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F0E1] text-[#242323] selection:bg-[#74251F] selection:text-[#F9F0E1] font-sans-editorial">
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1A1919',
            color: '#F7F0E3',
            border: '1px solid rgba(116, 37, 31, 0.4)',
            borderRadius: '4px',
            fontSize: '13px',
            fontFamily: 'inherit',
            padding: '12px 16px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.25)',
          },
          success: {
            iconTheme: {
              primary: '#74251F',
              secondary: '#F7F0E3',
            },
          },
          error: {
            iconTheme: {
              primary: '#ef4444',
              secondary: '#F7F0E3',
            },
          },
        }}
      />
      {/* Sticky Minimal Navigation */}
      <Navigation onOpenContact={handleOpenContact} />

      {/* Main Content Sections */}
      <main>
        {/* 01. Hero Section */}
        <Hero />

        {/* 02. Execution Advantage Section */}
        <ExecutionAdvantage />

        {/* 03. Market Categories */}
        <MarketCategories />

        {/* 04. Platform Introduction (Oversized ACCESS, NETWORK, TIMING, EXECUTION) */}
        <PlatformIntro />

        {/* 05. What We Value When Capital Is At Stake */}
        <WhatWeValue />

        {/* 06. Founder Section */}
        <FounderSection />

        {/* 07. A Complete Equinexx Platform (3x2 Editorial Grid) */}
        <CompletePlatform />

        {/* 08. Contact Section & Editorial Form */}
        <ContactSection />
      </main>

      {/* 09. Editorial Publication Footer */}
      <Footer />
    </div>
  );
}
