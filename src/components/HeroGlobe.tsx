import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { geoOrthographic, geoPath, geoGraticule, geoContains } from 'd3-geo';
import * as topojson from 'topojson-client';
import worldData from 'world-atlas/countries-110m.json';

// 1. Extract TopoJSON geometry features
const worldLand = topojson.feature(worldData as any, (worldData as any).objects.land);

// 2. Pre-generate discrete grid coordinates for landmasses (square grid cells)
const generateLandGridPoints = (): [number, number][] => {
  const points: [number, number][] = [];
  const step = 2.2; // Density step in degrees

  for (let lat = -80; lat <= 82; lat += step) {
    const rad = (lat * Math.PI) / 180;
    const cosLat = Math.cos(rad);
    // Scale longitude step by cosine of latitude to maintain uniform visual grid spacing
    const lonStep = Math.max(step, step / (cosLat + 0.08));

    for (let lon = -180; lon < 180; lon += lonStep) {
      if (geoContains(worldLand as any, [lon, lat])) {
        points.push([+lon.toFixed(2), +lat.toFixed(2)]);
      }
    }
  }
  return points;
};

const LAND_GRID_POINTS = generateLandGridPoints();

interface HubMarker {
  name: string;
  coords: [number, number]; // [lon, lat]
  isPrimary?: boolean;
  label?: string;
}

// Strategic Global Coordinates matching the reference focal style
const REFERENCE_HUBS: HubMarker[] = [
  { name: 'Riyadh / Gulf', coords: [46.7, 24.7], isPrimary: true, label: 'GULF CAPITAL' },
  { name: 'London', coords: [-0.12, 51.5] },
  { name: 'Cairo', coords: [31.2, 30.0] },
  { name: 'Lagos', coords: [3.4, 6.5] },
  { name: 'Johannesburg', coords: [28.0, -26.2] },
  { name: 'Dakar', coords: [-17.4, 14.7] },
  { name: 'Mumbai', coords: [72.8, 19.0] },
  { name: 'New York', coords: [-74.0, 40.7] },
  { name: 'Singapore', coords: [103.8, 1.3] },
];

