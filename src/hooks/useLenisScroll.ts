import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ScrollMetrics {
  scrollY: number;
  velocity: number;
  progress: number;
}

export function useLenisScroll(
  reducedMotion: boolean,
  isLocked: boolean,
  onMetrics?: (metrics: ScrollMetrics) => void
) {
  const lenisRef = useRef<Lenis | null>(null);
  const metricsRef = useRef<ScrollMetrics>({ scrollY: 0, velocity: 0, progress: 0 });
  const onMetricsRef = useRef(onMetrics);
  onMetricsRef.current = onMetrics;

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (reducedMotion) {
      const handleNativeScroll = () => {
        const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const m = {
          scrollY: window.scrollY,
          velocity: 0,
          progress: Math.min(1, Math.max(0, window.scrollY / docH)),
        };
        metricsRef.current = m;
        onMetricsRef.current?.(m);
        ScrollTrigger.update();
      };
      window.addEventListener('scroll', handleNativeScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleNativeScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', (e: Lenis) => {
      const m = {
        scrollY: e.scroll,
        velocity: e.velocity,
        progress: e.progress,
      };
      metricsRef.current = m;
      onMetricsRef.current?.(m);
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (isLocked) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isLocked]);

  const scrollTo = useCallback((target: string | number | HTMLElement, offset = -64) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { offset, duration: 1.2 });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'auto' });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target });
    } else {
      target.scrollIntoView({ behavior: 'auto' });
    }
  }, []);

  return { scrollTo, metricsRef };
}
