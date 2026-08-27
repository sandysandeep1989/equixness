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
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 bg-[#1A1919] border-l-4 border-[#74251F] relative shadow-lg"
            >
              <Quote className="w-8 h-8 text-[#F9F0E1] mb-3 opacity-60" />
              <blockquote
                id="founder-pull-quote"
                className="font-heading text-3xl sm:text-4xl md:text-5xl font-normal leading-[1.08] text-[#F9F0E1] tracking-tight"
              >
                I Don't Describe The Market. I Operate In It.
              </blockquote>
            </motion.div>

            {/* Founder Story Copy (Preserved Exactly) */}
            <div className="space-y-6 text-sm sm:text-base leading-relaxed text-[#F7F0E3]/85 font-sans-editorial">
              <p id="founder-story-p1">
                Active In Financial Markets From The Age Of Sixteen — Not As An Observer, But As A Participant With Real Capital. Over A Decade, That Experience Evolved From Direct Market Activity Into A Deep Understanding Of How Capital Actually Moves: Who Moves It, When, And Why.
              </p>

              <p id="founder-story-p2">
                The Shift From Trading To Facilitation Was Natural — A Consequence Of Being In Enough Rooms Where Deals Happened, Until Being Present In Those Rooms Became The Capability Itself.
              </p>

              <p id="founder-story-p3" className="pt-2 border-t border-[#F7F0E3]/15 text-[#F7F0E3]/90 font-medium">
                Equinexx Is Not Built On Credentials. It Is Built On Presence — On A Decade Of Market Participation, Relationship Depth, And The Kind Of Access That Cannot Be Acquired Any Other Way.
              </p>
            </div>

            {/* Tags */}
            <div className="pt-4 flex flex-wrap gap-3">
              <span
                id="tag-market-active"
                className="px-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase bg-[#74251F]/20 text-[#F7F0E3] border border-[#74251F]/40"
              >
                MARKET ACTIVE
              </span>
              <span
                id="tag-execution-focused"
                className="px-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase bg-[#74251F]/20 text-[#F7F0E3] border border-[#74251F]/40"
              >
                EXECUTION-FOCUSED
              </span>
              <span
                id="tag-network-driven"
                className="px-4 py-2 text-xs font-semibold tracking-[0.2em] uppercase bg-[#74251F]/20 text-[#F7F0E3] border border-[#74251F]/40"
              >
                NETWORK DRIVEN
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
