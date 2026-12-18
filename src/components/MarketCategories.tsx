import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import { MarketCategory } from '../types';
import { SectionTag } from './SectionTag';

export const MarketCategories: React.FC = () => {
  const categories: MarketCategory[] = [
    {
      id: 'cat-01',
      num: '01',
      title: 'Listed Equities',
      subtitle: 'OUR CORE',
      description: 'We trade the listed market every session, acting on market-moving news and our own technical framework, and offer blockdeal facilitation.',
      tags: ['BLOCK TRANSACTIONS', 'HIGH LIQUIDITY', 'INSTITUTIONAL'],
    },
    // {
    //   id: 'cat-02',
    //   num: '02',
    //   title: 'Unlisted',
    //   subtitle: 'PRIVATE ACCESS',
    //   description: 'Selective access to secondary-market opportunities in established and emerging unlisted businesses through relationship-led networks.',
    //   tags: ['LATE STAGE', 'SECONDARY SHARES', 'DISCREET'],
    // },
    {
      id: 'cat-03',
      num: '02',
      title: 'IPOs & Pre-IPO',
      subtitle: 'GOING PUBLIC',
      description: 'SME and Main Board IPOs for companies ready to list, and pre-IPO rounds for those getting there. For eligible investors, access before the listing.',
      tags: ['PRE-IPO', 'PRIVATE MARKETS', 'PRIMARY TRANSACTIONS'],
    },
    {
      id: 'cat-04',
      num: '03',
      title: 'Fundraising & Private Equity',
      subtitle: 'RAISING CAPITAL',
      description: 'Preferential issues, rights issues, QIP, private placements and private equity, matched with the right investors.',
      tags: ['CO-INVESTMENT', 'FOUNDER LIQUIDITY', 'SYNDICATES'],
    },
    // {
    //   id: 'cat-05',
    //   num: '05',
    //   title: 'Wealth',
    //   subtitle: 'CAPITAL SOLUTIONS',
    //   description: 'Connecting businesses, family offices, institutional investors and sophisticated market participants with relevant capital and transaction opportunities.',
    //   tags: ['FAMILY OFFICE', 'UHNW ACCESS', 'MANDATE FIT'],
    // },
  ];

  const [hoveredId, setHoveredId] = useState<string | null>(categories[0]?.id ?? null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string>(categories[0]?.id ?? '');

  return (
    <section
      id="categories-section"
      className="relative py-24 md:py-32 px-0 bg-[#F9F0E1] border-b border-[#74251F]/15"
    >
      {/* Section Header with standard container padding & max-width */}
      <div className="max-w-[1720px] mx-auto px-6 md:px-12 lg:px-20 xl:px-[100px]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="mb-4">
              <SectionTag label="WHAT WE DO" />
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-normal text-[#242323] tracking-tight">
             Every Capital Need. One Desk.
            </h2>
          </div>
          <p className="text-xs md:text-sm text-[#242323]/70 max-w-md uppercase tracking-wider font-sans-editorial">
            LISTED MARKETS AT THE CORE. IPOS, PRE-IPO AND CAPITAL RAISING AROUND IT.
          </p>
        </div>
      </div>

      {/* Main Body Content (Cards Only) - Full width, flush with page edges */}
      <div className="w-full">
        {/* Desktop Horizontal Editorial System */}
        <div
          onMouseLeave={() => setHoveredId(categories[0]?.id ?? null)}
          className="hidden lg:flex lg:justify-center w-full border-t border-b border-[#74251F]/20 divide-x divide-[#74251F]/20 min-h-[480px]"
        >
          {categories.map((cat) => {
            const isHovered = hoveredId === cat.id;

            return (
              <div
                key={cat.id}
                id={`market-cat-${cat.num}`}
                onMouseEnter={() => setHoveredId(cat.id)}
                className={`relative flex-1 min-w-0 p-8 xl:p-10 flex flex-col justify-between transition-all duration-500 cursor-pointer overflow-hidden ${
                  isHovered
                    ? 'bg-[#74251F] text-[#F7F0E3]'
                    : 'bg-[#F7F0E3] text-[#242323] hover:bg-[#74251F]/5'
                }`}
              >
                {/* Background Large Number Watermark */}
                <div
                  className={`absolute -bottom-6 -right-4 font-heading text-9xl font-bold transition-opacity duration-500 pointer-events-none select-none ${
                    isHovered ? 'text-[#F7F0E3]/10 opacity-100' : 'text-[#74251F]/5 opacity-40'
                  }`}
                >
                  {cat.num}
                </div>

                {/* Top: Category Number & Subtitle */}
                <div className="relative z-10 space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-sm font-bold tracking-widest ${
                        isHovered ? 'text-[#F7F0E3]/70' : 'text-[#74251F]'
                      }`}
                    >
                      {cat.num}
                    </span>
                    <motion.div
                      animate={{ x: isHovered ? 4 : 0, y: isHovered ? -4 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ArrowUpRight
                        className={`w-5 h-5 ${
                          isHovered ? 'text-[#F7F0E3]' : 'text-[#242323]/40'
                        }`}
                      />
                    </motion.div>
                  </div>

                  <span
                    className={`text-[10px] font-bold tracking-[0.2em] uppercase block font-sans-editorial ${
                      isHovered ? 'text-[#F7F0E3]/80' : 'text-[#74251F]'
                    }`}
                  >
                    {cat.subtitle}
                  </span>
                </div>

                {/* Middle: Title */}
                <div className="relative z-10 my-6">
                  <h3
                    className={`font-heading text-3xl xl:text-4xl font-bold tracking-tight ${
                      isHovered ? 'text-[#F7F0E3]' : 'text-[#242323]'
                    }`}
                  >
                    {cat.title}
                  </h3>
                </div>

                {/* Bottom: Description */}
                <div className="relative z-10 pt-4 border-t border-current/15">
                  <p
                    className={`text-xs leading-relaxed transition-opacity duration-300 ${
                      isHovered ? 'text-[#F7F0E3]/90 opacity-100' : 'text-[#242323]/70 opacity-75'
                    }`}
                  >
                    {cat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet Vertical Interactive Accordion */}
        <div className="lg:hidden w-full divide-y divide-[#74251F]/20 border-y border-[#74251F]/20">
          {categories.map((cat) => {
            const isExpanded = mobileExpandedId === cat.id;

            return (
              <div
                key={cat.id}
                id={`mobile-market-cat-${cat.num}`}
                className={`transition-colors duration-300 ${
                  isExpanded ? 'bg-[#74251F] text-[#F7F0E3]' : 'bg-[#F7F0E3] text-[#242323]'
                }`}
              >
                <button
                  onClick={() =>
                    setMobileExpandedId(isExpanded ? '' : cat.id)
                  }
                  className="w-full p-6 text-left flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-sm font-bold ${
                        isExpanded ? 'text-[#F7F0E3]/70' : 'text-[#74251F]'
                      }`}
                    >
                      {cat.num}
                    </span>
                    <div>
                      <h3
                        className={`font-heading text-2xl font-bold ${
                          isExpanded ? 'text-[#F7F0E3]' : 'text-[#242323]'
                        }`}
                      >
                        {cat.title}
                      </h3>
                      <span
                        className={`text-[10px] font-semibold tracking-[0.2em] uppercase block ${
                          isExpanded ? 'text-[#F7F0E3]/80' : 'text-[#74251F]'
                        }`}
                      >
                        {cat.subtitle}
                      </span>
                    </div>
                  </div>

                  <div className="p-2 border border-current/20">
                    {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="px-6 pb-6 pt-2 space-y-4 border-t border-current/15"
                    >
                      <p className="text-xs leading-relaxed text-[#F7F0E3]/90">
                        {cat.description}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-2">
                        {cat.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 text-[9px] font-mono tracking-wider border border-[#F7F0E3]/30 uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