export const HeroGlobe: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Rotation state: [longitude, latitude, roll] - Initialized focused towards Europe/Middle East/Africa like reference
  const rotationRef = useRef<[number, number, number]>([-25, -16, 0]);
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const velocityRef = useRef<{ x: number; y: number }>({ x: 0.18, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let pulseAngle = 0;

    const graticule = geoGraticule().step([15, 15]);

    const render = () => {
      pulseAngle += 0.04;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const logicalWidth = canvas.width / dpr;
      const logicalHeight = canvas.height / dpr;

      if (logicalWidth === 0 || logicalHeight === 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const size = Math.min(logicalWidth, logicalHeight);
      const radius = size * 0.44;
      const center: [number, number] = [logicalWidth / 2, logicalHeight / 2];

      // Smooth auto-rotation
      if (!isDraggingRef.current) {
        rotationRef.current[0] += 0.22;
        rotationRef.current[1] = -14 + Math.sin(pulseAngle * 0.25) * 3;
      } else {
        // Inertia damping
        rotationRef.current[0] += velocityRef.current.x;
        rotationRef.current[1] += velocityRef.current.y;
        velocityRef.current.x *= 0.94;
        velocityRef.current.y *= 0.94;
      }

      // Constrain latitude pitch
      rotationRef.current[1] = Math.max(-70, Math.min(70, rotationRef.current[1]));

      const rotLon = rotationRef.current[0];
      const rotLat = rotationRef.current[1];

      // D3 Orthographic Projection
      const projection = geoOrthographic()
        .scale(radius)
        .translate(center)
        .rotate(rotationRef.current)
        .clipAngle(90);

      const path = geoPath(projection, ctx);

      // Reset and clear canvas to pure transparency
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);

      // 1. Atmosphere Ambient Glow around Globe Boundary (Soft warm oxblood hue)
      const atmGlow = ctx.createRadialGradient(
        center[0],
        center[1],
        radius * 0.92,
        center[0],
        center[1],
        radius * 1.14
      );
      atmGlow.addColorStop(0, 'rgba(116, 37, 31, 0.08)');
      atmGlow.addColorStop(0.6, 'rgba(116, 37, 31, 0.02)');
      atmGlow.addColorStop(1, 'rgba(116, 37, 31, 0)');

      ctx.beginPath();
      ctx.arc(center[0], center[1], radius * 1.14, 0, Math.PI * 2);
      ctx.fillStyle = atmGlow;
      ctx.fill();

      // 2. Transparent Glassy Sphere with Subtle Warm Highlight
      const sphereGrad = ctx.createRadialGradient(
        center[0] - radius * 0.35,
        center[1] - radius * 0.35,
        radius * 0.05,
        center[0],
        center[1],
        radius
      );
      sphereGrad.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
      sphereGrad.addColorStop(0.6, 'rgba(249, 240, 225, 0.08)');
      sphereGrad.addColorStop(0.9, 'rgba(116, 37, 31, 0.03)');
      sphereGrad.addColorStop(1, 'rgba(116, 37, 31, 0.07)');

      ctx.beginPath();
      ctx.arc(center[0], center[1], radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Outer Wireframe Sphere Ring (Fine Hairline)
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = 'rgba(116, 37, 31, 0.28)';
      ctx.stroke();

      // 3. Delicate Wireframe Graticule Lines (Meridians & Parallels in Oxblood)
      ctx.beginPath();
      path(graticule());
      ctx.lineWidth = 0.5;
      ctx.strokeStyle = 'rgba(116, 37, 31, 0.12)';
      ctx.stroke();

      // 4. Subtle Horizon Edge Illumination (Warm Oxblood Tone)
      ctx.save();
      ctx.beginPath();
      ctx.arc(center[0], center[1], radius, 0, Math.PI * 2);
      ctx.clip();

      const topCrescentGrad = ctx.createRadialGradient(
        center[0] + radius * 0.2,
        center[1] - radius * 0.88,
        radius * 0.05,
        center[0],
        center[1],
        radius * 1.02
      );
      topCrescentGrad.addColorStop(0, 'rgba(142, 48, 41, 0.25)');
      topCrescentGrad.addColorStop(0.4, 'rgba(116, 37, 31, 0.1)');
      topCrescentGrad.addColorStop(1, 'rgba(116, 37, 31, 0)');

      ctx.fillStyle = topCrescentGrad;
      ctx.fillRect(center[0] - radius, center[1] - radius, radius * 2, radius * 2);
      ctx.restore();

      // 5. Square Grid Cell Matrix for All Countries & Continents (Rich Oxblood)
      const phi0 = (-rotLat * Math.PI) / 180;
      const baseCellSize = Math.max(1.8, radius * 0.0135);

      for (let i = 0; i < LAND_GRID_POINTS.length; i++) {
        const [lon, lat] = LAND_GRID_POINTS[i];
        const lambda = ((lon + rotLon) * Math.PI) / 180;
        const phi = (lat * Math.PI) / 180;

        // Cosine of angular distance to view center
        const cosDist = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lambda);

        // Render visible front hemisphere points
        if (cosDist > 0.01) {
          const pt = projection([lon, lat]);
          if (!pt) continue;

          const [x, y] = pt;
          // Scale cell size slightly by depth for 3D sphere curvature
          const cellSize = baseCellSize * (0.65 + 0.35 * cosDist);

          // Color calculation: warm oxblood with depth-based opacity
          const isUpperRim = y < center[1] - radius * 0.3;
          if (isUpperRim) {
            ctx.fillStyle = `rgba(142, 48, 41, ${0.45 + 0.5 * cosDist})`;
          } else {
            ctx.fillStyle = `rgba(116, 37, 31, ${0.45 + 0.5 * cosDist})`;
          }

          // Draw square grid cell
          ctx.fillRect(x - cellSize / 2, y - cellSize / 2, cellSize, cellSize);
        }
      }

      // 6. Hub Target Markers (Theme-harmonized Oxblood & Warm Ivory)
      REFERENCE_HUBS.forEach((hub) => {
        const [lon, lat] = hub.coords;
        const lambda = ((lon + rotLon) * Math.PI) / 180;
        const phi = (lat * Math.PI) / 180;
        const cosDist = Math.sin(phi0) * Math.sin(phi) + Math.cos(phi0) * Math.cos(phi) * Math.cos(lambda);

        // Only draw when visible on front hemisphere
        if (cosDist > 0.12) {
          const pt = projection([lon, lat]);
          if (!pt) return;

          const [x, y] = pt;

          if (hub.isPrimary) {
            // PRIMARY FOCAL HUB: Prominent Oxblood Target Donut Ring + Hairline Pointer Line
            const pulse = (Math.sin(pulseAngle * 2.5) + 1) / 2;
            const outerR = 10 + pulse * 2;
            const innerR = 4;

            // Outer Soft Glow
            ctx.beginPath();
            ctx.arc(x, y, outerR + 4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(116, 37, 31, 0.16)';
            ctx.fill();

            // Bold Oxblood Ring
            ctx.beginPath();
            ctx.arc(x, y, outerR, 0, Math.PI * 2);
            ctx.arc(x, y, innerR, 0, Math.PI * 2, true);
            ctx.fillStyle = '#74251F';
            ctx.fill();

            // Center Void Dot (Matches Ivory Background)
            ctx.beginPath();
            ctx.arc(x, y, innerR, 0, Math.PI * 2);
            ctx.fillStyle = '#F9F0E1';
            ctx.fill();

            // Horizontal Hairline Callout Line
            const lineStartX = x + outerR + 2;
            const lineEndX = lineStartX + 55;
            ctx.beginPath();
            ctx.moveTo(lineStartX, y);
            ctx.lineTo(lineEndX, y);
            ctx.lineWidth = 1;
            ctx.strokeStyle = 'rgba(116, 37, 31, 0.45)';
            ctx.stroke();

            // Minimalist Label Text next to pointer
            ctx.font = '600 8.5px "JetBrains Mono", monospace';
            ctx.fillStyle = '#74251F';
            ctx.fillText(hub.label || 'CAPITAL HUB', lineEndX + 5, y + 3);
          } else {
            // SECONDARY HUBS: Oxblood Target Rings with Ivory Center Void
            const outerR = 5;
            const innerR = 2;

            // Oxblood Ring Body
            ctx.beginPath();
            ctx.arc(x, y, outerR, 0, Math.PI * 2);
            ctx.arc(x, y, innerR, 0, Math.PI * 2, true);
            ctx.fillStyle = '#74251F';
            ctx.fill();

            // Center Ivory Hole
            ctx.beginPath();
            ctx.arc(x, y, innerR, 0, Math.PI * 2);
            ctx.fillStyle = '#F9F0E1';
            ctx.fill();
          }
        }
      });

      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Handle Canvas Resizing for Retina Displays
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayWidth = Math.max(1, Math.round(rect.width));
      const displayHeight = Math.max(1, Math.round(rect.height));

      canvas.width = displayWidth * dpr;
      canvas.height = displayHeight * dpr;
    };

    handleResize();
    const observer = new ResizeObserver(handleResize);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Pointer Interaction Handlers (Mouse & Touch Drag to Rotate)
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    velocityRef.current = { x: 0, y: 0 };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastMousePosRef.current.x;
    const deltaY = e.clientY - lastMousePosRef.current.y;

    const sensitivity = 0.35;
    rotationRef.current[0] += deltaX * sensitivity;
    rotationRef.current[1] -= deltaY * sensitivity;

    velocityRef.current = {
      x: deltaX * sensitivity * 0.4,
      y: -deltaY * sensitivity * 0.4,
    };

    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDraggingRef.current = false;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex items-center justify-center w-full select-none"
    >
      {/* Globe Canvas Container */}
      <div
        ref={containerRef}
        id="interactive-hero-globe"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-80 h-80 sm:w-[380px] sm:h-[380px] md:w-[440px] md:h-[440px] lg:w-[460px] lg:h-[460px] xl:w-[530px] xl:h-[530px] 2xl:w-[600px] 2xl:h-[600px] aspect-square cursor-grab active:cursor-grabbing touch-none flex items-center justify-center"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </motion.div>
  );
};
