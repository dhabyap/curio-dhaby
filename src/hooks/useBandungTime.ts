import { useEffect, useState } from 'react';

export type SolarPhase = 'dawn' | 'mist' | 'amber' | 'obsidian';

export interface BandungTimeState {
  timeText: string;     // HH:MM:SS
  shortTime: string;    // HH:MM
  hour: number;
  minute: number;
  phase: SolarPhase;
  phaseLabelId: string;
  phaseLabelEn: string;
  solarProgress: number; // 0..1 across 24h
  shaderTint: [number, number, number]; // Normalized RGB tint for GLSL
  shaderGlow: [number, number, number]; // Accent glow RGB for GLSL
  skyGradient: [string, string, string]; // Horizon Card gradient stops
}

function computeBandungState(now: Date): BandungTimeState {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Jakarta',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '00';
  const hStr = get('hour');
  const mStr = get('minute');
  const sStr = get('second');
  const hour = Number(hStr) % 24;
  const minute = Number(mStr);

  const solarProgress = (hour * 60 + minute) / 1440;

  let phase: SolarPhase = 'obsidian';
  let phaseLabelId = 'Malam Obsidian';
  let phaseLabelEn = 'Obsidian Night';
  let shaderTint: [number, number, number] = [0.06, 0.065, 0.085];
  let shaderGlow: [number, number, number] = [0.91, 0.615, 0.353]; // #E89D5A
  let skyGradient: [string, string, string] = ['#0A0B0F', '#161722', '#2B1F19'];

  if (hour >= 5 && hour < 9) {
    phase = 'dawn';
    phaseLabelId = 'Fajar Priangan';
    phaseLabelEn = 'Highland Dawn';
    shaderTint = [0.09, 0.095, 0.11];
    shaderGlow = [0.92, 0.68, 0.44];
    skyGradient = ['#1B2230', '#4A4346', '#D49A6A'];
  } else if (hour >= 9 && hour < 16) {
    phase = 'mist';
    phaseLabelId = 'Siang Berkabut';
    phaseLabelEn = 'Bandung Mist';
    shaderTint = [0.075, 0.092, 0.088];
    shaderGlow = [0.608, 0.722, 0.651]; // #9BB8A6 celadon mist
    skyGradient = ['#192324', '#384B47', '#9BB8A6'];
  } else if (hour >= 16 && hour < 19) {
    phase = 'amber';
    phaseLabelId = 'Senja Tungsten';
    phaseLabelEn = 'Amber Dusk';
    shaderTint = [0.11, 0.075, 0.062];
    shaderGlow = [0.91, 0.56, 0.32];
    skyGradient = ['#191417', '#5E3427', '#E89D5A'];
  }

  return {
    timeText: `${hStr}:${mStr}:${sStr}`,
    shortTime: `${hStr}:${mStr}`,
    hour,
    minute,
    phase,
    phaseLabelId,
    phaseLabelEn,
    solarProgress,
    shaderTint,
    shaderGlow,
    skyGradient,
  };
}

export function useBandungTime(): BandungTimeState {
  const [state, setState] = useState<BandungTimeState>(() => computeBandungState(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => {
      setState(computeBandungState(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return state;
}
