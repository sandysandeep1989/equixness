import React, { useState } from 'react';
import {
  Landmark,
  Layers,
  Activity,
  TrendingUp,
  Briefcase,
  Users,
} from 'lucide-react';
import styles from './NetworkConstellation.module.css';

interface ConstellationNode {
  id: string;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  posClass: string;
  delay: string;
  Icon: React.ComponentType<{ className?: string }>;
}

const CENTER = 320;
const INNER_RADIUS = 122;
const OUTER_RADIUS = 214;

const NODES: ConstellationNode[] = [
  {
    id: 'merchant-bankers',
    title: 'MERCHANT BANKERS',
    subtitle: 'IPOs & Advisory',
    x: 320,
    y: 106,
    posClass: styles.nodePos0,
    delay: '0s',
    Icon: Landmark,
  },
  {
    id: 'aifs',
    title: 'AIFs',
    subtitle: 'Alternative Funds',
    x: 505,
    y: 213,
    posClass: styles.nodePos1,
    delay: '0.6s',
    Icon: Layers,
  },
  {
    id: 'stock-brokers',
    title: 'STOCK BROKERS',
    subtitle: 'Execution & Liquidity',
    x: 505,
    y: 427,
    posClass: styles.nodePos2,
    delay: '1.2s',
    Icon: Activity,
  },
  {
    id: 'ipo-partners',
    title: 'IPO PARTNERS',
    subtitle: 'Capital Markets',
    x: 320,
    y: 534,
    posClass: styles.nodePos3,
    delay: '1.8s',
    Icon: TrendingUp,
  },
  {
    id: 'promoters',
    title: 'PROMOTERS',
    subtitle: 'Strategic Growth',
    x: 135,
    y: 427,
    posClass: styles.nodePos4,
    delay: '2.4s',
    Icon: Briefcase,
  },
  {
    id: 'investors',
    title: 'INVESTORS',
    subtitle: 'Institutional & HNIs',
    x: 135,
    y: 213,
    posClass: styles.nodePos5,
    delay: '3s',
    Icon: Users,
  },
];

export const NetworkConstellation: React.FC = () => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div id="hero-network-constellation" className={styles.wrapper}>
      <div className={styles.stage}>
        <div className={styles.radialGlow} aria-hidden="true" />

        {/* Orbital Rings & Gradient Spokes */}
        <svg
          viewBox="0 0 640 640"
          className={styles.svgLayer}
          aria-hidden="true"
        >
          <defs>
            {NODES.map((node) => (
              <linearGradient
                key={`grad-${node.id}`}
                id={`spoke-grad-${node.id}`}
                gradientUnits="userSpaceOnUse"
                x1={CENTER}
                y1={CENTER}
                x2={node.x}
                y2={node.y}
              >
                <stop offset="0%" stopColor="#74251F" stopOpacity="0.65" />
                <stop offset="55%" stopColor="#74251F" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#74251F" stopOpacity="0.08" />
              </linearGradient>
            ))}
          </defs>

          {/* Inner solid ring (counter-clockwise 60s) */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={INNER_RADIUS}
            fill="none"
            stroke="#74251F"
            strokeOpacity="0.16"
            strokeWidth="1"
            className={styles.innerRing}
          />

          {/* Outer dashed ring (clockwise 80s) */}
          <circle
            cx={CENTER}
            cy={CENTER}
            r={OUTER_RADIUS}
            fill="none"
            stroke="#74251F"
            strokeOpacity="0.24"
            strokeWidth="1"
            strokeDasharray="4 6"
            className={styles.outerRing}
          />

          {/* Spokes & Signal Dots (traveling from outer nodes toward center hub) */}
          {NODES.map((node) => {
            const isActive = hoveredId === node.id;
            const isDimmed = hoveredId !== null && !isActive;
            const pathData = `M ${node.x} ${node.y} L ${CENTER} ${CENTER}`;

            return (
              <g
                key={`spoke-${node.id}`}
                className={`${styles.spokeGroup} ${isDimmed ? styles.spokeDimmed : ''}`}
              >
                <line
                  x1={CENTER}
                  y1={CENTER}
                  x2={node.x}
                  y2={node.y}
                  stroke={isActive ? '#74251F' : `url(#spoke-grad-${node.id})`}
                  strokeWidth={isActive ? 1.6 : 1.1}
                  strokeOpacity={isActive ? 0.9 : 1}
                  className={`${styles.spokeLine} ${isActive ? styles.spokeLineActive : ''}`}
                />

                <circle
                  r={isActive ? 3.5 : 2.5}
                  fill="#74251F"
                  className={`${styles.signalDot} ${isActive ? styles.signalDotActive : ''}`}
                >
                  <animateMotion
                    dur="3.6s"
                    begin={node.delay}
                    repeatCount="indefinite"
                    path={pathData}
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.95;0.95;0"
                    keyTimes="0;0.15;0.82;1"
                    dur="3.6s"
                    begin={node.delay}
                    repeatCount="indefinite"
                  />
                </circle>
              </g>
            );
          })}
        </svg>

        {/* Central EquineX Hub */}
        <div className={styles.centerHub}>
          <img
            src="/assets/equinexx-logo.png"
            alt="Equinexx"
            className={styles.hubLogo}
          />
        </div>

        {/* 6 Satellite Pill Nodes */}
        <div className={styles.nodesLayer}>
          {NODES.map((node) => {
            const isActive = hoveredId === node.id;
            const isDimmed = hoveredId !== null && !isActive;
            const Icon = node.Icon;

            return (
              <div
                key={node.id}
                className={`${styles.nodeWrapper} ${node.posClass} ${isDimmed ? styles.nodeDimmed : ''}`}
              >
                <button
                  type="button"
                  onMouseEnter={() => setHoveredId(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(node.id)}
                  onBlur={() => setHoveredId(null)}
                  className={`${styles.nodePill} ${isActive ? styles.nodePillActive : ''}`}
                >
                  <span className={styles.nodeIconWrap}>
                    <Icon className={styles.nodeIcon} />
                  </span>
                  <span className={styles.nodeText}>
                    <span className={styles.nodeTitle}>{node.title}</span>
                    <span className={styles.nodeSubtitle}>{node.subtitle}</span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const HeroNetworkConstellation = NetworkConstellation;
