import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { BandungTimeState } from '../../hooks/useBandungTime';
import type { ScrollMetrics } from '../../hooks/useLenisScroll';
import { soundEngine } from '../../lib/sound';
import { BrutalistHeroScene } from '../webgl/BrutalistHeroScene';
import { ArrowUpRightIcon } from '../chrome/Icons';

gsap.registerPlugin(ScrollTrigger);

interface BrutalistHeroProps {
  bandungTime: BandungTimeState;
  metricsRef: React.RefObject<ScrollMetrics>;
  reducedMotion: boolean;
  onNavigate: (selector: string) => void;
}

const SHAPE_NAMES = ['KNOT // LIME', 'ICOSA // ORANGE', 'TORUS // COBALT'];

export const BrutalistHero: React.FC<BrutalistHeroProps> = ({
  bandungTime,
  metricsRef,
  reducedMotion,
  onNavigate,
}) => {
  const [shapeIndex, setShapeIndex] = useState(0);
  const [burstTick, setBurstTick] = useState(0);

  const heroRef = useRef<HTMLElement | null>(null);
  const bgWordRef = useRef<HTMLDivElement | null>(null);
  const stickerLeftRef = useRef<HTMLDivElement | null>(null);
  const stickerRightRef = useRef<HTMLDivElement | null>(null);
  const stageCardRef = useRef<HTMLDivElement | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);

  // Multi-layer GSAP ScrollTrigger parallax choreography
  useEffect(() => {
    if (reducedMotion || !heroRef.current) return;

    const ctx = gsap.context(() => {
      if (bgWordRef.current) {
        gsap.to(bgWordRef.current, {
          xPercent: -14,
          yPercent: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }

      if (stickerLeftRef.current) {
        gsap.to(stickerLeftRef.current, {
          y: -90,
          rotation: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.4,
          },
        });
      }

      if (stickerRightRef.current) {
        gsap.to(stickerRightRef.current, {
          y: -130,
          rotation: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }

      if (stageCardRef.current) {
        gsap.to(stageCardRef.current, {
          y: -48,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.5,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Scroll-velocity skewed marquee feel
  useEffect(() => {
    if (reducedMotion) return;
    let rafId = 0;
    let skew = 0;
    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const target = Math.max(-7, Math.min(7, (metricsRef.current?.velocity ?? 0) * 0.14));
      skew += (target - skew) * 0.12;
      if (marqueeTrackRef.current) {
        marqueeTrackRef.current.style.transform = `skewX(${skew.toFixed(2)}deg)`;
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [metricsRef, reducedMotion]);

  const cycleShape = () => {
    soundEngine.playClick();
    setShapeIndex((i) => (i + 1) % SHAPE_NAMES.length);
  };

  const tickerText =
    'THREE.JS 3D  ★  GSAP PARALLAX  ★  NEO-BRUTALISM  ★  SPRING PHYSICS  ★  POSTER STUDIO  ★  BANDUNG 6.9°S  ★  ';

  return (
    <section
      id="atrium"
      ref={heroRef}
      className="relative overflow-hidden pt-24 sm:pt-28 pb-12"
    >
      {/* Background Giant Parallax Watermark */}
      <div
        ref={bgWordRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute top-14 -left-10 font-brutal text-[#111111]/[0.05] whitespace-nowrap leading-none"
        style={{ fontSize: 'clamp(9rem, 26vw, 24rem)' }}
      >
        CURIO // DHABY
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[76svh]">
          {/* Left Column: Minimal Bold Typography & CTAs */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="brutal-pill bg-[#CCFF00] px-3 py-1 text-[#111111]">
                <span className="h-2 w-2 rounded-full bg-[#111111]" />
                BDG · {bandungTime.shortTime} WIB
              </span>
              <span className="brutal-pill bg-[#FFFFFF] px-3 py-1 text-[#111111]">
                3D / MOTION LAB
              </span>
            </div>

            <h1
              className="font-brutal text-[#111111] uppercase"
              style={{ fontSize: 'clamp(2.8rem, 5.5vw, 5.6rem)' }}
            >
              <span className="block">DHABY</span>
              <span className="inline-block bg-[#FF4D1A] text-[#FFFFFF] px-3.5 py-1.5 mt-2 border-[3px] border-[#111111] shadow-[7px_7px_0_#111111] -rotate-1">
                CURIO.
              </span>
            </h1>

            <p className="font-mono-brutal text-xs sm:text-sm font-bold tracking-[0.08em] uppercase text-[#111111]/80 max-w-md">
              THREE.JS · PARALLAX · TACTILE UI — LESS TALK, MORE PLAY.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('#scroll-stage');
                }}
                className="brutal-btn bg-[#CCFF00] text-[#111111] px-6 py-3.5 text-xs sm:text-sm"
              >
                <span>EXPLORE ↓</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onNavigate('#playground');
                }}
                className="brutal-btn bg-[#FFFFFF] text-[#111111] px-6 py-3.5 text-xs sm:text-sm"
              >
                <span>PLAY LAB</span>
                <ArrowUpRightIcon size={15} />
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Three.js 3D Brutalist Stage */}
          <div className="lg:col-span-6 relative">
            {/* Floating Parallax Stickers */}
            <div
              ref={stickerLeftRef}
              className="hidden sm:flex absolute -top-5 left-3 z-20 brutal-pill bg-[#FFE14D] px-3.5 py-1.5 -rotate-3 text-[#111111]"
            >
              ★ DRAG 360°
            </div>

            <div
              ref={stickerRightRef}
              className="hidden sm:flex absolute -top-5 right-4 z-20 brutal-pill bg-[#2D5BFF] px-3.5 py-1.5 rotate-3 text-[#FFFFFF]"
            >
              CLICK = POP!
            </div>

            {/* Framed 3D Canvas Box */}
            <div
              ref={stageCardRef}
              className="relative brutal-box-lg bg-[#FFFFFF] overflow-hidden"
              style={{
                backgroundImage:
                  'radial-gradient(#111111 1.1px, transparent 1.1px)',
                backgroundSize: '20px 20px',
              }}
            >
              {/* Stage Top Instrument Bar */}
              <div className="flex items-center justify-between gap-3 px-4 py-2.5 bg-[#111111] text-[#F4F1EA] font-mono-brutal text-[10px] tracking-[0.1em]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FF4D1A] border border-white/40" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#FFE14D] border border-white/40" />
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#CCFF00] border border-white/40" />
                  <span className="ml-1 truncate">STAGE 01</span>
                </div>
                <span className="shrink-0 text-[#CCFF00]">{SHAPE_NAMES[shapeIndex]}</span>
              </div>

              {/* Live WebGL 3D Canvas */}
              <div className="h-[360px] sm:h-[440px] lg:h-[470px] w-full">
                <BrutalistHeroScene
                  shapeIndex={shapeIndex}
                  burstTick={burstTick}
                  metricsRef={metricsRef}
                  reducedMotion={reducedMotion}
                  onTriggerBurst={() => setBurstTick((t) => t + 1)}
                />
              </div>

              {/* Stage Quick Action Bar */}
              <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#F4F1EA] border-t-[2.5px] border-[#111111]">
                <button
                  type="button"
                  onClick={cycleShape}
                  className="brutal-btn bg-[#CCFF00] text-[#111111] px-3.5 py-1.5 text-[11px]"
                >
                  MORPH SHAPE ({shapeIndex + 1}/3)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playChime(520, 0.25);
                    setBurstTick((t) => t + 1);
                  }}
                  className="brutal-btn bg-[#FF4D1A] text-[#FFFFFF] px-3.5 py-1.5 text-[11px]"
                >
                  BURST ⚡
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tilted Kinetic Neo-Brutalist Marquee Ribbon */}
      <div className="relative z-20 mt-14 sm:mt-20 -mx-2 -rotate-[1.2deg] bg-[#111111] text-[#CCFF00] border-y-[3px] border-[#111111] py-3.5 overflow-hidden shadow-[0_6px_0_#FF4D1A]">
        <div ref={marqueeTrackRef} className="will-change-transform">
          <div className="animate-brutal-marquee font-brutal text-lg sm:text-2xl tracking-wider uppercase whitespace-nowrap">
            <span>{tickerText}</span>
            <span>{tickerText}</span>
            <span>{tickerText}</span>
            <span>{tickerText}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
