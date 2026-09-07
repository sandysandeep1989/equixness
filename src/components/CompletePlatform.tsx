import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { PlatformModule } from '../types';
import { SectionTag } from './SectionTag';

export const CompletePlatform: React.FC = () => {
  const modules: PlatformModule[] = [
    {
      num: 'I',
      heading: 'Listed Equity Access',
      description:
        'Access to listed-market opportunities where timing, liquidity and counterparty alignment define outcomes. Transactions are coordinated with precision, with a focus on timing, liquidity and counterparty alignment.',
      tags: ['LISTED EQUITIES', 'BLOCK TRANSACTIONS', 'INSTITUTIONAL SCALE'],
    },
    {
      num: 'II',
      heading: 'Unlisted & Private Markets',
      description:
        'Access to private and unlisted opportunities through networks that operate ahead of public visibility. Selected transactions are identified through established relationships and relevant market participants.',
      tags: ['PRIVATE MARKETS', 'UNLISTED', 'OFF-MARKET'],
    },
    {
      num: 'III',
      heading: 'Pre-IPO Transactions',
      description:
        'Access shaped by relationships, timing and transaction readiness. Selective participation in pre-IPO and private-market transactions is subject to transaction structure, eligibility and applicable regulations.',
      tags: ['PRE-IPO', 'PRIVATE MARKETS', 'PRIMARY TRANSACTIONS'],
    },
    {
      num: 'IV',
      heading: 'Capital & Market Access',
      description:
        'Connecting businesses, institutional capital, family offices and sophisticated market participants with relevant opportunities across listed and private markets.',
      tags: ['WEALTH', 'HNI', 'PLACEMENT'],
    },
    {
      num: 'V',
      heading: 'Deal Facilitation',
      description:
        'Structuring and coordinating transactions that require trust, discretion and alignment across participants. Coordinating stakeholders, documentation and transaction processes through to completion.',
      tags: ['M&A ADJACENT', 'CORPORATE', 'CROSS-PARTICIPANT'],
    },
    {
      num: 'VI',
      heading: 'Capital Flow Intelligence',
      description:
        'Tracking where relevant capital is moving across institutions, large participants and market activity. Insight before visibility.',
      tags: ['INSTITUTIONAL FLOW', 'WHALE TRACKING', 'PARTICIPANTS'],
    },
  ];

  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="capabilities-section"
      className="relative py-28 md:py-40 px-0 bg-[#F9F0E1] border-b border-[#74251F]/15 overflow-hidden"
    >
      {/* Section Header with standard container padding & max-width */}
      <div className="max-w-[1720px] mx-auto px-6 md:px-12 lg:px-20 xl:px-[100px]">
        <div className="mb-14 sm:mb-16">
          <div className="mb-6">
            <SectionTag label="SUITE" />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2
              id="platform-grid-main-heading"
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-[#242323] tracking-tight leading-[1.02]"
            >
              A Complete Equinexx Platform.
            </h2>

            <p
              id="platform-grid-subheading"
              className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#74251F] uppercase max-w-md font-sans-editorial"
            >
              A Relationship-Driven Flow Built On Timing, Trust And Access.
            </p>
          </div>
        </div>
      </div>

      {/* Main Body Content (Cards Only) - Full width, flush with page edges */}
      <div className="w-full">
        {/* 3 × 2 Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full border-t border-b border-[#74251F]/20 divide-y md:divide-y-0 divide-[#74251F]/20">
          {modules.map((item, idx) => {
            const isHovered = hoveredIdx === idx;

            return (
              <div
                key={item.num}
                id={`platform-module-${item.num.toLowerCase()}`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`relative p-8 md:p-10 xl:p-12 border-b md:border-r border-[#74251F]/20 transition-all duration-500 cursor-pointer flex flex-col justify-between min-h-[380px] overflow-hidden ${
                  isHovered
                    ? 'bg-[#74251F] text-[#F7F0E3]'
                    : 'bg-[#F7F0E3] text-[#242323] hover:bg-[#74251F]/5'
                }`}
              >
                {/* Background Giant Roman Numeral Graphic */}
                <div
                  className={`absolute -right-4 -bottom-6 font-heading text-[10rem] font-bold select-none pointer-events-none transition-all duration-500 leading-none ${
                    isHovered ? 'text-[#F7F0E3]/10 scale-105' : 'text-[#74251F]/5'
                  }`}
                >
                  {item.num}
                </div>

                {/* Top Section */}
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-heading text-2xl font-bold ${
                        isHovered ? 'text-[#F7F0E3]' : 'text-[#74251F]'
                      }`}
                    >
                      {item.num}
                    </span>

                    <motion.div
                      animate={{ x: isHovered ? 4 : 0, y: isHovered ? -4 : 0 }}
                      transition={{ duration: 0.25 }}
                    >
                      <ArrowUpRight
                        className={`w-5 h-5 ${
                          isHovered ? 'text-[#F7F0E3]' : 'text-[#242323]/30'
                        }`}
                      />
                    </motion.div>
                  </div>

                  <h3
                    className={`font-heading text-2xl sm:text-3xl font-bold tracking-tight ${
                      isHovered ? 'text-[#F7F0E3]' : 'text-[#242323]'
                    }`}
                  >
                    {item.heading}
                  </h3>
                </div>

                {/* Description */}
                <div className="relative z-10 my-6">
                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isHovered ? 'text-[#F7F0E3]/90' : 'text-[#242323]/75'
                    } font-sans-editorial`}
                  >
                    {item.description}
                  </p>
                </div>

                {/* Bottom Outlined Tags */}
                <div className="relative z-10 pt-4 border-t border-current/15 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-2.5 py-1 text-[9px] font-mono tracking-wider uppercase border transition-colors ${
                        isHovered
                          ? 'border-[#F7F0E3]/40 text-[#F7F0E3] bg-[#F7F0E3]/10'
                          : 'border-[#74251F]/30 text-[#74251F] bg-transparent'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
