import{S as L}from"./volumetricQuality-shLf-tXR.js";import{N as B}from"./spectralEngine-ChH0Mb_3.js";import{c as D,a as E}from"./gpuDiffusion-BOOnqkdW.js";import{s as z}from"./starfield-CguNGk5T.js";import{e as W,c as R,N as A,R as T,V as M,M as F,G as N,r as O,B as I,q as g,d as G,ac as H}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const V=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,U=`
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
  uniform float uWavelength;
  uniform int uMode;
  uniform sampler2D uDiffTex;

  varying vec3 vLocalPos;
  ${B}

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

  float fbm2(vec3 p) {
    float v = 0.5 * noise3(p);
    p = p * 2.04 + vec3(2.3, -1.6, 2.7);
    return v + 0.25 * noise3(p);
  }

  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.04 + vec3(2.3, -1.6, 2.7);
      a *= 0.5;
    }
    return v;
  }

  float ridged3(vec3 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 3; i++) {
      float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
      v += a * n * n;
      p = p * 2.16 + vec3(1.9, 2.7, -2.1);
      a *= 0.48;
    }
    return v;
  }

  float ridged(vec3 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) {
      float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
      v += a * n * n;
      p = p * 2.16 + vec3(1.9, 2.7, -2.1);
      a *= 0.48;
    }
    return v;
  }

  // Smooth minimum for organic sculpted 3D dust silhouettes
  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  // 3D capsule SDF from point a to b with radius r
  float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
    vec3 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - r;
  }

  // =========================================================================
  // GEORGE'S 8-LAYER TERRACED 3D HORSEHEAD TOPOGRAPHY (Layers 1 -> 8, +Z -> -Z)
  // Proportions, continuous foreground mountain, crisp backlit B33 & NGC 2023 cave
  // calibrated directly to George's 5 annotated reference overlays!
  // =========================================================================

  // Continuous sweeping 3D volumetric foreground dark mountain (Layer 1 + 1.5, full 360° sculpted cumulus volume!):
  // fineDetail is true on primary voxel sample, false on directional shadow-marching taps (3x faster GPU!)
  vec2 horseheadForegroundSDF(vec3 p, float turbBig, float turbMid, bool fineDetail) {
    float leftCrest = 0.05 - 0.34 * p.x + 0.032 * sin(p.x * 7.0 + 0.5)
                    + 0.085 * (turbBig - 0.375) + 0.048 * (turbMid - 0.375);
    float miniTurret = 0.068 * exp(-pow((p.x + 0.36) / 0.048, 2.0));
    // Steep diagonal right flank drops ONLY for p.x > 0.11 (never flat-chops the rising left mountain!)
    float rightDrop = 0.06 - 1.55 * (p.x - 0.11) + 0.070 * (turbBig - 0.375);
    // Natural 3D ridge crest gently arches downward in -Z/+Z so side & rear profiles roll like real storm clouds!
    float zArch = 0.28 * (p.z - 0.12) * (p.z - 0.12);
    float yMountain = min(leftCrest + miniTurret, rightDrop) - zArch;

    // TRUE 3D BILLOWING CLOUD VOLUME IN Z (replaces flat cardboard slab abs(p.z - 0.22) - 0.17!):
    // Front cumulus billows bulge organically around z ~ +0.34, while the deep cloud base extends smoothly back to z ~ -0.36,
    // merging continuously into the glowing IC 434 cloud complex with ZERO hollow gap and ZERO corduroy slab slicing!
    float zBillow = 0.16 * (turbBig - 0.375) + 0.085 * (turbMid - 0.375);
    float frontFace = (p.z - (0.36 + zBillow - 0.18 * max(0.0, p.y + 0.10)));
    float backSlope = (-0.34 + 0.35 * max(0.0, p.y + 0.15) - zBillow) - p.z;
    float dMountain = max(p.y - yMountain, max(frontFace, backSlope));

    // 2. Stout, chiseled, broad 3D Barnard 33 Horsehead (Layer 1, z = +0.28):
    //    Protrudes boldly forward as a true 3D wind-carved dust spire buttressed back into the Orion B cloud range!
    vec3 hp = p - vec3(0.05, 0.03, 0.28);
    if (dot(hp, hp) > 0.34) return vec2(1.0, dMountain);

    vec3 hp3 = vec3(hp.x, hp.y, hp.z * 1.12);
    // Broad muscular neck & sweeping chest + 3D rear dust buttress anchoring Barnard 33 into the deep cloud body
    float dChest = sdCapsule(hp3, vec3(-0.045, -0.26, -0.02), vec3(0.026, -0.04, 0.00), 0.138);
    float dButtress = sdCapsule(hp3, vec3(0.025, -0.24, -0.32), vec3(0.030, 0.04, -0.04), 0.128);
    float dNeck  = sdCapsule(hp3, vec3(0.020, -0.06, 0.00), vec3(0.022, 0.130, 0.00), 0.072);
    // Stepped angular forehead crown peak + broad upper skull
    float dCrownPeak = sdCapsule(hp3, vec3(0.020, 0.175, 0.0), vec3(-0.014, 0.244, 0.0), 0.042);
    float dUpperSkull = length((hp3 - vec3(0.038, 0.178, 0.0)) * vec3(1.0, 1.05, 1.02)) - 0.066;
    // Sweeping outer "ponytail mane" arch curving over the back of the head and cascading down-right!
    float dManeTop  = sdCapsule(hp3, vec3(0.036, 0.205, -0.01), vec3(0.104, 0.145, -0.01), 0.034);
    float dManeTail = sdCapsule(hp3, vec3(0.104, 0.142, -0.01), vec3(0.118, -0.035, -0.01), 0.026);
    // Stout, meaty angular horse snout/muzzle with distinct nostril tip & lower lip
    float dSnout = sdCapsule(hp3, vec3(-0.012, 0.188, 0.0), vec3(-0.096, 0.144, 0.0), 0.044);
    float dNoseTip = length((hp3 - vec3(-0.102, 0.142, 0.0)) * vec3(1.0, 1.08, 1.0)) - 0.032;

    float dHorse = smin(smin(dChest, dButtress, 0.075), dNeck, 0.048);
    dHorse = smin(dHorse, smin(dCrownPeak, dUpperSkull, 0.024), 0.028);
    dHorse = smin(dHorse, smin(dSnout, dNoseTip, 0.018), 0.022);
    float dPonytail = smin(dManeTop, dManeTail, 0.024);
    dHorse = smin(dHorse, dPonytail, 0.022);

    // NEGATIVE-SPACE CARVE (a): Subtle concave "nose-to-eyes" bridge dish on TOP
    float dNoseDish = length((hp3 - vec3(-0.068, 0.228, 0.0)) * vec3(1.15, 1.05, 0.75)) - 0.032;
    dHorse = max(dHorse, -dNoseDish);

    // NEGATIVE-SPACE CARVE (b): Cleanly scooped diagonal mouth & under-jaw pocket
    float dMouthScoop = sdCapsule(hp3, vec3(-0.098, 0.082, 0.0), vec3(-0.016, 0.132, 0.0), 0.024);
    float dThroatCut  = length((hp3 - vec3(-0.092, 0.068, 0.0)) * vec3(1.05, 1.35, 0.72)) - 0.044;
    dHorse = max(dHorse, -smin(dMouthScoop, dThroatCut, 0.016));

    // NEGATIVE-SPACE CARVE (c): Crisp glowing hollow carved between inner neck & sweeping outer ponytail mane!
    float dManeHollow = sdCapsule(hp3, vec3(0.068, 0.132, 0.0), vec3(0.078, -0.028, 0.0), 0.029);
    dHorse = max(dHorse, -dManeHollow);

    if (fineDetail) {
      float crag = 0.022 * (fbm2(hp * 15.5 + vec3(1.7, -0.9, 0.4)) - 0.375)
                 + 0.012 * (noise3(hp * 34.0 - vec3(2.1, 1.4, -1.2)) - 0.5);
      dHorse += crag;
    }

    float dUnified = smin(dHorse, dMountain, 0.072);
    return vec2(dHorse, dUnified);
  }

  float horseheadDustSDF(vec3 p, float turbBig, float turbMid) {
    return horseheadForegroundSDF(p, turbBig, turbMid, false).y;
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
  vec4 samplePillarNebula(vec3 p, float diffVal, float t) {
    float r = length(p);
    if (r > 0.99) return vec4(0.0);
    vec3 emit = vec3(0.0);
    float absorb = 0.0;
    // Domain-warped organic 3D cloud envelope — completely eliminates spherical "snowglobe" clipping!
    float envWarp = (fbm2(p * 2.5 + vec3(1.3, -0.8, 1.9)) - 0.375) * 0.42;
    float sphereFade = smoothstep(0.90, 0.42, r + envWarp);

    // ------------------------------------------------------------------
    // MODE 0: HORSEHEAD NEBULA (Barnard 33 / IC 434 & NGC 2023)
    // Built directly on George's 8-Layer Terraced 3D Depth Blueprint (Layers 1 -> 8)
    // with directional UV shadow-marching toward Sigma Orionis & recessed NGC 2023 cave!
    // ------------------------------------------------------------------
    if (uMode == 0) {
      // Wide-field organic 3D volumetric cloud envelope (thick & sculpted in all 3 axes X/Y/Z — zero slab or circle!)
      float hhWarp = (fbm2(p * 2.1 + vec3(2.4, -1.3, 0.7)) - 0.375) * 0.44;
      float hhR = length(p * vec3(0.76, 0.94, 0.88)) + hhWarp;
      float hhEnv = smoothstep(0.92, 0.36, hhR);
      if (hhEnv < 0.002) return vec4(0.0);

      // Shared boiling interstellar turbulence
      float turbBig = fbm2(p * 3.6 + vec3(0.0, t * 0.008, 0.4));
      float turbMid = fbm2(p * 8.4 - vec3(1.4, 2.1, 0.8));
      float turbFine = noise3(p * 22.0 + vec3(0.7, -1.8, 2.3));

      // --- LAYER 1 & 1.5: Continuous 3D Sculpted Foreground Barnard 33 + Rolling Orion B Mountain Range ---
      vec2 fgComp = horseheadForegroundSDF(p, turbBig, turbMid, true);
      float dHorse = fgComp.x;
      float dMassif = fgComp.y;

      // Fast directional shadow-marching toward Sigma Orionis (strictly on thin outer rim surface abs(dMassif) < 0.042 — skips 95% of interior voxels!)
      float sigmaLight = 1.0;
      if (abs(dMassif) < 0.042) {
        vec3 lightDir = normalize(vec3(-0.10, 0.90, -0.42));
        float dLight1 = horseheadDustSDF(p + lightDir * 0.048, turbBig, turbMid);
        sigmaLight = exp(-smoothstep(0.024, -0.024, dLight1) * 4.2);
      }

      // Crisp silhouette on Barnard 33 + soft billowing cumulus surface on mountain flanks (kills oblique corduroy!)
      float horseBody = smoothstep(0.005, -0.011, dHorse) * hhEnv;
      float massifSoft = mix(0.026, 0.009, smoothstep(0.32, 0.08, length(p - vec3(0.05, 0.03, 0.28))));
      float massifBody = smoothstep(massifSoft, -massifSoft * 1.6, dMassif) * hhEnv;

      // Subtle translucent backlit ruby luminescence peeking through BOTH the scooped mouth/cheek pocket
      // AND the carved ponytail-mane hollow on the right side of the neck (matching Image 1 close-up!)
      vec3 hp = p - vec3(0.05, 0.03, 0.28);
      vec3 cheekPos = hp - vec3(-0.042, 0.118, 0.01);
      float cheekGlow = exp(-dot(cheekPos * vec3(24.0, 38.0, 16.0), cheekPos * vec3(24.0, 38.0, 16.0))) * (0.65 + 0.65 * turbFine);
      vec3 maneGapPos = hp - vec3(0.071, 0.058, 0.00);
      float maneGapGlow = exp(-dot(maneGapPos * vec3(32.0, 11.5, 14.0), maneGapPos * vec3(32.0, 11.5, 14.0))) * (0.55 + 0.65 * turbFine);

      // Nyquist-safe backlit rim strictly on the grazing BACK edge (hp.z <= 0) — ZERO stippled ripples on front face!
      float backEdgeMask = smoothstep(0.025, -0.045, hp.z);
      float horseRimMask = smoothstep(0.02, 0.18, hp.y) * sigmaLight * backEdgeMask;
      float microCrag = noise3(hp * 46.0 + vec3(1.1, -2.3, 0.7));
      float horseRim = exp(-pow(dHorse / 0.012, 2.0)) * horseRimMask * (0.65 + 0.70 * turbFine) * hhEnv;
      float silverLine = exp(-pow(dHorse / 0.0095, 2.0)) * horseRimMask * smoothstep(0.10, 0.24, hp.y) * (0.60 + 0.65 * microCrag) * hhEnv;
      float ridgeRim = exp(-pow(dMassif / 0.012, 2.0)) * sigmaLight * smoothstep(0.10, -0.10, p.x)
                     * (0.50 + 0.85 * microCrag) * hhEnv;

      // Delicate gossamer boiling UV photo-evaporation wisps streaming upward off Barnard 33's forehead crown!
      vec3 wispP = hp - vec3(-0.008, 0.255, 0.0);
      float evapWisp = 0.0;
      if (abs(wispP.x) < 0.14 && wispP.y > -0.02 && wispP.y < 0.18 && abs(wispP.z) < 0.12) {
        float streak = ridged3(vec3(wispP.x * 34.0 + wispP.y * 5.0, wispP.y * 9.0 - t * 0.08, wispP.z * 16.0));
        evapWisp = exp(-pow(wispP.x / 0.068, 2.0)) * smoothstep(-0.01, 0.025, wispP.y) * smoothstep(0.16, 0.02, wispP.y)
                 * exp(-pow(wispP.z / 0.065, 2.0)) * pow(streak, 2.2) * 1.45;
      }

      // --- LAYER 2 & 3 (z ~ +0.14 & +0.04): Right-Side Shadowed Valley (2) & Mid-Dark Sloping Shelf (3) ---
      float yVal2 = 0.03 - 0.56 * max(0.0, p.x - 0.09) + 0.075 * (turbBig - 0.375);
      float valley2 = smoothstep(0.06, 0.16, p.x) * smoothstep(0.62, 0.18, p.x)
                    * smoothstep(yVal2 + 0.03, yVal2 - 0.08, p.y)
                    * exp(-pow((p.z - 0.13) / 0.13, 2.0)) * hhEnv;

      float ySlope3 = -0.01 - 0.38 * max(0.0, p.x - 0.12) + 0.085 * (turbBig - 0.375) + 0.042 * (turbMid - 0.375);
      float slope3 = smoothstep(0.08, 0.24, p.x) * smoothstep(0.92, 0.58, p.x)
                   * smoothstep(ySlope3 + 0.03, ySlope3 - 0.10, p.y)
                   * exp(-pow((p.z - 0.04) / 0.14, 2.0)) * hhEnv;

      // --- LAYER 4 (z ~ -0.04): Wide Right-Hand "Cauliflower Lace" Billowing Crimson Cumulus Cloud Bank! ---
      float bankCenterY = 0.03 + 0.032 * sin(p.x * 8.5 - 0.4) + 0.072 * (turbBig - 0.375) + 0.040 * (turbMid - 0.375);
      float bankBand = exp(-pow((p.y - bankCenterY) / (0.090 + 0.035 * turbMid), 2.0))
                     * smoothstep(0.06, 0.20, p.x) * smoothstep(0.94, 0.62, p.x)
                     * exp(-pow((p.z + 0.04) / 0.12, 2.0)) * hhEnv;
      float bank4Emit = 0.0, bank4DarkPockets = 0.0, bank4Lace = 0.0;
      if (bankBand > 0.015) {
        float bankBillow = ridged3(vec3(p.x * 13.5, p.y * 16.5, p.z * 9.0) + vec3(0.0, turbBig * 1.6, 0.0));
        float cauliFine = noise3(vec3(p.x * 36.0, p.y * 42.0, p.z * 18.0));
        float crest = pow(clamp(bankBillow, 0.0, 1.0), 1.9);
        bank4Emit = bankBand * (0.22 + 1.75 * crest) * (0.65 + 0.70 * cauliFine);
        bank4Lace = bankBand * smoothstep(0.54, 0.90, bankBillow * (0.70 + 0.55 * cauliFine));
        bank4DarkPockets = bankBand * smoothstep(0.36, 0.74, turbMid * 0.72 + (1.0 - cauliFine) * 0.42) * (1.0 - crest * 0.82);
      }

      // --- LAYER 5B (z ~ -0.14): Eastern Recessed Bright Crimson Pocket behind Layer 4 ---
      float eastPocketY = 0.01 - 0.03 * p.x + 0.055 * (turbMid - 0.375);
      float eastPocket5 = exp(-pow((p.y - eastPocketY) / 0.11, 2.0))
                        * smoothstep(0.22, 0.40, p.x) * smoothstep(0.95, 0.64, p.x)
                        * exp(-pow((p.z + 0.14) / 0.11, 2.0)) * (0.55 + 0.85 * turbFine) * hhEnv;

      // --- LAYER 6 (z ~ -0.22): Blazing Upper-Left Electric Ruby-Crimson Ionization Terrace! ---
      float yTier6Bot = 0.04 - 0.33 * p.x + 0.075 * (turbBig - 0.375);
      float yTier6Top = 0.19 - 0.27 * p.x + 0.055 * sin(p.x * 6.5) + 0.050 * (turbMid - 0.375);
      float tier6Mask = smoothstep(yTier6Bot - 0.02, yTier6Bot + 0.04, p.y)
                      * smoothstep(yTier6Top + 0.05, yTier6Top - 0.03, p.y)
                      * smoothstep(0.28, -0.06, p.x)
                      * exp(-pow((p.z + 0.22) / 0.11, 2.0)) * hhEnv;
      // Intense ruby luminescence right behind Barnard 33's head & snout at Layer 6!
      vec3 lumCore = p - vec3(-0.02, 0.18, -0.22);
      float backLum6 = exp(-dot(lumCore * vec3(2.6, 3.2, 4.4), lumCore * vec3(2.6, 3.2, 4.4)))
                     * smoothstep(yTier6Bot - 0.03, yTier6Bot + 0.04, p.y) * hhEnv;

      // --- LAYER 7 (z ~ -0.32): Mid-Upper Ruby-Crimson Terrace + Crisp Diagonal Shock Filament! ---
      float yShock7 = 0.32 - 0.36 * p.x + 0.052 * sin(p.x * 8.5) + 0.045 * (turbMid - 0.375);
      float tier7Mask = smoothstep(yTier6Top - 0.03, yTier6Top + 0.05, p.y)
                      * smoothstep(yShock7 + 0.04, yShock7 - 0.03, p.y)
                      * smoothstep(0.22, -0.18, p.x)
                      * exp(-pow((p.z + 0.32) / 0.12, 2.0)) * hhEnv;
      float shockCrest7 = exp(-pow((p.y - yShock7) / 0.013, 2.0))
                        * smoothstep(0.14, -0.32, p.x)
                        * exp(-pow((p.z + 0.30) / 0.11, 2.0)) * (0.55 + 0.90 * turbFine) * hhEnv;

      // --- LAYER 8 (z ~ -0.34 -> +0.08): Deep 3D Volumetric IC 434 Ionized Nebula Complex! ---
      // Thick 3D billowing gas volume bridging continuously from the back of the Orion B mountain out across
      // all 360° angles (kills the hollow gap & smooth pink pillow on side/back orbits!)
      float yBase8 = -0.01 - 0.22 * p.x + 0.075 * (turbBig - 0.375);
      float above8 = smoothstep(yBase8 - 0.12, yBase8 + 0.10, p.y);
      float z8Env = exp(-pow((p.z + 0.26) / 0.34, 2.0));
      float heightFade8 = exp(-max(0.0, p.y - yBase8) * 1.65) * 0.78 + 0.22 * exp(-max(0.0, p.y - yBase8) * 0.52);
      float stria8 = 0.5, curtain8 = 0.0, side3DFilaments = 0.0, rearDarkVeils = 0.0;
      if (above8 * z8Env > 0.015) {
        vec3 combPos = vec3(
          p.x * 24.0 + p.y * 3.2 + (turbBig - 0.375) * 2.4,
          p.y * 2.1 + (turbMid - 0.375) * 0.5,
          p.z * 7.5 + (turbBig - 0.375) * 2.2
        );
        float rawStria = ridged3(combPos);
        stria8 = 0.24 + 0.92 * pow(rawStria, 1.45);
        float fineStria8 = 0.48 + 0.52 * noise3(vec3(p.x * 46.0 + p.y * 6.0, p.y * 3.8, p.z * 9.5));
        // Fast zero-extra-noise 3D isotropic nebular cloud lace & sculpted side/rear filaments (60 fps from all 360°!)
        float lace3D = clamp(1.0 - abs(turbMid * 2.4 - 0.9), 0.0, 1.0) * (0.55 + 0.65 * rawStria);
        curtain8 = above8 * heightFade8 * z8Env * stria8 * fineStria8 * (0.48 + 0.92 * lace3D) * (0.64 + 0.80 * turbBig) * hhEnv;
        // Luminous 3D wispy ionization tendrils bridging the front-to-back nebula body!
        float bridgeZ = exp(-pow((p.z + 0.08) / 0.30, 2.0));
        side3DFilaments = above8 * bridgeZ * pow(lace3D, 2.0) * (0.55 + 0.75 * turbMid) * hhEnv;
        // Sculpted dark burgundy dust fingers wrapping across the rear/side flanks of IC 434 (kills smooth back pillow!)
        float rearSideMask = smoothstep(-0.08, -0.45, p.z);
        rearDarkVeils = rearSideMask * smoothstep(0.42, 0.78, turbMid * 0.65 + (1.0 - lace3D) * 0.55) * above8 * hhEnv;
      }

      // Continuous 3D deep-crimson molecular cloud body filling the interior belly behind the foreground ridge
      float lowerMassGlow = smoothstep(0.05, -0.34, p.y)
                          * exp(-pow((p.x - 0.00) / 0.56, 2.0))
                          * exp(-pow((p.z + 0.08) / 0.32, 2.0))
                          * (0.42 + 0.75 * turbMid) * hhEnv;

      // --- NGC 2023 TRUE 3D SPHERICAL-LACY CAVERN (Full 3D green dust cocoon open in +Z around HD 37903!) ---
      vec3 ngcCenter = vec3(-0.46, -0.30, 0.05);
      vec3 ngcP = p - ngcCenter;
      float nr2D = length(ngcP.xy);
      float nr3D = length(ngcP * vec3(1.0, 1.0, 1.08));
      float ngcGreenShell2 = 0.0, ngcBlueCave5 = 0.0, ngcStarCore5 = 0.0, ngcDustRim2 = 0.0;
      if (nr3D < 0.30) {
        float angN = atan(ngcP.y, ngcP.x);
        float fingers = 0.042 * sin(angN * 5.0 - 0.4) * smoothstep(-0.3, 0.7, cos(angN + 0.4))
                      + 0.032 * (turbMid - 0.375);
        float rN3 = nr3D - fingers;
        // Front-facing aperture opens along +Z so from the front you look right into the sapphire core,
        // while from the 90° side & 180° rear it reads as a true 3D ruffled emerald-green dust cocoon!
        float frontAperture = smoothstep(0.044, 0.098, nr2D - fingers * 0.5 + 0.016 * (turbFine - 0.5))
                            * smoothstep(-0.02, 0.09, ngcP.z)
                            + (1.0 - smoothstep(-0.02, 0.09, ngcP.z)) * smoothstep(0.065, 0.125, rN3);
        float shellOuter = smoothstep(0.24, 0.09, rN3);
        float nLace = ridged3(ngcP * 16.5 + vec3(turbBig, -turbMid, 0.5));
        ngcGreenShell2 = clamp(frontAperture, 0.0, 1.0) * shellOuter * (0.46 + 1.32 * nLace) * hhEnv;
        ngcDustRim2 = smoothstep(0.44, 0.74, turbMid) * clamp(frontAperture, 0.0, 1.0) * shellOuter;

        // Recessed vivid sapphire-cyan cavity glowing inside the 3D green cocoon (offset slightly back to z ~ -0.02)!
        vec3 pCave = p - vec3(-0.46, -0.30, -0.01);
        float rCave = length(pCave * vec3(1.0, 1.0, 1.12));
        ngcStarCore5 = exp(-rCave * rCave * 600.0) * 2.40 + exp(-rCave * rCave * 220.0) * (0.70 + 0.45 * nLace);
        ngcBlueCave5 = exp(-rCave * rCave * 125.0) * (0.60 + 1.25 * nLace) * hhEnv;
      }

      // HIGH-SATURATION PURE RUBY-CRIMSON H-ALPHA PALETTE (zero pastel lavender-pink!)
      // Paired with luminance-preserving tone mapping in main() so deep crimson stays ELECTRIC RED!
      vec3 colLayer8Deep  = vec3(0.24, 0.004, 0.026);
      vec3 colLayer8Mid   = vec3(0.84, 0.014, 0.072);
      vec3 colLayer7Ruby  = vec3(0.96, 0.026, 0.105);
      vec3 colLayer6Fire  = vec3(1.00, 0.048, 0.145);
      vec3 colLayer4Rose  = vec3(1.00, 0.095, 0.195);
      vec3 colLayer5East  = vec3(0.86, 0.028, 0.105);
      vec3 colHotCrest    = vec3(1.00, 0.180, 0.240);
      vec3 colGoldRim     = vec3(1.00, 0.360, 0.220);
      vec3 colLayer3Burg  = vec3(0.24, 0.008, 0.020);
      vec3 colLayer2Shd   = vec3(0.14, 0.005, 0.012);
      vec3 colLayer1Core  = vec3(0.05, 0.002, 0.005);
      vec3 colNgcOlive2   = vec3(0.10, 0.460, 0.160);
      vec3 colNgcMoss2    = vec3(0.22, 0.660, 0.250);
      vec3 colNgcSapph5   = vec3(0.08, 0.680, 1.000);
      vec3 colNgcWhite5   = vec3(0.86, 0.970, 1.000);

      // Slow-burning dark crimson subsurface warmth sculpted into CASCADING CUMULUS billows (ZERO flat glowing ruby,
      // ZERO embossed chest oval, and deep dark shadow contrast around NGC 2023 so the green/blue cave pops!):
      float ngcHole = 1.0 - 0.96 * exp(-nr2D * nr2D * 82.0);
      float ngcShadowKeep = smoothstep(0.16, 0.44, nr2D);
      float ridgeProx = exp(-max(0.0, -dMassif) * 4.2);
      float neckEmber = exp(-pow((p.x - 0.05) / 0.30, 2.0)) * exp(-pow((p.y + 0.14) / 0.28, 2.0));
      // Cascading cumulus billowing texture (deep charcoal troughs + slow-burning dark-crimson shoulders)
      float cumuBillow = smoothstep(0.20, 0.78, turbBig * 0.65 + turbMid * 0.55);
      float cumuPuff = pow(cumuBillow, 1.85) * (0.45 + 0.85 * turbFine);
      // Keep Barnard 33's head & far bottom-left deep velvet dark; let slow-burning ember kiss the cumulus folds
      float headDarkMask = smoothstep(-0.02, 0.16, hp.y) * horseBody;
      float leftDarkFade = smoothstep(-0.82, -0.22, p.x);
      float emberMask = (0.14 + 0.62 * ridgeProx + 0.48 * neckEmber) * cumuPuff * ngcShadowKeep * (0.28 + 0.72 * leftDarkFade);
      vec3 emberCol = mix(
        vec3(0.22, 0.008, 0.018),  // deep slow-burning dark garnet
        vec3(0.42, 0.018, 0.036),  // subtle smoldering crimson along upper cumulus crests & neck base
        clamp(ridgeProx * 0.75 + neckEmber * 0.40, 0.0, 1.0)
      );
      // Single unified foreground cumulus emission (uses dMassif ONLY — zero embossed inner chest oval!)
      vec3 massifInnerWarmth = emberCol * massifBody * emberMask * (1.0 - 0.86 * headDarkMask) * 1.45;

      emit += mix(colLayer8Deep, colLayer8Mid, clamp(heightFade8 * 1.18 * stria8, 0.0, 1.0)) * curtain8 * 1.85;
      emit += colLayer7Ruby * (tier7Mask * (0.78 + 0.78 * turbMid) * 1.55 + side3DFilaments * 1.25) + colHotCrest * shockCrest7 * 1.75;
      emit += colLayer6Fire * (tier6Mask * (0.95 + 0.90 * microCrag) * 2.35 + backLum6 * 2.55);
      emit += colLayer5East * eastPocket5 * 1.45 + colLayer4Rose * bank4Emit * 1.95 + colHotCrest * bank4Lace * 1.65;
      emit += colLayer3Burg * (lowerMassGlow * 0.85 + slope3 * 0.85)
            + vec3(0.16, 0.008, 0.016) * valley2 * 0.85
            + massifInnerWarmth;
      emit += colHotCrest * (ridgeRim * 1.45 + cheekGlow * 1.75 + evapWisp * 1.45)
            + colLayer6Fire * maneGapGlow * 1.35
            + mix(colHotCrest, colGoldRim, 0.45) * horseRim * 1.85
            + vec3(1.00, 0.56, 0.36) * silverLine * 1.65;
      emit += mix(colNgcOlive2, colNgcMoss2, turbFine) * ngcGreenShell2 * 2.85
            + colNgcSapph5 * ngcBlueCave5 * 3.55
            + colNgcWhite5 * ngcStarCore5 * 2.00;

      // Unified cascading-cumulus dark dust opacity + sculpted rear dust veils (360° volumetric nebula!)
      float bankWisp = smoothstep(0.14, 0.72, turbBig * 0.65 + turbMid * 0.55);
      absorb = massifBody * (15.0 * bankWisp + 14.0 * cumuBillow + 18.0 * headDarkMask) * ngcHole
             + valley2 * (9.5 * bankWisp + 4.0)
             + slope3 * (6.0 * bankWisp + 3.0)
             + bank4DarkPockets * 10.5
             + rearDarkVeils * 7.5
             + ngcDustRim2 * 8.0;
    }

    // ------------------------------------------------------------------
    // MODE 1: TRIFID NEBULA (M20 · NGC 6514)
    // 3-lobed crimson H II globe trisected by Barnard 85 dust lanes + blue reflection nebula
    // ------------------------------------------------------------------
    else if (uMode == 1) {
      float turb = fbm(p * 4.4 + vec3(t * 0.02, 0.0, 0.0));
      float wisps = ridged(p * 7.0 - vec3(1.2, 2.0, 0.5));

      // Crimson emission nebula centered lower-right (z ~ -0.06)
      vec3 ep = p - vec3(0.10, -0.10, -0.06);
      float er = length(ep);
      float emCloud = exp(-er * er * 6.2) * (0.50 + 0.98 * turb) * sphereFade;
      float emCore = exp(-er * er * 24.0) * (0.65 + 0.65 * wisps);

      // Iconic 3-way converging Barnard 85 dark dust lanes with gnarled organic cloud wisps!
      vec2 warp2 = 0.095 * vec2(fbm(p * 7.2) - 0.5, fbm(p * 7.2 + 4.2) - 0.5)
                 + 0.032 * vec2(ridged(p * 14.0) - 0.5, ridged(p * 14.0 + 2.7) - 0.5);
      vec2 e2 = (p.xy - vec2(0.10, -0.10)) + warp2;
      float wLane = 0.022 + 0.016 * turb;
      float lane1 = exp(-pow(abs(dot(e2, normalize(vec2(0.86, 0.50)))) / wLane, 2.0)) * smoothstep(-0.04, 0.06, dot(e2, normalize(vec2(-0.50, 0.86))));
      float lane2 = exp(-pow(abs(dot(e2, normalize(vec2(-0.88, 0.47)))) / wLane, 2.0)) * smoothstep(-0.04, 0.06, dot(e2, normalize(vec2(-0.47, -0.88))));
      float lane3 = exp(-pow(abs(dot(e2, normalize(vec2(0.12, -0.99)))) / wLane, 2.0)) * smoothstep(-0.04, 0.06, dot(e2, normalize(vec2(0.99, 0.12))));
      float hub = exp(-length(e2) * length(e2) * 210.0);
      float lanes = clamp((lane1 + lane2 + lane3 + hub * 0.85) * (0.55 + 0.85 * fbm(p * 11.0)), 0.0, 1.0)
                  * exp(-pow((p.z - 0.16) / 0.18, 2.0))
                  * smoothstep(0.56, 0.22, length(e2));

      // Powder-blue reflection nebula lobe perched at upper-left (NGC 6514-R)
      vec3 rp = p - vec3(-0.24, 0.28, -0.02);
      float rr = length(rp * vec3(0.95, 1.12, 1.05));
      float refCloud = exp(-rr * rr * 6.5) * (0.58 + 1.15 * wisps) * sphereFade;
      float refCore = exp(-rr * rr * 26.0) * (0.65 + 0.65 * turb);

      vec3 colCrimson = vec3(1.00, 0.10, 0.34);
      vec3 colPinkCore = vec3(1.00, 0.60, 0.72);
      vec3 colRefBlue = vec3(0.28, 0.56, 1.00);
      vec3 colRefLight = vec3(0.80, 0.90, 1.00);

      emit += mix(colCrimson, colPinkCore, emCore * 0.58) * (emCloud * 1.85 + emCore * 1.15);
      emit += mix(colRefBlue, colRefLight, refCore * 0.58) * (refCloud * 1.75 + refCore * 1.05);

      absorb = lanes * 19.0 + smoothstep(0.66, 0.90, turb) * 0.75;
    }

    // ------------------------------------------------------------------
    // MODE 2: CONE & FOX FUR NEBULA (NGC 2264)
    // Sharp silhouetted Cone dust pillar + glowing red Hα sea + blue Fox Fur haze
    // ------------------------------------------------------------------
    else if (uMode == 2) {
      float turb = fbm(p * 4.2 + vec3(0.0, t * 0.02, 0.0));
      float wisps = ridged(p * 6.8 + vec3(1.5, -1.2, 0.8));

      float diag = exp(-pow((p.x * 0.52 + p.y * 0.34) / 0.54, 2.0)) * exp(-pow((p.z + 0.10) / 0.38, 2.0));
      float haSea = diag * (0.48 + 1.08 * turb) * sphereFade;

      // Razor-sharp dark Cone Nebula pillar in FOREGROUND (z = +0.16) pointing up-left from bottom-right!
      vec3 tip = vec3(0.14, -0.10, 0.16);
      vec3 axis = normalize(vec3(0.38, -0.92, 0.0));
      float s = dot(p - tip, axis);
      vec3 perp = (p - tip) - s * axis;
      float dPerp = length(perp);
      float coneRad = 0.016 + 0.22 * clamp(s, 0.0, 0.85) + 0.048 * (fbm(p * 9.5) - 0.5) + 0.022 * (ridged(p * 17.0) - 0.5);
      float inCone = smoothstep(coneRad + 0.032, coneRad - 0.024, dPerp) * smoothstep(-0.03, 0.03, s) * smoothstep(0.86, 0.52, s);
      float coneRim = exp(-pow((dPerp - coneRad) / 0.030, 2.0)) * smoothstep(-0.04, 0.02, s) * smoothstep(0.60, 0.04, s)
                    + exp(-pow(length(p - tip) / 0.056, 2.0)) * 1.45;

      float dustRift = exp(-pow((p.x - 0.36 + 0.25 * p.y + 0.11 * (turb - 0.5)) / 0.11, 2.0))
                     * smoothstep(-0.2, 0.55, p.y) * exp(-pow((p.z - 0.12) / 0.22, 2.0)) * sphereFade;

      vec3 fp = p - vec3(-0.26, 0.36, 0.04);
      float fr = length(fp);
      float foxFur = exp(-fr * fr * 10.0) * (0.58 + 1.15 * wisps) * sphereFade;

      vec3 colRed = vec3(0.98, 0.09, 0.16);
      vec3 colScarlet = vec3(1.00, 0.36, 0.34);
      vec3 colFox = vec3(0.52, 0.66, 1.00);
      vec3 colFoxCore = vec3(0.90, 0.94, 1.00);

      emit += mix(colRed, colScarlet, wisps * 0.48) * haSea * 1.72;
      emit += vec3(1.00, 0.58, 0.52) * coneRim * 1.65;
      emit += mix(colFox, colFoxCore, exp(-fr * fr * 26.0)) * foxFur * 1.78;

      absorb = inCone * 21.0 + dustRift * 5.2;
    }

    // ------------------------------------------------------------------
    // MODE 3: GABRIELA MISTRAL NEBULA / COSMIC CLIFFS (NGC 3324 · CARINA)
    // Golden-orange curving ionization wall (human profile) + blue [O III] cavern + Bok globules
    // ------------------------------------------------------------------
    else {
      float turb = fbm(p * 4.2 + vec3(0.0, t * 0.02, 0.0));
      float detail = fbm(p * 8.6 - vec3(1.1, 2.3, 0.4));
      float wisps = ridged(p * 6.2);

      float y = p.y;
      float xWall = -0.16
                  + 0.36 * smoothstep(0.16, 0.68, y)
                  - 0.14 * exp(-pow((y - 0.18) / 0.14, 2.0))
                  + 0.10 * exp(-pow((y - 0.02) / 0.11, 2.0))
                  - 0.14 * smoothstep(-0.15, -0.68, y)
                  + 0.17 * (turb - 0.5)
                  + 0.085 * (detail - 0.5)
                  + 0.045 * (wisps - 0.5);

      float dx = p.x - xWall;
      float depthEnv = exp(-pow(p.z / 0.42, 2.0)) * sphereFade;

      // Luminous sky-blue [O III] ionized cavern on the right (dx > 0)
      float blueCav = smoothstep(-0.04, 0.16, dx) * exp(-pow((dx - 0.28) / 0.38, 2.0))
                    * exp(-pow((y - 0.02) / 0.56, 2.0)) * (0.55 + 0.92 * turb) * depthEnv;
      // Blazing golden-orange S II / Hα billowing ionization cliff-wall hugging dx ~ 0!
      float cliffFront = exp(-pow((dx + 0.02) / (0.068 + 0.045 * detail), 2.0)) * exp(-pow(y / 0.66, 2.0)) * (0.62 + 1.25 * wisps) * depthEnv;
      float dustSlope = smoothstep(0.03, -0.16, dx) * exp(-pow((dx + 0.24) / 0.30, 2.0))
                      * exp(-pow(y / 0.70, 2.0)) * (0.48 + 0.98 * turb) * depthEnv;

      // Crisp dark silhouetted Bok globules with wispy edges in foreground of the blue cavern!
      float gw = 0.028 * (detail - 0.5);
      float glob1 = exp(-pow((length(p - vec3(0.06, -0.02, 0.14)) + gw) / 0.052, 2.0));
      float glob2 = exp(-pow((length(p - vec3(0.18, 0.22, 0.14)) + gw) / 0.038, 2.0));
      float glob3 = exp(-pow((length(p - vec3(-0.02, -0.22, 0.14)) + gw) / 0.048, 2.0));
      float globules = clamp((glob1 + glob2 + glob3) * (0.65 + 0.75 * detail), 0.0, 1.0);

      float darkLeft = smoothstep(-0.06, -0.32, dx) * depthEnv * (0.55 + 0.85 * turb);

      vec3 colO3 = vec3(0.12, 0.68, 1.00);
      vec3 colO3Bright = vec3(0.68, 0.92, 1.00);
      vec3 colGold = vec3(1.00, 0.50, 0.05);
      vec3 colAmber = vec3(0.82, 0.26, 0.05);

      emit += mix(colO3, colO3Bright, exp(-dx * dx * 8.0) * 0.52) * blueCav * 1.62;
      emit += colGold * cliffFront * 2.05;
      emit += colAmber * dustSlope * 1.05;

      absorb = globules * 15.0 + darkLeft * 4.2;
    }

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
        vec4 s = samplePillarNebula(p, diffVal, uTime);
        // Scale true dark molecular dust pillars (Horsehead, Barnard 85, Cone, Carina Bok globules)
        // with real observatory spectral physics across all 6 bands!
        float dustCoreMask = smoothstep(2.5, 16.0, s.a);
        float densePillarCore = smoothstep(14.0, 42.0, s.a);
        float hotMask = clamp(max(s.r, max(s.g, s.b)) * 0.28, 0.0, 1.0);
        vec4 sSpec = applySixBandNebulaPhysics(s, uWavelength, hotMask);

        float rW = clamp((-uWavelength - 1.35) / 0.65, 0.0, 1.0);
        float mW = exp(-pow((uWavelength + 1.35) / 0.42, 2.0));
        float nW = exp(-pow((uWavelength + 0.70) / 0.42, 2.0));
        float uW = exp(-pow((uWavelength - 1.00) / 0.52, 2.0));
        float xW = clamp((uWavelength - 1.15) / 0.85, 0.0, 1.0);

        if (uMode == 0 && abs(uWavelength) > 0.015) {
          // Dedicated Horsehead (Barnard 33 / IC 434 / NGC 2023) 6-band astrophysical radiative transfer:
          // - JWST NIRCam (-0.70, Apr 2024): opaque dark horsehead turns translucent ghostly icy-blue/coppery,
          //   blazing cyan-white PDR top crest & unveiling hidden ruby protostars inside the pillar!
          // - JWST MIRI (-1.35, Apr 2024): H-alpha vanishes; lacy filamentous blue-grey & rust-amber PAH dust glows!
          // - ALMA Radio (-2.00, Pound 2003): ONLY dense frigid 15 K CO molecular cores inside B33 & ridge wall glow!
          // - GALEX UV (+1.00): blazing electric-violet UV photo-evaporation crest & NGC 2023 B-star reflection!
          // - Chandra X-Ray (+2.00): cold gas vanishes; crisp keV magnetic flaring protostars punch straight through dust!
          float wispTex = fbm2(p * 11.0 + vec3(0.4, -0.8, 1.2));
          float ridgeCrestMask = smoothstep(0.10, 0.65, hotMask) * smoothstep(0.5, 12.0, s.a);
          // 1. JWST NIRCam: icy-blue backlit PDR crest + translucent copper-amber swirling dust
          //    (crisp embedded ruby protostars are rendered by the 3D pinpoint starfield — zero volumetric noise blobs!)
          if (nW > 0.02) {
            vec3 nirPdr = vec3(0.58, 0.84, 1.00) * (ridgeCrestMask * 2.25 + hotMask * 0.55)
                        + vec3(0.95, 0.44, 0.18) * dustCoreMask * (0.45 + 0.95 * wispTex) * 1.15;
            sSpec.rgb = mix(sSpec.rgb, nirPdr, nW * 0.88);
            sSpec.a *= mix(1.0, 0.24, nW);
          }
          // 2. JWST MIRI: lacy skeletal PAH filaments (blue-grey outer dust + warm terracotta PDR & NGC 2023!)
          if (mW > 0.02) {
            float pahLace = ridged3(p * 9.5 + vec3(1.2, -0.5, 0.8));
            vec3 miriCol = mix(vec3(0.28, 0.58, 0.82), vec3(0.96, 0.44, 0.18), clamp(hotMask * 0.85 + densePillarCore * 0.45, 0.0, 1.0))
                         * dustCoreMask * (0.35 + 1.35 * pahLace * pahLace) * 2.45;
            sSpec.rgb = mix(sSpec.rgb, miriCol, mW * 0.92);
          }
          // 3. ALMA Radio CO: cold optical curtain disappears completely; sharp 15 K CO molecular pillar & knots blaze!
          if (rW > 0.02) {
            float coClump = 0.40 + 1.15 * wispTex;
            vec3 coCol = mix(vec3(0.42, 0.10, 0.72), vec3(1.00, 0.76, 0.22), clamp(densePillarCore * 0.85 + wispTex * 0.35, 0.0, 1.0))
                       * (dustCoreMask * 1.25 + densePillarCore * 2.65) * coClump;
            sSpec.rgb = mix(sSpec.rgb, coCol, rW * 0.96);
          }
          // 4. GALEX UV: crisp blue-violet Sigma Orionis photo-evaporation rim & hot HD 37903 reflection cavity
          if (uW > 0.02) {
            sSpec.rgb += vec3(0.42, 0.64, 1.35) * (ridgeCrestMask * 2.10 + hotMask * 0.45) * uW;
          }
          // 5. Chandra X-Ray: cold gas & dust vanish completely, leaving ONLY a whisper-faint indigo silhouette
          //    spatial anchor on Barnard 33 while crisp pinpoint keV protostars in PILLAR_STAR_FRAG blaze cleanly!
          if (xW > 0.02) {
            vec3 xrayCol = vec3(0.08, 0.16, 0.42) * (densePillarCore * 0.34 + ridgeCrestMask * 0.28);
            sSpec.rgb = mix(sSpec.rgb, xrayCol, xW * 0.96);
          }
        } else {
          // Modes 1-3 (Trifid, Cone, Carina): standard boosted PAH/CO/X-Ray response on dark pillars & globules
          sSpec.rgb += mix(vec3(0.42, 0.68, 0.86), vec3(0.98, 0.52, 0.24), hotMask) * dustCoreMask * mW * 2.85;
          sSpec.rgb += mix(vec3(0.46, 0.14, 0.68), vec3(1.00, 0.78, 0.26), dustCoreMask) * dustCoreMask * rW * 3.65;
          if (xW > 0.05) {
            float flareKnot = pow(clamp(fbm(p * 18.0), 0.0, 1.0), 6.5) * (0.25 + 1.45 * dustCoreMask);
            sSpec.rgb += vec3(0.10, 0.18, 0.46) * dustCoreMask * xW * 0.24
                       + vec3(0.42, 0.82, 1.00) * flareKnot * xW * 12.0;
          }
        }
        float sigmaT = sSpec.a + 0.16 * max(sSpec.r, max(sSpec.g, sSpec.b));
        acc += trans * sSpec.rgb * ds * 1.18;
        trans *= exp(-sigmaT * ds * 1.45);
        if (trans < 0.015) break;
      }
      t += dt;
    }

    // Luminance-preserving tone mapping so deep ruby-crimson H-alpha NEVER washes into faded pastel pink!
    float peak = max(acc.r, max(acc.g, acc.b));
    vec3 col = (peak > 1e-4)
      ? acc * ((peak / (1.0 + peak * 0.78)) / peak)
      : vec3(0.0);
    // Subtle contrast curve to keep dark silhouettes velvety and crimson luminescence vivid
    col = pow(clamp(col, 0.0, 1.0), vec3(1.08));
    float alpha = clamp((1.0 - trans) + max(col.r, max(col.g, col.b)) * 0.92, 0.0, 1.0) * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,_=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aSpike;
  attribute float aPhase;
  attribute float aProto;

  uniform float uTime;
  uniform float uDpr;
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vSpike;
  varying float vTwinkle;
  varying float vOpacity;
  varying float vProto;
  varying float vPhase;

  void main() {
    vColor = aColor;
    vSpike = aSpike;
    vProto = aProto;
    vPhase = aPhase;
    vOpacity = uOpacity;
    vTwinkle = 0.90 + 0.10 * sin(uTime * 1.4 + aPhase * 6.28318);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(24.0, -mvPos.z);
    gl_PointSize = clamp(aSize * (155.0 / dist) * uDpr, 1.15, 22.0);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`,Y=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform float uWavelength;

  varying vec3 vColor;
  varying float vSpike;
  varying float vTwinkle;
  varying float vOpacity;
  varying float vProto;
  varying float vPhase;

  void main() {
    #include <logdepthbuf_fragment>
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;

    float core = exp(-r2 * (vSpike > 0.5 ? 24.0 : 38.0));
    float halo = exp(-r2 * (vSpike > 0.5 ? 5.2 : 10.5)) * (vSpike > 0.5 ? 0.52 : 0.30);
    float spikes = 0.0;
    if (vSpike > 0.5) {
      float sx = exp(-abs(uv.y) * 26.0) * exp(-abs(uv.x) * 2.4);
      float sy = exp(-abs(uv.x) * 26.0) * exp(-abs(uv.y) * 2.4);
      spikes = (sx + sy) * 0.68 * vSpike;
    }

    float intensity = (core * 1.30 + halo + spikes) * vTwinkle;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.97), clamp(core * 0.65, 0.0, 0.78));

    float radioW = clamp((-uWavelength - 1.35) / 0.65, 0.0, 1.0);
    float miriW = exp(-pow((uWavelength + 1.35) / 0.42, 2.0));
    float nircamW = exp(-pow((uWavelength + 0.70) / 0.42, 2.0));
    float uvW = exp(-pow((uWavelength - 1.00) / 0.52, 2.0));
    float xrayW = clamp((uWavelength - 1.15) / 0.85, 0.0, 1.0);

    if (vProto > 0.5) {
      // Embedded young protostars hidden inside Barnard 33 & Orion B dust:
      // Invisible in Optical/UV/Radio -> unveil as crisp RUBY stars in JWST NIRCam ->
      // blaze as razor-sharp Red/Green/Blue keV Chandra X-Ray point sources punching straight through dust!
      float protoVis = nircamW * 1.15 + miriW * 0.35 + xrayW * 1.35;
      if (protoVis < 0.03) discard;
      vec3 kevCol = (vPhase < 0.33) ? vec3(1.00, 0.36, 0.22)
                  : (vPhase < 0.66) ? vec3(0.32, 0.98, 0.58)
                                    : vec3(0.38, 0.76, 1.00);
      vec3 nirCol = vec3(1.00, 0.28, 0.16);
      vec3 targetCol = mix(nirCol, kevCol, clamp(xrayW / max(0.01, protoVis), 0.0, 1.0));
      col = mix(targetCol, vec3(1.0, 0.98, 0.96), clamp(core * 0.68, 0.0, 0.80));
      intensity *= protoVis;
    } else if (abs(uWavelength) > 0.015) {
      // Regular stars dim in JWST MIRI & ALMA Radio, brighten in NIRCam/UV, and young B-stars flare in Chandra X-Ray!
      float vis = 1.0 - 0.84 * miriW - 0.94 * radioW - 0.55 * xrayW * (1.0 - vSpike);
      intensity *= max(0.04, vis + 0.25 * nircamW + 0.35 * uvW * vSpike + 0.45 * xrayW * vSpike);
      col = mix(col, vec3(1.00, 0.52, 0.28), clamp(nircamW * 0.48 + miriW * 0.65, 0.0, 0.75));
      col = mix(col, vec3(0.45, 0.82, 1.00), clamp(uvW * 0.45 + xrayW * 0.82, 0.0, 0.85));
    }

    float alpha = clamp(intensity, 0.0, 0.96) * vOpacity;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col * intensity, alpha);
  }
