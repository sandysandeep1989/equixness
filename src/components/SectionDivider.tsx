import React from 'react';
import { motion } from 'motion/react';

interface SectionDividerProps {
  label?: string;
  theme?: 'light' | 'dark';
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  label,
  theme = 'light',
}) => {
  return (
    <div className={`relative w-full py-4 overflow-hidden ${theme === 'dark' ? 'bg-[#242323]' : 'bg-[#F9F0E1]'}`}>
      <div className="max-w-[1720px] mx-auto px-6 md:px-12 lg:px-20 xl:px-[100px] flex items-center gap-4">
        {/* Animated Expanding Oxblood Line */}
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 h-[1px] bg-gradient-to-r from-transparent via-[#74251F] to-[#74251F]/40"
        />

        {label && (
          <span
            className={`text-[9px] font-mono tracking-[0.3em] uppercase shrink-0 ${
              theme === 'dark' ? 'text-[#F7F0E3]/40' : 'text-[#74251F]'
            }`}
          >
            {label}
          </span>
        )}

        <motion.div
          initial={{ scaleX: 0, originX: 1 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 h-[1px] bg-gradient-to-r from-[#74251F]/40 via-[#74251F] to-transparent"
        />
      </div>
    </div>
  );
};
