import React from 'react';
import { motion } from 'motion/react';
import { SectionTag } from './SectionTag';
// import { HeroGlobe } from './HeroGlobe';
import { HeroNetworkConstellation } from './HeroNetworkConstellation';

export const Hero: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-32 pb-12 sm:pb-16 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#F9F0E1] overflow-hidden border-b border-[#242323]/10"
    >
      {/* Background Architectural Grid Lines */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-80"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(36, 35, 35, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(36, 35, 35, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: '90px 90px',
        }}
      />

      {/* Main Center Content Section */}
      <div className="relative z-10 w-full max-w-[1720px] mx-auto my-auto pt-6 sm:pt-10 pb-8">
        
        {/* Minimal Section Tag */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 sm:mb-8"
        >
          <SectionTag label="BOUTIQUE CAPITAL MARKETS FIRM" /> 
        </motion.div>
        {/* BOUTIQUE CAPITAL MARKETS FIRM */}

        {/* Hero Grid: Typography on Left & Complete 3D Globe on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 xl:gap-12 items-center relative">
          
          {/* Left Column: Huge 3-Line Headline */}
          <div className="lg:col-span-7 xl:col-span-6 z-10">
            <motion.h1
              id="hero-headline"
              className="font-heading text-[3.75rem] sm:text-7xl md:text-8xl lg:text-[6.25rem] xl:text-[7.5rem] 2xl:text-[8.5rem] font-normal leading-[0.91] tracking-[-0.045em] text-[#242323]"
            >
              <motion.span
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="block font-normal"
              >
                Where Capital
              </motion.span>
              <motion.span
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="block font-normal"
              >
                Meets
              </motion.span>
              <motion.span
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="block text-[#74251F]"
              >
                Execution.
              </motion.span>
            </motion.h1>
          </div>

          {/* Right Column: Network Constellation (replaces HeroGlobe) */}
          <div className="lg:col-span-5 xl:col-span-6 relative flex justify-center lg:justify-end items-center pt-2">
            {/* <HeroGlobe /> */}
            <HeroNetworkConstellation />
          </div>

        </div>
      </div>

      {/* Lower Section: Colossal Watermark + Paragraph & CTA */}
      <div className="relative z-10 w-full max-w-[1720px] mx-auto mt-6 sm:mt-10">
        
        {/* Giant Watermark Background Text 'equinexx' */}
        <div className="absolute -bottom-6 sm:-bottom-8 lg:-bottom-10 left-0 right-0 pointer-events-none select-none overflow-hidden z-0 opacity-40 sm:opacity-50">
          <span className="font-heading font-extrabold text-[18vw] leading-none tracking-tighter text-[#74251F]/[0.07] block lowercase whitespace-nowrap">
            equinexx
          </span>
        </div>

        {/* Content Row: Description on Left, Button on Right */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6 pt-4 sm:pt-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl lg:max-w-2xl"
          >
            <p
              id="hero-supporting-copy"
              className="text-[11px] sm:text-[12px] md:text-[13px] font-medium tracking-[0.06em] sm:tracking-[0.08em] leading-relaxed text-[#242323]/85 uppercase font-sans-editorial"
            >
              Listed markets are our home ground. From IPOs and pre-IPO
equity, we work with every desk a deal needs.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex flex-col items-center"
          >
            <button
              id="hero-primary-cta"
              onClick={scrollToContact}
              className="group inline-flex items-center gap-3 px-8 sm:px-10 py-4 bg-[#74251F] hover:bg-[#5A1C17] text-[#FFFFFF] text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer shadow-none active:translate-y-0.5"
            >
              <span>START A CONVERSATION</span>
              <span className="font-normal transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
            <span
              id="hero-locations"
              className="mt-2.5 text-[10px] sm:text-[11px] font-mono tracking-[0.18em] text-[#242323]/60 uppercase"
            >
              Delhi NCR · Dubai
            </span>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
