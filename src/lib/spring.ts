/**
 * Real-time differential spring physics solver & cubic-bezier evaluator.
 * Used by Motion Anatomy explainer, Physics Dock, Rotary Dial & interactive cards.
 */

export interface SpringConfig {
  stiffness: number; // k (N/m)
  damping: number;   // c (N·s/m)
  mass: number;      // m (kg)
  precision?: number;
}

export interface SpringState {
  value: number;
  velocity: number;
  target: number;
}

export interface SpringMetrics {
  dampingRatio: number;
  naturalFrequency: number;
  regime: 'underdamped' | 'critical' | 'overdamped';
  settlingEstimateMs: number;
}

/**
 * Advances a 1D spring oscillator by dt seconds using sub-stepped semi-implicit Euler
 * so high stiffness values remain unconditionally stable at any display refresh rate.
 */
export function stepSpring(
  state: SpringState,
  config: SpringConfig,
  dtSeconds: number
): SpringState {
  const clampedDt = Math.min(Math.max(dtSeconds, 0.0001), 0.05);
  const substeps = 4;
  const h = clampedDt / substeps;
  const k = Math.max(1, config.stiffness);
  const c = Math.max(0.5, config.damping);
  const m = Math.max(0.1, config.mass);
  const eps = config.precision ?? 0.0005;

  let value = state.value;
  let velocity = state.velocity;
  const target = state.target;

  for (let i = 0; i < substeps; i++) {
    const displacement = value - target;
    const springForce = -k * displacement;
    const dampingForce = -c * velocity;
    const acceleration = (springForce + dampingForce) / m;
    velocity += acceleration * h;
    value += velocity * h;
  }

  if (Math.abs(value - target) < eps && Math.abs(velocity) < eps) {
    return { value: target, velocity: 0, target };
  }

  return { value, velocity, target };
}

/**
 * Computes closed-form dynamic metrics of a spring-damper system.
 */
export function computeSpringMetrics(config: SpringConfig): SpringMetrics {
  const k = Math.max(1, config.stiffness);
  const c = Math.max(0.5, config.damping);
  const m = Math.max(0.1, config.mass);

  const naturalFrequency = Math.sqrt(k / m);
  const criticalDamping = 2 * Math.sqrt(k * m);
  const dampingRatio = c / criticalDamping;

  let regime: SpringMetrics['regime'] = 'critical';
  if (dampingRatio < 0.94) regime = 'underdamped';
  else if (dampingRatio > 1.06) regime = 'overdamped';

  // Approximate 2% settling time
  let settlingSeconds: number;
  if (dampingRatio < 1) {
    settlingSeconds = 4 / Math.max(0.15, dampingRatio * naturalFrequency);
  } else {
    const slowDecay = naturalFrequency * (dampingRatio - Math.sqrt(Math.max(0, dampingRatio * dampingRatio - 1)));
    settlingSeconds = 4 / Math.max(0.2, slowDecay);
  }

  return {
    dampingRatio,
    naturalFrequency,
    regime,
    settlingEstimateMs: Math.round(Math.min(4500, settlingSeconds * 1000)),
  };
}

export interface CurveSample {
  t: number;
  position: number;
  velocity: number;
}

/**
 * Simulates a unit step response (0 -> 1) over durationSec for plotting live waveforms.
 */
export function sampleSpringResponse(
  config: SpringConfig,
  durationSec = 1.6,
  samples = 120
): CurveSample[] {
  const out: CurveSample[] = [];
  let state: SpringState = { value: 0, velocity: 0, target: 1 };
  const dt = durationSec / samples;

  for (let i = 0; i <= samples; i++) {
    out.push({
      t: i / samples,
      position: state.value,
      velocity: state.velocity,
    });
    state = stepSpring(state, config, dt);
  }
  return out;
}

/**
 * Exact cubic-bezier(x1, y1, x2, y2) evaluator using Newton-Raphson root finding.
 */
export function evaluateCubicBezier(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x: number
): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;

  const sampleCurve = (a: number, b: number, t: number) =>
    ((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t * t + 3 * a * t;

  const sampleDeriv = (a: number, b: number, t: number) =>
    (3 * (1 - 3 * b + 3 * a) * t + 2 * (3 * b - 6 * a)) * t + 3 * a;

  let t = x;
  for (let i = 0; i < 6; i++) {
    const err = sampleCurve(x1, x2, t) - x;
    if (Math.abs(err) < 1e-5) break;
    const d = sampleDeriv(x1, x2, t);
    if (Math.abs(d) < 1e-6) break;
    t -= err / d;
    t = Math.min(1, Math.max(0, t));
  }

  return sampleCurve(y1, y2, t);
}
