import React from 'react';
import { motion } from 'motion/react';
import { SectionTag } from './SectionTag';

export const WhatWeValue: React.FC = () => {
  const values = [
    {
      number: '01',
      heading: 'Access',
      copy: 'Meaningful transactions are built through the right relationships. We value access that is earned, relevant and aligned.',
      position: 'lg:col-span-5 lg:col-start-1',
    },
    {
      number: '02',
      heading: 'Alignment',
      copy: 'The right capital meets the right opportunity at the right moment. We value fit over volume, always.',
      position: 'lg:col-span-5 lg:col-start-8 lg:mt-24',
    },
    {
      number: '03',
      heading: 'Precision',
      copy: 'In markets, timing and structure define outcomes. We operate with clarity, speed and exact execution.',
      position: 'lg:col-span-5 lg:col-start-5 lg:mt-16',
    },
  ];

  return (
    <section
      id="values-section"
      className="relative min-h-screen py-24 sm:py-32 lg:py-44 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#74251F] text-[#F4EEE5] overflow-hidden"
    >
      {/* Background Architectural Grid Lines */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(0, 0, 0, 0.12) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(0, 0, 0, 0.12) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
        {/* Floating subtle ambient points */}
        <div className="absolute top-[18%] left-[12%] w-1.5 h-1.5 rounded-full bg-white/20 blur-[0.5px]" />
        <div className="absolute top-[34%] right-[22%] w-1 h-1 rounded-full bg-white/25 blur-[0.5px]" />
        <div className="absolute top-[68%] left-[34%] w-1.5 h-1.5 rounded-full bg-white/20 blur-[0.5px]" />
        <div className="absolute bottom-[22%] right-[12%] w-1 h-1 rounded-full bg-white/30 blur-[0.5px]" />
      </div>

      <div className="relative z-10 max-w-[1720px] mx-auto">
        {/* Minimal Section Tag */}
        <div className="flex justify-center mb-10 sm:mb-14">
          <SectionTag label="VALUES" theme="dark" />
        </div>

        {/* Central Monumental Headline */}
        <div className="text-center max-w-5xl mx-auto mb-24 sm:mb-32 lg:mb-40">
          <motion.h2
            id="values-main-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] xl:text-[6.25rem] font-normal leading-[1.04] tracking-tight text-white"
          >
            What We Value
            <span className="block font-sans not-italic font-normal text-white mt-1 sm:mt-2">
              When Capital Is At
            </span>
            <span className="block font-sans not-italic font-normal text-white">
              Stake:
            </span>
          </motion.h2>
        </div>

        {/* Asymmetrical Editorial Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-y-12">
          {values.map((val, idx) => (
            <motion.div
              key={val.number}
              id={`value-item-${val.number}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col ${val.position}`}
            >
              {/* Fine Horizontal Divider Line */}
              <div className="w-full h-[1px] bg-white/20 mb-8 sm:mb-10" />

              {/* Monospaced / Editorial Number 01, 02, 03 */}
              <span
                id={`value-num-${val.number}`}
                className="font-heading text-5xl sm:text-6xl md:text-7xl font-light text-white/35 leading-none tracking-tight mb-4"
              >
                {val.number}
              </span>

              {/* Bold Title (Access, Alignment, Precision) */}
              <h3
                id={`value-title-${val.number}`}
                className="font-heading text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-white tracking-tight leading-tight mb-4"
              >
                {val.heading}
              </h3>

              {/* Editorial Description */}
              <p
                id={`value-copy-${val.number}`}
                className="text-sm sm:text-base md:text-[1.05rem] text-[#F4EEE5]/80 leading-relaxed font-sans-editorial max-w-md"
              >
                {val.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
