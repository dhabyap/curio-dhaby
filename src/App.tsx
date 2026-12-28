import React, { useCallback, useEffect, useState } from 'react';
import { useBandungTime } from './hooks/useBandungTime';
import { useLenisScroll } from './hooks/useLenisScroll';
import { useReducedMotion } from './hooks/useReducedMotion';
import { soundEngine } from './lib/sound';
import { BrutalistTopBar } from './components/chrome/BrutalistTopBar';
import { BrutalistHero } from './components/sections/BrutalistHero';
import { ScrollMotionSection } from './components/sections/ScrollMotionSection';
import { BrutalistPlayground } from './components/sections/BrutalistPlayground';
import { BrutalistFooter } from './components/sections/BrutalistFooter';

export const App: React.FC = () => {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [xrayEnabled, setXrayEnabled] = useState(false);

  const reducedMotion = useReducedMotion();
  const bandungTime = useBandungTime();
  const { scrollTo, metricsRef } = useLenisScroll(reducedMotion, false);

  useEffect(() => soundEngine.subscribe(setAudioEnabled), []);

  useEffect(() => {
    document.documentElement.classList.toggle('xray-active', xrayEnabled);
    return () => document.documentElement.classList.remove('xray-active');
  }, [xrayEnabled]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.shiftKey && e.key.toLowerCase() === 'x' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        soundEngine.playClick();
        setXrayEnabled((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleNavigate = useCallback(
    (selector: string) => {
      const offset = selector === '#atrium' ? 0 : -64;
      scrollTo(selector, offset);
    },
    [scrollTo]
  );

  const handleScrollToY = useCallback(
    (y: number) => {
      scrollTo(y, 0);
    },
    [scrollTo]
  );

  return (
    <div className="relative min-h-screen">
      <BrutalistTopBar
        audioEnabled={audioEnabled}
        onToggleAudio={() => soundEngine.toggle()}
        xrayEnabled={xrayEnabled}
        onToggleXray={() => setXrayEnabled((v) => !v)}
        onNavigate={handleNavigate}
      />

      <main>
        <BrutalistHero
          bandungTime={bandungTime}
          metricsRef={metricsRef}
          reducedMotion={reducedMotion}
          onNavigate={handleNavigate}
        />

        <ScrollMotionSection
          reducedMotion={reducedMotion}
          onScrollToY={handleScrollToY}
        />

        <BrutalistPlayground reducedMotion={reducedMotion} />
      </main>

      <BrutalistFooter
        bandungTime={bandungTime}
        reducedMotion={reducedMotion}
        onBackTop={() => handleNavigate('#atrium')}
      />
    </div>
  );
};

export default App;
