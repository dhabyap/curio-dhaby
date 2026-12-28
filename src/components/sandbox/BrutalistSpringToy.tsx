import React, { useEffect, useRef, useState } from 'react';
import { stepSpring, type SpringConfig } from '../../lib/spring';
import { soundEngine } from '../../lib/sound';

const PRESETS: Record<'SNAPPY' | 'BOUNCY' | 'HEAVY', SpringConfig> = {
  SNAPPY: { stiffness: 360, damping: 24, mass: 1.0 },
  BOUNCY: { stiffness: 260, damping: 8, mass: 0.9 },
  HEAVY: { stiffness: 150, damping: 14, mass: 2.5 },
};

type PresetKey = keyof typeof PRESETS;

interface BrutalistSpringToyProps {
  reducedMotion: boolean;
}

export const BrutalistSpringToy: React.FC<BrutalistSpringToyProps> = ({ reducedMotion }) => {
  const [preset, setPreset] = useState<PresetKey>('BOUNCY');
  const stageRef = useRef<HTMLDivElement | null>(null);
  const blockRef = useRef<HTMLDivElement | null>(null);
  const springLineRef = useRef<SVGPathElement | null>(null);
  const visibleRef = useRef(true);
  const cfgRef = useRef<SpringConfig>(PRESETS.BOUNCY);
  cfgRef.current = PRESETS[preset];

  const simRef = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    dragging: false,
    lastPx: 0,
    lastPy: 0,
    lastTime: 0,
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let rafId = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!visibleRef.current) {
        lastTs = now;
        return;
      }

      const dt = Math.min(0.032, (now - lastTs) / 1000);
      lastTs = now;
      const st = simRef.current;

      if (!st.dragging && !reducedMotion) {
        const nx = stepSpring({ value: st.x, velocity: st.vx, target: 0 }, cfgRef.current, dt);
        const ny = stepSpring({ value: st.y, velocity: st.vy, target: 0 }, cfgRef.current, dt);
        st.x = nx.value;
        st.vx = nx.velocity;
        st.y = ny.value;
        st.vy = ny.velocity;
      } else if (reducedMotion && !st.dragging) {
        st.x = 0;
        st.y = 0;
      }

      if (blockRef.current) {
        const tilt = Math.max(-18, Math.min(18, st.vx * 0.015 + st.x * 0.08));
        blockRef.current.style.transform = `translate3d(calc(-50% + ${st.x.toFixed(1)}px), calc(-50% + ${st.y.toFixed(1)}px), 0) rotate(${tilt.toFixed(1)}deg)`;
      }

      // Draw bold zigzag spring coil connecting center anchor (180,140) -> block center
      if (springLineRef.current) {
        const cx = 180;
        const cy = 140;
        const ex = cx + st.x;
        const ey = cy + st.y;
        const dx = ex - cx;
        const dy = ey - cy;
        const dist = Math.hypot(dx, dy);
        if (dist < 4) {
          springLineRef.current.setAttribute('d', `M ${cx} ${cy} L ${ex} ${ey}`);
        } else {
          const ux = dx / dist;
          const uy = dy / dist;
          const px = -uy;
          const py = ux;
          const coils = 10;
          const amp = Math.max(5, Math.min(16, 22 - dist * 0.06));
          let d = `M ${cx} ${cy}`;
          for (let i = 1; i < coils; i++) {
            const t = i / coils;
            const side = i % 2 === 0 ? 1 : -1;
            const gx = cx + dx * t + px * amp * side;
            const gy = cy + dy * t + py * amp * side;
            d += ` L ${gx.toFixed(1)} ${gy.toFixed(1)}`;
          }
          d += ` L ${ex.toFixed(1)} ${ey.toFixed(1)}`;
          springLineRef.current.setAttribute('d', d);
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion]);

  const impulseFling = () => {
    const angle = Math.random() * Math.PI * 2;
    simRef.current.vx = Math.cos(angle) * 1450;
    simRef.current.vy = Math.sin(angle) * 1150;
    soundEngine.playVelocityTone(0.75);
  };

  return (
    <div className="brutal-box-lg bg-[#FFFFFF] flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-[#111111] text-[#F4F1EA] font-mono-brutal text-[11px]">
        <span>02 // 2D SPRING FLING</span>
        <span className="text-[#FFE14D]">PULL &amp; RELEASE</span>
      </div>

      {/* Tactile 2D Spring Box */}
      <div
        ref={stageRef}
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          e.currentTarget.setPointerCapture(e.pointerId);
          simRef.current.dragging = true;
          simRef.current.lastPx = e.clientX - (rect.left + rect.width / 2);
          simRef.current.lastPy = e.clientY - (rect.top + rect.height / 2);
          simRef.current.x = Math.max(-135, Math.min(135, simRef.current.lastPx));
          simRef.current.y = Math.max(-95, Math.min(95, simRef.current.lastPy));
          simRef.current.lastTime = performance.now();
          soundEngine.playClick();
        }}
        onPointerMove={(e) => {
          const st = simRef.current;
          if (!st.dragging) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const nx = Math.max(-135, Math.min(135, e.clientX - (rect.left + rect.width / 2)));
          const ny = Math.max(-95, Math.min(95, e.clientY - (rect.top + rect.height / 2)));
          const now = performance.now();
          const dt = Math.max(0.008, (now - st.lastTime) / 1000);
          st.vx = (nx - st.lastPx) / dt;
          st.vy = (ny - st.lastPy) / dt;
          st.x = nx;
          st.y = ny;
          st.lastPx = nx;
          st.lastPy = ny;
          st.lastTime = now;
        }}
        onPointerUp={() => {
          if (!simRef.current.dragging) return;
          simRef.current.dragging = false;
          soundEngine.playVelocityTone(Math.min(1, Math.hypot(simRef.current.vx, simRef.current.vy) / 1200 + 0.2));
        }}
        onPointerCancel={() => {
          simRef.current.dragging = false;
        }}
        className="relative h-[280px] w-full bg-[#2D5BFF] border-b-[2.5px] border-[#111111] overflow-hidden select-none touch-none cursor-grab active:cursor-grabbing"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      >
        {/* Elastic Zigzag Coil SVG */}
        <svg viewBox="0 0 360 280" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
          <circle cx="180" cy="140" r="6" fill="#111111" stroke="#FFFFFF" strokeWidth="2.5" />
          <path
            ref={springLineRef}
            d="M 180 140 L 180 140"
            fill="none"
            stroke="#111111"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Draggable Chunky Neo-Brutalist Block */}
        <div
          ref={blockRef}
          className="pointer-events-none absolute top-1/2 left-1/2 h-20 w-24 bg-[#CCFF00] border-[3px] border-[#111111] shadow-[6px_6px_0_#111111] flex flex-col items-center justify-center will-change-transform"
          style={{ transform: 'translate3d(-50%, -50%, 0)' }}
        >
          <span className="font-brutal text-base text-[#111111] leading-none">PULL</span>
          <span className="font-mono-brutal text-[9px] font-bold text-[#111111] mt-1">k={PRESETS[preset].stiffness}</span>
        </div>
      </div>

      {/* Preset Controls */}
      <div className="p-4 bg-[#F4F1EA] flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setPreset(key);
                impulseFling();
              }}
              className="brutal-btn px-3 py-1.5 text-[10px]"
              style={{
                backgroundColor: preset === key ? '#FFE14D' : '#FFFFFF',
                color: '#111111',
              }}
            >
              {key}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={impulseFling}
          className="brutal-btn bg-[#FF4D1A] text-[#FFFFFF] px-3.5 py-1.5 text-[10px]"
        >
          FLING ⚡
        </button>
      </div>
    </div>
  );
};
