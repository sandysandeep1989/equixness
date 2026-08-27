import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionTag } from './SectionTag';

interface PlatformItem {
  id: string;
  name: string;
  headline: string;
  secondary: string;
}

export const PlatformIntro: React.FC = () => {
  const [activeItem, setActiveItem] = useState<string>('ACCESS');

  const items: PlatformItem[] = [
    {
      id: 'ACCESS',
      name: 'ACCESS',
      headline: 'BUILT WHERE CAPITAL ACTUALLY MOVES — A SINGLE RELATIONSHIP LAYER CONNECTING ACCESS, NETWORK, TIMING AND EXECUTION.',
      secondary: 'STRUCTURED LIQUIDITY. ALIGNED COUNTERPARTIES. DECISIVE EXECUTION ACROSS EVERY STAGE OF MARKET MATURITY.',
    },
    {
      id: 'NETWORK',
      name: 'NETWORK',
      headline: 'CURATED INSTITUTIONAL NODES AND PRIVATE SYNDICATES BUILT OVER DECADES OF PROVEN TRANSACTION CERTAINTY.',
      secondary: 'DEEP-TIER PARTICIPANTS, FAMILY OFFICES, AND SPECIAL SITUATION DESKS CONVERGING ON HIGH-CONVICTION ALLOCATIONS.',
    },
    {
      id: 'TIMING',
      name: 'TIMING',
      headline: 'PRE-DISCOVERY POSITIONING BEFORE MOMENTUM COMPRESSION AND INSTITUTIONAL OVERCROWDING OCCUR.',
      secondary: 'TACTICAL WINDOWS CAPTURED WITH IMMEDIATE LIQUIDITY ALIGNMENT AND ASYMMETRIC DOWNSIDE MITIGATION.',
    },
    {
      id: 'EXECUTION',
      name: 'EXECUTION',
      headline: 'SEAMLESS TRANSACTION CLOSURE WITH FRICTIONLESS SETTLEMENT, MINIMAL SLIPPAGE, AND ZERO LEAKAGE.',
      secondary: 'INSTITUTIONAL INTEGRITY EMBEDDED IN EVERY FACET OF CAPITAL DEPLOYMENT AND POST-TRADE INFRASTRUCTURE.',
    },
  ];

  const currentData = items.find((item) => item.id === activeItem) || items[0];

  return (
    <section
      id="platform-section"
      className="relative py-24 sm:py-32 lg:py-40 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#F9F0E1] border-b border-[#242323]/10 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1720px] mx-auto">

        {/* Minimal Section Tag */}
        <div className="mb-12 sm:mb-16">
          <SectionTag label="PLATFORM" />
        </div>

        {/* 2-Column Grid matching the screenshot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 items-center">

          {/* Left Column: Fixed Left-Aligned Stacked Typography */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col items-start select-none">
            <div className="flex flex-col items-start gap-1 sm:gap-2">
              {items.map((item) => {
                const isActive = activeItem === item.id;
                return (
                  <button
                    key={item.id}
                    id={`platform-nav-${item.id.toLowerCase()}`}
                    onMouseEnter={() => setActiveItem(item.id)}
                    onClick={() => setActiveItem(item.id)}
                    className="group relative text-left transition-all duration-300 cursor-pointer block focus:outline-none"
                  >
                    <motion.span
                      animate={{
                        scale: isActive ? 1.03 : 1,
                        x: isActive ? 4 : 0,
                      }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className={`block font-heading font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[6.75rem] xl:text-[8rem] 2xl:text-[9rem] leading-[0.92] tracking-[-0.045em] transition-colors duration-300 ${isActive
                        ? 'text-[#74251F]' // Deep oak wood / oxblood color
                        : 'text-[#242323] hover:text-[#74251F]'
                        }`}
                    >
                      {item.name}
                    </motion.span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Editorial Content */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-8 sm:space-y-10"
              >
                {/* Upper Narrative Heading */}
                <h3
                  id="platform-active-headline"
                  className="text-xs sm:text-[13px] md:text-sm font-semibold tracking-[0.2em] leading-relaxed text-[#242323] uppercase font-sans-editorial"
                >
                  {currentData.headline}
                </h3>

                {/* Subtle Divider Line */}
                <div className="w-full h-[1px] bg-[#242323]/15" />

                {/* Lower Secondary Description */}
                <p
                  id="platform-active-secondary"
                  className="text-[11px] sm:text-xs font-normal tracking-[0.18em] leading-relaxed text-[#242323]/70 uppercase font-sans-editorial"
                >
                  {currentData.secondary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
