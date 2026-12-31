import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionTag } from './SectionTag';

export const FoundersNote: React.FC = () => {
  const scrollToContact = () => {
    const el = document.getElementById('contact-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="founders-note-section"
      className="relative py-24 md:py-32 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#F9F0E1] border-b border-[#74251F]/15"
    >
      <div className="max-w-[1720px] mx-auto">
        <div className="mb-10 md:mb-12">
          <div className="mb-4">
            <SectionTag label="A NOTE FROM THE FOUNDER" />
          </div>
          <h2
            id="founders-note-heading"
            className="font-heading text-4xl sm:text-5xl md:text-6xl font-normal text-[#242323] tracking-tight"
          >
            Why I Built's Equinexx.
          </h2>
        </div>

        <div className="max-w-4xl space-y-8">
          <div className="bg-[#F7F0E3] border-l-2 border-l-[#74251F] border-y border-r border-y-[#74251F]/15 border-r-[#74251F]/15 p-8 sm:p-10 md:p-12 space-y-6">
            <p className="font-sans-editorial text-sm sm:text-base leading-relaxed text-[#242323]/85">
              I started trading at sixteen with no mentor and no blueprint, just screens, headlines and long nights. Over the years I built two things: a sharp read of the market, and trusted relationships across it.
            </p>
            <p className="font-sans-editorial text-sm sm:text-base leading-relaxed text-[#242323]/85">
              Equinexx puts both to work for you. Whether you&apos;re taking a company public, raising capital or investing, I&apos;d like to hear from you.
            </p>
            <p className="font-sans-editorial text-sm sm:text-base text-[#242323] pt-2">
              <span className="font-bold">Aryan Birla</span>
              <span className="text-[#242323]/75">, Founder &amp; Managing Director</span>
            </p>
          </div>

          <div>
            <button
              id="founders-note-cta"
              type="button"
              onClick={scrollToContact}
              className="group inline-flex items-center gap-3 px-7 py-3.5 bg-[#74251F] hover:bg-[#5A1C17] text-[#F7F0E3] text-xs font-semibold tracking-[0.18em] uppercase transition-all duration-300 border border-[#74251F] cursor-pointer font-sans-editorial"
            >
              <span>Talk to Aryan</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
