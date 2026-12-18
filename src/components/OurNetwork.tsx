import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SectionTag } from './SectionTag';

const NETWORK_TILES = [
  {
    num: '01',
    title: 'Merchant Bankers',
    description: 'SME and Main Board IPOs, preferential and rights issues, QIP',
  },
  {
    num: '02',
    title: 'AIFs · Category I, II, III',
    description: 'Pre-IPO, growth and structured capital',
  },
  {
    num: '03',
    title: 'Stock Brokers',
    description: 'Listed execution and block deal facilitation',
  },
  {
    num: '04',
    title: 'IPO Partners',
    description: 'Support at every stage of taking a company public',
  },
] as const;

export const OurNetwork: React.FC = () => {
  return (
    <section
      id="network-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#F9F0E1] border-b border-[#74251F]/15"
    >
      <div className="max-w-[1720px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 md:mb-14">
          <div>
            <div className="mb-4">
              <SectionTag label="OUR NETWORK" />
            </div>
            <h2
              id="network-heading"
              className="font-heading text-4xl sm:text-5xl md:text-6xl font-normal text-[#242323] tracking-tight"
            >
              Every Connection. One Relationship.
            </h2>
          </div>

          <p
            id="network-supporting-copy"
            className="text-xs sm:text-sm leading-relaxed text-[#242323]/75 max-w-lg font-sans-editorial"
          >
            Merchant bankers, Category I, II and III funds, stock brokers and IPO partners work alongside us. You make one call; we bring the right people to the table.
          </p>
        </div>

        {/* 4 Editorial Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[#F7F0E3]/25 border border-[#74251F]/25">
          {NETWORK_TILES.map((tile) => (
            <div
              key={tile.num}
              id={`network-tile-${tile.num}`}
              className="group relative p-7 xl:p-8 bg-[#74251F] hover:bg-[#F9F0E1] flex flex-col transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-mono text-sm font-bold tracking-widest text-[#F7F0E3]/80 group-hover:text-[#74251F] transition-colors duration-300">
                  {tile.num}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#F7F0E3]/50 group-hover:text-[#74251F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
              </div>

              <h3 className="font-heading text-2xl xl:text-[26px] font-bold tracking-tight text-[#F7F0E3] group-hover:text-[#242323] mb-4 transition-colors duration-300">
                {tile.title}
              </h3>

              <div className="pt-3 border-t border-[#F7F0E3]/20 group-hover:border-[#74251F]/15 transition-colors duration-300">
                <p className="font-sans-editorial text-xs sm:text-[13px] leading-relaxed text-[#F7F0E3]/85 group-hover:text-[#242323]/75 transition-colors duration-300">
                  {tile.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
