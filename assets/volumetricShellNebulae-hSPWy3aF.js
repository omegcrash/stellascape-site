import{S as g}from"./volumetricQuality-shLf-tXR.js";import{N as S}from"./spectralEngine-ChH0Mb_3.js";import{c as y,a as L}from"./gpuDiffusion-BOOnqkdW.js";import{e as R,c as M,N as E,R as k,V as v,M as D,G as O,r as z}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const C=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,T=`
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
  ${S}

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
      p = p * 2.05 + vec3(2.1, -1.7, 2.9);
      a *= 0.5;
    }
    return v;
  }

  float ridged(vec3 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) {
      float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
      v += a * n * n;
      p = p * 2.18 + vec3(1.7, 2.9, -2.3);
      a *= 0.48;
    }
    return v;
  }

  vec3 iptSpectrum(float t) {
    vec3 a = vec3(0.32, 0.30, 0.44);
    vec3 b = vec3(0.46, 0.44, 0.46);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.06, 0.34, 0.66);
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
  vec4 sampleShellNebula(vec3 p, float diffVal, float t) {
    float r = length(p);
    if (r > 0.99) return vec4(0.0);
    vec3 emit = vec3(0.0);
    float absorb = 0.0;

    // ------------------------------------------------------------------
    // MODE 0: DUMBBELL NEBULA (M27 · NGC 6853)
    // Cyan [O III] apple-core waist + blazing crimson Hα outer ear wings
    // ------------------------------------------------------------------
    #if SHELL_MODE == 0
    {
      float ca = 0.95, sa = 0.31;
      vec3 q = vec3(p.x * ca - p.y * sa, p.x * sa + p.y * ca, p.z);
      vec3 wp = q + 0.055 * vec3(fbm(q * 4.5) - 0.5, fbm(q * 4.5 + 3.1) - 0.5, 0.0);
      float turb = fbm(wp * 4.6 + vec3(0.0, 0.0, t * 0.03));
      float knots = ridged(wp * 8.5 - vec3(t * 0.02, 0.0, 0.0));
      float qr = length(wp * vec3(1.18, 0.96, 1.18));

      // Outer turquoise-cyan [O III] translucent dome (r ~ 0.52)
      float o3Dome = exp(-pow((qr - 0.44) / 0.14, 2.0)) * smoothstep(0.84, 0.50, qr) * (0.45 + 0.95 * turb);
      // Pinched equatorial "apple-core" bright inner waist (x-hourglass!)
      float ay = abs(wp.y);
      float ax = abs(wp.x);
      float coreShape = exp(-pow(ax / (0.19 + 0.34 * smoothstep(0.0, 0.45, ay)), 2.0))
                      * exp(-pow(ay / 0.44, 2.0)) * exp(-pow(wp.z / 0.38, 2.0));
      float coreTex = coreShape * (0.40 + 0.95 * knots);

      // Fiery crimson-red Hα / [N II] outer ear wings hugging left & right flanks!
      float earBand = exp(-pow((abs(wp.x) - 0.41) / 0.095, 2.0)) * exp(-pow(ay / 0.30, 2.0)) * exp(-pow(wp.z / 0.36, 2.0));
      float rimRing = exp(-pow((qr - 0.53) / 0.055, 2.0)) * smoothstep(0.18, 0.44, abs(wp.x));
      float hAlpha = (earBand * (0.65 + 1.25 * knots) + rimRing * (0.45 + 0.95 * turb));

      vec3 colO3 = vec3(0.04, 0.72, 0.98);
      vec3 colCore = vec3(0.68, 0.94, 1.00);
      vec3 colHa = vec3(1.00, 0.14, 0.22);

      emit += colO3 * o3Dome * 0.85;
      emit += colCore * coreTex * 0.82;
      emit += colHa * hAlpha * 1.45;
      absorb = smoothstep(0.60, 0.88, turb) * coreShape * 1.25;
    }
    #elif SHELL_MODE == 1
    {
      vec3 sc = p - vec3(0.16, 0.16, 0.0);
      float sr = length(sc);
      float ang = atan(sc.y, sc.x); // sweeps brightly along left (pi) & bottom (-pi/2)
      float arcMask = smoothstep(-0.28, 0.42, -cos(ang + 0.58));
      float warp = 0.075 * (fbm(p * 3.6) - 0.5) + 0.035 * sin(ang * 6.0 + p.z * 4.0);
      float frontDist = abs(sr - (0.62 + warp));
      float sheet = exp(-pow(frontDist / 0.070, 2.0)) * arcMask * exp(-pow(p.z / 0.36, 2.0)) * smoothstep(0.95, 0.78, r);

      vec3 fp = vec3(ang * 5.0, p.z * 6.0, sr * 12.0) + vec3(0.0, t * 0.02, 0.0);
      float b1 = ridged(fp + fbm(p * 5.0) * 1.45);
      float b2 = ridged(fp * 2.15 - vec3(1.7, 0.8, 2.1));
      float lace = pow(clamp(b1 * 0.65 + b2 * 0.55, 0.0, 1.3), 2.2);

      float outerLead = smoothstep(0.58, 0.66, sr + warp * 0.5);
      float innerTrail = smoothstep(0.67, 0.55, sr + warp * 0.5);
      float faintLoop = exp(-pow((sr - 0.62) / 0.07, 2.0)) * (1.0 - arcMask) * exp(-pow(p.z / 0.34, 2.0)) * pow(b1, 2.5) * 0.24;

      vec3 colO3 = vec3(0.16, 0.86, 1.00);
      vec3 colHa = vec3(1.00, 0.18, 0.24);
      vec3 colHot = vec3(0.92, 0.96, 1.00);

      emit += colO3 * sheet * (0.45 + 1.65 * outerLead) * lace * 2.25;
      emit += colHa * sheet * (0.50 + 1.65 * innerTrail) * (0.40 + 1.25 * pow(b2, 1.8)) * 2.05;
      emit += colHot * sheet * pow(b1 * b2, 2.2) * 1.75;
      emit += mix(colO3, colHa, 0.45) * faintLoop * 1.1;
      absorb = 0.05 * sheet;
    }
    #elif SHELL_MODE == 2
    {
      float turb = fbm(p * 4.2 + vec3(t * 0.025, -t * 0.02, 0.0));
      float lace = ridged(p * 8.2 + fbm(p * 3.8) * 1.35);
      float sphereFade = smoothstep(0.95, 0.68, r);

      // Crisp translucent lacy WR 7 bubble (r ~ 0.26) — hollow center so filaments shine!
      float bR = length(p * vec3(1.02, 0.95, 1.08));
      float bubbleRim = exp(-pow((bR - 0.25 + 0.03 * (turb - 0.5)) / 0.042, 2.0));
      float bubbleVeins = smoothstep(0.05, 0.23, bR) * smoothstep(0.29, 0.14, bR) * pow(lace, 1.9);

      // Twin sweeping curved horned wings ("Thor's Helmet") arching up-right & up-left + lower skirt
      float wxR = max(0.0, p.x - 0.08);
      float wyR = 0.04 + 1.18 * pow(wxR, 1.24) + 0.05 * sin(p.x * 8.0);
      float dWingR = length(vec2(p.y - wyR, p.z * 1.55)) - (0.055 + 0.085 * wxR);
      float wingR = exp(-pow(max(0.0, dWingR) / 0.095, 2.0)) * smoothstep(0.06, 0.22, p.x) * sphereFade;

      float wxL = max(0.0, -p.x - 0.08);
      float wyL = 0.02 + 0.72 * pow(wxL, 1.15) + 0.04 * cos(p.x * 7.0);
      float dWingL = length(vec2(p.y - wyL, p.z * 1.55)) - (0.055 + 0.090 * wxL);
      float wingL = exp(-pow(max(0.0, dWingL) / 0.095, 2.0)) * smoothstep(0.06, 0.22, -p.x) * sphereFade;

      float dSkirt = length(vec2(p.x + 0.08 + 0.36 * (p.y + 0.22), p.z * 1.55));
      float skirt = exp(-pow(dSkirt / 0.14, 2.0)) * smoothstep(-0.16, -0.34, p.y) * sphereFade;

      float wings = (wingR * 1.15 + wingL * 1.0 + skirt * 0.65) * (0.40 + 1.10 * turb);
      float rimMagenta = (exp(-pow(dWingR / 0.036, 2.0)) * smoothstep(0.10, 0.24, p.x)
                        + exp(-pow(dWingL / 0.036, 2.0)) * smoothstep(0.10, 0.24, -p.x)
                        + exp(-pow((bR - 0.27) / 0.04, 2.0)) * smoothstep(0.12, -0.30, p.y))
                        * (0.50 + 0.95 * lace) * sphereFade;

      vec3 colBubble = vec3(0.20, 0.74, 1.00);
      vec3 colLace = vec3(0.78, 0.93, 1.00);
      vec3 colWingBlue = vec3(0.28, 0.42, 0.96);
      vec3 colMagenta = vec3(1.00, 0.14, 0.54);

      emit += colBubble * (bubbleRim * (0.65 + 1.25 * lace) + bubbleVeins * 0.95) * 1.35;
      emit += colLace * bubbleRim * pow(lace, 2.1) * 1.05;
      emit += colWingBlue * wings * 1.15;
      emit += colMagenta * (rimMagenta * 1.72 + wings * smoothstep(0.42, 0.84, lace) * 0.68);
      absorb = smoothstep(0.68, 0.92, turb) * 0.40;
    }
    #elif SHELL_MODE == 3
    {
      float turb = fbm(p * 3.8 + vec3(0.0, t * 0.02, 0.0));
      float billow = fbm(p * 7.2 - vec3(1.4, -2.1, 0.8));
      float outerEnv = smoothstep(0.90, 0.58, r) * exp(-pow(p.z / 0.52, 2.0));
      float warpR = r + 0.10 * (turb - 0.5);

      // Evacuated dark inner cavity hollowed by NGC 2244 O-stars
      float cavHole = smoothstep(0.14, 0.28, warpR);
      float az = atan(p.y, p.x);
      float petalMod = 0.72 + 0.34 * sin(az * 5.0 + p.z * 2.5 + turb * 2.6);

      // Inner icy-blue [O III] ionized wall (r ~ 0.24 .. 0.48)
      float o3Ring = cavHole * exp(-pow((warpR - 0.36) / 0.13, 2.0)) * (0.45 + 1.15 * billow) * petalMod * outerEnv;
      // Outer fiery orange-crimson Hα / [S II] rose-petal wreath (r ~ 0.46 .. 0.76)
      float haWreath = smoothstep(0.32, 0.50, warpR) * exp(-pow((warpR - 0.58) / 0.16, 2.0))
                     * (0.42 + 1.25 * turb) * (0.70 + 0.38 * cos(az * 4.0 - turb * 3.0)) * outerEnv;

      // Crisp dark radial elephant-trunk Bok globule veins pointing inward toward NGC 2244!
      vec3 dir = p / max(r, 0.001);
      float vein = ridged(dir * 6.2 + vec3(r * 2.6, 0.0, 0.0));
      float globMask = smoothstep(0.20, 0.32, r) * smoothstep(0.66, 0.38, r) * smoothstep(0.58, 0.82, vein) * exp(-pow((p.z - 0.10) / 0.22, 2.0));
      float cleft = exp(-pow(length(p - vec3(-0.28, -0.08, 0.14)) / 0.15, 2.0)) * smoothstep(0.32, 0.62, turb);
      absorb = (globMask * 9.5 + cleft * 6.5) * outerEnv;

      vec3 colO3 = vec3(0.36, 0.68, 1.00);
      vec3 colCore = vec3(0.76, 0.90, 1.00);
      vec3 colFire = vec3(1.00, 0.22, 0.06);
      vec3 colDeepRed = vec3(0.72, 0.08, 0.12);

      emit += mix(colO3, colCore, billow * 0.50) * o3Ring * 1.15;
      emit += mix(colFire, colDeepRed, smoothstep(0.48, 0.78, warpR)) * haWreath * 1.30;
      emit += vec3(1.0, 0.54, 0.32) * smoothstep(0.52, 0.66, vein) * (1.0 - smoothstep(0.66, 0.80, vein)) * o3Ring * 0.85;
    }
    // ------------------------------------------------------------------
    // MODE 4: CASSIOPEIA A (~1680 AD Core-Collapse Supernova Remnant)
    // JWST "Green Monster" filament curtain + multi-element reverse-shock knots (O/S/Ar/Fe) + blue outer X-ray blast wave!
    // ------------------------------------------------------------------
    #elif SHELL_MODE == 4
    {
      float turb = fbm(p * 5.2 + vec3(0.0, t * 0.025, 0.0));
      float knots = ridged(p * 11.5 - vec3(t * 0.02, -t * 0.015, 0.0));
      float lace  = ridged(p * 7.8 + fbm(p * 4.5) * 1.45);
      float warpR = r + 0.075 * (turb - 0.5);

      // 1. Reverse-shock heavy-element ejecta shell (r ~ 0.44): fiery orange-crimson sulfur/argon/iron + emerald oxygen knots!
      float revShell = exp(-pow((warpR - 0.44) / 0.11, 2.0)) * smoothstep(0.82, 0.52, r);
      float elemMask = fbm(p * 6.5 + vec3(3.2, -1.7, 2.4));
      float knotBurst = pow(knots, 1.85) * revShell;

      // 2. JWST Iconic "Green Monster" emerald-jade circumstellar shock curtain curving inside the right/front wall!
      float gmArc = exp(-pow((warpR - 0.32) / 0.075, 2.0)) * smoothstep(-0.08, 0.36, p.x - p.y * 0.35)
                  * smoothstep(0.58, 0.16, abs(p.z));
      float gmPores = smoothstep(0.32, 0.72, lace) * (0.45 + 0.85 * fbm(p * 13.0));

      // 3. Outer Forward X-Ray Synchrotron Blast Wave (crisp sapphire-cyan spherical shock rim at r ~ 0.66) + NE Silicon Jet!
      float fwdShock = exp(-pow((r + 0.035 * (turb - 0.5) - 0.66) / 0.042, 2.0)) * (0.55 + 0.95 * lace);
      float neJet = exp(-pow(length(p.yz - vec2(p.x * 0.38, 0.0)) / (0.045 + max(0.0, p.x) * 0.12), 2.0))
                  * smoothstep(0.38, 0.56, p.x) * smoothstep(0.92, 0.68, p.x) * (0.5 + 0.9 * knots);

      vec3 colFire = mix(vec3(1.00, 0.24, 0.08), vec3(1.00, 0.62, 0.16), smoothstep(0.35, 0.72, elemMask));
      vec3 colOxy  = vec3(0.22, 0.92, 0.56);
      vec3 colGM   = vec3(0.18, 0.86, 0.44);
      vec3 colXray = vec3(0.26, 0.68, 1.00);

      emit += colFire * (revShell * 0.62 + knotBurst * 1.95);
      emit += colOxy * knotBurst * smoothstep(0.54, 0.82, fbm(p * 9.0 + 4.1)) * 1.45;
      emit += colGM * gmArc * gmPores * 1.48;
      emit += colXray * (fwdShock * 1.32 + neJet * 1.15);
      absorb = smoothstep(0.55, 0.86, turb) * revShell * 2.2;
    }
    // ------------------------------------------------------------------
    // MODE 5: BETELGEUSE (α Orionis · Great Dimming Silicate Dust Cloud & Herschel IR Bow Shock!)
    // Warm dusty supergiant mass-loss halo + asymmetric southern Great Dimming plume + sweeping Wilkin IR bow shock!
    // ------------------------------------------------------------------
    #elif SHELL_MODE == 5
    {
      // 1. Sweeping Herschel/Spitzer IR Bow Shock Arc (star moving up-right along velDir at 30 km/s)
      vec3 velDir = normalize(vec3(0.86, 0.46, -0.20));
      vec3 dir = p / max(r, 0.001);
      float cosTh = clamp(dot(dir, velDir), -1.0, 1.0);
      float th = acos(cosTh);
      float rBow = 0.52 / max(0.36, cos(min(th * 0.68, 1.28)));
      float turb = fbm(p * 4.8 - velDir * (t * 0.06));
      float lace = ridged(p * 7.6 + fbm(p * 4.0) * 1.2);
      float bowDist = abs(r - (rBow + 0.055 * (turb - 0.5)));
      float bowArc = exp(-pow(bowDist / 0.058, 2.0)) * smoothstep(1.95, 0.45, th) * smoothstep(0.96, 0.72, r);
      float bowBar = exp(-pow(abs(dot(p, velDir) - 0.72) / 0.048, 2.0)) * smoothstep(0.68, 0.12, length(p - velDir * dot(p, velDir))) * 0.55;

      // 2. Asymmetric 2019-2020 "Great Dimming" Ejected Silicate Dust Plume off the southern hemisphere!
      vec3 dPlume = p - vec3(-0.08, -0.21, 0.14);
      float rPlume = length(dPlume * vec3(1.15, 1.35, 1.25));
      float plumeEnv = exp(-rPlume * rPlume / 0.032) * (0.55 + 0.85 * fbm(p * 11.0 + vec3(0.0, t * 0.04, 0.0)));
      float plumeRim = exp(-pow((rPlume - 0.16) / 0.055, 2.0)) * (0.5 + 0.9 * lace);

      // 3. Tenuous Pulsating Red-Supergiant Extended Mass-Loss Envelope (r ~ 0.10..0.44)
      float envGlow = exp(-r * r / 0.12) * smoothstep(0.06, 0.18, r) * (0.45 + 0.85 * turb);

      vec3 colBow   = mix(vec3(1.00, 0.36, 0.12), vec3(1.00, 0.74, 0.32), smoothstep(0.42, 0.85, lace));
      vec3 colEnv   = vec3(0.96, 0.28, 0.10);
      vec3 colPlume = vec3(1.00, 0.52, 0.18);

      emit += colBow * (bowArc * (0.55 + 1.15 * lace) * 1.42 + bowBar * (0.5 + 0.7 * turb));
      emit += colEnv * envGlow * 0.72;
      emit += colPlume * plumeRim * 1.15;
      absorb = plumeEnv * 14.5 + smoothstep(0.62, 0.88, turb) * envGlow * 1.8;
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
        vec4 s = sampleShellNebula(p, diffVal, uTime);
        float hotMask = clamp(max(s.r, max(s.g, s.b)) * 0.32, 0.0, 1.0);
        s = applySixBandNebulaPhysics(s, uWavelength, hotMask);
        float sigmaT = s.a + 0.18 * max(s.r, max(s.g, s.b));
        acc += trans * s.rgb * ds * 1.10;
        trans *= exp(-sigmaT * ds * 1.45);
        if (trans < 0.02) break;
      }
      t += dt;
    }

    // Soft filmic highlight compression preserving vivid [O III] / Hα contrast
    vec3 col = acc / (1.0 + acc * 0.72);
    float alpha = clamp((1.0 - trans) + max(col.r, max(col.g, col.b)) * 0.92, 0.0, 1.0) * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function _(h,a={}){const p=a.radius??68,r=a.mode??0,d=a.diffusionSize??256,l=y(h,{size:d,seed:301+r*37}),n=new R(p,48,32),e=new M({vertexShader:C,fragmentShader:`#define SHELL_MODE ${Math.round(r)}
