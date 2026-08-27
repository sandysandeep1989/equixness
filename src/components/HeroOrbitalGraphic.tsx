import React from 'react';
import { motion } from 'motion/react';

export const HeroOrbitalGraphic: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-84 lg:h-84 xl:w-96 xl:h-96 flex items-center justify-center select-none"
    >
      <svg
        viewBox="0 0 400 400"
        className="w-full h-full text-[#74251F] overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Static Base: Subtle Center Crosshair Axis */}
        <g opacity="0.3">
          <line x1="60" y1="200" x2="340" y2="200" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 6" />
          <line x1="200" y1="60" x2="200" y2="340" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 6" />
        </g>

        {/* 1. Outer Ring: Crisp Hairline with Orbiting Satellite Node */}
        <circle
          cx="200"
          cy="200"
          r="180"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.25"
        />

        {/* Outer Orbiting Solitary Micro-Dot */}
        <motion.g
          animate={{ rotate: 360 }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '200px 200px' }}
        >
          {/* Subtle accent arc on outer perimeter */}
          <path
            d="M 200 20 A 180 180 0 0 1 290 44"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeOpacity="0.75"
            strokeLinecap="round"
          />
          <circle cx="200" cy="20" r="3" fill="#74251F" />
        </motion.g>

        {/* 2. Middle Ring: Fine Segmented Counter-Rotating Arc */}
        <motion.g
          animate={{ rotate: -360 }}
          transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '200px 200px' }}
        >
          <circle
            cx="200"
            cy="200"
            r="120"
            stroke="currentColor"
            strokeWidth="0.85"
            strokeDasharray="60 30 180 30"
            strokeOpacity="0.4"
          />
          {/* Subtle counter node */}
          <circle cx="200" cy="80" r="2" fill="#74251F" opacity="0.6" />
        </motion.g>

        {/* 3. Inner Ring: Subtle Breathing Geometric Core */}
        <motion.g
          animate={{
            scale: [1, 1.04, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ transformOrigin: '200px 200px' }}
        >
          <circle
            cx="200"
            cy="200"
            r="60"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="4 6"
            strokeOpacity="0.5"
          />
        </motion.g>

        {/* 4. Center Precision Nucleus */}
        <g>
          {/* Inner ring */}
          <circle cx="200" cy="200" r="24" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
          {/* Center pinpoint */}
          <circle cx="200" cy="200" r="3" fill="#74251F" />
          {/* Precision cardinal notch ticks */}
          <line x1="200" y1="172" x2="200" y2="178" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="200" y1="222" x2="200" y2="228" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="172" y1="200" x2="178" y2="200" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
          <line x1="222" y1="200" x2="228" y2="200" stroke="currentColor" strokeWidth="1" strokeOpacity="0.7" />
        </g>
      </svg>
    </motion.div>
  );
};
