import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      id="main-footer"
      className="relative bg-[#1A1919] text-[#F7F0E3] pt-24 pb-16 px-6 md:px-12 lg:px-20 xl:px-[100px] border-t border-[#74251F]/30"
    >
      <div className="max-w-[1720px] mx-auto space-y-16">
        
        {/* Top Tier: Logo, Tagline, & Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start justify-between border-b border-[#F7F0E3]/15 pb-16">
          
          {/* Logo & Tagline */}
          <div className="md:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <span
                id="footer-logo"
                className="font-heading text-3xl sm:text-4xl font-extrabold lowercase tracking-tighter text-[#F7F0E3]"
              >
                equinexx
              </span>
              <span className="w-2 h-2 rounded-none bg-[#74251F]" />
            </div>

            <p
              id="footer-tagline"
              className="text-xs sm:text-sm font-medium tracking-[0.2em] text-[#F7F0E3]/60 uppercase font-sans-editorial"
            >
              Built for focused work
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-6 flex flex-col sm:flex-row sm:justify-end gap-12 sm:gap-16">
            <div className="space-y-4">
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#74251F] uppercase font-bold block">
                QUICK LINKS
              </span>
              <ul className="space-y-2.5">
                <li>
                  <button
                    id="footer-link-platform"
                    onClick={() => scrollTo('platform-section')}
                    className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F7F0E3]/80 hover:text-[#74251F] transition-colors cursor-pointer"
                  >
                    PLATFORM
                  </button>
                </li>
                <li>
                  <button
                    id="footer-link-capabilities"
                    onClick={() => scrollTo('capabilities-section')}
                    className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F7F0E3]/80 hover:text-[#74251F] transition-colors cursor-pointer"
                  >
                    CAPABILITIES
                  </button>
                </li>
                <li>
                  <button
                    id="footer-link-founder"
                    onClick={() => scrollTo('founder-section')}
                    className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F7F0E3]/80 hover:text-[#74251F] transition-colors cursor-pointer"
                  >
                    FOUNDER
                  </button>
                </li>
                <li>
                  <button
                    id="footer-link-contact"
                    onClick={() => scrollTo('contact-section')}
                    className="text-xs font-semibold tracking-[0.18em] uppercase text-[#F7F0E3]/80 hover:text-[#74251F] transition-colors cursor-pointer"
                  >
                    CONTACT
                  </button>
                </li>
              </ul>
            </div>

            {/* Back to top */}
            <div className="flex flex-col justify-between">
              <span className="text-[10px] font-mono tracking-[0.25em] text-[#74251F] uppercase font-bold block mb-4">
                NAVIGATION
              </span>
              <button
                id="footer-back-to-top"
                onClick={scrollToTop}
                className="group inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-[#F7F0E3]/70 hover:text-[#F7F0E3] uppercase border border-[#F7F0E3]/20 px-4 py-3 hover:border-[#74251F] transition-all cursor-pointer"
              >
                <span>TOP OF PAGE</span>
                <ArrowUp className="w-3.5 h-3.5 text-[#74251F] transition-transform group-hover:-translate-y-1" />
              </button>
            </div>

          </div>

        </div>

        {/* Bottom Tier: Copyright, Attribution, Legal */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#F7F0E3]/50">
          <div className="flex items-center gap-2">
            <span id="footer-copyright">©2026 Equinexx.</span>
            <span>All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[10px] text-[#F7F0E3]/40 tracking-wider">
              CONFIDENTIAL CAPITAL NETWORK
            </span>
            <span className="text-[#74251F]">/</span>
            <span id="footer-attribution" className="text-[#F7F0E3]/70 hover:text-[#F7F0E3] transition-colors">
              By Webninjaz
            </span>
          </div>
        </div>

      </div>
    </footer>
  );
};
