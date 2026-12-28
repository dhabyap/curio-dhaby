/**
 * Procedural Web Audio Synthesizer — Zero external MP3/WAV files.
 * Default state: OFF (respects calm browsing until explicitly enabled).
 */

type Listener = (enabled: boolean) => void;

const PENTATONIC_HZ = [293.66, 329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99];

class ProceduralSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = false;
  private listeners = new Set<Listener>();
  private lastHoverAt = 0;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 0.04);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      // Exponentially decaying impulse noise for tactile click transient
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (length * 0.16));
    }
    return buffer;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    if (this.enabled === next) return;
    this.enabled = next;
    if (next) {
      this.ensureContext();
      this.playChime(440, 0.18);
    }
    this.listeners.forEach((fn) => fn(this.enabled));
  }

  public toggle(): boolean {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  public subscribe(fn: Listener): () => void {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  /** Soft wooden micro-tick on hover */
  public playHoverTick(): void {
    const nowMs = performance.now();
    if (nowMs - this.lastHoverAt < 55) return;
    this.lastHoverAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(760, t);
    osc.frequency.exponentialRampToValueAtTime(340, t + 0.022);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.026, t + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.024);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.028);
  }

  /** Crisp precision instrument switch click */
  public playClick(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;

    // Transient impulse
    if (this.noiseBuffer) {
      const noise = ctx.createBufferSource();
      noise.buffer = this.noiseBuffer;
      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(1650, t);
      bandpass.Q.setValueAtTime(2.2, t);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.08, t);
      nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.026);
      noise.connect(bandpass);
      bandpass.connect(nGain);
      nGain.connect(ctx.destination);
      noise.start(t);
    }

    // Body thump
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, t);
    osc.frequency.exponentialRampToValueAtTime(92, t + 0.036);
    gain.gain.setValueAtTime(0.055, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.044);
  }

  /** Mechanical rotary dial detent tick */
  public playDetent(stepIndex: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const isMajor = stepIndex % 6 === 0;
    const baseFreq = isMajor ? 1280 : 940 + ((Math.abs(stepIndex) % 12) * 22);

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.42, t + 0.018);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(baseFreq * 1.15, t);
    filter.Q.setValueAtTime(3.0, t);

    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(isMajor ? 0.09 : 0.055, t + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(t);
    osc.stop(t + 0.025);
  }

  /** Warm crystalline harmonic chime for room shifts or success seal */
  public playChime(freq = 523.25, duration = 0.42): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const t = ctx.currentTime;
    const harmonics = [1, 2.0, 3.0];

    harmonics.forEach((mult, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * mult, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2200, t);
      filter.frequency.exponentialRampToValueAtTime(420, t + duration);

      const amp = idx === 0 ? 0.048 : 0.016 / idx;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(amp, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t);
      osc.stop(t + duration + 0.04);
    });
  }

  /** Pentatonic ripple ping for network cascade waves */
  public playRipple(depth: number): void {
    const idx = Math.min(Math.max(0, depth), PENTATONIC_HZ.length - 1);
    const note = PENTATONIC_HZ[PENTATONIC_HZ.length - 1 - idx];
    this.playChime(note, 0.28);
  }

  /** Velocity-mapped pitch ping for Motion Anatomy physics */
  public playVelocityTone(normalizedSpeed: number): void {
    const clamped = Math.min(1, Math.max(0, normalizedSpeed));
    const freq = 220 + clamped * 440;
    this.playChime(freq, 0.14);
  }

  /** Rising pulse for hold-to-charge state pill */
  public playChargeTick(progress: number): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const freq = 280 + progress * 520;
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.035, t + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.06);
  }
}

export const soundEngine = new ProceduralSoundEngine();