`+T,uniforms:{uCamLocal:{value:new v},uQuality:g,uRadius:{value:p},uTime:{value:0},uLens:{value:a.initialLens??0},uOpacity:{value:a.opacity??.94},uCoherence:{value:.72},uLemState:{value:.5},uWavelength:{value:0},uMode:{value:r},uDiffTex:{value:l.texture}},transparent:!0,depthWrite:!1,side:k,blending:E}),c=new D(n,e);c.renderOrder=1,c.frustumCulled=!1;const o=new O;o.name="ShellNebula_Mode"+r,o.add(c);const m=new z,f=new v;let i=!0;return{object3D:o,get visible(){return i},set visible(t){i=!!t,o.visible=i},setLens(t){e.uniforms.uLens.value=Math.max(0,Math.min(1,t))},setOpacity(t){e.uniforms.uOpacity.value=Math.max(0,Math.min(1,t))},tick(t,s={}){if(!i)return;const b=Math.min(.05,Math.max(.001,t||.016));e.uniforms.uTime.value+=b;const u=s.coherence??.72,x=s.lemState??.5;e.uniforms.uCoherence.value=u,e.uniforms.uLemState.value=x;const w=L(u);l.step(1,w),e.uniforms.uDiffTex.value=l.texture,s.camera&&(o.updateWorldMatrix(!0,!1),m.copy(o.matrixWorld).invert(),f.copy(s.camera.position).applyMatrix4(m),e.uniforms.uCamLocal.value.copy(f))},dispose(){n.dispose(),e.dispose(),l.dispose()}}}export{_ as createShellNebula};
