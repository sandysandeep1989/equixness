import React from 'react';
import { motion } from 'motion/react';
import { SectionTag } from './SectionTag';

export const WhatWeValue: React.FC = () => {
  const values = [
    {
      number: '01',
      heading: 'Tell us the requirement.',
      position: 'lg:col-span-5 lg:col-start-1',
    },
    {
      number: '02',
      heading: 'We bring in the right partner.',
      position: 'lg:col-span-5 lg:col-start-8 lg:mt-20',
    },
    {
      number: '03',
      heading: 'We structure the deal.',
      position: 'lg:col-span-5 lg:col-start-1 lg:mt-12',
    },
    {
      number: '04',
      heading: 'We stay till closing.',
      position: 'lg:col-span-5 lg:col-start-8 lg:mt-32',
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
          <SectionTag label="HOW IT WORKS" theme="dark" />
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
            From First Call
            <span className="block font-sans not-italic font-normal text-white mt-1 sm:mt-2">
              to Closing.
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

              {/* Bold Step Title */}
              <h3
                id={`value-title-${val.number}`}
                className="font-heading text-3xl sm:text-4xl md:text-[2.75rem] font-bold text-white tracking-tight leading-tight mb-4"
              >
                {val.heading}
              </h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
