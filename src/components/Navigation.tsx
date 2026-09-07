import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { navigate } from '../lib/router';

interface NavigationProps {
  onOpenContact?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenContact }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (!element) {
      // Navigate back to the homepage first (e.g. from a legal page), then scroll
      navigate('/');
      setTimeout(() => scrollToSection(id), 150);
      return;
    }
    const offset = 80;
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = element.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F9F0E1]/90 backdrop-blur-md border-b border-[#74251F]/15 py-4 shadow-sm'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="w-full max-w-[1720px] mx-auto px-6 md:px-12 lg:px-20 xl:px-[100px] flex items-center justify-between">
          {/* Logo */}
          <a
            href="/"
            id="nav-logo"
            className="group flex items-center text-[#242323] transition-colors"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              // Leave any legal page (e.g. /cookie-policy) and return to the homepage
              navigate('/');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img
              src="/assets/equinexx-logo.png"
              alt="Equinexx Logo"
              width={544}
              height={148}
               className="h-auto w-[150px] md:w-[190px] lg:w-[220px]"
            />
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-10 lg:gap-14">
            <button
              id="nav-link-platform"
              onClick={() => scrollToSection('platform-section')}
              className="text-[11px] font-medium tracking-[0.18em] text-[#242323]/80 hover:text-[#74251F] transition-colors uppercase py-1 relative group cursor-pointer font-sans-editorial"
            >
              PLATFORM
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#74251F] transition-all duration-300 group-hover:w-full" />
            </button>

            <button
              id="nav-link-capabilities"
              onClick={() => scrollToSection('capabilities-section')}
              className="text-[11px] font-medium tracking-[0.18em] text-[#242323]/80 hover:text-[#74251F] transition-colors uppercase py-1 relative group cursor-pointer font-sans-editorial"
            >
              CAPABILITIES
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#74251F] transition-all duration-300 group-hover:w-full" />
            </button>

            <button
              id="nav-link-founder"
              onClick={() => scrollToSection('founder-section')}
              className="text-[11px] font-medium tracking-[0.18em] text-[#242323]/80 hover:text-[#74251F] transition-colors uppercase py-1 relative group cursor-pointer font-sans-editorial"
            >
              FOUNDER
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#74251F] transition-all duration-300 group-hover:w-full" />
            </button>

            <button
              id="nav-link-contact"
              onClick={() => scrollToSection('contact-section')}
              className="text-[11px] font-medium tracking-[0.18em] text-[#242323]/80 hover:text-[#74251F] transition-colors uppercase py-1 relative group cursor-pointer font-sans-editorial"
            >
              CONTACT
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#74251F] transition-all duration-300 group-hover:w-full" />
            </button>
          </nav>

          {/* Primary Outline CTA */}
          <div className="hidden md:flex items-center">
            <button
              id="nav-cta-btn"
              onClick={() => {
                if (onOpenContact) onOpenContact();
                scrollToSection('contact-section');
              }}
              className="group inline-flex items-center gap-2 px-6 py-2.5 bg-transparent hover:bg-[#74251F]/5 text-[#242323] hover:text-[#74251F] text-[10px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 border border-[#242323]/40 hover:border-[#74251F] cursor-pointer"
            >
              <span>START A CONVERSATION</span>
              <span className="font-normal transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="flex md:hidden items-center">
            <button
              id="nav-mobile-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#242323] hover:text-[#74251F] transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-[#F7F0E3] pt-24 px-8 pb-12 flex flex-col justify-between md:hidden border-b border-[#74251F]/20"
          >
            <div className="flex flex-col space-y-6">
              <span className="text-[10px] tracking-[0.25em] text-[#74251F] font-semibold uppercase">
                Navigation Menu
              </span>
              <button
                onClick={() => scrollToSection('platform-section')}
                className="text-left font-heading text-3xl font-bold tracking-tight text-[#242323] hover:text-[#74251F] transition-colors"
              >
                PLATFORM
              </button>
              <button
                onClick={() => scrollToSection('capabilities-section')}
                className="text-left font-heading text-3xl font-bold tracking-tight text-[#242323] hover:text-[#74251F] transition-colors"
              >
                CAPABILITIES
              </button>
              <button
                onClick={() => scrollToSection('founder-section')}
                className="text-left font-heading text-3xl font-bold tracking-tight text-[#242323] hover:text-[#74251F] transition-colors"
              >
                FOUNDER
              </button>
              <button
                onClick={() => scrollToSection('contact-section')}
                className="text-left font-heading text-3xl font-bold tracking-tight text-[#242323] hover:text-[#74251F] transition-colors"
              >
                CONTACT
              </button>
            </div>

            <div className="pt-8 border-t border-[#74251F]/20 flex flex-col gap-4">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection('contact-section');
                }}
                className="w-full flex items-center justify-center gap-3 py-4 bg-[#74251F] text-[#F7F0E3] text-xs tracking-[0.2em] font-medium uppercase"
              >
                <span>START A CONVERSATION</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <div className="text-[11px] text-[#242323]/60 tracking-wider text-center">
                +91 8875133155 • aryan@equinexx.in
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
