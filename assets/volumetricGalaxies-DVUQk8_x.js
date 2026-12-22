import{S as X}from"./volumetricQuality-shLf-tXR.js";import{c as j,a as V}from"./gpuDiffusion-BOOnqkdW.js";import{s as P,H as T}from"./starfield-CguNGk5T.js";import{N as K}from"./spectralEngine-ChH0Mb_3.js";import{e as Y,c as W,N as F,R as U,V as O,M as J,G as Z,r as Q,B as $,q as D,d as t0,ac as o0}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const e0=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,a0=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uCamLocal;
  uniform vec2 uQuality;
  uniform float uRadius;
  uniform float uTime;
  uniform float uLens;
  uniform float uOpacity;
  uniform float uCoherence;
  uniform float uLemState;
  uniform float uPulsePhase; // 0..1 continuous Cepheid phase (or SN cycle)
  uniform float uPulseLum;   // 0..1 normalized instantaneous Cepheid / Type Ia flux
  uniform float uWavelength;
  uniform int uMode;
  uniform sampler2D uDiffTex;

  varying vec3 vLocalPos;

  ${K}

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash(i + vec3(0,0,0)), n100 = hash(i + vec3(1,0,0));
    float n010 = hash(i + vec3(0,1,0)), n110 = hash(i + vec3(1,1,0));
    float n001 = hash(i + vec3(0,0,1)), n101 = hash(i + vec3(1,0,1));
    float n011 = hash(i + vec3(0,1,1)), n111 = hash(i + vec3(1,1,1));
    return mix(
      mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
      mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.06 + vec3(2.1, -1.7, 2.9);
      a *= 0.5;
    }
    return v;
  }

  float ridged(vec3 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) {
      float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
      v += a * n * n;
      p = p * 2.16 + vec3(1.8, 2.7, -2.1);
      a *= 0.48;
    }
    return v;
  }

  float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
    vec3 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - r;
  }

  // Crisp 3D star/supernova beacon with Hubble-style 4-point diffraction spikes
  float starBeacon(vec3 p, vec3 center, float size) {
    vec3 d = p - center;
    float r = length(d);
    float core = exp(-r * r / (size * size));
    float halo = exp(-r * r / (size * size * 10.0)) * 0.45;
    float spikeX = exp(-abs(d.y) / (size * 0.24)) * exp(-abs(d.z) / (size * 0.9)) * exp(-abs(d.x) / (size * 5.2));
    float spikeY = exp(-abs(d.x) / (size * 0.24)) * exp(-abs(d.z) / (size * 0.9)) * exp(-abs(d.y) / (size * 5.2));
    return core * 2.4 + halo + (spikeX + spikeY) * 0.95;
  }

  mat2 rot2(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }

  vec3 iptSpectrum(float t) {
    vec3 a = vec3(0.32, 0.30, 0.44);
    vec3 b = vec3(0.46, 0.44, 0.46);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.08, 0.36, 0.68);
    return clamp(a + b * cos(6.28318 * (c * t + d)), 0.0, 1.0);
  }

  vec2 intersectSphere(vec3 ro, vec3 rd, float R) {
    float b = dot(ro, rd);
    float c = dot(ro, ro) - R * R;
    float h = b * b - c;
    if (h < 0.0) return vec2(-1.0);
    h = sqrt(h);
    return vec2(-b - h, -b + h);
  }

  // Returns vec4(emit.rgb, absorbDensity)
  vec4 sampleGalaxyOrCandle(vec3 p, float diffVal, float t) {
    float r = length(p);
    if (r > 0.99) return vec4(0.0);
    vec3 emit = vec3(0.0);
    float absorb = 0.0;
    float sphereFade = smoothstep(0.98, 0.72, r);

    // ------------------------------------------------------------------
    // MODE 0: RS PUPPIS (41.5-Day Cepheid Light-Echo Showstopper)
    // Dusty circumstellar cocoon with concentric expanding light-echo shells!
    // ------------------------------------------------------------------
    #if GALAXY_MODE == 0
    {
      float turb = fbm(p * 4.4 + vec3(0.0, 0.0, t * 0.01));
      float wisps = ridged(p * 6.8 + fbm(p * 3.2) * 1.1);
      float outerEnv = smoothstep(0.92, 0.56, r) * smoothstep(0.06, 0.16, r);

      // Layered concentric dusty nebula cocoon (slight bipolar puff + filament clouds)
      float cocoon = (0.32 + 0.95 * turb) * (0.45 + 0.85 * wisps) * outerEnv * exp(-r * 1.35);

      // Exact Couderc (1939) paraboloidal light-echo delay: dt ~ r * (1 - cos(theta))
      // View is from +Z so cos(theta) = p.z / r -> ripples propagate outward cleanly!
      float cosTh = clamp(p.z / max(r, 0.001), -1.0, 1.0);
      float delayCycles = r * 4.4 * (1.0 - 0.38 * cosTh);
      float ph = fract(uPulsePhase - delayCycles);
      // Classic sawtooth Cepheid brightness wave: fast rise (0..0.24), gradual exponential decay!
      float echoWave = ph < 0.24 ? smoothstep(0.0, 0.24, ph) : exp(-(ph - 0.24) * 3.8);
      float sharpRing = pow(echoWave, 2.2);

      // Ambient warm reflection dust + brilliant golden-ivory traveling light-echo shells!
      vec3 colDust = vec3(0.68, 0.44, 0.24);
      vec3 colEcho = vec3(1.00, 0.84, 0.56);
      vec3 colCrest = vec3(1.00, 0.96, 0.86);

      // Breathing central Cepheid glow synced directly to uPulseLum
      float cepGlow = exp(-r * r * 58.0) * (0.55 + 1.15 * uPulseLum);

      emit += colDust * cocoon * 0.42;
      emit += mix(colEcho, colCrest, sharpRing * 0.65) * cocoon * sharpRing * 2.85;
      emit += mix(vec3(1.0, 0.72, 0.36), vec3(1.0, 0.95, 0.82), uPulseLum) * cepGlow * 2.1;

      // Subtle dark dusty radial clefts in the outer cocoon
      absorb = smoothstep(0.62, 0.88, turb) * outerEnv * 1.65;
    }

    // ------------------------------------------------------------------
    // MODE 1: DELTA CEPHEI (5.37-Day Prototype Cepheid & Spitzer IR Bow Shock)
    // Live breathing yellow supergiant + parabolic Spitzer infrared dust bow shock!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 1
    {
      float turb = fbm(p * 4.2 + vec3(-t * 0.03, 0.0, 0.0));
      float wisps = ridged(p * 6.5 - vec3(t * 0.025, 0.0, 0.0));

      // Paraboloidal Spitzer bow shock ahead of star moving toward upper-left (-0.75, +0.65)
      vec3 q = p;
      q.xy = rot2(-0.62) * q.xy;
      // Stand-off apex at q.x = -0.34, paraboloid sweeps back toward +q.x
      float rho2 = q.y * q.y + q.z * q.z * 1.25;
      float xBow = -0.34 + 1.15 * rho2 + 0.055 * (turb - 0.5);
      float dBow = abs(q.x - xBow);
      float bowArc = exp(-pow(dBow / (0.058 + 0.045 * max(0.0, q.x + 0.34)), 2.0))
                   * smoothstep(0.75, -0.10, q.x) * (0.50 + 1.10 * wisps) * sphereFade;
      // Trailing infrared dust wake behind the shock
      float wake = smoothstep(-0.36, -0.10, q.x) * exp(-rho2 / (0.14 + 0.24 * max(0.0, q.x + 0.34)))
                 * exp(-pow((q.x - 0.12) / 0.52, 2.0)) * (0.35 + 0.85 * turb) * sphereFade;

      // Dramatic 2.3x brightness & color-temperature swing (5,500 K amber <-> 6,800 K ivory-gold)!
      float breath = 0.45 + 1.35 * uPulseLum;
      float halo = (exp(-r * r * 14.0) * 0.42 + exp(-r * r * 55.0) * 1.25) * breath;
      vec3 starCol = mix(vec3(1.00, 0.62, 0.24), vec3(1.00, 0.96, 0.82), uPulseLum);
      vec3 bowCol = mix(vec3(0.95, 0.38, 0.12), vec3(1.00, 0.76, 0.38), wisps * 0.65);

      emit += starCol * halo * 1.55;
      emit += bowCol * bowArc * (1.25 + 0.55 * uPulseLum);
      emit += vec3(0.78, 0.32, 0.14) * wake * 0.52;
      absorb = smoothstep(0.66, 0.90, turb) * wake * 0.95;
    }

    // ------------------------------------------------------------------
    // MODE 2: ANDROMEDA GALAXY (M31 · Spiral Sb) + HUBBLE'S VARIABLE V1 ("VAR!" 1923)
    // Tilted 72 deg dusty grand-design spiral + M32 & M110 + 31.4-day pulsing V1 beacon!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 2
    {
      // Rotate galaxy diagonally (32 deg) and tilt ~72 deg like classic M31 portraits
      vec3 g = p;
      g.xy = rot2(-0.52) * g.xy;
      // d.y is thickness perpendicular to disk; ct=0.93, st=0.37 gives classic 70 deg tilted oval!
      float ct = 0.93, st = 0.37;
      vec3 d = vec3(g.x, g.y * ct - g.z * st, g.y * st + g.z * ct);
      float rad = length(d.xz);
      float ang = atan(d.z, d.x);

      float diskZ = exp(-pow(d.y / (0.055 + 0.045 * rad), 2.0));
      float turb = fbm(vec3(d.x * 5.2, d.z * 5.2, d.y * 8.0));
      float knots = ridged(vec3(d.x * 11.0, d.z * 11.0, d.y * 10.0));

      float logR = log(max(rad, 0.045));
      float spPhase = ang * 2.0 - logR * 5.4 + 0.85 * (turb - 0.5);
      float arms = pow(0.5 + 0.5 * cos(spPhase), 1.5);
      float diskEnv = exp(-rad * 1.95) * smoothstep(0.95, 0.58, rad) * diskZ;

      // Rich golden warm Sérsic central bulge
      float bulgeR = length(d * vec3(1.0, 2.0, 1.0));
      float bulge = exp(-pow(bulgeR / 0.16, 0.85)) * 5.8;

      // Crisp dark Beer–Lambert dust lanes hugging the front spiral arms!
      float dustPhase = pow(0.5 + 0.5 * cos(spPhase + 1.65), 2.8);
      float dustRing = smoothstep(0.10, 0.22, rad) * smoothstep(0.80, 0.42, rad) * dustPhase * diskZ * (0.65 + 0.9 * turb);

      float h2 = smoothstep(0.72, 0.90, knots) * arms * smoothstep(0.22, 0.45, rad) * diskEnv;

      // Companion dwarf ellipticals M32 (above-left) & M110 (below-right)
      float m32 = exp(-dot(p - vec3(-0.14, 0.30, 0.04), p - vec3(-0.14, 0.30, 0.04)) * 150.0) * 5.5;
      float m110 = exp(-dot((p - vec3(0.32, -0.34, -0.02)) * vec3(1.0, 1.4, 1.4), (p - vec3(0.32, -0.34, -0.02)) * vec3(1.0, 1.4, 1.4)) * 65.0) * 3.6;

      // HUBBLE'S VARIABLE V1 ("VAR!" 1923) pulsing cleanly in the southwest outer arm!
      vec3 v1Pos = vec3(-0.50, -0.22, 0.12);
      float v1Flare = starBeacon(p, v1Pos, 0.028 + 0.015 * uPulseLum) * (0.65 + 1.45 * uPulseLum);

      vec3 colBulge = vec3(1.00, 0.84, 0.58);
      vec3 colArms = vec3(0.58, 0.78, 1.00);
      vec3 colH2 = vec3(1.00, 0.26, 0.56);
      vec3 colV1 = mix(vec3(1.00, 0.82, 0.44), vec3(0.84, 0.96, 1.00), uPulseLum);

      emit += colBulge * (bulge * 0.72 + (m32 + m110) * 0.62);
      emit += mix(colBulge, colArms, smoothstep(0.14, 0.42, rad)) * diskEnv * (0.28 + 0.88 * arms) * (0.60 + 0.70 * turb) * 4.2;
      emit += colH2 * h2 * 4.2;
      emit += colV1 * v1Flare * 7.0;

      absorb = dustRing * 22.0;
    }

    // ------------------------------------------------------------------
    // MODE 3: NGC 1300 (Textbook Barred Spiral SBbc)
    // Golden straight central bar + twin straight bar dust lanes + 2 grand sapphire arms!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 3
    {
      // Gentle 28 deg tilt for dramatic grand-design Hubble portrait!
      float ct = 0.88, st = 0.47;
      vec3 d = vec3(p.x, p.y * ct - p.z * st, p.y * st + p.z * ct);
      vec3 q = vec3(d.x, d.z, d.y); // q.xz = disk plane, q.y = disk thickness
      float rad = length(q.xz);
      float ang = atan(q.z, q.x);
      float diskZ = exp(-pow(q.y / (0.050 + 0.032 * rad), 2.0));
      float turb = fbm(vec3(q.x * 5.5, q.z * 5.5, q.y * 9.0));
      float knots = ridged(vec3(q.x * 13.0, q.z * 13.0, q.y * 8.0));

      // Prominent straight golden stellar bar running along X from -0.28 to +0.28
      float dBar = sdCapsule(q, vec3(-0.28, 0.0, 0.0), vec3(0.28, 0.0, 0.0), 0.060);
      float barGlow = exp(-pow(max(0.0, dBar + 0.02) / 0.075, 2.0)) * diskZ * (0.78 + 0.45 * turb);
      float nucleus = exp(-rad * rad * 65.0) * diskZ * 6.2;

      // Twin razor-sharp dark straight dust lanes running along leading edges of the bar!
      float barDust1 = exp(-pow(abs(q.z - 0.034) / 0.018, 2.0)) * smoothstep(0.05, 0.12, q.x) * smoothstep(0.32, 0.24, q.x) * diskZ;
      float barDust2 = exp(-pow(abs(q.z + 0.034) / 0.018, 2.0)) * smoothstep(0.05, 0.12, -q.x) * smoothstep(0.32, 0.24, -q.x) * diskZ;

      // Two sweeping logarithmic spiral arms launching cleanly from the bar tips (r >= 0.26)!
      float spAngle = ang * 2.0 - 4.2 * log(max(rad / 0.27, 0.55)) + 0.55 * (turb - 0.5);
      float armMask = smoothstep(0.20, 0.30, rad) * smoothstep(0.92, 0.58, rad);
      float arms = pow(0.5 + 0.5 * cos(spAngle), 3.0) * armMask * diskZ;
      float armDust = pow(0.5 + 0.5 * cos(spAngle + 0.95), 3.8) * armMask * diskZ * (0.60 + 0.8 * turb);
      float h2Beads = smoothstep(0.68, 0.88, knots) * arms;

      vec3 colCore = vec3(1.00, 0.92, 0.72);
      vec3 colBar = vec3(1.00, 0.80, 0.48);
      vec3 colArmBlue = vec3(0.42, 0.72, 1.00);
      vec3 colH2 = vec3(1.00, 0.22, 0.54);

      emit += colCore * nucleus * 0.78;
      emit += colBar * barGlow * 3.6;
      emit += mix(colBar, colArmBlue, smoothstep(0.24, 0.46, rad)) * arms * (0.72 + 0.88 * turb) * 4.4;
      emit += colH2 * h2Beads * 4.8;
      emit += vec3(0.28, 0.44, 0.72) * exp(-rad * rad * 4.0) * diskZ * 0.58;

      absorb = (barDust1 + barDust2) * 24.0 + armDust * 18.0;
    }

    // ------------------------------------------------------------------
    // MODE 4: MESSIER 87 (Virgo A · Giant Elliptical E0/E1 + 5,000-ly Blue Jet)
    // Smooth Sérsic golden-ivory halo + sparkling globular clusters + knotted blue jet!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 4
    {
      vec3 ep = p;
      ep.xy = rot2(0.32) * ep.xy;
      float er = length(ep * vec3(0.90, 1.12, 1.06));
      float sersic = exp(-2.55 * pow(max(er, 0.001), 0.56)) * smoothstep(0.96, 0.52, er);
      float coreHot = exp(-er * er * 58.0) * 4.8;

      // Sparkling halo of ~12,000 ancient globular clusters!
      vec3 gcCell = floor(p * 32.0);
      vec3 gcF = fract(p * 32.0) - 0.5;
      float gcRand = hash(gcCell);
      float gcSpot = step(0.91, gcRand) * exp(-dot(gcF, gcF) * 52.0) * smoothstep(0.88, 0.20, er) * smoothstep(0.08, 0.18, er);

      // Famous 5,000-light-year relativistic blue synchrotron jet shooting upper-right!
      vec3 jDir = normalize(vec3(0.76, 0.58, 0.26));
      float s = dot(p, jDir);
      vec3 jPerp = p - s * jDir;
      float dPerp = length(jPerp);
      float jWidth = 0.018 + 0.036 * max(0.0, s);
      float jetBeam = smoothstep(0.01, 0.05, s) * smoothstep(0.90, 0.62, s)
                    * exp(-pow(dPerp / jWidth, 2.0));
      float k1 = exp(-pow((s - 0.16) / 0.038, 2.0));
      float k2 = exp(-pow((s - 0.36) / 0.048, 2.0)) * 1.45;
      float k3 = exp(-pow((s - 0.54) / 0.048, 2.0)) * 1.15;
      float k4 = exp(-pow((s - 0.70) / 0.058, 2.0)) * 0.95;
      float jetKnots = 0.55 + 1.45 * (k1 + k2 + k3 + k4);

      vec3 colHalo = vec3(1.00, 0.80, 0.52);
      vec3 colCore = vec3(1.00, 0.96, 0.86);
      vec3 colJet = vec3(0.24, 0.72, 1.00);
      vec3 colJetCore = vec3(0.88, 0.98, 1.00);

      emit += mix(colHalo, colCore, exp(-er * 4.2)) * (sersic * 2.4 + coreHot * 0.65);
      emit += vec3(1.00, 0.90, 0.70) * gcSpot * 3.2;
      emit += mix(colJet, colJetCore, clamp((k1 + k2 + k3) * 0.6, 0.0, 1.0)) * jetBeam * jetKnots * 12.0;
      absorb = 0.0;
    }

    // ------------------------------------------------------------------
    // MODE 5: ANTENNAE GALAXIES (NGC 4038 & 4039 · Interacting Merger)
    // Colliding twin cores, incandescent pink/blue starburst bridge & 200,000-ly tidal tails!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 5
    {
      float turb = fbm(p * 4.8 + vec3(0.0, t * 0.015, 0.0));
      float knots = ridged(p * 10.5 + fbm(p * 4.0) * 1.1);
      float depthEnv = exp(-pow(p.z / 0.34, 2.0)) * sphereFade;

      vec3 c1 = vec3(-0.14, 0.14, 0.02);
      vec3 c2 = vec3(0.14, -0.14, -0.02);
      float r1 = length(p - c1);
      float r2 = length(p - c2);
      float core1 = exp(-r1 * r1 * 42.0) * 4.5;
      float core2 = exp(-r2 * r2 * 46.0) * 4.2;

      float ring1 = exp(-pow((r1 - 0.18 + 0.04 * (turb - 0.5)) / 0.075, 2.0)) * depthEnv;
      float ring2 = exp(-pow((r2 - 0.16 + 0.04 * (turb - 0.5)) / 0.075, 2.0)) * depthEnv;
      float bridge = exp(-pow(max(0.0, sdCapsule(p, c1, c2, 0.06)) / 0.09, 2.0)) * depthEnv;

      // Sweeping 200,000-light-year twin tidal "antennae" tails arcing dramatically!
      vec3 tp1 = p - vec3(0.12, 0.22, 0.0);
      float tr1 = length(tp1 * vec3(0.78, 1.02, 1.5));
      float ta1 = atan(tp1.y, tp1.x);
      float tailN = exp(-pow((tr1 - 0.48 + 0.055 * (turb - 0.5)) / 0.068, 2.0))
                  * smoothstep(-0.85, 0.35, sin(ta1 - 0.25)) * smoothstep(-0.35, 0.45, cos(ta1 - 0.55)) * depthEnv;

      vec3 tp2 = p - vec3(-0.14, -0.20, 0.0);
      float tr2 = length(tp2 * vec3(0.95, 0.80, 1.5));
      float ta2 = atan(tp2.y, tp2.x);
      float tailS = exp(-pow((tr2 - 0.46 + 0.055 * (turb - 0.5)) / 0.068, 2.0))
                  * smoothstep(-0.85, 0.35, -sin(ta2 + 0.15)) * smoothstep(-0.35, 0.45, -cos(ta2 - 0.45)) * depthEnv;

      float starburst = (ring1 + ring2 + bridge * 1.15) * (0.55 + 1.15 * knots);
      float pinkKnots = smoothstep(0.58, 0.86, knots) * (ring1 + ring2 + bridge);
      float dustOverlap = bridge * smoothstep(0.48, 0.80, turb) * exp(-pow((p.z - 0.10) / 0.16, 2.0));

      vec3 colNuclei = vec3(1.00, 0.84, 0.56);
      vec3 colBlue = vec3(0.34, 0.68, 1.00);
      vec3 colPink = vec3(1.00, 0.16, 0.56);
      vec3 colTail = vec3(0.64, 0.78, 1.00);

      emit += colNuclei * (core1 + core2) * 0.58;
      emit += colBlue * starburst * 1.05;
      emit += colPink * pinkKnots * 3.2;
      emit += colTail * (tailN + tailS) * (0.55 + 0.90 * turb) * 1.55;
      absorb = dustOverlap * 16.0;
    }

    // ------------------------------------------------------------------
    // MODE 6: NGC 4526 + SN 1994D (Dusty Lenticular S0 + Textbook Type Ia Supernova)
    // Sleek golden lenticular galaxy with dark dust ring + blazing blue-white SN 1994D beacon!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 6
    {
      vec3 g = p;
      g.xy = rot2(-0.36) * g.xy;
      // Tilted ~74 deg lenticular S0 disk (d.y perpendicular to disk!)
      float ct = 0.95, st = 0.31;
      vec3 d = vec3(g.x, g.y * ct - g.z * st, g.y * st + g.z * ct);
      float rad = length(d.xz);
      float turb = fbm(vec3(d.x * 6.5, d.z * 6.5, d.y * 10.0));

      float bulgeR = length(d * vec3(1.0, 2.1, 1.0));
      float bulge = exp(-pow(bulgeR / 0.17, 0.82)) * 6.2;
      float lensDisk = exp(-rad * 2.35) * exp(-pow(d.y / 0.062, 2.0)) * smoothstep(0.92, 0.52, rad) * 4.8;

      // Razor-sharp dark equatorial Beer–Lambert dust ring hugging the front of the bulge!
      float dustLane = exp(-pow((rad - 0.22) / 0.072, 2.0)) * exp(-pow(d.y / 0.025, 2.0))
                     * smoothstep(-0.08, 0.08, d.z) * (0.72 + 0.65 * turb);

      // SN 1994D — TEXTBOOK TYPE Ia SUPERNOVA cleanly perched on the dark lower-left outskirts!
      vec3 snPos = vec3(-0.46, -0.24, 0.12);
      float snPower = 0.85 + 1.45 * uPulseLum;
      float snFlare = starBeacon(p, snPos, 0.036 + 0.014 * uPulseLum) * snPower;

      vec3 colS0 = vec3(1.00, 0.80, 0.52);
      vec3 colS0Core = vec3(1.00, 0.96, 0.86);
      vec3 colSN = vec3(0.76, 0.94, 1.00);

      emit += mix(colS0, colS0Core, exp(-bulgeR * 5.0)) * (bulge * 0.58 + lensDisk * 0.45);
      emit += colSN * snFlare * 8.8;
      absorb = dustLane * 24.0;
    }

    // ------------------------------------------------------------------
    // MODE 7: CIGAR GALAXY (M82) + SN 2014J (Starburst + Closest Modern Type Ia)
    // Edge-on dusty blue-gold starburst disk + crimson Hα superwind plumes + SN 2014J beacon!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 7
    {
      vec3 g = p;
      g.xy = rot2(0.42) * g.xy;
      float turb = fbm(g * 5.4 + vec3(0.0, t * 0.02, 0.0));
      float filaments = ridged(vec3(g.x * 8.5, g.y * 4.5 - sign(g.y) * t * 0.04, g.z * 7.0));
      float depthEnv = exp(-pow(g.z / 0.34, 2.0)) * sphereFade;

      float disk = exp(-pow(g.x / 0.50, 2.0)) * exp(-pow(g.y / 0.090, 2.0)) * (0.68 + 0.78 * turb) * depthEnv;
      float coreBright = exp(-pow(g.x / 0.24, 2.0)) * exp(-pow(g.y / 0.068, 2.0)) * depthEnv;

      float dustWeb = exp(-pow(g.x / 0.46, 2.0)) * exp(-pow(g.y / 0.075, 2.0))
                    * smoothstep(0.48, 0.78, ridged(g * 10.5)) * exp(-pow((g.z - 0.12) / 0.18, 2.0));

      float coneW = 0.14 + 0.38 * abs(g.y);
      float plume = exp(-pow(g.x / coneW, 2.0)) * smoothstep(0.03, 0.14, abs(g.y))
                  * smoothstep(0.84, 0.45, abs(g.y)) * (0.45 + 1.25 * filaments) * depthEnv;

      // SN 2014J — Closest modern Type Ia supernova punching unmistakably through M82's dusty disk!
      vec3 snLocal = vec3(-0.16, -0.02, 0.16);
      vec3 snWorld = vec3(rot2(-0.42) * snLocal.xy, snLocal.z);
      float snPower = 0.85 + 1.45 * uPulseLum;
      float snFlare = starBeacon(p, snWorld, 0.034 + 0.014 * uPulseLum) * snPower;

      vec3 colDisk = vec3(0.72, 0.86, 1.00);
      vec3 colCore = vec3(1.00, 0.90, 0.72);
      vec3 colPlume = vec3(1.00, 0.12, 0.22);
      vec3 colSN = vec3(1.00, 0.94, 0.80);

      emit += mix(colDisk, colCore, coreBright * 0.75) * (disk * 1.15 + coreBright * 1.15);
      emit += colPlume * plume * 2.25;
      emit += colSN * snFlare * 8.8;
      absorb = dustWeb * 19.5;
    }

    // ------------------------------------------------------------------
    // MODE 8: TRIANGULUM GALAXY (M33 · SA(s)cd · Local Group Trio + NGC 604!)
    // Loosely wound flocculent face-on spiral, small warm core, blazing NGC 604 & NGC 595 nurseries!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 8
    {
      // Face-on flocculent spiral oriented toward +Z camera (~28 deg natural inclination like Hubble M33!)
      vec3 g = p;
      g.xy = rot2(0.32) * g.xy;
      vec3 q = vec3(g.x, g.z * 0.88 - g.y * 0.47, g.y * 0.88 + g.z * 0.47);
      float rad = length(q.xz);
      float ang = atan(q.z, q.x);
      float hScale = 0.042 + 0.032 * rad;
      float diskEnv = exp(-q.y * q.y / (hScale * hScale)) * smoothstep(0.96, 0.24, rad);

      // Modest delicate Sc/Scd warm golden nucleus (smaller bulge than M31!)
      float bulge = exp(-dot(q * vec3(1.0, 1.8, 1.0), q * vec3(1.0, 1.8, 1.0)) * 34.0);
      // Sweeping open loosely wound twin grand arms + rich flocculent multi-arm spurs
      float logR = log(max(rad, 0.04));
      float sp2 = 0.5 + 0.5 * cos(2.0 * (ang - 2.05 * logR) + fbm(q * 3.6) * 1.10);
      float sp4 = 0.5 + 0.5 * cos(4.0 * (ang - 2.05 * logR + 0.8) + fbm(q * 5.0) * 1.30);
      float floc = fbm(q * 7.4 + vec3(0.0, 0.0, t * 0.02));
      float arms = (pow(sp2, 1.85) * 0.82 + pow(sp4, 2.2) * 0.48) * smoothstep(0.05, 0.20, rad) * diskEnv * (0.62 + 0.82 * floc);

      // Lacy dark molecular dust lanes tucked along concave arm edges
      float dustArm = pow(0.5 + 0.5 * cos(2.0 * (ang - 2.05 * logR + 0.28)), 4.0) * smoothstep(0.08, 0.22, rad);
      float dustTex = 1.0 - abs(fbm(q * 9.5 + vec3(1.4)) * 2.0 - 1.0);
      float dustLane = dustArm * dustTex * diskEnv * exp(-q.y * q.y / 0.00095);

      // Star-forming 656.3 nm ruby-crimson H II knots dotting the open arms
      float h2Field = smoothstep(0.54, 0.82, floc) * pow(sp2, 2.6) * diskEnv * smoothstep(0.14, 0.30, rad);

      // CRISP JEWEL-LIKE NGC 604 Super-Nursery (1,500 ly wide, NE outer arm!) + NGC 595 (SW arm)
      float d604 = length(q - vec3(0.32, 0.0, -0.26));
      float ngc604Core = exp(-d604 * d604 * 340.0);
      float ngc604Halo = exp(-d604 * d604 * 95.0) * (0.55 + 0.65 * floc);
      float d595 = length(q - vec3(-0.24, 0.0, 0.18));
      float ngc595 = exp(-d595 * d595 * 190.0);

      vec3 colBulge = vec3(1.00, 0.86, 0.60);
      vec3 colArm   = mix(vec3(0.44, 0.74, 1.00), vec3(0.88, 0.94, 1.00), floc);
      vec3 colH2    = vec3(0.94, 0.24, 0.34);
      vec3 col604   = mix(vec3(0.94, 0.26, 0.36), vec3(0.42, 0.95, 1.00), clamp(ngc604Core * 1.4, 0.0, 1.0));

      emit += colBulge * bulge * 3.1;
      emit += colArm * (arms * 2.55 + diskEnv * exp(-rad * 2.2) * 0.48);
      emit += colH2 * (h2Field * 1.45 + ngc595 * 2.4);
      emit += col604 * (ngc604Halo * 2.1 + ngc604Core * 5.2);
      absorb = dustLane * 13.0 + exp(-d604 * d604 * 160.0) * 1.0;
    }

    // ------------------------------------------------------------------
    // MODE 9: LARGE & SMALL MAGELLANIC CLOUDS (LMC + SMC + TARANTULA 30 DOR + BRIDGE!)
    // Milky Way satellite dwarf pair linked by the glowing Magellanic Bridge!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 9
    {
      vec3 g = p;
      float turb = fbm(g * 5.6 + vec3(0.0, t * 0.015, 0.0));
      float wisp = 1.0 - abs(fbm(g * 8.2) * 2.0 - 1.0);

      // 1. LARGE MAGELLANIC CLOUD (LMC, left-center) — rich golden off-center bar + asymmetric sapphire starburst wing!
      vec3 qL = g - vec3(-0.24, 0.05, 0.0);
      qL.xy = rot2(-0.34) * qL.xy;
      float lmcBar = exp(-(qL.x * qL.x / 0.068 + qL.y * qL.y / 0.011 + qL.z * qL.z / 0.016));
      float lmcWing = exp(-(dot(qL - vec3(0.04, 0.05, 0.0), qL - vec3(0.04, 0.05, 0.0)) * 5.8))
                    * exp(-qL.z * qL.z / 0.022) * (0.58 + 0.78 * turb);
      // Sweeping northern starburst arm
      float lmcArmDist = abs(length(qL.xy - vec2(0.0, -0.04)) - 0.27);
      float lmcArm = exp(-lmcArmDist * lmcArmDist * 85.0) * smoothstep(-0.08, 0.16, qL.y) * exp(-qL.z * qL.z / 0.018);

      // BLAZING TARANTULA NEBULA (30 Doradus & R136a1 super-star cluster — brightest nursery in Local Group!)
      float dTar = length(g - vec3(-0.01, 0.11, 0.0));
      float tarCore = exp(-dTar * dTar * 380.0);
      float tarWeb  = exp(-dTar * dTar * 88.0) * (0.45 + 0.95 * wisp);

      // 2. SMALL MAGELLANIC CLOUD (SMC, lower-right) — tidal-stretched irregular dwarf + NGC 346!
      vec3 qS = g - vec3(0.48, -0.18, 0.04);
      qS.xy = rot2(0.62) * qS.xy;
      float smcBody = exp(-(qS.x * qS.x / 0.042 + qS.y * qS.y / 0.014 + qS.z * qS.z / 0.018)) * (0.68 + 0.58 * turb);
      float d346 = length(g - vec3(0.52, -0.11, 0.04));
      float ngc346 = exp(-d346 * d346 * 260.0);

      // 3. MAGELLANIC BRIDGE — gossamer luminous sapphire-teal tidal HI & young star stream linking LMC -> SMC!
      vec3 bA = vec3(-0.04, -0.02, 0.01), bB = vec3(0.38, -0.14, 0.04);
      vec3 ba = bB - bA;
      float hB = clamp(dot(g - bA, ba) / dot(ba, ba), 0.0, 1.0);
      vec3 bPt = bA + ba * hB + vec3(0.0, sin(hB * 3.14159) * 0.06, 0.0);
      float dBr = length(g - bPt);
      float bridge = exp(-dBr * dBr * 58.0) * (0.42 + 0.68 * turb) * smoothstep(0.0, 0.14, hB) * smoothstep(1.0, 0.86, hB);

      vec3 colBar = vec3(1.00, 0.86, 0.58);
      vec3 colLmc = mix(vec3(0.46, 0.76, 1.00), vec3(0.88, 0.94, 1.00), turb);
      vec3 colTar = mix(vec3(0.96, 0.24, 0.34), vec3(0.40, 0.96, 1.00), clamp(tarCore * 1.5, 0.0, 1.0));
      vec3 colSmc = mix(vec3(0.68, 0.84, 1.00), vec3(0.98, 0.90, 0.72), exp(-dot(qS, qS) * 40.0));

      emit += colBar * lmcBar * 3.1;
      emit += colLmc * (lmcWing * 1.95 + lmcArm * 2.25);
      emit += colTar * (tarWeb * 2.15 + tarCore * 5.8);
      emit += colSmc * (smcBody * 2.45 + bridge * 1.05);
      emit += vec3(0.94, 0.28, 0.38) * ngc346 * 2.6;
      absorb = (lmcWing * 0.55 + smcBody * 0.40) * wisp * 4.5;
    }

    // ------------------------------------------------------------------
    // MODE 10: BODE'S GALAXY (M81 · SA(s)ab · Grand-Design Partner of M82!)
    // Luminous golden oval Pop II bulge + textbook twin sweeping sapphire arms & razor dust lanes!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 10
    {
      vec3 g = p;
      g.xy = rot2(-0.46) * g.xy;
      float tilt = 0.86; // classic ~58 deg inclination
      vec3 q = vec3(g.x, g.y * tilt - g.z * 0.51, g.y * 0.51 + g.z * tilt);
      float rad = length(q.xz);
      float ang = atan(q.z, q.x);
      float hScale = 0.028 + 0.022 * rad;
      float diskEnv = exp(-q.y * q.y / (hScale * hScale)) * smoothstep(0.94, 0.18, rad);

      // Majestic golden-ivory Pop II oval bulge (classic SA(s)ab!)
      float bulge = exp(-dot(q * vec3(1.0, 1.65, 1.0), q * vec3(1.0, 1.65, 1.0)) * 22.0);
      float coreHot = exp(-dot(q, q) * 165.0);

      // Textbook symmetrical 2-armed logarithmic grand-design spiral
      float logR = log(max(rad, 0.04));
      float sp = 0.5 + 0.5 * cos(2.0 * (ang - 2.65 * logR));
      float fCloud = fbm(q * 6.5 + vec3(0.0, 0.0, t * 0.015));
      float arms = pow(sp, 3.0) * smoothstep(0.14, 0.30, rad) * diskEnv * (0.62 + 0.68 * fCloud);

      // Razor-sharp inner concave spiral dust lanes
      float dustPhase = pow(0.5 + 0.5 * cos(2.0 * (ang - 2.65 * logR + 0.24)), 5.5) * smoothstep(0.12, 0.26, rad);
      float dustLane = dustPhase * (1.0 - abs(fbm(q * 11.0) * 2.0 - 1.0)) * diskEnv * exp(-q.y * q.y / 0.00055);
      float h2Beads = smoothstep(0.60, 0.86, fCloud) * pow(sp, 4.0) * diskEnv * smoothstep(0.20, 0.36, rad);

      vec3 colBulge = vec3(1.00, 0.85, 0.58);
      vec3 colArm   = mix(vec3(0.46, 0.72, 1.00), vec3(0.88, 0.92, 1.00), fCloud);
      vec3 colH2    = vec3(0.92, 0.24, 0.34);

      emit += colBulge * (bulge * 2.55 + coreHot * 4.2);
      emit += colArm * (arms * 1.65 + diskEnv * exp(-rad * 2.8) * 0.28);
      emit += colH2 * h2Beads * 1.25;
      absorb = dustLane * 17.5;
    }
    // ------------------------------------------------------------------
    // MODE 11: CENTAURUS A (NGC 5128 · Nearest Active Radio Galaxy)
    // Golden elliptical spheroid sliced by warped S-shaped dark dust band + 13,000-ly relativistic jets!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 11
    {
      vec3 g = p;
      g.xy = rot2(-0.48) * g.xy;
      // 1. Massive golden-ivory elliptical spheroid
      float er = length(g * vec3(1.02, 1.16, 1.02));
      float ellip = exp(-pow(er / 0.28, 0.72)) * 4.4 * smoothstep(0.95, 0.38, er);
      float core = exp(-er * er * 55.0) * 6.2;

      // 2. Dramatic warped S-shaped merger dust lane slicing diagonally across the equator!
      float warpY = 0.062 * sin(g.x * 4.8 + g.z * 2.2) + 0.026 * (fbm(g * 7.0) - 0.5);
      float dyDust = abs(g.y - warpY);
      float radXZ = length(g.xz);
      float dustWidth = 0.044 + 0.026 * smoothstep(0.10, 0.70, radXZ);
      float dustTurb = 0.62 + 0.85 * ridged(g * 9.5 + vec3(0.0, 0.0, t * 0.01));
      float dustBand = exp(-pow(dyDust / dustWidth, 2.0)) * smoothstep(0.84, 0.45, radXZ) * dustTurb;

      // Star-forming young blue OB rim & H-alpha ruby knots glowing along the edges of the dust lane!
      float rimEdge = exp(-pow((dyDust - dustWidth * 1.05) / 0.036, 2.0)) * smoothstep(0.76, 0.25, radXZ);
      float h2Knot = smoothstep(0.56, 0.84, fbm(g * 12.0)) * rimEdge;

      // 3. Twin relativistic Blandford-Znajek radio/X-ray jets perpendicular to the dust band!
      float jetLen = abs(g.y);
      float jetRad = length(g.xz);
      float jetWidth = 0.022 + jetLen * 0.072;
      float jetCore = exp(-jetRad * jetRad / (jetWidth * jetWidth)) * smoothstep(0.04, 0.14, jetLen) * smoothstep(0.96, 0.48, jetLen);
      float jetKnots = 0.62 + 0.68 * ridged(vec3(g.x * 8.0, g.y * 14.0 - sign(g.y) * t * 0.35, g.z * 8.0));
      float radioBoost = 1.0 + clamp(-uWavelength * 0.9, 0.0, 1.4) + clamp(uWavelength * 0.85, 0.0, 1.4);
      // Outer synchrotron radio lobes blooming at the tips of the jets
      float lobe = exp(-pow((jetLen - 0.68) / 0.20, 2.0)) * exp(-jetRad * jetRad / 0.048) * (0.55 + 0.75 * fbm(g * 6.5));

      vec3 colEllip = mix(vec3(1.00, 0.88, 0.64), vec3(0.98, 0.78, 0.50), clamp(er * 1.3, 0.0, 1.0));
      vec3 colJet   = mix(vec3(0.36, 0.82, 1.00), vec3(0.78, 0.48, 1.00), clamp(jetLen * 1.1, 0.0, 1.0));
      vec3 colLobe  = vec3(0.92, 0.36, 0.72);

      emit += colEllip * (ellip + core);
      emit += vec3(0.58, 0.86, 1.00) * rimEdge * 1.15 + vec3(0.96, 0.26, 0.38) * h2Knot * 2.45;
      emit += colJet * jetCore * jetKnots * 3.45 * radioBoost;
      emit += colLobe * lobe * (0.85 + 0.95 * clamp(abs(uWavelength), 0.0, 1.5));
      absorb = dustBand * 24.0;
    }
    // ------------------------------------------------------------------
    // MODE 12: SOMBRERO GALAXY (M104 · SA(s)a · Edge-On Dust Ring & Massive Halo)
    // Razor-sharp circular equatorial dust ring cutting across a luminous golden-white spheroid!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 12
    {
      vec3 g = p;
      g.xy = rot2(-0.14) * g.xy;
      // Tilted ~84 deg nearly edge-on!
      vec3 q = vec3(g.x, g.y * 0.992 - g.z * 0.125, g.y * 0.125 + g.z * 0.992);
      float rad = length(q.xz);

      // 1. Huge luminous ivory-gold spheroidal bulge & extended globular-cluster halo
      float hr = length(q * vec3(1.0, 1.62, 1.0));
      float halo = exp(-pow(hr / 0.19, 0.68)) * 2.55 * smoothstep(0.95, 0.36, hr);
      float core = exp(-dot(q * vec3(1.0, 1.45, 1.0), q * vec3(1.0, 1.45, 1.0)) * 75.0) * 4.4;

      // 2. Razor-sharp symmetric circular equatorial molecular dust ring (r ~ 0.48..0.82)
      float ringBand = exp(-pow((rad - 0.64) / 0.16, 2.0)) * smoothstep(0.32, 0.50, rad) * smoothstep(0.92, 0.74, rad);
      float diskThin = exp(-q.y * q.y / 0.00058);
      float dustTex = 0.58 + 0.72 * ridged(vec3(q.x * 11.0, q.y * 22.0, q.z * 11.0));
      float dustRing = ringBand * diskThin * dustTex;

      // Subtle warm golden-blue inner stellar disk rim hugging above & below the dark dust lane
      float diskGlow = smoothstep(0.88, 0.30, rad) * exp(-q.y * q.y / 0.0022);
      float rimStar = exp(-pow((rad - 0.66) / 0.14, 2.0)) * exp(-pow((abs(q.y) - 0.022) / 0.015, 2.0));

      vec3 colHalo = mix(vec3(1.00, 0.95, 0.84), vec3(0.96, 0.80, 0.56), clamp(hr * 1.5, 0.0, 1.0));
      vec3 colRim  = mix(vec3(0.74, 0.86, 1.00), vec3(1.00, 0.82, 0.56), 0.45);

      emit += colHalo * (halo + core);
      emit += colRim * (diskGlow * 0.55 + rimStar * 1.05);
      absorb = dustRing * 32.0;
    }
    // ------------------------------------------------------------------
    // MODE 13: CARTWHEEL GALAXY (ESO 350-40 · JWST Collisional Ring Galaxy)
    // Golden inner nuclear ring + radial spokes + blazing 150,000-ly sapphire starburst shock ring!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 13
    {
      vec3 g = p;
      g.xy = rot2(0.28) * g.xy;
      // Gently tilted ~42 deg to display the bullseye ring & spokes dramatically!
      vec3 q = vec3(g.x, g.y * 0.74 - g.z * 0.67, g.y * 0.67 + g.z * 0.74);
      float rad = length(q.xz);
      float ang = atan(q.z, q.x);
      float thin = exp(-q.y * q.y / (0.0014 + 0.0016 * rad));

      // 1. Bright golden-white central core & inner nuclear ring (r ~ 0.16)
      float core = exp(-dot(q * vec3(1.0, 1.5, 1.0), q * vec3(1.0, 1.5, 1.0)) * 95.0) * 3.8;
      float innerRing = exp(-pow((rad - 0.17) / 0.048, 2.0)) * thin * (0.65 + 0.55 * fbm(q * 11.0));

      // 2. Curved radial JWST dust & star-forming spokes bridging inner ring -> outer shock ring!
      float spokeWave = pow(0.5 + 0.5 * cos(ang * 7.0 - rad * 5.2 + fbm(q * 6.0) * 1.8), 3.6);
      float spokeEnv = smoothstep(0.16, 0.28, rad) * smoothstep(0.76, 0.62, rad) * thin;
      float spokes = spokeWave * spokeEnv * (0.55 + 0.75 * ridged(q * 9.0));

      // 3. Colossal blazing outer sapphire-blue & ruby H-alpha starburst ring (r ~ 0.70)!
      float warp = 0.032 * sin(ang * 3.0 + 0.5) + 0.022 * (fbm(q * 7.0) - 0.5);
      float outerRing = exp(-pow((rad - (0.69 + warp)) / 0.068, 2.0)) * thin;
      float ringClump = 0.52 + 0.92 * fbm(q * 10.5 + vec3(0.0, 0.0, t * 0.018));
      float h2Rim = smoothstep(0.58, 0.85, fbm(q * 14.0)) * outerRing;

      // Dark compressed dust lanes running along the inner edge of the outer ring & spokes
      float dustInner = exp(-pow((rad - (0.61 + warp)) / 0.034, 2.0)) * thin * (0.5 + 0.7 * ridged(q * 12.0));

      vec3 colInner = vec3(1.00, 0.86, 0.58);
      vec3 colSpoke = mix(vec3(0.92, 0.68, 0.44), vec3(0.62, 0.80, 1.00), smoothstep(0.24, 0.62, rad));
      vec3 colOuter = mix(vec3(0.32, 0.68, 1.00), vec3(0.84, 0.94, 1.00), clamp(ringClump * 0.75, 0.0, 1.0));
      vec3 colH2    = vec3(0.96, 0.24, 0.36);

      emit += colInner * (core * 1.65 + innerRing * 4.85);
      emit += colSpoke * spokes * 2.65;
      emit += colOuter * outerRing * ringClump * 3.85;
      emit += colH2 * h2Rim * 2.45;
      absorb = (dustInner * 12.0 + spokes * 2.2);
    }
    // ------------------------------------------------------------------
    // MODE 14: THE BULLET CLUSTER (1E 0657-56 · Direct Proof of Dark Matter!)
    // Twin golden galaxy clusters + separated cobalt Dark Matter halos + central crimson-pink Chandra X-ray shock bullet!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 14
    {
      // Main cluster on the left (-0.42, 0.03, 0), subcluster on the right (+0.44, -0.02, 0)
      vec3 dMain = p - vec3(-0.42, 0.03, 0.0);
      vec3 dSub  = p - vec3(0.44, -0.02, 0.0);
      float rMain = length(dMain);
      float rSub  = length(dSub);

      // 1. Twin Gravitational-Lensing Cobalt Dark Matter Mass Halos (centered strictly on the galaxies!)
      float dmMain = exp(-rMain * rMain / 0.095) * (0.75 + 0.35 * fbm(p * 4.5));
      float dmSub  = exp(-rSub * rSub / 0.052) * (0.75 + 0.35 * fbm(p * 5.2 + 2.1));
      float dmField = (dmMain * 1.15 + dmSub * 1.05) * smoothstep(0.96, 0.55, r);
      // Faint gravitational-lensing contour ripples around the DM halos
      float dmContour = (0.5 + 0.5 * cos(rMain * 34.0)) * dmMain * 0.22 + (0.5 + 0.5 * cos(rSub * 40.0)) * dmSub * 0.22;

      // 2. Lagging Hot Chandra X-Ray Gas (ram-pressure stripped between the two clusters!)
      // Main gas cloud (-0.16, 0.02, 0) + Iconic Supersonic Bow-Shock "Bullet" nose (+0.18, -0.02, 0) moving +X!
      vec3 dGasMain = p - vec3(-0.18, 0.02, 0.0);
      float gasMain = exp(-dot(dGasMain * vec3(1.15, 1.35, 1.25), dGasMain * vec3(1.15, 1.35, 1.25)) * 18.0);
      vec3 dBul = p - vec3(0.20, -0.02, 0.0);
      // Mach-3 supersonic conical shock front opening back toward -X from apex at x = +0.28!
      float dxApex = 0.29 - p.x;
      float rPerp = length(vec2(p.y + 0.02, p.z));
      float shockConeR = max(0.0, dxApex) * 0.62;
      float bowEdge = smoothstep(-0.02, 0.06, dxApex) * smoothstep(0.36, 0.14, dxApex)
                    * exp(-pow((rPerp - shockConeR) / 0.042, 2.0));
      float bulletCore = exp(-dot(dBul * vec3(1.8, 2.3, 2.3), dBul * vec3(1.8, 2.3, 2.3)) * 22.0);
      float gasTurb = 0.62 + 0.72 * fbm(p * 8.5 - vec3(t * 0.08, 0.0, 0.0));
      float xrayGas = (gasMain * 0.95 + bulletCore * 1.65 + bowEdge * 1.55) * gasTurb;

      // Multi-wavelength shift: Optical shows balanced composite; X-Ray (+1..+2) blazes the pink shock!
      float xrayBoost = 0.88 + clamp(uWavelength * 0.85, 0.0, 1.65);
      float dmBoost   = 0.92 + clamp(-uWavelength * 0.45, 0.0, 0.65) + uLens * 0.65;

      vec3 colDM   = mix(vec3(0.14, 0.44, 1.00), vec3(0.42, 0.76, 1.00), clamp(dmField, 0.0, 1.0));
      vec3 colXray = mix(vec3(1.00, 0.16, 0.56), vec3(1.00, 0.72, 0.88), clamp(bulletCore * 0.85 + bowEdge * 0.55, 0.0, 1.0));
      vec3 colGal  = vec3(1.00, 0.88, 0.64);

      emit += colDM * (dmField * 2.05 + dmContour * 1.8) * dmBoost;
      emit += colXray * xrayGas * 2.75 * xrayBoost;
      emit += colGal * (exp(-rMain * rMain * 58.0) * 2.65 + exp(-rSub * rSub * 76.0) * 2.35);
      absorb = 0.0;
    }
    // ------------------------------------------------------------------
    // MODE 15: JADES-GS-z14-0 (JWST 2024 Cosmic Dawn Record · z = 14.32 · 290 Myr)
    // Compact blazing primordial starburst galaxy redshifted to JWST NIRCam crimson + ionized [O III] emerald halo!
    // ------------------------------------------------------------------
    #elif GALAXY_MODE == 15
    {
      vec3 g = p;
      g.xy = rot2(-0.32) * g.xy;
      float er = length(g * vec3(0.85, 1.38, 1.18));
      float turb = fbm(g * 7.5 + vec3(0.0, t * 0.025, 0.0));
      float knots = ridged(g * 11.5 - vec3(t * 0.02, 0.0, 0.0));

      // 1. Intense asymmetric twin-clump primordial UV starburst core (~1,600 ly!)
      float clumpA = exp(-dot((g - vec3(-0.07, 0.02, 0.0)) * vec3(1.2, 1.6, 1.4), (g - vec3(-0.07, 0.02, 0.0)) * vec3(1.2, 1.6, 1.4)) * 38.0);
      float clumpB = exp(-dot((g - vec3(0.09, -0.02, 0.02)) * vec3(1.4, 1.8, 1.5), (g - vec3(0.09, -0.02, 0.02)) * vec3(1.4, 1.8, 1.5)) * 46.0);
      float coreHalo = exp(-er * er * 9.5) * (0.55 + 0.85 * turb);

      // 2. Ionized [O III] / Lyman-alpha primordial circumgalactic gas halo + cosmic-web accretion streams!
      float ang = atan(g.y, g.x);
      float streams = pow(0.5 + 0.5 * cos(ang * 3.0 + er * 3.8 + turb * 2.2), 4.0)
                    * smoothstep(0.14, 0.34, er) * smoothstep(0.92, 0.45, er) * (0.45 + 0.85 * knots);
      float o3Shell = exp(-pow((er - 0.30) / 0.14, 2.0)) * (0.5 + 0.7 * turb);

      // Cosmological redshift z = 14.32 shifts UV -> crimson NIRCam ruby; shifting EM to UV/X-Ray reveals rest-frame blue-white fire!
      float restUV = clamp(uWavelength * 0.75, 0.0, 1.0);
      vec3 colCore = mix(vec3(1.00, 0.34, 0.18), vec3(0.72, 0.90, 1.00), restUV);
      vec3 colHot  = mix(vec3(1.00, 0.84, 0.54), vec3(0.94, 0.98, 1.00), restUV);
      vec3 colO3   = mix(vec3(0.24, 0.86, 0.68), vec3(0.46, 0.72, 1.00), restUV);
      vec3 colStream = mix(vec3(0.82, 0.22, 0.30), vec3(0.36, 0.62, 1.00), restUV);

      emit += colHot * (clumpA * 3.4 + clumpB * 2.8);
      emit += colCore * coreHalo * 1.95;
      emit += colO3 * o3Shell * 0.92;
      emit += colStream * streams * 0.85;
      absorb = smoothstep(0.58, 0.86, turb) * coreHalo * 2.4;
    }
    #endif

    // Seamless Empirical <-> IPT Standing-Wave Lens blend
    if (uLens > 0.005) {
      float stand = 0.5 + 0.5 * sin(r * 22.0 - uTime * 0.9 + diffVal * 4.5 + uLemState * 3.14159);
      vec3 iptCol = iptSpectrum(r * 0.85 + diffVal * 0.55 + uCoherence * 0.25);
      float lum = max(max(emit.r, emit.g), emit.b);
      emit = mix(emit, iptCol * (lum * (0.85 + 0.75 * stand) + 0.14 * diffVal * smoothstep(0.95, 0.2, r)), uLens * 0.85);
    }

    return vec4(emit, absorb);
  }

  void main() {
    #include <logdepthbuf_fragment>

    vec3 ro = uCamLocal;
    vec3 rd = normalize(vLocalPos - uCamLocal);
    vec2 hit = intersectSphere(ro, rd, uRadius);
    if (hit.y < 0.0) discard;

    float tStart = max(0.0, hit.x);
    float tEnd = hit.y;
    const int MAX_STEPS = 96;
    int activeSteps = int(clamp(uQuality.x, 28.0, 96.0));
    float dt = (tEnd - tStart) / float(activeSteps);
    float ds = dt / uRadius;

    float jitter = fract(sin(dot(floor(gl_FragCoord.xy), vec2(127.1, 311.7))) * 43758.5453);
    float t = tStart + dt * (0.5 + (jitter - 0.5) * uQuality.y);

    vec3 acc = vec3(0.0);
    float trans = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (i >= activeSteps) break;
      vec3 p = (ro + rd * t) / uRadius;
      float r = length(p);
      if (r < 0.99) {
        vec2 uv = vec2(atan(p.z, p.x) / 6.2831853 + 0.5, asin(clamp(p.y / max(r, 0.0001), -1.0, 1.0)) / 3.1415926 + 0.5);
        float diffVal = texture2D(uDiffTex, uv).g;
        vec4 s = sampleGalaxyOrCandle(p, diffVal, uTime);
        #if GALAXY_MODE != 14 && GALAXY_MODE != 15
        {
          // Physical 6-band radiative transfer across galaxies:
          // Radio/ALMA traces cold CO dust lanes & AGN jets; JWST MIRI blazes PAH dust lanes;
          // JWST NIRCam cuts right through dark dust bands; GALEX UV highlights young OB spiral arms;
          // Chandra X-Ray strips cool disk stars to reveal hot galactic cores, starburst superwinds & AGN jets!
          float coreHot = clamp(exp(-r * r * 14.0) * 0.92 + smoothstep(1.35, 3.2, max(s.r, max(s.g, s.b))) * 0.75, 0.0, 1.0);
          vec4 specS = applySixBandNebulaPhysics(s, uWavelength, coreHot);
          // Preserve faint galactic nucleus & synchrotron jet structure in extreme Radio/X-Ray bands
          float extKeep = clamp(abs(uWavelength) - 1.1, 0.0, 0.9) * 0.22;
          s = vec4(specS.rgb + s.rgb * extKeep * coreHot, specS.a);
        }
        #else
        {
          // Bullet Cluster (14) & Cosmic Dawn JADES-GS-z14-0 (15) carry dedicated multi-wavelength physics above
          float irW = exp(-pow((uWavelength + 1.0) / 0.75, 2.0));
          float xW = clamp(uWavelength - 1.0, 0.0, 1.0);
          s.a *= max(0.06, 1.0 - 0.88 * irW - 0.75 * xW);
        }
        #endif
        float sigmaT = s.a + 0.15 * max(s.r, max(s.g, s.b));
        acc += trans * s.rgb * ds * 1.18;
        trans *= exp(-sigmaT * ds * 1.45);
        if (trans < 0.015) break;
      }
      t += dt;
    }

    vec3 col = acc / (1.0 + acc * 0.65);
    float alpha = clamp((1.0 - trans) + max(col.r, max(col.g, col.b)) * 0.94, 0.0, 1.0) * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,s0=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aKind;
  attribute float aPhase;

  uniform float uTime;
  uniform float uDpr;
  uniform float uLens;
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vKind;
  varying float vTwinkle;
  varying float vLens;
  varying float vOpacity;

  void main() {
    vColor = aColor;
    vKind = aKind;
    vLens = uLens;
    vOpacity = uOpacity;
    vTwinkle = 0.88 + 0.12 * sin(uTime * 1.6 + aPhase * 6.28318);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(18.0, -mvPos.z);
    gl_PointSize = clamp(aSize * (135.0 / dist) * uDpr, 1.05, 11.5);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`,c0=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform float uWavelength;

  varying vec3 vColor;
  varying float vKind;
  varying float vTwinkle;
  varying float vLens;
  varying float vOpacity;

  void main() {
    #include <logdepthbuf_fragment>
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;

    // Kind 0.0: Delicate razor-sharp pinpoint Airy-disk star (natural Hubble starlight!)
    // Kind 0.5: Soft luminous H II / OB star-forming knot
    // Kind 1.0: Luminous Super Star Cluster / OB Supergiant with subtle 4-point Hubble spikes
    bool isKnot = vKind > 0.35 && vKind < 0.72;
    float core = exp(-r2 * (isKnot ? 9.5 : 38.0));
    float halo = exp(-r2 * (isKnot ? 3.4 : 9.5)) * (isKnot ? 0.45 : 0.32);
    float spikes = 0.0;
    if (vKind > 0.78) {
      float sx = exp(-abs(uv.y) * 22.0) * exp(-abs(uv.x) * 3.2);
      float sy = exp(-abs(uv.x) * 22.0) * exp(-abs(uv.y) * 3.2);
      spikes = (sx + sy) * 0.52;
    }

    float gain = vKind > 0.78 ? 0.78 : (isKnot ? 0.52 : 0.42);
    float intensity = (core * 1.15 + halo + spikes) * gain * vTwinkle;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(core * 0.48, 0.0, 0.58));
    // 6-band stellar population physics: dim normal stars in MIRI/Radio (unveiling PAH/CO lanes),
    // boost blue UV OB clusters in UV, isolate bright X-ray binaries & super-clusters in Chandra X-Ray!
    if (abs(uWavelength) > 0.015) {
      float radioW = clamp((-uWavelength - 1.35) / 0.65, 0.0, 1.0);
      float miriW = exp(-pow((uWavelength + 1.35) / 0.42, 2.0));
      float nircamW = exp(-pow((uWavelength + 0.70) / 0.42, 2.0));
      float uvW = exp(-pow((uWavelength - 1.00) / 0.52, 2.0));
      float xrayW = clamp((uWavelength - 1.15) / 0.85, 0.0, 1.0);
      float isBrightCluster = step(0.45, vKind);
      float vis = 1.0 - 0.82 * miriW - 0.92 * radioW - 0.78 * xrayW * (1.0 - isBrightCluster);
      intensity *= max(0.05, vis + 0.25 * nircamW + 0.35 * uvW * isBrightCluster + 0.45 * xrayW * isBrightCluster);
      col = mix(col, vec3(1.00, 0.62, 0.34), clamp(nircamW * 0.45 + miriW * 0.65, 0.0, 0.75));
      col = mix(col, vec3(0.42, 0.76, 1.00), clamp(uvW * 0.45 + xrayW * 0.80, 0.0, 0.85));
    }
    // Subtle IPT spectral shift when IPT lens is engaged
    if (vLens > 0.01) {
      vec3 iptTint = vec3(0.42 + 0.58 * vColor.b, 0.58 + 0.42 * vColor.g, 1.0);
      col = mix(col, iptTint, vLens * 0.55);
    }

    float alpha = clamp(intensity, 0.0, 0.92) * vOpacity;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col * intensity, alpha);
  }
`;function n0(y){let S=y>>>0;return function(){S=S+1831565813>>>0;let t=Math.imul(S^S>>>15,1|S);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function r0(y,S){if(y<2)return null;const t=n0(4201+y*1337),g=()=>{const d=Math.max(1e-6,t()),f=t();return Math.sqrt(-2*Math.log(d))*Math.cos(6.2831853*f)},G=[],R=[],B=[],A=[],I=[],m=(d,f,p,n,c,a,o,e)=>{d*d+f*f+p*p>.97*.97||(G.push(d*S,f*S,p*S),R.push(n,c,a),B.push(o),A.push(e),I.push(t()))},M=()=>P("bulge",t,1.3),L=()=>P("spiralArm",t,1.34),z=()=>[T[0],T[1],T[2]];if(y===2){const d=Math.cos(-.52),f=Math.sin(-.52),p=.93,n=.37,c=(a,o,e)=>{const s=a,r=o*p+e*n,l=-o*n+e*p;return[d*s-f*r,f*s+d*r,l]};for(let a=0;a<5500;a++){const o=Math.pow(t(),2)*.3,e=t()*Math.PI*2,s=Math.acos(2*t()-1),r=o*Math.sin(s)*Math.cos(e),l=o*Math.sin(s)*Math.sin(e),i=o*Math.cos(s)*.48,[h,u,v]=c(r,i,l),[b,x,k]=M(),E=.95+Math.pow(t(),5)*2.2;m(h,u,v,b,x,k,E,0)}for(let a=0;a<14500;a++){const o=.08+Math.pow(t(),.88)*.82;let e;if(a<10500){const E=t()<.72,H=E?t()<.5?0:1:t()<.5?.5:1.5,N=2.7*Math.log(Math.max(o,.045))+H*Math.PI,_=(E?.36:.62)*(.55+.75*o);e=N+g()*_}else e=t()*Math.PI*2;const s=g()*(.02+.018*o),[r,l,i]=c(o*Math.cos(e),s,o*Math.sin(e)),h=o>.24&&t()<.36+.42*Math.min(1,o),[u,v,b]=h?L():M(),x=t()<.012,k=x?3+t()*2.4:.95+Math.pow(t(),4.2)*2.2;m(r,l,i,u,v,b,k,x?1:0)}for(let a=0;a<320;a++){const o=.22+t()*.64,e=t()<.5?0:1,s=2.7*Math.log(o)+e*Math.PI+g()*.22,r=g()*.015,[l,i,h]=c(o*Math.cos(s),r,o*Math.sin(s)),u=t()<.55,[v,b,x]=u?z():[.76,.9,1];m(l,i,h,v,b,x,u?2.2+t()*2.4:2.4+t()*2.6,u?.5:1)}for(let a=0;a<1600;a++){const o=.14+Math.pow(t(),1.35)*.78,e=t()*Math.PI*2,s=Math.acos(2*t()-1),r=a<420,[l,i,h]=r?t()<.55?[1,.88,.66]:[.8,.9,1]:M();m(o*Math.sin(s)*Math.cos(e),o*Math.cos(s)*.72,o*Math.sin(s)*Math.sin(e),l,i,h,r?1.8+t()*1.6:.85+t()*1.1,0)}for(let a=0;a<600;a++){const o=Math.pow(t(),2.2)*.095,e=t()*Math.PI*2,s=Math.acos(2*t()-1),[r,l,i]=M();m(-.14+o*Math.sin(s)*Math.cos(e),.3+o*Math.cos(s),.04+o*Math.sin(s)*Math.sin(e),r,l,i,.95+t()*1.4,0)}for(let a=0;a<600;a++){const o=Math.pow(t(),1.9)*.14,e=t()*Math.PI*2,s=Math.acos(2*t()-1),[r,l,i]=M();m(.32+o*Math.sin(s)*Math.cos(e)*1.1,-.34+o*Math.cos(s)*.72,-.02+o*Math.sin(s)*Math.sin(e)*.72,r,l,i,.95+t()*1.4,0)}}else if(y===3){const p=(n,c,a)=>{const o=n,e=a,s=c;return[o,e*.88+s*.47,-e*.47+s*.88]};for(let n=0;n<5e3;n++)if(n<750){const c=.015+Math.pow(t(),1.1)*.075,a=t()<.5?0:Math.PI,o=2.6*Math.log(c/.02)+a+g()*.3,[e,s,r]=p(c*Math.cos(o),g()*.008,c*Math.sin(o)),[l,i,h]=t()<.48?L():[1,.94,.76];m(e,s,r,l,i,h,1+t()*1.4,0)}else{const c=t()*2-1,a=Math.sign(c)*Math.pow(Math.abs(c),.82)*.3,o=1-.3*Math.abs(a)/.3,e=g()*.056*o,s=g()*.022*o,[r,l,i]=p(a,s,e),[h,u,v]=M();m(r,l,i,h,u,v,.95+Math.pow(t(),4.4)*2.1,0)}for(let n=0;n<13500;n++){const c=.25+Math.pow(t(),.78)*.64,a=t()<.5?0:1,o=2.1*Math.log(Math.max(c/.27,.55))+a*Math.PI,e=t()<.42,s=o+g()*(e?.46:.22)+(e?.16:0),r=g()*(.016+.014*c),[l,i,h]=p(c*Math.cos(s),r,c*Math.sin(s)),[u,v,b]=c<.34&&t()<.52?M():L(),x=t()<.015,k=x?3.1+t()*2.4:1+Math.pow(t(),4)*2.1;m(l,i,h,u,v,b,k,x?1:0)}for(let n=0;n<380;n++){const c=.27+t()*.58,a=t()<.5?0:1,o=2.1*Math.log(c/.27)+a*Math.PI+g()*.14,e=g()*.012,[s,r,l]=p(c*Math.cos(o),e,c*Math.sin(o)),i=t()<.58,[h,u,v]=i?z():[.78,.92,1];m(s,r,l,h,u,v,i?2.2+t()*2.5:2.5+t()*2.5,i?.5:1)}for(let n=0;n<3e3;n++){const c=Math.pow(t(),.85)*.84,a=t()*Math.PI*2,[o,e,s]=p(c*Math.cos(a),g()*.032,c*Math.sin(a)),[r,l,i]=t()<.72?M():L();m(o,e,s,r,l,i,.85+t()*1.25,0)}}else if(y===4){const d=Math.cos(.32),f=Math.sin(.32);for(let p=0;p<11500;p++){const n=Math.pow(t(),2.2)*.88,c=t()*Math.PI*2,a=Math.acos(2*t()-1),o=n*Math.sin(a)*Math.cos(c)/.9,e=n*Math.cos(a)/1.12,s=n*Math.sin(a)*Math.sin(c)/1.06,r=d*o-f*e,l=f*o+d*e,[i,h,u]=M();m(r,l,s,i,h,u,.9+Math.pow(t(),4.5)*1.9,0)}for(let p=0;p<4500;p++){const n=t()<.45,c=n?Math.pow(t(),1.45)*.58:.14+Math.pow(t(),.92)*.8,a=t()*Math.PI*2,o=Math.acos(2*t()-1),e=c*Math.sin(o)*Math.cos(a)/.92,s=c*Math.cos(o)/1.08,r=c*Math.sin(o)*Math.sin(a)/1.04,l=d*e-f*s,i=f*e+d*s,[h,u,v]=n?[1,.84,.56]:[.82,.91,1],b=t()<.04;m(l,i,r,h,u,v,b?2.6+t()*1.8:1.25+t()*1.45,0)}}else if(y===5){const d=[-.14,.14,.02],f=[.14,-.14,-.02];for(let p=0;p<4e3;p++){const n=p<2e3?d:f,c=Math.pow(t(),2)*.19,a=t()*Math.PI*2,o=Math.acos(2*t()-1),[e,s,r]=M();m(n[0]+c*Math.sin(o)*Math.cos(a),n[1]+c*Math.cos(o),n[2]+c*Math.sin(o)*Math.sin(a)*.7,e,s,r,.95+t()*1.5,0)}for(let p=0;p<5500;p++){let n,c,a;const o=t();if(o<.36){const s=t();n=d[0]+(f[0]-d[0])*s+g()*.075,c=d[1]+(f[1]-d[1])*s+g()*.075,a=d[2]+(f[2]-d[2])*s+g()*.045}else{const s=o<.68?d:f,r=(o<.68?.18:.16)+g()*.052,l=t()*Math.PI*2;n=s[0]+r*Math.cos(l),c=s[1]+r*Math.sin(l),a=s[2]+g()*.042}const e=t();if(e<.12){const[s,r,l]=z();m(n,c,a,s,r,l,2.3+t()*2.6,.5)}else if(e<.18)m(n,c,a,.72,.9,1,3+t()*2.4,1);else{const[s,r,l]=L();m(n,c,a,s,r,l,.95+t()*1.8,0)}}for(let p=0;p<10500;p++){const n=p<5250,c=t();let a,o,e;if(n){const h=.05+c*2.35,u=.48+g()*(.055+.032*c);a=.12+u*Math.cos(h)/.78,o=.22+u*Math.sin(h)/1.02,e=g()*.055}else{const h=Math.PI+.05+c*2.25,u=.46+g()*(.055+.032*c);a=-.14+u*Math.cos(h)/.95,o=-.2+u*Math.sin(h)/.8,e=g()*.055}const[s,r,l]=t()<.65?L():M(),i=c>.72&&t()<.015;m(a,o,e,s,r,l,i?2.6+t()*2:.9+Math.pow(t(),3.6)*1.9,i?.5:0)}}else if(y===6){const d=Math.cos(-.36),f=Math.sin(-.36),p=.95,n=.31,c=(a,o,e)=>{const s=a,r=o*p+e*n,l=-o*n+e*p;return[d*s-f*r,f*s+d*r,l]};for(let a=0;a<14500;a++){const o=a<6e3;let e,s,r;if(o){const x=Math.pow(t(),2.15)*.28,k=t()*Math.PI*2,E=Math.acos(2*t()-1);e=x*Math.sin(E)*Math.cos(k),r=x*Math.sin(E)*Math.sin(k),s=x*Math.cos(E)*.48}else{const x=Math.pow(t(),1.32)*.84,k=t()*Math.PI*2;e=x*Math.cos(k),r=x*Math.sin(k),s=g()*(.032+.015*x)}const[l,i,h]=c(e,s,r),[u,v,b]=M();m(l,i,h,u,v,b,.9+Math.pow(t(),4.5)*1.8,0)}for(let a=0;a<1200;a++){const o=.14+g()*.025,e=t()*Math.PI*2,[s,r,l]=c(o*Math.cos(e),g()*.01,o*Math.sin(e)),[i,h,u]=t()<.65?[.76,.88,1]:[1,.92,.76];m(s,r,l,i,h,u,1+t()*1.5,0)}for(let a=0;a<900;a++){const o=.16+Math.pow(t(),1.15)*.74,e=t()*Math.PI*2,s=Math.acos(2*t()-1),[r,l,i]=t()<.55?[1,.88,.64]:[.84,.92,1];m(o*Math.sin(s)*Math.cos(e),o*Math.cos(s)*.72,o*Math.sin(s)*Math.sin(e),r,l,i,1.3+t()*1.4,0)}}else if(y===7){const d=Math.cos(.42),f=Math.sin(.42),p=(n,c,a)=>[d*n-f*c,f*n+d*c,a];for(let n=0;n<12500;n++){const c=g()*.3;if(Math.abs(c)>.74)continue;const a=g()*(.048+.018*Math.abs(c)),o=g()*.14,[e,s,r]=p(c,a,o),l=t()<.35,[i,h,u]=l?[1,.66,.4]:t()<.55?M():[.82,.9,1];m(e,s,r,i,h,u,.95+Math.pow(t(),4)*2.1,0)}for(let n=0;n<3800;n++){const c=g()*.14,a=g()*.036,o=g()*.09,[e,s,r]=p(c,a,o),l=t();if(l<.1)m(e,s,r,1,.24,.38,2.2+t()*2.4,.5);else if(l<.16)m(e,s,r,.78,.92,1,2.8+t()*2.4,1);else{const[i,h,u]=L();m(e,s,r,i,h,u,1.05+t()*1.8,0)}}for(let n=0;n<1800;n++)if(n<1200){const c=.15+Math.pow(t(),1.2)*.68,a=t()*Math.PI*2,o=Math.acos(2*t()-1),[e,s,r]=M();m(c*Math.sin(o)*Math.cos(a),c*Math.cos(o)*.68,c*Math.sin(o)*Math.sin(a),e,s,r,.85+t()*1.2,0)}else{const a=(t()<.5?1:-1)*(.08+Math.pow(t(),1.35)*.58),o=.09+.32*Math.abs(a),e=g()*o*.55,s=g()*o*.45,[r,l,i]=p(e,a,s);m(r,l,i,1,.22,.32,1.8+t()*2.4,.5)}}else if(y===8){const d=Math.cos(-.32),f=Math.sin(-.32),p=(n,c,a)=>{const o=n,e=-.47*c+.88*a,s=.88*c+.47*a;return[d*o-f*e,f*o+d*e,s]};for(let n=0;n<2400;n++){const c=Math.pow(t(),1.9)*.18,a=t()*Math.PI*2,o=Math.acos(2*t()-1),[e,s,r]=p(c*Math.sin(o)*Math.cos(a),c*Math.cos(o)*.52,c*Math.sin(o)*Math.sin(a)),[l,i,h]=M();m(e,s,r,l,i,h,.95+Math.pow(t(),4.5)*2,0)}for(let n=0;n<16500;n++){const c=.06+Math.pow(t(),.84)*.84;let a;if(n<12e3){const v=t()<.65,b=v?t()<.5?0:1:t()<.5?.5:1.5;a=2.15*Math.log(Math.max(c,.04))+b*Math.PI+g()*(v?.42:.66)*(.55+.65*c)}else a=t()*Math.PI*2;const o=g()*(.022+.022*c),[e,s,r]=p(c*Math.cos(a),o,c*Math.sin(a)),[l,i,h]=c>.16&&t()<.62?L():M(),u=t()<.015;m(e,s,r,l,i,h,u?2.8+t()*2.2:.92+Math.pow(t(),4)*2.1,u?1:0)}for(let n=0;n<950;n++){let c,a,o,e;if(n<420){const v=Math.pow(t(),1.2)*.11,b=t()*Math.PI*2,x=Math.acos(2*t()-1);c=.32+v*Math.sin(x)*Math.cos(b),a=v*Math.cos(x)*.45,o=-.26+v*Math.sin(x)*Math.sin(b),e=t()<.45}else if(n<580){const v=Math.pow(t(),1.3)*.07,b=t()*Math.PI*2,x=Math.acos(2*t()-1);c=-.24+v*Math.sin(x)*Math.cos(b),a=v*Math.cos(x)*.45,o=.16+v*Math.sin(x)*Math.sin(b),e=t()<.55}else{const v=.18+t()*.66,b=t()<.5?0:1,x=2.15*Math.log(v)+b*Math.PI+g()*.28;c=v*Math.cos(x),a=g()*.016,o=v*Math.sin(x),e=t()<.62}const[s,r,l]=p(c,a,o),[i,h,u]=e?z():P("starburst",t,1.36);m(s,r,l,i,h,u,e?2.2+t()*2.2:2.2+t()*2.4,e?.5:1)}for(let n=0;n<1400;n++){const c=.15+Math.pow(t(),1.3)*.78,a=t()*Math.PI*2,o=Math.acos(2*t()-1),[e,s,r]=P("halo",t,1.3);m(c*Math.sin(o)*Math.cos(a),c*Math.cos(o)*.72,c*Math.sin(o)*Math.sin(a),e,s,r,.85+t()*1.1,0)}}else if(y===9){const d=Math.cos(.34),f=Math.sin(.34),p=(o,e,s)=>[-.22+d*o-f*e,.05+f*o+d*e,s],n=Math.cos(-.62),c=Math.sin(-.62),a=(o,e,s)=>[.46+n*o-c*e,-.17+c*o+n*e,.05+s];for(let o=0;o<5200;o++){const[e,s,r]=p(g()*.145,g()*.052,g()*.055),[l,i,h]=M();m(e,s,r,l,i,h,.95+Math.pow(t(),4.2)*2.1,0)}for(let o=0;o<9800;o++){const e=t()*Math.PI*2,s=Math.pow(t(),.78)*.34,[r,l,i]=p(Math.cos(e)*s+.02,Math.sin(e)*s*.85+.03,g()*.065),[h,u,v]=P(t()<.56?"starburst":"disk",t,1.35),b=t()<.015;m(r,l,i,h,u,v,b?2.8+t()*2.2:.92+Math.pow(t(),4)*2,b?1:0)}for(let o=0;o<900;o++){const e=Math.pow(t(),1.35)*.11,s=t()*Math.PI*2,r=Math.acos(2*t()-1),l=-.03+e*Math.sin(r)*Math.cos(s),i=.09+e*Math.cos(r)*.85,h=-.02+e*Math.sin(r)*Math.sin(s),u=t()<.42,[v,b,x]=u?z():P("starburst",t,1.38);m(l,i,h,v,b,x,u?2.2+t()*2.4:2+t()*2.5,u?.5:1)}for(let o=0;o<4200;o++){const e=o<180,[s,r,l]=e?[.5+g()*.032,-.11+g()*.032,.05+g()*.025]:a(g()*.115,g()*.062,g()*.068),[i,h,u]=e&&t()<.45?z():P(t()<.48?"spiralArm":"halo",t,1.32);m(s,r,l,i,h,u,e?2+t()*1.8:.9+Math.pow(t(),4.2)*1.9,e?.5:0)}for(let o=0;o<1400;o++){const e=t(),s=-.06+e*.44+g()*.045,r=-.01-e*.14+Math.sin(e*Math.PI)*.055+g()*.042,l=.01+e*.035+g()*.038,[i,h,u]=P(t()<.65?"spiralArm":"halo",t,1.3);m(s,r,l,i,h,u,.9+t()*1.4,0)}}else if(y===10){const d=Math.cos(.46),f=Math.sin(.46),p=.86,n=.51,c=(a,o,e)=>{const s=a,r=o*p+e*n,l=-o*n+e*p;return[d*s-f*r,f*s+d*r,l]};for(let a=0;a<6800;a++){const o=Math.pow(t(),1.95)*.3,e=t()*Math.PI*2,s=Math.acos(2*t()-1),[r,l,i]=c(o*Math.sin(s)*Math.cos(e),o*Math.cos(s)*.55,o*Math.sin(s)*Math.sin(e)),[h,u,v]=M();m(r,l,i,h,u,v,.95+Math.pow(t(),4.8)*2.1,0)}for(let a=0;a<13800;a++){const o=.12+Math.pow(t(),.86)*.78;let e;if(a<10200){const x=t()<.5?0:1;e=2.65*Math.log(Math.max(o,.04))+x*Math.PI+g()*.3*(.55+.65*o)}else e=t()*Math.PI*2;const s=g()*(.018+.016*o),[r,l,i]=c(o*Math.cos(e),s,o*Math.sin(e)),[h,u,v]=o>.24&&t()<.58?L():M(),b=t()<.012;m(r,l,i,h,u,v,b?2.8+t()*2.2:.92+Math.pow(t(),4.2)*2,b?1:0)}for(let a=0;a<1400;a++)if(a<320){const o=.22+t()*.64,e=t()<.5?0:1,s=2.65*Math.log(o)+e*Math.PI+g()*.18,[r,l,i]=c(o*Math.cos(s),g()*.014,o*Math.sin(s)),h=t()<.6,[u,v,b]=h?z():L();m(r,l,i,u,v,b,h?2.1+t()*2:2.3+t()*2.2,h?.5:1)}else{const o=.16+Math.pow(t(),1.35)*.78,e=t()*Math.PI*2,s=Math.acos(2*t()-1),[r,l,i]=P("halo",t,1.3);m(o*Math.sin(s)*Math.cos(e),o*Math.cos(s)*.72,o*Math.sin(s)*Math.sin(e),r,l,i,.9+t()*1.2,0)}}else if(y===11){const d=Math.cos(-.48),f=Math.sin(-.48),p=(n,c,a)=>[d*n-f*c,f*n+d*c,a];for(let n=0;n<13500;n++){const c=Math.pow(t(),2.15)*.86,a=t()*Math.PI*2,o=Math.acos(2*t()-1),e=c*Math.sin(o)*Math.cos(a)/1.05,s=c*Math.cos(o)/1.18,r=c*Math.sin(o)*Math.sin(a)/1.05,l=.068*Math.sin(e*4.8+r*2.2);if(Math.abs(s-l)<.055&&Math.hypot(e,r)<.74&&r<.25&&t()<.86)continue;const[i,h,u]=p(e,s,r),v=n<1200,[b,x,k]=v?P("halo",t,1.3):M();m(i,h,u,b,x,k,v?1.7+t()*1.4:.9+Math.pow(t(),4.5)*1.8,0)}for(let n=0;n<1400;n++){const c=.14+t()*.62,a=t()*Math.PI*2,o=c*Math.cos(a),e=c*Math.sin(a),s=t()<.5?1:-1,r=.068*Math.sin(o*4.8+e*2.2)+s*(.062+t()*.042),[l,i,h]=p(o,r,e),u=t()<.35,[v,b,x]=u?z():L();m(l,i,h,v,b,x,u?2.1+t()*1.9:1.5+t()*1.7,u?.5:0)}for(let n=0;n<900;n++){const c=n%2===0?1:-1,a=.06+Math.pow(t(),.85)*.82,o=(.015+a*.062)*Math.sqrt(t()),e=t()*Math.PI*2,[s,r,l]=p(Math.cos(e)*o,c*a,Math.sin(e)*o),i=a>.58;m(s,r,l,i?.82:.48,i?.48:.84,1,1.6+t()*1.9,.5)}}else if(y===12){const d=Math.cos(-.14),f=Math.sin(-.14),p=(n,c,a)=>{const o=n,e=c*.992+a*.125,s=-c*.125+a*.992;return[d*o-f*e,f*o+d*e,s]};for(let n=0;n<12e3;n++){const c=Math.pow(t(),2.1)*.82,a=t()*Math.PI*2,o=Math.acos(2*t()-1),e=c*Math.sin(o)*Math.cos(a),s=c*Math.cos(o)/1.62,r=c*Math.sin(o)*Math.sin(a);if(Math.abs(s)<.028&&Math.hypot(e,r)>.36&&r>0&&t()<.92)continue;const[l,i,h]=p(e,s,r),[u,v,b]=M();m(l,i,h,u,v,b,.92+Math.pow(t(),4.6)*2,0)}for(let n=0;n<4800;n++){const c=.34+t()*.5,a=t()*Math.PI*2,o=c*Math.cos(a),e=c*Math.sin(a),r=(t()<.5?1:-1)*(.022+Math.pow(t(),1.6)*.035),[l,i,h]=p(o,r,e),[u,v,b]=t()<.52?L():M();m(l,i,h,u,v,b,.95+Math.pow(t(),4.2)*1.8,0)}for(let n=0;n<2e3;n++){const c=.16+Math.pow(t(),1.35)*.76,a=t()*Math.PI*2,o=Math.acos(2*t()-1),[e,s,r]=P("halo",t,1.32);m(c*Math.sin(o)*Math.cos(a),c*Math.cos(o)*.74,c*Math.sin(o)*Math.sin(a),e,s,r,1.55+t()*1.45,0)}}else if(y===13){const d=Math.cos(.28),f=Math.sin(.28),p=(n,c,a)=>{const o=n,e=c*.74+a*.67,s=-c*.67+a*.74;return[d*o-f*e,f*o+d*e,s]};for(let n=0;n<4200;n++){const c=n<1600,a=c?Math.pow(t(),1.8)*.11:.13+t()*.09,o=t()*Math.PI*2,[e,s,r]=p(a*Math.cos(o),g()*(c?.032:.016),a*Math.sin(o)),[l,i,h]=M();m(e,s,r,l,i,h,.95+Math.pow(t(),4.2)*2,0)}for(let n=0;n<4500;n++){const c=n%7,a=.21+t()*.44,e=c/7*Math.PI*2+a*(5.2/7)+g()*.14,[s,r,l]=p(a*Math.cos(e),g()*.016,a*Math.sin(e)),[i,h,u]=t()<.45?L():M();m(s,r,l,i,h,u,.9+t()*1.35,0)}for(let n=0;n<10500;n++){const c=t()*Math.PI*2,o=.69+.032*Math.sin(c*3+.5)+g()*.048,[e,s,r]=p(o*Math.cos(c),g()*.018,o*Math.sin(c)),l=t()<.075,[i,h,u]=l?z():P("starburst",t,1.38),v=!l&&t()<.022;m(e,s,r,i,h,u,l?2.3+t()*2.1:v?3+t()*2.3:1+Math.pow(t(),3.8)*2.1,l?.5:v?1:0)}}else if(y===14){for(let d=0;d<6800;d++){const f=Math.pow(t(),1.85)*.34,p=t()*Math.PI*2,n=Math.acos(2*t()-1),c=-.42+f*Math.sin(n)*Math.cos(p),a=.03+f*Math.cos(n)*.85,o=f*Math.sin(n)*Math.sin(p)*.85,e=d<420,[s,r,l]=M();m(c,a,o,s,r,l,e?2.4+t()*2.2:.95+Math.pow(t(),3.6)*1.9,e?1:0)}for(let d=0;d<4600;d++){const f=Math.pow(t(),1.85)*.26,p=t()*Math.PI*2,n=Math.acos(2*t()-1),c=.44+f*Math.sin(n)*Math.cos(p),a=-.02+f*Math.cos(n)*.85,o=f*Math.sin(n)*Math.sin(p)*.85,e=d<280,[s,r,l]=M();m(c,a,o,s,r,l,e?2.3+t()*2.1:.95+Math.pow(t(),3.6)*1.8,e?1:0)}for(let d=0;d<2200;d++){const f=.12+Math.pow(t(),.72)*.8,p=t()*Math.PI*2,n=Math.acos(2*t()-1),[c,a,o]=t()<.35?[.58,.84,1]:M();m(f*Math.sin(n)*Math.cos(p),f*Math.cos(n)*.78,f*Math.sin(n)*Math.sin(p),c,a,o,.9+t()*1.5,0)}}else if(y===15){for(let d=0;d<7500;d++){const f=d<4400,p=f?-.07:.09,n=f?.02:-.02,c=Math.pow(t(),1.9)*(f?.24:.19),a=t()*Math.PI*2,o=Math.acos(2*t()-1),e=p+c*Math.sin(o)*Math.cos(a),s=n+c*Math.cos(o)*.72,r=c*Math.sin(o)*Math.sin(a)*.82,l=t()<.28,i=t()<.08,h=i?.32:1,u=i?.92:l?.78:.36+t()*.26,v=i?.74:l?.52:.2+t()*.18;m(e,s,r,h,u,v,l?2.2+t()*2.1:1+Math.pow(t(),3.8)*1.9,i?.5:l?1:0)}for(let d=0;d<3200;d++){const f=d%3,p=.18+Math.pow(t(),.85)*.68,n=f/3*Math.PI*2-p*1.25+g()*.32,c=p*Math.cos(n),a=p*Math.sin(n)*.76,o=g()*.1,e=t()<.25;m(c,a,o,e?.28:.92,e?.86:.3,e?.68:.34,1+t()*1.5,e?.5:0)}}const C=new $;C.setAttribute("position",new D(G,3)),C.setAttribute("aColor",new D(R,3)),C.setAttribute("aSize",new D(B,1)),C.setAttribute("aKind",new D(A,1)),C.setAttribute("aPhase",new D(I,1));const q=new W({vertexShader:s0,fragmentShader:c0,uniforms:{uTime:{value:0},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)},uLens:{value:0},uOpacity:{value:.96},uWavelength:{value:0}},transparent:!0,depthWrite:!1,blending:t0}),w=new o0(C,q);return w.renderOrder=2,w.frustumCulled=!1,{pts:w,geo:C,mat:q}}function g0(y,S={}){const t=S.radius??70,g=S.mode??0,G=S.diffusionSize??256,R=j(y,{size:G,seed:911+g*53}),B=new Y(t,48,32),A=new W({vertexShader:e0,fragmentShader:`#define GALAXY_MODE ${Math.round(g)}
`+a0,uniforms:{uCamLocal:{value:new O},uQuality:X,uRadius:{value:t},uTime:{value:0},uLens:{value:S.initialLens??0},uOpacity:{value:S.opacity??.96},uCoherence:{value:.72},uLemState:{value:.5},uPulsePhase:{value:.25},uPulseLum:{value:.85},uWavelength:{value:0},uMode:{value:g},uDiffTex:{value:R.texture}},transparent:!0,depthWrite:!1,side:U,blending:F}),I=new J(B,A);I.renderOrder=1,I.frustumCulled=!1;const m=new Z;m.name="GalaxyCandle_Mode"+g,m.add(I);const M=r0(g,t);M&&(M.mat.uniforms.uLens.value=S.initialLens??0,M.mat.uniforms.uOpacity.value=S.opacity??.96,m.add(M.pts));const L=new Q,z=new O;let C=!0;return{object3D:m,get visible(){return C},set visible(q){C=!!q,m.visible=C},setLens(q){const w=Math.max(0,Math.min(1,q));A.uniforms.uLens.value=w,M&&(M.mat.uniforms.uLens.value=w)},setOpacity(q){const w=Math.max(0,Math.min(1,q));A.uniforms.uOpacity.value=w,M&&(M.mat.uniforms.uOpacity.value=w)},tick(q,w={}){if(!C)return;const d=Math.min(.05,Math.max(.001,q||.016));A.uniforms.uTime.value+=d,M&&(M.mat.uniforms.uTime.value=A.uniforms.uTime.value);const f=w.coherence??.72,p=w.lemState??.5;A.uniforms.uCoherence.value=f,A.uniforms.uLemState.value=p,w.pulsePhase!==void 0&&(A.uniforms.uPulsePhase.value=w.pulsePhase),w.pulseLum!==void 0&&(A.uniforms.uPulseLum.value=w.pulseLum);const n=V(f);R.step(1,n),A.uniforms.uDiffTex.value=R.texture,w.camera&&(m.updateWorldMatrix(!0,!1),L.copy(m.matrixWorld).invert(),z.copy(w.camera.position).applyMatrix4(L),A.uniforms.uCamLocal.value.copy(z))},dispose(){B.dispose(),A.dispose(),M&&(M.geo.dispose(),M.mat.dispose()),R.dispose()}}}export{g0 as createGalaxyOrCandle};
