import React from 'react';
import { motion } from 'motion/react';
import { SectionTag } from './SectionTag';

export const ExecutionAdvantage: React.FC = () => {
  const stages = [
    {
      name: 'SOURCING',
      tradWidth: '22%',
      eqxWidth: '70%',
    },
    {
      name: 'ALIGNMENT',
      tradWidth: '28%',
      eqxWidth: '77%',
    },
    {
      name: 'EXECUTION',
      tradWidth: '18%',
      eqxWidth: '82%',
    },
  ];

  return (
    <section
      id="advantage-section"
      className="relative py-20 sm:py-28 lg:py-36 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#F9F0E1] border-b border-[#242323]/10 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1720px] mx-auto">
        {/* Minimal Section Tag */}
        <div className="mb-8 sm:mb-10">
          <SectionTag label="ADVANTAGE" />
        </div>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 xl:gap-24 items-start">
          
          {/* Left Column: Faster Execution Cycles + 60 -60% + Architectural Grid Chart */}
          <div className="lg:col-span-7 xl:col-span-7 flex flex-col justify-start">
            
            {/* Headline */}
            <motion.h2
              id="advantage-headline"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-normal leading-[1.02] tracking-tight text-[#242323] mb-4 sm:mb-5"
            >
              Faster Execution<br />Cycles
            </motion.h2>

            {/* Supporting copy */}
            <motion.p
              id="advantage-supporting-copy"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-[#74251F] uppercase font-sans-editorial mb-8 sm:mb-10"
            >
              From opportunity to participation.
            </motion.p>

            {/* Metric Display: 60–100% Potentially Broader Market Access */}
            <motion.div
              id="advantage-metric-row"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-baseline text-left gap-x-2 sm:gap-x-4 gap-y-3 mb-4"
            >
              {/* Increased 60– font size, noticeably smaller than 100%, aligned on same baseline */}
              <span className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[6.25rem] font-bold text-[#74251F] leading-none tracking-tight select-none">
                60–
              </span>

              {/* Primary Large 100% */}
              <span className="font-heading text-7xl sm:text-8xl md:text-9xl lg:text-[8rem] xl:text-[9.5rem] font-bold text-[#74251F] leading-none tracking-tighter select-none">
                100%
              </span>

              {/* Description - Bottom-aligned with baseline of 60-100 */}
              <span className="font-heading text-base sm:text-lg md:text-xl text-[#242323] leading-snug font-medium max-w-[210px] pl-2 sm:pl-3 pb-0 inline-block">
                Potentially Broader Market Access
              </span>
            </motion.div>

            {/* Indicative estimate footnote (directly below the statistic) */}
            <motion.p
              id="advantage-metric-footnote"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="text-[10px] sm:text-[11px] italic leading-relaxed text-[#242323]/60 max-w-lg mb-14 sm:mb-16 font-sans-editorial"
            >
              Indicative estimate based on network reach and accessibility. Actual access may vary by transaction, participant and market conditions.
            </motion.p>

            {/* Comparison Grid Table Chart */}
            <div id="traditional-vs-equinexx-chart" className="w-full relative mt-4 border-t border-[#242323]/15">
              
              {/* Table Header Row (Clean, dedicated space - no vertical lines intersect or overlap labels) */}
              <div className="relative z-10 flex items-center justify-between border-b border-[#242323]/15 py-3.5 sm:py-4">
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-[#C8C2B8] inline-block" />
                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-[#242323]/70 uppercase font-sans-editorial">
                    TRADITIONAL ACCESS
                  </span>
                </div>
                <div className="flex items-center gap-2 sm:gap-2.5">
                  <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 bg-[#74251F] inline-block" />
                  <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] text-[#74251F] uppercase font-sans-editorial">
                    EQUINEXX NETWORK
                  </span>
                </div>
              </div>

              {/* Data Rows */}
              <div className="relative z-10 divide-y divide-[#242323]/10">
                {stages.map((stage, idx) => (
                  <div key={stage.name} className="py-5 sm:py-6 relative">
                    
                    {/* Stage Label (Completely isolated above bars so no grid lines ever touch it) */}
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] text-[#242323]/80 uppercase font-sans-editorial">
                        {stage.name}
                      </span>
                    </div>

                    {/* Bars Stack with Clean Background Track Grid Lines strictly contained behind bars */}
                    <div className="relative py-1">
                      {/* Intentional 4-Column Background Scale Grid Lines (0%, 25%, 50%, 75%, 100%) - strictly behind bars */}
                      <div className="absolute inset-0 flex justify-between pointer-events-none z-0">
                        <div className="w-[1px] h-full bg-[#242323]/10" />
                        <div className="w-[1px] h-full bg-[#242323]/10" />
                        <div className="w-[1px] h-full bg-[#242323]/10" />
                        <div className="w-[1px] h-full bg-[#242323]/10" />
                        <div className="w-[1px] h-full bg-[#242323]/10" />
                      </div>

                      {/* Visual Progress Bars */}
                      <div className="space-y-2 relative z-10">
                        {/* Traditional Bar (Thin Light Grey/Beige) */}
                        <div className="h-2 sm:h-2.5 w-full bg-[#242323]/[0.03]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: stage.tradWidth }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, delay: 0.2 + idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full bg-[#C8C2B8]"
                          />
                        </div>

                        {/* Equinexx Network Bar (Thick Solid Oxblood) */}
                        <div className="h-4 sm:h-5 w-full bg-[#242323]/[0.03]">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: stage.eqxWidth }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.1, delay: 0.3 + idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
                            className="h-full bg-[#74251F]"
                          />
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

              {/* Bottom Border */}
              <div className="border-b border-[#242323]/15 w-full" />
            </div>

          </div>

          {/* Right Column: Built to act when timing matters + Less friction. More precision. */}
          <div className="lg:col-span-5 xl:col-span-5 flex flex-col justify-start lg:pt-2">
            
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mb-4 sm:mb-6"
            >
              <span className="text-[11px] sm:text-[12px] font-semibold tracking-[0.2em] text-[#74251F] uppercase font-sans-editorial">
                EXECUTION ADVANTAGE
              </span>
            </motion.div>

            {/* Title */}
            <motion.h3
              id="advantage-right-title"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold leading-[1.04] tracking-tight text-[#242323] mb-8 sm:mb-10"
            >
              Built to act<br />when timing matters
            </motion.h3>

            {/* Subtle Divider Line */}
            <div className="w-full h-[1px] bg-[#242323]/15 mb-6 sm:mb-8" />

            {/* Subtitle / Punchline */}
            <motion.p
              id="advantage-right-punchline"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading text-xl sm:text-2xl md:text-[1.75rem] font-bold text-[#74251F] tracking-tight leading-snug"
            >
              Less friction. More precision.
            </motion.p>

          </div>

        </div>
      </div>
    </section>
  );
};
