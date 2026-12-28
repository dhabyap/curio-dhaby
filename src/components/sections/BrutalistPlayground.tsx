import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BrutalistOrbLab } from '../webgl/BrutalistOrbLab';
import { BrutalistSpringToy } from '../sandbox/BrutalistSpringToy';
import { BrutalistPosterMaker } from '../sandbox/BrutalistPosterMaker';

gsap.registerPlugin(ScrollTrigger);

interface BrutalistPlaygroundProps {
  reducedMotion: boolean;
}

export const BrutalistPlayground: React.FC<BrutalistPlaygroundProps> = ({ reducedMotion }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const floatBadgeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (reducedMotion || !sectionRef.current || !floatBadgeRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        floatBadgeRef.current,
        { x: 40, rotation: -8 },
        {
          x: -40,
          rotation: 12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="playground"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t-[3px] border-[#111111] bg-[#FFE14D]/25"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Crisp Minimal Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b-[3px] border-[#111111]">
          <div>
            <span className="brutal-pill bg-[#FF4D1A] px-3 py-1 text-[#FFFFFF]">
              02 // INTERACTIVE TOYS
            </span>
            <h2
              className="mt-3 font-brutal uppercase text-[#111111]"
              style={{ fontSize: 'clamp(2.8rem, 7vw, 6rem)' }}
            >
              PLAY LAB.
            </h2>
          </div>

          <div
            ref={floatBadgeRef}
            className="brutal-pill bg-[#CCFF00] px-4 py-2 text-[#111111] will-change-transform"
          >
            ★ TOUCH · DRAG · EXPORT
          </div>
        </div>

        {/* 2 Top Toys (3D Orb + 2D Spring) + Wide Poster Maker */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <BrutalistOrbLab reducedMotion={reducedMotion} />
          <BrutalistSpringToy reducedMotion={reducedMotion} />
          <div className="lg:col-span-2">
            <BrutalistPosterMaker />
          </div>
        </div>
      </div>
    </section>
  );
};
