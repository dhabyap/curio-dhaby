import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { soundEngine } from '../../lib/sound';
import { ScrollSculptureStage } from '../webgl/ScrollSculptureStage';

gsap.registerPlugin(ScrollTrigger);

interface ScrollMotionSectionProps {
  reducedMotion: boolean;
  onScrollToY: (y: number) => void;
}

const PHASES = [
  { id: 0, code: '01', name: 'MONOLITH', color: '#CCFF00', ink: '#111111', target: 0.04 },
  { id: 1, code: '02', name: 'EXPLODE', color: '#FF4D1A', ink: '#FFFFFF', target: 0.36 },
  { id: 2, code: '03', name: 'VORTEX', color: '#2D5BFF', ink: '#FFFFFF', target: 0.66 },
  { id: 3, code: '04', name: 'WAVE', color: '#FFE14D', ink: '#111111', target: 0.94 },
];

export const ScrollMotionSection: React.FC<ScrollMotionSectionProps> = ({
  reducedMotion,
  onScrollToY,
}) => {
  const runwayRef = useRef<HTMLElement | null>(null);
  const progressRef = useRef<number>(0);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const wordTopRef = useRef<HTMLDivElement | null>(null);
  const wordBottomRef = useRef<HTMLDivElement | null>(null);
  const pctTextRef = useRef<HTMLSpanElement | null>(null);

  const [activePhase, setActivePhase] = useState(0);

  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway) return;

    const trigger = ScrollTrigger.create({
      trigger: runway,
      start: 'top 64px',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        progressRef.current = p;

        if (progressBarRef.current) {
          progressBarRef.current.style.height = `${(p * 100).toFixed(1)}%`;
        }
        if (pctTextRef.current) {
          pctTextRef.current.textContent = `${String(Math.round(p * 100)).padStart(3, '0')}%`;
        }

        // Opposing kinetic background display typography scrubbed 1:1
        if (!reducedMotion) {
          if (wordTopRef.current) {
            wordTopRef.current.style.transform = `translate3d(${(12 - p * 38).toFixed(2)}%, 0, 0)`;
          }
          if (wordBottomRef.current) {
            wordBottomRef.current.style.transform = `translate3d(${(-24 + p * 38).toFixed(2)}%, 0, 0)`;
          }
        }

        const nextPhase = p < 0.24 ? 0 : p < 0.54 ? 1 : p < 0.80 ? 2 : 3;
        setActivePhase((prev) => (prev === nextPhase ? prev : nextPhase));
      },
    });

    return () => trigger.kill();
  }, [reducedMotion]);

  const jumpToPhase = (targetProgress: number) => {
    const runway = runwayRef.current;
    if (!runway) return;
    soundEngine.playClick();
    const top = runway.getBoundingClientRect().top + window.scrollY - 64;
    const travel = Math.max(1, runway.offsetHeight - window.innerHeight + 64);
    onScrollToY(top + travel * targetProgress);
  };

  const current = PHASES[activePhase];

  return (
    <section
      id="scroll-stage"
      ref={runwayRef}
      aria-label="Scroll-driven 3D kinetic choreography"
      className="relative border-t-[3px] border-[#111111]"
      style={{ height: reducedMotion ? 'auto' : '290vh' }}
    >
      {/* Sticky Full-Viewport Pinned Stage */}
      <div className="sticky top-16 h-[calc(100svh-4rem)] w-full overflow-hidden flex flex-col justify-between bg-[#F4F1EA]">
        {/* Opposing Kinetic Typography Parallax Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 flex flex-col justify-between py-6 overflow-hidden"
        >
          <div
            ref={wordTopRef}
            className="font-brutal uppercase whitespace-nowrap text-[#111111]/[0.06] leading-none will-change-transform"
            style={{ fontSize: 'clamp(5.5rem, 17vw, 15rem)' }}
          >
            SCROLL · DEPTH · 3D · KINETIC
          </div>
          <div
            ref={wordBottomRef}
            className="font-brutal uppercase whitespace-nowrap text-[#111111]/[0.06] leading-none will-change-transform"
            style={{ fontSize: 'clamp(5.5rem, 17vw, 15rem)' }}
          >
            MONOLITH · EXPLODE · VORTEX · WAVE
          </div>
        </div>

        {/* Full-Stage Interactive Three.js 27-Cube Canvas */}
        <div className="absolute inset-0 z-10">
          <ScrollSculptureStage progressRef={progressRef} reducedMotion={reducedMotion} />
        </div>

        {/* Top Minimal HUD Rail */}
        <div className="relative z-20 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-5 flex items-center justify-between gap-3 pointer-events-none">
          <div className="flex items-center gap-2.5">
            <span className="brutal-pill bg-[#111111] text-[#CCFF00] px-3 py-1">
              01 // SCROLL ENGINE
            </span>
            <span
              className="brutal-pill px-3 py-1 transition-colors duration-200"
              style={{ backgroundColor: current.color, color: current.ink }}
            >
              {current.code} · {current.name}
            </span>
          </div>

          <div className="brutal-pill bg-[#FFFFFF] text-[#111111] px-3 py-1">
            <span ref={pctTextRef}>000%</span>
          </div>
        </div>

        {/* Right-Edge Chunky Brutalist Scroll Scrub Meter */}
        <div
          aria-hidden="true"
          className="hidden sm:flex pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 z-20 flex-col items-center gap-2"
        >
          <div className="w-3 h-44 bg-[#FFFFFF] border-[2.5px] border-[#111111] shadow-[3px_3px_0_#111111] overflow-hidden flex items-start">
            <div
              ref={progressBarRef}
              className="w-full transition-colors duration-200"
              style={{ height: '0%', backgroundColor: current.color }}
            />
          </div>
        </div>

        {/* Bottom Minimal Phase Jump Strip */}
        <div className="relative z-20 mx-auto w-full max-w-[1360px] px-4 sm:px-6 lg:px-8 pb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {PHASES.map((ph) => {
              const isCurrent = ph.id === activePhase;
              return (
                <button
                  key={ph.id}
                  type="button"
                  onClick={() => jumpToPhase(ph.target)}
                  className="brutal-btn px-3 py-1.5 text-[10px] sm:text-[11px]"
                  style={{
                    backgroundColor: isCurrent ? ph.color : '#FFFFFF',
                    color: isCurrent ? ph.ink : '#111111',
                  }}
                >
                  {ph.code} {ph.name}
                </button>
              );
            })}
          </div>

          <span className="hidden md:inline font-mono-brutal text-[11px] font-bold tracking-[0.12em] uppercase text-[#111111] bg-[#F4F1EA]/90 px-2.5 py-1 border-2 border-[#111111]">
            KEEP SCROLLING ↓
          </span>
        </div>
      </div>
    </section>
  );
};
