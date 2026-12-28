import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PERSONAL_LINKS } from '../../data/notebook';
import type { BandungTimeState } from '../../hooks/useBandungTime';
import { soundEngine } from '../../lib/sound';
import { ArrowUpRightIcon } from '../chrome/Icons';

gsap.registerPlugin(ScrollTrigger);

interface BrutalistFooterProps {
  bandungTime: BandungTimeState;
  reducedMotion: boolean;
  onBackTop: () => void;
}

export const BrutalistFooter: React.FC<BrutalistFooterProps> = ({
  bandungTime,
  reducedMotion,
  onBackTop,
}) => {
  const footerRef = useRef<HTMLElement | null>(null);
  const giantRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !footerRef.current || !giantRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        giantRef.current,
        { y: 40 },
        {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        }
      );
    }, footerRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative overflow-hidden bg-[#111111] text-[#F4F1EA] border-t-[4px] border-[#111111] pt-16 sm:pt-20 pb-10 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Top Row: Live Bandung Telemetry + Chunky Links */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b-[2px] border-white/15">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#CCFF00] text-[#111111] font-mono-brutal text-[11px] font-bold">
              BANDUNG · 6.9175° S · {bandungTime.timeText} WIB
            </span>
            <p className="font-mono-brutal text-xs text-white/65 tracking-wider uppercase">
              DHABY ANGGIKA PUTRA — EXPERIMENTAL DESIGN &amp; 3D MOTION
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {PERSONAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                onClick={() => soundEngine.playClick()}
                className="inline-flex items-center gap-2 px-4 py-2.5 font-mono-brutal text-xs font-bold uppercase border-2 transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: link.primary ? '#FF4D1A' : '#1E1E1E',
                  borderColor: link.primary ? '#FF4D1A' : 'rgba(255,255,255,0.28)',
                  color: '#FFFFFF',
                  boxShadow: link.primary ? '4px 4px 0 #CCFF00' : '4px 4px 0 #FFFFFF',
                }}
              >
                <span>{link.label}</span>
                <ArrowUpRightIcon size={14} />
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                soundEngine.playChime(440, 0.25);
                onBackTop();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#CCFF00] text-[#111111] font-mono-brutal text-xs font-bold uppercase border-2 border-[#CCFF00] shadow-[4px_4px_0_#FFFFFF] hover:-translate-y-0.5 transition-transform cursor-pointer"
            >
              TOP ↑
            </button>
          </div>
        </div>

        {/* Giant Parallax Neo-Brutalist Colophon Mark */}
        <div
          ref={giantRef}
          className="mt-12 pb-3 font-brutal uppercase leading-[0.98] tracking-[-0.04em] select-none will-change-transform"
          style={{ fontSize: 'clamp(2.2rem, 7.2vw, 6.8rem)' }}
        >
          <span className="text-[#F4F1EA]">CURIO</span>
          <span className="text-[#FF4D1A] mx-1">//</span>
          <span className="text-[#CCFF00]">DHABY</span>
        </div>

        <div className="mt-10 pt-5 border-t border-white/15 flex flex-wrap items-center justify-between gap-2 font-mono-brutal text-[10px] tracking-[0.14em] text-white/50 uppercase">
          <span>© 2026 DHABY ANGGIKA PUTRA</span>
          <span>THREE.JS · GSAP SCROLLTRIGGER · LENIS · WEB AUDIO</span>
        </div>
      </div>
    </footer>
  );
};
