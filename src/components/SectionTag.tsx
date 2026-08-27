import React from 'react';

interface SectionTagProps {
  label: string;
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionTag({ label, theme = 'light', className = '' }: SectionTagProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3 py-1.5 border transition-colors ${
        isDark
          ? 'border-[#F7F0E3]/25 bg-[#121212]/40 text-[#F7F0E3]'
          : 'border-[#242323]/25 bg-transparent text-[#242323]'
      } ${className}`}
    >
      {/* Uppercase Section Label */}
      <span className="text-[11px] sm:text-xs font-medium tracking-[0.18em] uppercase font-sans-editorial select-none">
        {label}
      </span>
    </div>
  );
}
