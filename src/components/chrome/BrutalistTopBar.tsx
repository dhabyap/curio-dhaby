import React from 'react';
import { soundEngine } from '../../lib/sound';
import { WaveformGlyph, XRayIcon } from './Icons';

interface BrutalistTopBarProps {
  audioEnabled: boolean;
  onToggleAudio: () => void;
  xrayEnabled: boolean;
  onToggleXray: () => void;
  onNavigate: (selector: string) => void;
}

export const BrutalistTopBar: React.FC<BrutalistTopBarProps> = ({
  audioEnabled,
  onToggleAudio,
  xrayEnabled,
  onToggleXray,
  onNavigate,
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 h-16 bg-[#F4F1EA] border-b-[3px] border-[#111111]">
      <div className="mx-auto h-full max-w-[1360px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
        {/* Brand Stamp */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            onNavigate('#atrium');
          }}
          className="brutal-btn bg-[#CCFF00] text-[#111111] px-3 py-1.5 text-xs"
        >
          CURIO // DHABY
        </button>

        {/* Simple 3-Link Nav */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-2">
          {[
            { label: '01 MOTION', href: '#scroll-stage' },
            { label: '02 PLAY LAB', href: '#playground' },
            { label: '03 INFO', href: '#footer' },
          ].map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onNavigate(item.href);
              }}
              className="px-3 py-1.5 font-mono-brutal text-xs font-bold tracking-wider text-[#111111] hover:bg-[#111111] hover:text-[#CCFF00] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Compact Tactile Switches */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={audioEnabled}
            className="brutal-btn px-3 py-1.5 text-[11px]"
            style={{
              backgroundColor: audioEnabled ? '#CCFF00' : '#FFFFFF',
              color: '#111111',
            }}
          >
            <WaveformGlyph active={audioEnabled} />
            <span>{audioEnabled ? 'SFX ON' : 'SFX'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onToggleXray();
            }}
            aria-pressed={xrayEnabled}
            title="Wireframe Grid (Shift+X)"
            className="brutal-btn px-3 py-1.5 text-[11px]"
            style={{
              backgroundColor: xrayEnabled ? '#FF4D1A' : '#FFFFFF',
              color: xrayEnabled ? '#FFFFFF' : '#111111',
            }}
          >
            <XRayIcon size={13} />
            <span className="hidden sm:inline">X-RAY</span>
          </button>
        </div>
      </div>
    </header>
  );
};
