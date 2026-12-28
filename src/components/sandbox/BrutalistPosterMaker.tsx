import React, { useCallback, useEffect, useRef, useState } from 'react';
import { soundEngine } from '../../lib/sound';
import { DownloadIcon } from '../chrome/Icons';

type PosterPalette = {
  id: string;
  label: string;
  bg: string;
  card: string;
  ink: string;
  accent: string;
  accent2: string;
};

const PALETTES: PosterPalette[] = [
  { id: 'lime', label: 'LIME', bg: '#F4F1EA', card: '#CCFF00', ink: '#111111', accent: '#FF4D1A', accent2: '#2D5BFF' },
  { id: 'orange', label: 'ORANGE', bg: '#FF4D1A', card: '#FFFFFF', ink: '#111111', accent: '#FFE14D', accent2: '#CCFF00' },
  { id: 'cobalt', label: 'COBALT', bg: '#2D5BFF', card: '#FFE14D', ink: '#111111', accent: '#CCFF00', accent2: '#FFFFFF' },
  { id: 'ink', label: 'DARK', bg: '#111111', card: '#CCFF00', ink: '#111111', accent: '#FF4D1A', accent2: '#FFE14D' },
];

type LayoutKind = 'GRID' | 'STICKER' | 'MONO';

function renderBrutalistPoster(
  canvas: HTMLCanvasElement,
  opts: {
    headline: string;
    tag: string;
    palette: PosterPalette;
    layout: LayoutKind;
  }
) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = canvas.width / 800;

  ctx.save();
  ctx.scale(scale, scale);

  const p = opts.palette;
  const borderInk = '#111111';
  const frameInk = p.id === 'ink' ? '#F4F1EA' : '#111111';

  // Background fill
  ctx.fillStyle = p.bg;
  ctx.fillRect(0, 0, 800, 1000);

  // Architectural dot/grid pattern
  ctx.strokeStyle = p.id === 'ink' ? 'rgba(255,255,255,0.08)' : 'rgba(17,17,17,0.1)';
  ctx.lineWidth = 1.5;
  for (let x = 40; x < 800; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1000);
    ctx.stroke();
  }
  for (let y = 40; y < 1000; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(800, y);
    ctx.stroke();
  }

  // Outer heavy border
  ctx.strokeStyle = frameInk;
  ctx.lineWidth = 10;
  ctx.strokeRect(30, 30, 740, 940);

  // Top Header Strip
  ctx.fillStyle = '#111111';
  ctx.fillRect(30, 30, 740, 58);
  ctx.fillStyle = '#CCFF00';
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText('CURIO // DHABY', 56, 60);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillText((opts.tag.trim() || 'BANDUNG 2026').toUpperCase(), 744, 60);

  const text = (opts.headline.trim() || 'MAKE IT LOUD.').toUpperCase();
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  ctx.font = '800 96px "Syne", "Space Grotesk", sans-serif';
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > 600 && line) {
      lines.push(line);
      line = w;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);

  if (opts.layout === 'GRID') {
    // Hard offset main card
    ctx.fillStyle = borderInk;
    ctx.fillRect(88, 152, 646, 510);
    ctx.fillStyle = p.card;
    ctx.fillRect(72, 136, 646, 510);
    ctx.strokeStyle = borderInk;
    ctx.lineWidth = 6;
    ctx.strokeRect(72, 136, 646, 510);

    // Big geometric circle sticker
    ctx.fillStyle = borderInk;
    ctx.beginPath();
    ctx.arc(620, 790, 98, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = p.accent;
    ctx.beginPath();
    ctx.arc(608, 778, 98, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = borderInk;
    ctx.lineWidth = 6;
    ctx.stroke();

    // Headline inside card
    ctx.fillStyle = p.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    lines.slice(0, 4).forEach((ln, i) => {
      ctx.fillText(ln, 102, 178 + i * 102);
    });

    // Bottom left stamp box
    ctx.fillStyle = borderInk;
    ctx.fillRect(84, 742, 340, 128);
    ctx.fillStyle = p.accent2;
    ctx.fillRect(72, 730, 340, 128);
    ctx.strokeStyle = borderInk;
    ctx.lineWidth = 5;
    ctx.strokeRect(72, 730, 340, 128);
    ctx.fillStyle = p.accent2 === '#2D5BFF' ? '#FFFFFF' : '#111111';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText('NEO-BRUTAL EDITION', 96, 764);
    ctx.fillText('6.9175° S · 107.61° E', 96, 804);
  } else if (opts.layout === 'STICKER') {
    // Giant tilted poster blocks
    ctx.save();
    ctx.translate(400, 430);
    ctx.rotate(-0.07);
    ctx.fillStyle = borderInk;
    ctx.fillRect(-306, -186, 630, 390);
    ctx.fillStyle = p.card;
    ctx.fillRect(-320, -200, 630, 390);
    ctx.strokeStyle = borderInk;
    ctx.lineWidth = 7;
    ctx.strokeRect(-320, -200, 630, 390);

    ctx.fillStyle = p.ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const startY = -((lines.slice(0, 3).length - 1) * 52);
    lines.slice(0, 3).forEach((ln, i) => {
      ctx.fillText(ln, -5, startY + i * 102);
    });
    ctx.restore();

    // Tilted accent sticker bar bottom
    ctx.save();
    ctx.translate(400, 775);
    ctx.rotate(0.05);
    ctx.fillStyle = borderInk;
    ctx.fillRect(-260, -42, 540, 96);
    ctx.fillStyle = p.accent;
    ctx.fillRect(-272, -52, 540, 96);
    ctx.strokeStyle = borderInk;
    ctx.lineWidth = 6;
    ctx.strokeRect(-272, -52, 540, 96);
    ctx.fillStyle = '#111111';
    ctx.font = '700 28px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('★ THREE.JS + PARALLAX ★', -2, -4);
    ctx.restore();
  } else {
    // Bold split diagonal Swiss-Brutal
    ctx.fillStyle = p.card;
    ctx.fillRect(62, 128, 676, 360);
    ctx.strokeStyle = borderInk;
    ctx.lineWidth = 6;
    ctx.strokeRect(62, 128, 676, 360);

    ctx.fillStyle = p.accent;
    ctx.fillRect(62, 520, 676, 380);
    ctx.strokeRect(62, 520, 676, 380);

    ctx.fillStyle = p.ink;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    lines.slice(0, 3).forEach((ln, i) => {
      ctx.fillText(ln, 92, 160 + i * 96);
    });

    ctx.fillStyle = '#111111';
    ctx.font = '800 220px "Syne", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('06', 710, 640);
  }

  ctx.restore();
}

export const BrutalistPosterMaker: React.FC = () => {
  const [headline, setHeadline] = useState('MAKE IT LOUD.');
  const [tag, setTag] = useState('BANDUNG // 2026');
  const [palette, setPalette] = useState<PosterPalette>(PALETTES[0]);
  const [layout, setLayout] = useState<LayoutKind>('GRID');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const draw = useCallback(() => {
    if (!canvasRef.current) return;
    renderBrutalistPoster(canvasRef.current, { headline, tag, palette, layout });
  }, [headline, tag, palette, layout]);

  useEffect(() => {
    draw();
    if (document.fonts?.ready) {
      void document.fonts.ready.then(draw);
    }
  }, [draw]);

  const handleExport = () => {
    soundEngine.playChime(587.33, 0.3);
    const out = document.createElement('canvas');
    out.width = 1600;
    out.height = 2000;
    renderBrutalistPoster(out, { headline, tag, palette, layout });
    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `curio-brutal-${layout.toLowerCase()}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div id="poster-lab" className="brutal-box-lg bg-[#FFFFFF] overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 bg-[#111111] text-[#F4F1EA] font-mono-brutal text-[11px]">
        <span>03 // POSTER STUDIO</span>
        <span className="text-[#FF4D1A]">EXPORT 1600×2000 PNG</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-6 bg-[#F4F1EA] items-center">
        {/* Live Canvas Preview */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="w-full max-w-[300px] border-[3px] border-[#111111] shadow-[8px_8px_0_#111111] bg-[#FFFFFF]">
            <canvas
              ref={canvasRef}
              width={800}
              height={1000}
              className="block w-full h-auto"
              aria-label="Neo-Brutalist poster preview"
            />
          </div>
        </div>

        {/* Simple Punchy Controls */}
        <div className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="font-mono-brutal text-[10px] font-bold">HEADLINE</span>
              <input
                type="text"
                maxLength={32}
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                className="mt-1 w-full bg-[#FFFFFF] border-[2.5px] border-[#111111] px-3 py-2 font-bold text-sm focus:bg-[#CCFF00]/25 focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="font-mono-brutal text-[10px] font-bold">STAMP</span>
              <input
                type="text"
                maxLength={24}
                value={tag}
                onChange={(e) => setTag(e.target.value)}
                className="mt-1 w-full bg-[#FFFFFF] border-[2.5px] border-[#111111] px-3 py-2 font-mono-brutal text-xs font-bold focus:bg-[#CCFF00]/25 focus:outline-none"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['GRID', 'STICKER', 'MONO'] as LayoutKind[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setLayout(l);
                }}
                className="brutal-btn px-3.5 py-2 text-[11px]"
                style={{
                  backgroundColor: layout === l ? '#111111' : '#FFFFFF',
                  color: layout === l ? '#CCFF00' : '#111111',
                }}
              >
                {l}
              </button>
            ))}

            <span className="w-2" />

            {PALETTES.map((pal) => {
              const btnBg = pal.id === 'lime' ? '#CCFF00' : pal.bg;
              const isDarkBtn = pal.id === 'cobalt' || pal.id === 'ink' || pal.id === 'orange';
              return (
                <button
                  key={pal.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playHoverTick();
                    setPalette(pal);
                  }}
                  className="brutal-btn px-3 py-2 text-[11px]"
                  style={{
                    backgroundColor: btnBg,
                    color: isDarkBtn ? '#FFFFFF' : '#111111',
                    outline: palette.id === pal.id ? '3px solid #111111' : 'none',
                    outlineOffset: '2px',
                  }}
                >
                  {pal.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleExport}
            className="brutal-btn w-full bg-[#CCFF00] text-[#111111] py-3.5 px-6 text-xs sm:text-sm"
          >
            <DownloadIcon size={16} />
            <span>DOWNLOAD POSTER (.PNG)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
