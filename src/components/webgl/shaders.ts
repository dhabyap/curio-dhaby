export const ATRIUM_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

export const ATRIUM_FRAG = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  uniform vec2 uRippleCenter;
  uniform float uRippleAge;
  uniform float uVelocity;
  uniform float uIntensity;
  uniform vec3 uBaseTint;
  uniform vec3 uGlowColor;

  // Compact smooth hash + value noise
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      val += amp * noise(p);
      p = rot * p * 2.02;
      amp *= 0.5;
    }
    return val;
  }

  // Computes sculptural caustic luminance at UV offset (used per RGB channel for subtle optical dispersion)
  float causticField(vec2 p, vec2 mouseN, float t, float scrollWarp) {
    vec2 q = vec2(
      fbm(p * 1.45 + vec2(t * 0.08, -t * 0.05)),
      fbm(p * 1.45 + vec2(-t * 0.06, t * 0.09) + 3.7)
    );

    // Subtle attraction toward pointer
    vec2 dMouse = p - mouseN;
    float mDist = length(dMouse);
    float mPull = exp(-mDist * 2.1) * 0.34;

    vec2 r = vec2(
      fbm(p * 1.7 + 2.2 * q + vec2(scrollWarp * 0.08, t * 0.05) - dMouse * mPull),
      fbm(p * 1.7 + 2.2 * q + vec2(-t * 0.07, 1.9) + dMouse * mPull * 0.6)
    );

    float f = fbm(p * 1.35 + 1.85 * r);

    // Liquid caustic ridge highlight
    float ridge = 1.0 - abs(f * 2.0 - 1.0);
    ridge = pow(clamp(ridge, 0.0, 1.0), 4.2);

    // Soft glass highlight near pointer
    float spot = exp(-mDist * 2.6) * (0.35 + 0.65 * ridge);
    return f * 0.55 + ridge * 0.72 + spot * 0.45;
  }

  void main() {
    vec2 aspect = vec2(uResolution.x / max(uResolution.y, 1.0), 1.0);
    vec2 uv = (vUv - 0.5) * aspect;
    vec2 mouseN = (uMouse - 0.5) * aspect;

    float t = uTime;
    float vel = clamp(uVelocity * 0.015, -1.2, 1.2);

    // Optical ripple wave triggered by click
    vec2 rOrigin = (uRippleCenter - 0.5) * aspect;
    float rDist = length(uv - rOrigin);
    float rippleRadius = uRippleAge * 0.85;
    float rippleRing = exp(-pow((rDist - rippleRadius) * 14.0, 2.0)) * exp(-uRippleAge * 1.55);
    vec2 rippleDir = normalize(uv - rOrigin + vec2(0.0001));
    vec2 rippleOffset = rippleDir * rippleRing * 0.045;

    // Physical optical chromatic dispersion strictly along refraction edges & ripples
    float disp = 0.0045 + rippleRing * 0.016 + abs(vel) * 0.004;
    float fieldR = causticField(uv + rippleOffset + vec2(disp, 0.0), mouseN, t, vel);
    float fieldG = causticField(uv + rippleOffset, mouseN, t, vel);
    float fieldB = causticField(uv + rippleOffset - vec2(disp, 0.002), mouseN, t, vel);

    vec3 obsidian = vec3(0.043, 0.043, 0.051);
    vec3 silkBase = mix(obsidian, uBaseTint * 1.45, smoothstep(0.18, 0.88, fieldG));

    // Warm gallery tungsten / Bandung solar caustic light
    vec3 causticLight = vec3(
      pow(clamp(fieldR, 0.0, 1.0), 2.55),
      pow(clamp(fieldG, 0.0, 1.0), 2.7),
      pow(clamp(fieldB, 0.0, 1.0), 2.95)
    );

    vec3 celadonHint = vec3(0.608, 0.722, 0.651);
    vec3 coloredCaustic = causticLight * mix(uGlowColor, celadonHint, clamp(uv.x * 0.4 + 0.35, 0.0, 0.45));

    // Specular ripple ring shimmer
    vec3 rippleShimmer = vec3(
      smoothstep(0.08, 0.9, rippleRing) * 0.34,
      smoothstep(0.10, 0.9, rippleRing) * 0.28,
      smoothstep(0.12, 0.9, rippleRing) * 0.24
    ) * (uGlowColor * 0.7 + vec3(0.45));

    vec3 color = silkBase + coloredCaustic * 0.62 + rippleShimmer;

    // Architectural darkroom vignette for crisp headline contrast
    float vig = smoothstep(1.38, 0.24, length(uv * vec2(0.85, 1.05)));
    color = mix(obsidian * 0.92, color, 0.32 + 0.68 * vig);

    // Fine anti-banding dithering
    float dither = (hash(gl_FragCoord.xy + fract(t)) - 0.5) / 255.0;
    color += dither;

    gl_FragColor = vec4(color, clamp(uIntensity, 0.0, 1.0));
  }