`;function Z(h,n){let u=7331+h*977>>>0;const o=()=>{u=u+1831565813>>>0;let e=Math.imul(u^u>>>15,1|u);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},w=[],f=[],b=[],i=[],c=[],d=[],t=(e,a,r,p,v,x,y,S,C=0)=>{w.push(e*n,a*n,r*n),f.push(p,v,x),b.push(y),i.push(S),c.push(o()),d.push(C)};if(h===0){t(-.46,-.3,-.02,.72,.92,1,14.5,1);const e=[[-.31,.14,.26,.94,.97,1,12.5,1],[.62,.04,.22,.96,.95,1,11.8,.95],[-.02,.46,.2,.88,.95,1,10.2,.92],[-.64,.1,.22,.9,.96,1,9.4,.88],[.32,-.14,.28,.98,.96,1,8.8,.84],[.36,.34,.18,1,.92,.82,8.2,.8],[-.45,.44,.16,1,.86,.74,7.8,.76],[-.36,-.44,.24,.94,.97,1,8.4,.82],[.56,-.32,.22,1,.92,.8,7.4,.72]];for(const a of e)t(a[0],a[1],a[2],a[3],a[4],a[5],a[6],a[7]);for(let a=0;a<72;a++){const r=a<24,p=r?.05+(o()-.5)*.24:-.58+o()*1.15,v=r?.04+(o()-.5)*.36:-.42+o()*.52,x=r?.28+(o()-.5)*.14:.16+(o()-.5)*.26,y=2.6+Math.pow(o(),2.2)*5;t(p,v,x,1,.35,.22,y,0,1)}}const k=h===0?220:140;for(let e=0;e<k;e++){const a=(o()*2-1)*.86,r=(o()*2-1)*.78,p=(o()*2-1)*.52;if(a*a+r*r+p*p>.86*.86||h===0&&Math.abs(a-.06)<.12&&r>-.18&&r<.24&&p<.16)continue;const[x,y,S]=z("spiralArm",o,1.25),C=o()<.06,P=C?5.2+o()*3.4:1.5+Math.pow(o(),3.2)*3;t(a,r,p,x,y,S,P,C?.65:0)}const s=new I;s.setAttribute("position",new g(w,3)),s.setAttribute("aColor",new g(f,3)),s.setAttribute("aSize",new g(b,1)),s.setAttribute("aSpike",new g(i,1)),s.setAttribute("aPhase",new g(c,1)),s.setAttribute("aProto",new g(d,1));const m=new R({vertexShader:_,fragmentShader:Y,uniforms:{uTime:{value:0},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)},uOpacity:{value:.96},uWavelength:{value:0}},transparent:!0,depthWrite:!1,blending:G}),l=new H(s,m);return l.renderOrder=2,l.frustumCulled=!1,{pts:l,geo:s,mat:m}}function $(h,n={}){const u=n.radius??68,o=n.mode??0,w=n.diffusionSize??256,f=D(h,{size:w,seed:503+o*41}),b=new W(u,48,32),i=new R({vertexShader:V,fragmentShader:U,uniforms:{uCamLocal:{value:new M},uQuality:L,uRadius:{value:u},uTime:{value:0},uLens:{value:n.initialLens??0},uOpacity:{value:n.opacity??.94},uCoherence:{value:.72},uLemState:{value:.5},uWavelength:{value:0},uMode:{value:o},uDiffTex:{value:f.texture}},transparent:!0,depthWrite:!1,side:T,blending:A}),c=new F(b,i);c.renderOrder=1,c.frustumCulled=!1;const d=new N;d.name="PillarNebula_Mode"+o,o===0&&c.position.set(-12.5,-23.5,0),d.add(c);const t=Z(o,u);t&&(t.mat.uniforms.uOpacity.value=n.opacity??.94,o===0&&t.pts.position.copy(c.position),d.add(t.pts));const k=new O,s=new M;let m=!0;return{object3D:d,get visible(){return m},set visible(l){m=!!l,d.visible=m},setLens(l){i.uniforms.uLens.value=Math.max(0,Math.min(1,l))},setOpacity(l){const e=Math.max(0,Math.min(1,l));i.uniforms.uOpacity.value=e,t&&(t.mat.uniforms.uOpacity.value=e)},tick(l,e={}){if(!m)return;const a=Math.min(.05,Math.max(.001,l||.016));i.uniforms.uTime.value+=a,t&&(t.mat.uniforms.uTime.value=i.uniforms.uTime.value);const r=e.coherence??.72,p=e.lemState??.5;i.uniforms.uCoherence.value=r,i.uniforms.uLemState.value=p;const v=E(r);f.step(1,v),i.uniforms.uDiffTex.value=f.texture,e.camera&&(c.updateWorldMatrix(!0,!1),k.copy(c.matrixWorld).invert(),s.copy(e.camera.position).applyMatrix4(k),i.uniforms.uCamLocal.value.copy(s))},dispose(){b.dispose(),i.dispose(),t&&(t.geo.dispose(),t.mat.dispose()),f.dispose()}}}export{$ as createPillarNebula};
