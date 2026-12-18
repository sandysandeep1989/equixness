import React from 'react';
import { SectionTag } from './SectionTag';

const HOW_IT_WORKS_STEPS = [
  { num: '01', text: 'Tell us the requirement.' },
  { num: '02', text: 'We bring in the right partner.' },
  { num: '03', text: 'We structure the deal.' },
  { num: '04', text: 'We stay till closing.' },
] as const;

export const HowItWorks: React.FC = () => {
  return (
    <section
      id="how-it-works-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#F9F0E1] border-b border-[#74251F]/15"
    >
      <div className="max-w-[1720px] mx-auto">
        <div className="mb-10 md:mb-12">
          <div className="mb-4">
            <SectionTag label="HOW IT WORKS" />
          </div>
          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl font-normal text-[#242323] tracking-tight">
            From First Call to Closing.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] bg-[#74251F]/20 border border-[#74251F]/20">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div
              key={step.num}
              id={`how-it-works-${step.num}`}
              className="group flex flex-col bg-[#F7F0E3] transition-colors duration-300"
            >
              <div className="px-6 py-4 bg-[#F3E7D3]/70 border-b border-[#74251F]/15 flex items-center justify-between">
                <span className="font-mono text-sm font-bold tracking-widest text-[#74251F]">
                  {step.num}
                </span>
              </div>
              <div className="px-6 py-6 md:py-7 flex-1 flex items-start bg-[#F9F0E1] group-hover:bg-[#74251F]/[0.03] transition-colors duration-300">
                <p className="font-sans-editorial text-sm md:text-[15px] leading-relaxed text-[#242323]/85">
                  {step.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