`;

export const ORB_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;
  varying float vNoise;

  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(
        mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
        mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x),
        f.y
      ),
      mix(
        mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
        mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x),
        f.y
      ),
      f.z
    );
  }

  void main() {
    float n = noise3(normal * 2.2 + vec3(uTime * 0.45, uTime * 0.3, -uTime * 0.25));
    float n2 = noise3(normal * 4.5 - vec3(uTime * 0.35));
    float disp = (n * 0.65 + n2 * 0.35 - 0.5) * uMorph;

    vec3 displaced = position + normal * disp;
    vNoise = n;
    vec4 mvPos = modelViewMatrix * vec4(displaced, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normalize(normal + vec3(disp * 0.7)));
    vWorldPos = (modelMatrix * vec4(displaced, 1.0)).xyz;

    gl_Position = projectionMatrix * mvPos;
  }
`;

export const ORB_FRAG = /* glsl */ `
  precision highp float;

  uniform float uTime;
  uniform int uMaterial; // 0: Obsidian Silk, 1: Liquid Mercury, 2: Frosted Amber, 3: Iridescent Ceramic

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vWorldPos;
  varying float vNoise;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vViewPos);
    float ndotv = clamp(dot(N, V), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 3.0);

    vec3 L1 = normalize(vec3(2.2, 2.6, 2.8));
    vec3 L2 = normalize(vec3(-2.6, -1.4, 1.5));

    float diff1 = max(dot(N, L1), 0.0);
    float diff2 = max(dot(N, L2), 0.0);
    vec3 H1 = normalize(L1 + V);
    vec3 H2 = normalize(L2 + V);
    float spec1 = pow(max(dot(N, H1), 0.0), 48.0);
    float spec2 = pow(max(dot(N, H2), 0.0), 24.0);

    vec3 col = vec3(0.0);

    if (uMaterial == 0) {
      // Obsidian Silk
      vec3 base = vec3(0.055, 0.055, 0.068) + vNoise * vec3(0.04, 0.036, 0.044);
      vec3 rim = vec3(0.91, 0.615, 0.353) * fresnel * 0.95;
      col = base + diff1 * vec3(0.16, 0.14, 0.13) + spec1 * vec3(1.0, 0.85, 0.72) * 0.85 + rim;
    } else if (uMaterial == 1) {
      // Liquid Mercury
      vec3 R = reflect(-V, N);
      float band = sin(R.y * 9.0 + R.x * 4.5 + uTime * 0.6) * 0.5 + 0.5;
      float band2 = smoothstep(0.35, 0.85, sin(R.x * 6.0 - R.z * 5.0) * 0.5 + 0.5);
      vec3 env = mix(vec3(0.11, 0.12, 0.14), vec3(0.92, 0.91, 0.88), band * 0.75 + band2 * 0.35);
      col = env + spec1 * vec3(1.0) * 1.15 + fresnel * vec3(0.75, 0.82, 0.85) * 0.5;
    } else if (uMaterial == 2) {
      // Frosted Amber Glass
      float subsurface = pow(clamp(1.0 - diff1 * 0.6, 0.0, 1.0), 1.6) * (0.4 + 0.6 * vNoise);
      vec3 amberCore = mix(vec3(0.28, 0.11, 0.05), vec3(0.92, 0.58, 0.28), diff1 * 0.75 + subsurface * 0.55);
      vec3 frostSpec = pow(max(dot(N, H1), 0.0), 14.0) * vec3(1.0, 0.88, 0.72) * 0.65;
      col = amberCore + frostSpec + fresnel * vec3(0.98, 0.76, 0.48) * 0.85 + diff2 * vec3(0.35, 0.22, 0.14);
    } else {
      // Iridescent Ceramic (thin-film cosine interference)
      float phase = ndotv * 4.2 + vNoise * 1.8 + uTime * 0.25;
      vec3 thinFilm = 0.54 + 0.42 * cos(6.28318 * (phase * 0.35 + vec3(0.02, 0.18, 0.36)));
      vec3 ceramicBase = mix(vec3(0.86, 0.84, 0.79), thinFilm, 0.32 + fresnel * 0.68);
      col = ceramicBase * (0.45 + 0.65 * diff1) + spec1 * vec3(1.0) * 0.9 + spec2 * vec3(0.65, 0.8, 0.75) * 0.35;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;
