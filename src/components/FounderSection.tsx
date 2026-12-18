import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Quote } from 'lucide-react';
import { SectionTag } from './SectionTag';

export const FounderSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], [-30, 30]);

  return (
    <section
      id="founder-section"
      ref={containerRef}
      className="relative py-28 md:py-40 px-6 md:px-12 lg:px-20 xl:px-[100px] bg-[#242323] text-[#F7F0E3] border-b border-[#74251F]/30 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1720px] mx-auto">
        {/* Minimal Section Tag */}
        <div className="mb-12 sm:mb-16">
          <SectionTag label="LEADERSHIP" theme="dark" />
        </div>

        {/* 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* Left Column: Black-and-White Editorial Portrait */}
          <div className="lg:col-span-5">
            <div className="relative border border-[#F7F0E3]/20 p-3 bg-[#1A1919] shadow-2xl">

              {/* Corner Accents */}
              <div className="absolute -top-1.5 -left-1.5 w-3 h-3 border-t-2 border-l-2 border-[#74251F]" />
              <div className="absolute -top-1.5 -right-1.5 w-3 h-3 border-t-2 border-r-2 border-[#74251F]" />
              <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 border-b-2 border-l-2 border-[#74251F]" />
              <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 border-b-2 border-r-2 border-[#74251F]" />

              <div className="overflow-hidden relative aspect-[4/5] bg-[#2E2C2C]">
                {/* Editorial Styled Portrait Container */}
                <motion.div
                  style={{ y: imgY }}
                  className="w-full h-[115%] -mt-[7.5%] relative"
                >
                  <img
                    src="/assets/founder-1.webp"
                    alt="Aryan Birla - Founder & Managing Director"
                    className="w-full h-full object-cover grayscale contrast-125 brightness-95 filter"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle Grain and Lighting Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1919] via-transparent to-transparent opacity-80" />
                </motion.div>

                {/* Badge Overlay */}
                <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#1A1919]/90 backdrop-blur-sm border border-[#F7F0E3]/15 flex items-center justify-between">
                  <div>
                    <h4 id="founder-name-tag" className="font-heading text-xl font-bold text-[#F7F0E3]">
                      Aryan Birla
                    </h4>
                    <p id="founder-role-tag" className="text-[10px] font-mono tracking-widest text-[#F9F0E1] uppercase font-semibold">
                      FOUNDER & MANAGING DIRECTOR
                    </p>
                  </div>
                  <span className="font-mono text-[10px] text-[#F7F0E3]/40">10+ YRS ACTIVE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Founder Narrative & Pull Quote */}
          <div className="lg:col-span-7 space-y-8">

            {/* Pull Quote in Light Warm Tone */}
            


            {/* Founder Story Copy (Preserved Exactly) */}
            <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#F7F0E3]/85 font-sans-editorial">
              
             <p> Started in the markets at sixteen, self-taught, trading through college. Equinexx is built on one
rule: trust first, transaction second.</p>
              {/* <p>
                There was no blueprint. I taught myself, balanced college with trading, made mistakes, learned difficult lessons, and kept showing up every single day. The markets were never just a profession to me. They became an obsession. I wanted to understand not just how prices move, but how capital moves, how relationships are built, and how opportunities are created.
              </p>

              <p >
               Over the past decade, that pursuit has taken me from trading to private equity, pre IPO opportunities, and the broader capital markets ecosystem. Every step has reinforced one belief: lasting success is built on trust, not transactions.
                 </p>

              <p>
                Today, that journey has grown into Equinexx, a capital markets firm operating across listed equities, pre IPO, unlisted securities, and private equity.
               </p>

               <p>Everything we have built has come from starting with nothing, earning trust one relationship at a time, and staying true to the values that shaped us from day one.</p> */}

              <p className="pt-2 border-t border-[#F7F0E3]/15 text-[#ffd899]/90 font-style-[italic] font-medium">"The market never promised me success. It only rewarded the days I refused to quit."</p>
            
            </div>

           
          </div>

        </div>

      </div>
    </section>
  );
};
