import"./three.module-B4FEuj4V.js";import{aC as WA,aB as V,U as u,y as Z,ak as iA,_ as BA,C as z,V as M,r as Yt,c as UA,R as Kt,d as Ae,M as ee,e as Ne,aD as Ot,t as te,aE as Wt,aF as kA,aG as ke,aH as Vt,aI as Te,J as _e,Z as Xt,aJ as he,aK as VA,aL as XA,aM as zt,aN as jt,aO as Zt,aP as $t,aQ as zA,aR as de,aS as jA,aT as TA,aU as bA,aV as Aa,aW as ea,aX as ta,aY as aa,aZ as He,a_ as qe,a$ as ZA,b0 as hA,b1 as dA,a7 as oA,b2 as Je,b3 as Pe,b4 as Ye,x as mA,aA as oa,b5 as ia,a0 as me,b6 as na,b7 as sa,b8 as ga,ad as Ke,Q as ra,aj as Oe,a4 as xA,i as Ia,h as Ba,F as Ca}from"./three.core-CaEsN4Mu.js";import{a as la,E as Ea}from"./texturesManifest-CryD1v9B.js";const ca=3,Qa=12,ua=.85,We=Math.PI/180;function to(e,A=1,a=!1){if(a)return 0;const o=Math.max(4,Math.abs(Number(e)||24)),t=(Number(e)||24)<0?-1:1,n=Math.min(ca,25.8/o),i=Math.max(0,Math.min(8,Number(A)||1)),s=Math.min(Qa,n*i);return t*s*We}function ao(e,A=!1){if(A)return 0;const a=ua*We;return Math.max(-a,Math.min(a,Number(e)||0))}const Ve=`
float pHash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}

vec3 pHash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx) * 2.0 - 1.0;
}

// Smooth 3D gradient noise in [-1, 1] — completely seam-free across sphere poles & meridians
float pGradNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  vec3 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);

  float n000 = dot(pHash33(i + vec3(0.0, 0.0, 0.0)), f - vec3(0.0, 0.0, 0.0));
  float n100 = dot(pHash33(i + vec3(1.0, 0.0, 0.0)), f - vec3(1.0, 0.0, 0.0));
  float n010 = dot(pHash33(i + vec3(0.0, 1.0, 0.0)), f - vec3(0.0, 1.0, 0.0));
  float n110 = dot(pHash33(i + vec3(1.0, 1.0, 0.0)), f - vec3(1.0, 1.0, 0.0));
  float n001 = dot(pHash33(i + vec3(0.0, 0.0, 1.0)), f - vec3(0.0, 0.0, 1.0));
  float n101 = dot(pHash33(i + vec3(1.0, 0.0, 1.0)), f - vec3(1.0, 0.0, 1.0));
  float n011 = dot(pHash33(i + vec3(0.0, 1.0, 1.0)), f - vec3(0.0, 1.0, 1.0));
  float n111 = dot(pHash33(i + vec3(1.0, 1.0, 1.0)), f - vec3(1.0, 1.0, 1.0));

  float nx00 = mix(n000, n100, u.x);
  float nx10 = mix(n010, n110, u.x);
  float nx01 = mix(n001, n101, u.x);
  float nx11 = mix(n011, n111, u.x);
  return mix(mix(nx00, nx10, u.y), mix(nx01, nx11, u.y), u.z);
}

// Fast 3D value noise in [0, 1]
float pVNoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = pHash31(i + vec3(0.0, 0.0, 0.0));
  float n100 = pHash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = pHash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = pHash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = pHash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = pHash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = pHash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = pHash31(i + vec3(1.0, 1.0, 1.0));
  return mix(
    mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
    mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
    f.z
  );
}

float pFbm3(vec3 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * pVNoise3(p);
    p = p * 2.08 + vec3(13.7, -19.3, 11.1);
    a *= 0.5;
  }
  return v;
}

// Fast 3-octave ridged fBM (zero heavy nested loops — instant D3D11 FXC compile!)
float pRidgedFbm3(vec3 p) {
  float v = 0.0;
  float a = 0.54;
  float weight = 1.0;
  for (int i = 0; i < 3; i++) {
    float n = 1.0 - abs(pVNoise3(p) * 2.0 - 1.0);
    n = n * n * weight;
    weight = clamp(n * 1.5, 0.25, 1.0);
    v += n * a;
    p = p * 2.12 + vec3(7.3, -11.9, 5.7);
    a *= 0.5;
  }
  return v;
}

vec3 pRotY(vec3 p, float a) {
  float c = cos(a);
  float s = sin(a);
  return vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
}
`,ha=`
float evalPlanetCloud(vec3 localDir, float cloudTime, float density, float swirl) {
  vec3 d = normalize(localDir);
  // Rigid trade-wind rotation + bounded periodic Hadley latitude shear (zero long-uptime wind-up!)
  float lat = asin(clamp(d.y, -1.0, 1.0));
  vec3 p = pRotY(d, cloudTime + 0.14 * sin(cloudTime * 0.25) * cos(lat * 3.0));

  // Domain-warped synoptic cyclone filaments (2-level warp for realistic Earth/Exo weather!)
  vec3 q = vec3(p.x * 2.6, p.y * 3.4, p.z * 2.6);
  float w1 = pFbm3(q + vec3(1.7, -2.3, 4.1));
  float w2 = pFbm3(q * 1.85 + vec3(w1 * swirl * 1.35, -w1 * swirl * 0.85, w1 * swirl * 1.15));

  // Fine cumulus / cyclone-arm wisps so close-ups look crisp, never blurry cotton balls!
  vec3 fineP = p * 8.2 + vec3(w2 * swirl * 1.9, -w1 * swirl * 1.1, w2 * swirl * 1.4);
  float wisp = pFbm3(fineP);
  float detail = pVNoise3(fineP * 2.35);

  // Subtle trade-wind / mid-latitude storm-belt modulation (Earth-like ITCZ + 45 deg fronts)
  float stormBelts = 0.94 + 0.14 * cos(lat * 4.8) - 0.08 * smoothstep(0.78, 0.98, abs(d.y));
  float combined = (w2 * 0.56 + wisp * 0.30 + detail * 0.14) * stormBelts;

  // Softly feathered synoptic clouds (wispy semi-transparent edges, dense cumulus cores — never hard cutouts!)
  float thresh = clamp(0.64 - density * 0.42, 0.32, 0.58);
  float macro = smoothstep(thresh - 0.03, thresh + 0.24, combined);
  float feather = smoothstep(0.02, 0.78, macro * (0.58 + 0.62 * wisp));
  return clamp(feather * feather * 1.15 + feather * 0.25, 0.0, 1.0);
}
`,da=`
// Returns vec4(albedoR, albedoG, albedoB, opticalDepth) for normalized radial coordinate u in [0, 1]
// covering Saturn's D-ring (0.00), C-ring (0.04..0.22), B-ring (0.22..0.61),
// Cassini Division (0.61..0.67), A-ring (0.67..0.96), Encke Gap (0.885),
// Keeler Gap (0.952), and narrow F-ring (0.986).
vec4 evalSaturnRingProfile(float u, float angle) {
  if (u <= 0.002 || u >= 0.998) return vec4(0.0);

  // Multi-scale concentric density-wave ringlets (anti-aliased frequencies for zero moire!)
  float r1 = 0.5 + 0.5 * sin(u * 135.0 + 0.7);
  float r2 = 0.5 + 0.5 * sin(u * 310.0 - 1.3);
  float r3 = 0.5 + 0.5 * cos(u * 520.0 + sin(u * 48.0) * 1.4);
  float fineBands = 0.82 + 0.11 * r1 + 0.06 * r2 + 0.03 * r3;

  float tau = 0.0;
  vec3 col = vec3(0.84, 0.76, 0.62);

  // Inner D-Ring (extremely tenuous inner veil)
  float dRing = smoothstep(0.005, 0.025, u) * (1.0 - smoothstep(0.038, 0.050, u)) * 0.08;

  // C-Ring (Crepe Ring: translucent smoky warm grey-taupe with Colombo & Maxwell Gaps)
  float cEnv = smoothstep(0.042, 0.056, u) * (1.0 - smoothstep(0.212, 0.224, u));
  float cMod = 0.18 + 0.14 * smoothstep(0.06, 0.21, u) + 0.06 * r1;
  float colomboGap = 1.0 - 0.85 * exp(-pow((u - 0.085) / 0.004, 2.0));
  float maxwellGap = 1.0 - 0.90 * exp(-pow((u - 0.168) / 0.0045, 2.0));
  float cRing = cEnv * cMod * colomboGap * maxwellGap;

  // B-Ring (Brightest, densest luminous ivory-gold main ring with rich spiral density waves!)
  float bEnv = smoothstep(0.216, 0.228, u) * (1.0 - smoothstep(0.602, 0.612, u));
  float bProfile = 0.76 + 0.20 * sin((u - 0.22) * 8.2) + 0.08 * sin(u * 92.0);
  float bRing = bEnv * clamp(bProfile, 0.62, 0.98) * fineBands;

  // Cassini Division (0.612..0.670): razor-crisp dark gap with delicate Huygens & Laplace ringlets!
  float cassEnv = smoothstep(0.608, 0.616, u) * (1.0 - smoothstep(0.664, 0.674, u));
  float huygens = exp(-pow((u - 0.620) / 0.0032, 2.0)) * 0.24;
  float cassFloor = cassEnv * (0.045 + huygens + 0.03 * r2);

  // A-Ring (0.670..0.958): crisp warm champagne-ivory with Encke Gap (0.885) & Keeler Gap (0.952)!
  float aEnv = smoothstep(0.666, 0.676, u) * (1.0 - smoothstep(0.954, 0.962, u));
  float enckeGap = 1.0 - 0.96 * exp(-pow((u - 0.885) / 0.0048, 2.0));
  float keelerGap = 1.0 - 0.90 * exp(-pow((u - 0.952) / 0.0022, 2.0));
  // Subtle wake brightening hugging the Encke Gap edges (Pan shepherd moon!)
  float enckeWake = exp(-pow((abs(u - 0.885) - 0.0075) / 0.003, 2.0)) * 0.10;
  float aRing = aEnv * (0.58 + 0.14 * (1.0 - (u - 0.67) * 1.4) + enckeWake) * fineBands * enckeGap * keelerGap;

  // F-Ring (0.984): slender braided icy shepherd filament outside the A-ring
  float fWobble = 0.984 + 0.0022 * sin(angle * 3.0 + 0.8) + 0.0012 * cos(angle * 7.0);
  float fRing = exp(-pow((u - fWobble) / 0.0028, 2.0)) * (0.28 + 0.12 * sin(angle * 11.0));

  tau = clamp(dRing + cRing + bRing + cassFloor + aRing + fRing, 0.0, 0.98);

  // Authentic Cassini ISS colorimetry: smoky blue-taupe C-ring, creamy golden-ivory B-ring,
  // cooler pale champagne A-ring, bright icy F-ring
  vec3 cCol = vec3(0.56, 0.53, 0.50);
  vec3 bCol = mix(vec3(0.94, 0.86, 0.70), vec3(0.82, 0.73, 0.58), 0.35 * r1 + 0.25 * (1.0 - r2));
  vec3 aCol = mix(vec3(0.84, 0.78, 0.68), vec3(0.74, 0.69, 0.61), smoothstep(0.67, 0.95, u) * 0.6 + 0.25 * r2);
  vec3 fCol = vec3(0.92, 0.90, 0.86);

  col = mix(cCol, bCol, smoothstep(0.20, 0.24, u));
  col = mix(col, aCol, smoothstep(0.64, 0.68, u));
  col = mix(col, fCol, smoothstep(0.96, 0.985, u));
  // Subtle micro-ringlet color warmth variation + convert Cassini ISS sRGB colorimetry to Linear
  col *= (0.91 + 0.14 * r3);
  col = pow(max(col, vec3(0.0)), vec3(2.2));

  return vec4(col, tau);
}
`,oo=`
// Henyey-Greenstein Mie forward-scattering phase function
float hgPhase(float cosTheta, float g) {
  float g2 = g * g;
  float denom = max(0.05, 1.0 + g2 - 2.0 * g * cosTheta);
  return (1.0 - g2) / (4.0 * 3.14159265 * pow(denom, 1.5));
}

// Rayleigh phase function
float rayleighPhase(float cosTheta) {
  return 0.75 * (1.0 + cosTheta * cosTheta);
}
`,Xe=`
const float H_PI = 3.14159265359;

// Analytic ray-sphere intersection: returns vec2(tNear, tFar), or vec2(1e9, -1e9) on miss.
vec2 hRaySphere(vec3 ro, vec3 rd, float rad) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - rad * rad;
  float disc = b * b - c;
  if (disc < 0.0) return vec2(1e9, -1e9);
  float s = sqrt(disc);
  return vec2(-b - s, -b + s);
}

// Hillaire (2020) / Bruneton (2017) horizon-concentrated Transmittance LUT UV mapping.
// Gives maximal texel precision right across the sunset terminator (mu ~ 0)!
vec2 hTransmittanceUvFromRMu(float r, float mu, float Rb, float Rt) {
  float H = sqrt(max(1e-5, Rt * Rt - Rb * Rb));
  float rho = sqrt(max(0.0, r * r - Rb * Rb));
  float disc = r * r * (mu * mu - 1.0) + Rt * Rt;
  float d = max(0.0, -r * mu + sqrt(max(0.0, disc)));
  float dMin = Rt - r;
  float dMax = rho + H;
  float u = clamp((d - dMin) / max(1e-5, dMax - dMin), 0.0, 1.0);
  float v = clamp(rho / max(1e-5, H), 0.0, 1.0);
  return vec2(u, v);
}

void hRMuFromTransmittanceUv(vec2 uv, float Rb, float Rt, out float r, out float mu) {
  float H = sqrt(max(1e-5, Rt * Rt - Rb * Rb));
  float rho = H * uv.y;
  r = sqrt(rho * rho + Rb * Rb);
  float dMin = Rt - r;
  float dMax = rho + H;
  float d = dMin + uv.x * (dMax - dMin);
  mu = (d < 1e-5) ? 1.0 : clamp((H * H - rho * rho - d * d) / (2.0 * r * d), -1.0, 1.0);
}

vec3 hSampleTransmittance(sampler2D tLut, float r, float mu, float Rb, float Rt) {
  vec2 uv = hTransmittanceUvFromRMu(clamp(r, Rb + 1e-4, Rt - 1e-4), clamp(mu, -1.0, 1.0), Rb, Rt);
  return texture2D(tLut, uv).rgb;
}

vec3 hSampleMultiScatter(sampler2D msLut, float r, float muS, float Rb, float Rt) {
  float u = clamp(0.5 + 0.5 * muS, 0.0, 1.0);
  float v = clamp((r - Rb) / max(1e-5, Rt - Rb), 0.0, 1.0);
  // Decodes MS_LUT_SCALE = 2.0 packed RGBA8 multi-scatter radiance
  return texture2D(msLut, vec2(u, v)).rgb * 2.0;
}

// Rayleigh & Cornette-Shanks / Henyey-Greenstein Mie phase functions
float hRayleighPhase(float cosTheta) {
  return (3.0 / (16.0 * H_PI)) * (1.0 + cosTheta * cosTheta);
}

float hMiePhase(float cosTheta, float g) {
  float g2 = g * g;
  float denom = max(0.035, 1.0 + g2 - 2.0 * g * cosTheta);
  return (1.0 / (4.0 * H_PI)) * ((1.0 - g2) / pow(denom, 1.5));
}

// Normalized altitude density profile: Rayleigh exp(-h/hR), Mie exp(-h/hM), Ozone/Abs tent,
// plus optional detached upper mesospheric haze shell (e.g., Cassini Titan cyan detached haze!).
void hEvalMedium(
  float hNorm,
  vec3 betaR,
  vec3 betaMScat,
  vec3 betaMExt,
  vec3 betaAbs,
  float scaleHR,
  float scaleHM,
  float absCenter,
  float absWidth,
  vec3 detachedCol,
  float detachedAlt,
  float detachedWidth,
  out vec3 scatR,
  out vec3 scatM,
  out vec3 sigmaExt
) {
  // Smooth outer-boundary taper guarantees exact 0.000 density before r = Rt (zero hard outer edge!)
  float topFade = smoothstep(1.0, 0.72, hNorm);
  topFade *= topFade;
  float dR = exp(-hNorm / max(0.02, scaleHR)) * topFade;
  float dM = exp(-hNorm / max(0.015, scaleHM)) * topFade;
  float dAbs = max(0.0, 1.0 - abs(hNorm - absCenter) / max(0.04, absWidth)) * topFade;
  float dDet = 0.0;
  if (detachedWidth > 0.005) {
    float dz = (hNorm - detachedAlt) / detachedWidth;
    dDet = exp(-dz * dz) * smoothstep(1.0, 0.84, hNorm);
  }
  scatR = betaR * dR + detachedCol * dDet;
  scatM = betaMScat * dM;
  sigmaExt = betaR * dR + betaMExt * dM + betaAbs * dAbs + detachedCol * dDet * 1.15;
}
`,fe={earth:{atmoHeight:.095,betaR:[5.4,13.2,31.8],betaMScat:[3.2,3.3,3.6],betaMExt:[3.8,3.9,4.2],betaAbs:[.65,1.95,.12],scaleHR:.16,scaleHM:.045,absCenter:.34,absWidth:.24,mieG:.78,groundAlbedo:[.16,.22,.28],sunIntensity:2.05,aerialStrength:.78,sunsetBoost:1.15,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},mars:{atmoHeight:.068,betaR:[1.6,2.8,5.2],betaMScat:[9.8,5.4,2.7],betaMExt:[11.6,8.2,6.2],betaAbs:[.2,.85,1.45],scaleHR:.22,scaleHM:.14,absCenter:.25,absWidth:.3,mieG:.74,mieForwardTint:[.58,.84,1.25],groundAlbedo:[.42,.18,.1],sunIntensity:1.12,aerialStrength:.54,sunsetBoost:1.05,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},venus:{atmoHeight:.095,betaR:[11.5,9.6,5.2],betaMScat:[9.2,7.8,4.4],betaMExt:[10.4,9,6.2],betaAbs:[.35,.95,2.4],scaleHR:.26,scaleHM:.16,absCenter:.32,absWidth:.34,mieG:.68,groundAlbedo:[.68,.56,.34],sunIntensity:1.1,aerialStrength:.62,sunsetBoost:.95,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},Titan:{atmoHeight:.135,betaR:[12.8,7.6,2.2],betaMScat:[11.2,6.8,2],betaMExt:[12.5,8.8,6.8],betaAbs:[.35,1.35,4.2],scaleHR:.3,scaleHM:.2,absCenter:.28,absWidth:.36,mieG:.7,groundAlbedo:[.38,.22,.08],sunIntensity:1.48,aerialStrength:.72,sunsetBoost:1.08,detachedCol:[3.6,12.5,24],detachedAlt:.68,detachedWidth:.14},pluto:{atmoHeight:.105,betaR:[1.4,4.4,11.8],betaMScat:[1.1,2.4,4.8],betaMExt:[1.3,2.7,5.2],betaAbs:[.05,.08,.05],scaleHR:.24,scaleHM:.14,absCenter:.4,absWidth:.25,mieG:.76,groundAlbedo:[.46,.36,.3],sunIntensity:1.18,aerialStrength:.36,sunsetBoost:.9,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},Triton:{atmoHeight:.058,betaR:[1.6,3.4,6.4],betaMScat:[.9,1.4,2.1],betaMExt:[1,1.6,2.3],betaAbs:[.02,.04,.03],scaleHR:.22,scaleHM:.12,absCenter:.35,absWidth:.25,mieG:.7,groundAlbedo:[.58,.52,.5],sunIntensity:.9,aerialStrength:.28,sunsetBoost:.7,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},jupiter:{atmoHeight:.072,betaR:[4.8,7.6,12.8],betaMScat:[4.2,3.6,2.6],betaMExt:[4.6,4,3.1],betaAbs:[.45,.35,.18],scaleHR:.2,scaleHM:.11,absCenter:.35,absWidth:.28,mieG:.68,groundAlbedo:[.5,.42,.34],sunIntensity:.95,aerialStrength:.4,sunsetBoost:.78,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},saturn:{atmoHeight:.076,betaR:[7.8,7,4.4],betaMScat:[4.8,4.2,2.6],betaMExt:[5.2,4.6,3.2],betaAbs:[.22,.42,1.1],scaleHR:.22,scaleHM:.12,absCenter:.32,absWidth:.3,mieG:.68,groundAlbedo:[.56,.48,.32],sunIntensity:.96,aerialStrength:.42,sunsetBoost:.8,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},uranus:{atmoHeight:.084,betaR:[3.2,11.8,16.2],betaMScat:[2.2,4.8,5.8],betaMExt:[2.6,5.2,6.2],betaAbs:[3.6,.45,.1],scaleHR:.22,scaleHM:.12,absCenter:.36,absWidth:.3,mieG:.66,groundAlbedo:[.46,.72,.76],sunIntensity:1.05,aerialStrength:.5,sunsetBoost:.72,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},neptune:{atmoHeight:.092,betaR:[2.2,8.8,26.8],betaMScat:[1.6,3.8,7.4],betaMExt:[2,4.2,7.9],betaAbs:[4.8,.85,.12],scaleHR:.22,scaleHM:.12,absCenter:.36,absWidth:.3,mieG:.68,groundAlbedo:[.16,.36,.78],sunIntensity:1.24,aerialStrength:.56,sunsetBoost:.84,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0}};function io(e,A=null,a=null){let o=null;if(e&&fe[e])o={key:e,...fe[e]};else if(A){const t=new z(A.dayColor??5155071),n=new z(A.sunsetColor??16740400),i=Math.max(.055,Math.min(.165,(A.scale||1.085)-1)),s=Math.max(.45,Math.min(1.45,A.rimIntensity??.95)),r=18*s,g=[Math.max(.8,t.r*r),Math.max(.8,t.g*r),Math.max(.8,t.b*r)],B=[Math.max(.6,(t.r*.45+n.r*.55)*4.5*s),Math.max(.6,(t.g*.45+n.g*.55)*4.5*s),Math.max(.6,(t.b*.45+n.b*.55)*4.5*s)],E=B.map(C=>C*1.18),d=[Math.max(.08,(1-n.r)*1.4),Math.max(.08,(1-n.g)*1.4),Math.max(.08,(1-n.b)*1.2)];o={key:e||"exo_custom",atmoHeight:i,betaR:g,betaMScat:B,betaMExt:E,betaAbs:d,scaleHR:.21,scaleHM:.1,absCenter:.34,absWidth:.28,mieG:A.mieG??.74,groundAlbedo:[.22,.24,.28],sunIntensity:1.05+.28*s,aerialStrength:Math.min(.76,.42*s),sunsetBoost:.95,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0}}if(!o)return null;if(a&&typeof a=="object"){const t=Number.isFinite(a.atmoHeight)?Math.max(.052,Math.min(.17,a.atmoHeight)):o.atmoHeight,n=Number.isFinite(a.scaleHR)?Math.max(.12,Math.min(.32,a.scaleHR)):o.scaleHR,i=`h${Math.round(t*1e3)}_s${Math.round(n*1e3)}`;return{...o,key:`${o.key}:${i}`,atmoHeight:t,scaleHR:n,sunIntensity:Number.isFinite(a.sunIntensity)?a.sunIntensity:o.sunIntensity,aerialStrength:Number.isFinite(a.aerialStrength)?a.aerialStrength:o.aerialStrength}}return o}const pe=new Map,_A=2;function FA(e,A,a,o,t,n,i){const s=e*o+A*t+a*n,r=e*e+A*A+a*a-i*i,g=s*s-r;if(g<0)return[1e9,-1e9];const B=Math.sqrt(g);return[-s-B,-s+B]}function Se(e,A){const a=Math.max(0,Math.min(1,(1-e)/.28)),o=a*a*(3-2*a),t=o*o,n=Math.exp(-e/Math.max(.02,A.scaleHR))*t,i=Math.exp(-e/Math.max(.015,A.scaleHM))*t,s=Math.max(0,1-Math.abs(e-A.absCenter)/Math.max(.04,A.absWidth))*t;let r=0;const g=A.detachedWidth||0;if(g>.005){const Q=(e-(A.detachedAlt??.72))/g,c=Math.max(0,Math.min(1,(1-e)/.16));r=Math.exp(-Q*Q)*c*c*(3-2*c)}const B=A.detachedCol||[0,0,0],E=A.betaR[0]*n+B[0]*r,d=A.betaR[1]*n+B[1]*r,C=A.betaR[2]*n+B[2]*r,l=A.betaMScat[0]*i,I=A.betaMScat[1]*i,f=A.betaMScat[2]*i,p=A.betaR[0]*n+A.betaMExt[0]*i+A.betaAbs[0]*s+B[0]*r*1.15,h=A.betaR[1]*n+A.betaMExt[1]*i+A.betaAbs[1]*s+B[1]*r*1.15,m=A.betaR[2]*n+A.betaMExt[2]*i+A.betaAbs[2]*s+B[2]*r*1.15;return[E,d,C,l,I,f,p,h,m]}function we(e,A,a,o,t,n,i){const s=Math.max(n+1e-4,Math.min(i-1e-4,o)),r=Math.max(-1,Math.min(1,t)),g=Math.sqrt(Math.max(1e-5,i*i-n*n)),B=Math.sqrt(Math.max(0,s*s-n*n)),E=s*s*(r*r-1)+i*i,d=Math.max(0,-s*r+Math.sqrt(Math.max(0,E))),C=i-s,l=B+g,I=Math.max(0,Math.min(1,(d-C)/Math.max(1e-5,l-C))),f=Math.max(0,Math.min(1,B/Math.max(1e-5,g))),p=I*(A-1),h=f*(a-1),m=Math.floor(p),Q=Math.floor(h),c=Math.min(A-1,m+1),H=Math.min(a-1,Q+1),S=p-m,T=h-Q,y=(Q*A+m)*4,x=(Q*A+c)*4,G=(H*A+m)*4,q=(H*A+c)*4,L=[0,0,0];for(let v=0;v<3;v++){const b=e[y+v]*(1-S)+e[x+v]*S,F=e[G+v]*(1-S)+e[q+v]*S;L[v]=(b*(1-T)+F*T)/255}return L}function ma(e,A){if(!A)return null;const a=A.key,o=pe.get(a);if(o)return o;const t=1,n=Math.max(1e-4,A.atmoHeight),i=t+n,s=Math.sqrt(Math.max(1e-5,i*i-t*t)),r=256,g=64,B=new Uint8Array(r*g*4),E=32;for(let S=0;S<g;S++){const T=(S+.5)/g,y=s*T,x=Math.sqrt(y*y+t*t),G=i-x,q=y+s;for(let L=0;L<r;L++){const v=(L+.5)/r,b=G+v*(q-G),F=b<1e-5?1:Math.max(-1,Math.min(1,(s*s-y*y-b*b)/(2*x*b))),P=Math.sqrt(Math.max(0,1-F*F)),Y=FA(0,x,0,P,F,0,i),U=Math.max(0,Y[1])/E;let w=0,D=0,N=0;for(let $=0;$<E;$++){const AA=($+.5)*U,nA=P*AA,sA=x+F*AA,wA=Math.max(0,Math.min(1,(Math.hypot(nA,sA)-t)/n)),CA=Se(wA,A);w+=CA[6]*U,D+=CA[7]*U,N+=CA[8]*U}const _=(S*r+L)*4;B[_]=Math.round(Math.max(0,Math.min(1,Math.exp(-w)))*255),B[_+1]=Math.round(Math.max(0,Math.min(1,Math.exp(-D)))*255),B[_+2]=Math.round(Math.max(0,Math.min(1,Math.exp(-N)))*255),B[_+3]=255}}const d=32,C=32,l=new Uint8Array(d*C*4),I=24,f=10,p=1/(4*Math.PI),h=A.groundAlbedo||[.22,.24,.28],m=new Array(I);for(let S=0;S<I;S++){const T=S+.5,y=1-2*T/I,x=Math.sqrt(Math.max(0,1-y*y)),G=T*2.399963229728653;m[S]=[x*Math.cos(G),y,x*Math.sin(G)]}for(let S=0;S<C;S++){const T=(S+.5)/C,y=t+1e-4+(i-t-2e-4)*T;for(let x=0;x<d;x++){const G=Math.max(-1,Math.min(1,(x+.5)/d*2-1)),q=Math.sqrt(Math.max(0,1-G*G)),L=G;let v=0,b=0,F=0,P=0,Y=0,K=0;for(let $=0;$<I;$++){const[AA,nA,sA]=m[$],wA=FA(0,y,0,AA,nA,sA,t),CA=FA(0,y,0,AA,nA,sA,i),ie=wA[0]>0,DA=ie?wA[0]:Math.max(0,CA[1]),RA=DA/f;let yA=1,vA=1,MA=1;for(let gA=0;gA<f;gA++){const rA=(gA+.5)*RA,lA=AA*rA,EA=y+nA*rA,IA=sA*rA,eA=Math.hypot(lA,EA,IA),cA=Math.max(0,Math.min(1,(eA-t)/n)),O=Se(cA,A),ne=O[0]+O[3],se=O[1]+O[4],ge=O[2]+O[5],re=O[6],Ie=O[7],Be=O[8],Ce=Math.exp(-re*RA),le=Math.exp(-Ie*RA),Ee=Math.exp(-Be*RA),ce=(ne-ne*Ce)/Math.max(re,1e-5),Qe=(se-se*le)/Math.max(Ie,1e-5),ue=(ge-ge*Ee)/Math.max(Be,1e-5);P+=yA*ce,Y+=vA*Qe,K+=MA*ue;const Jt=1/Math.max(eA,1e-4),Pt=(lA*q+EA*L)*Jt;if(FA(lA,EA,IA,q,L,0,t)[0]<=0){const NA=we(B,r,g,eA,Pt,t,i);v+=yA*ce*NA[0]*p,b+=vA*Qe*NA[1]*p,F+=MA*ue*NA[2]*p}yA*=Ce,vA*=le,MA*=Ee}if(ie){const gA=AA*DA,rA=y+nA*DA,lA=sA*DA,EA=Math.max(1e-4,Math.hypot(gA,rA,lA)),IA=Math.max(0,(gA*q+rA*L)/EA);if(IA>0){const eA=we(B,r,g,t+1e-4,IA,t,i),cA=IA/Math.PI;v+=yA*h[0]*cA*eA[0],b+=vA*h[1]*cA*eA[1],F+=MA*h[2]*cA*eA[2]}}}const U=1/I,w=v*U/Math.max(.08,1-Math.min(.92,P*U)),D=b*U/Math.max(.08,1-Math.min(.92,Y*U)),N=F*U/Math.max(.08,1-Math.min(.92,K*U)),_=(S*d+x)*4;l[_]=Math.round(Math.max(0,Math.min(1,w/_A))*255),l[_+1]=Math.round(Math.max(0,Math.min(1,D/_A))*255),l[_+2]=Math.round(Math.max(0,Math.min(1,N/_A))*255),l[_+3]=255}}const Q=new WA(B,r,g,V,u);Q.minFilter=Z,Q.magFilter=Z,Q.wrapS=iA,Q.wrapT=iA,Q.colorSpace=BA,Q.generateMipmaps=!1,Q.needsUpdate=!0;const c=new WA(l,d,C,V,u);c.minFilter=Z,c.magFilter=Z,c.wrapS=iA,c.wrapT=iA,c.colorSpace=BA,c.generateMipmaps=!1,c.needsUpdate=!0;const H={baked:!0,transmittanceTex:Q,multiScatterTex:c,tData:B,msData:l,profile:A};return pe.set(a,H),H}const fa=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vLocalPos;
void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,pa=`
precision highp float;
#include <common>
#include <logdepthbuf_pars_fragment>
${Xe}

uniform sampler2D uTransmittanceLUT;
uniform sampler2D uMultiScatterLUT;
uniform vec3 uSunPos;
uniform float uSunLit;
uniform vec3 uStarColor;
uniform mat4 uInvModelMatrix;
uniform float uPlanetR;

uniform float uRb;
uniform float uRt;
uniform vec3 uBetaR;
uniform vec3 uBetaMScat;
uniform vec3 uBetaMExt;
uniform vec3 uBetaAbs;
uniform float uScaleHR;
uniform float uScaleHM;
uniform float uAbsCenter;
uniform float uAbsWidth;
uniform float uMieG;
uniform vec3 uMieForwardTint;
uniform float uSunIntensity;
uniform float uAerialStrength;
uniform vec3 uDetachedCol;
uniform float uDetachedAlt;
uniform float uDetachedWidth;

varying vec3 vLocalPos;

void main() {
  #include <logdepthbuf_fragment>

  // Exact local-object-space coordinates (100% invariant to axial obliquity, oblateY flattening,
  // and dynamic parent world scaling across Solar System, Orbital Theater, and Exoplanets!).
  float invR = 1.0 / max(uPlanetR, 1e-4);
  vec3 ro = (uInvModelMatrix * vec4(cameraPosition, 1.0)).xyz * invR;
  vec3 pFrag = vLocalPos * invR;
  vec3 rayDelta = pFrag - ro;
  if (length(rayDelta) < 1e-5) discard;
  vec3 rd = normalize(rayDelta);

  vec2 hitAtmo = hRaySphere(ro, rd, uRt);
  if (hitAtmo.y <= 0.0) discard;

  vec2 hitGround = hRaySphere(ro, rd, uRb);
  bool hitsPlanet = hitGround.x > 0.0;

  float tStart = max(0.0, hitAtmo.x);
  float tEnd = hitsPlanet ? hitGround.x : hitAtmo.y;
  if (tEnd <= tStart + 1e-5) discard;

  // Sun direction transformed cleanly into exact local-object space
  vec3 sunLocal = (uInvModelMatrix * vec4(uSunPos, 1.0)).xyz * invR;
  vec3 L = length(sunLocal) > 1e-4 ? normalize(sunLocal) : normalize(vec3(1.0, 0.2, 0.5));
  vec3 fillL = normalize(-ro + vec3(0.35, 0.25, 0.2));
  vec3 sunDir = normalize(mix(fillL, L, uSunLit));

  float cosTheta = dot(rd, sunDir);
  float phaseR = hRayleighPhase(cosTheta);
  float phaseM = hMiePhase(cosTheta, uMieG);
  // Subtle forward-scatter tint (e.g., Martian Mie blue sunset cone!)
  float fwdMix = smoothstep(0.35, 0.96, cosTheta);
  vec3 mieTint = mix(vec3(1.0), uMieForwardTint, fwdMix);

  const int STEPS = 18;
  float segLen = tEnd - tStart;
  float dt = segLen / float(STEPS);
  float atmoH = max(1e-4, uRt - uRb);

  vec3 accum = vec3(0.0);
  vec3 throughput = vec3(1.0);

  for (int i = 0; i < STEPS; i++) {
    float t = tStart + (float(i) + 0.5) * dt;
    vec3 p = ro + rd * t;
    float rp = length(p);
    float hNorm = clamp((rp - uRb) / atmoH, 0.0, 1.0);

    vec3 sR, sM, sExt;
    hEvalMedium(
      hNorm, uBetaR, uBetaMScat, uBetaMExt, uBetaAbs,
      uScaleHR, uScaleHM, uAbsCenter, uAbsWidth,
      uDetachedCol, uDetachedAlt, uDetachedWidth,
      sR, sM, sExt
    );

    vec3 up = p / max(rp, 1e-4);
    float muS = dot(up, sunDir);

    // Smooth twilight Earth-shadow cylinder (zero hard terminator band, zero night-side glow bleed!)
    vec2 shadowHit = hRaySphere(p, sunDir, uRb);
    float sunVis = (shadowHit.x > 0.0) ? 0.0 : 1.0;
    // Soft twilight transition across geometric horizon so grazing sunset rays glow smoothly
    float horizonSoft = smoothstep(-0.12, 0.04, muS);
    float vis = mix(1.0, sunVis * horizonSoft + (1.0 - sunVis) * smoothstep(-0.18, -0.02, muS) * 0.14, uSunLit);

    vec3 tSun = hSampleTransmittance(uTransmittanceLUT, rp, muS, uRb, uRt);
    vec3 psiMs = hSampleMultiScatter(uMultiScatterLUT, rp, muS, uRb, uRt);

    // Single-scattering + Hillaire infinite-order multi-scattering!
    vec3 sTotal = sR * phaseR + sM * mieTint * phaseM;
    vec3 inScat = sTotal * tSun * vis + (sR + sM) * psiMs * mix(0.65, smoothstep(-0.22, 0.15, muS), uSunLit);

    vec3 stepTrans = exp(-sExt * dt);
    vec3 intScat = (inScat - inScat * stepTrans) / max(sExt, vec3(1e-5));
    accum += throughput * intScat;
    throughput *= stepTrans;
  }

  // Scale aerial perspective over planet disk vs full limb halo outside silhouette
  float diskScale = hitsPlanet ? uAerialStrength : 1.0;
  vec3 col = clamp(accum * uSunIntensity * diskScale * uStarColor, vec3(0.0), vec3(10.0));

  // Smooth fade at extreme outer boundary (guarantees ZERO hard outer polygon rim!)
  float peak = max(col.r, max(col.g, col.b));
  if (peak < 0.0012) discard;

  gl_FragColor = vec4(col, clamp(peak, 0.0, 0.98));
}
`;function no(e,A,a,o=48,t=null){const i=1+e.atmoHeight,s=ma(null,e),r={uTransmittanceLUT:{value:s.transmittanceTex},uMultiScatterLUT:{value:s.multiScatterTex},uSunPos:{value:new M(0,0,0)},uSunLit:{value:1},uStarColor:{value:Array.isArray(t)?new M(t[0],t[1],t[2]):new M(1,1,1)},uInvModelMatrix:{value:new Yt},uPlanetR:{value:A},uRb:{value:1},uRt:{value:i},uBetaR:{value:new M(...e.betaR)},uBetaMScat:{value:new M(...e.betaMScat)},uBetaMExt:{value:new M(...e.betaMExt)},uBetaAbs:{value:new M(...e.betaAbs)},uScaleHR:{value:e.scaleHR},uScaleHM:{value:e.scaleHM},uAbsCenter:{value:e.absCenter},uAbsWidth:{value:e.absWidth},uMieG:{value:e.mieG??.74},uMieForwardTint:{value:new M(...e.mieForwardTint||[1,1,1])},uSunIntensity:{value:e.sunIntensity??1.25},uAerialStrength:{value:e.aerialStrength??.65},uDetachedCol:{value:new M(...e.detachedCol||[0,0,0])},uDetachedAlt:{value:e.detachedAlt??.72},uDetachedWidth:{value:e.detachedWidth??0}},g=Math.max(24,Math.round(o*.68)),B=new UA({vertexShader:fa,fragmentShader:pa,uniforms:r,transparent:!0,depthWrite:!1,blending:Ae,side:Kt}),E=new ee(new Ne(A*i,o,g),B);return a&&E.scale.copy(a),E.renderOrder=4,{mesh:E,mat:B,uniforms:r,profile:e}}class Sa{constructor(A=4){this.pool=A,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(A){if(!this.workers[A]){const a=this.workerCreator();a.addEventListener("message",this._onMessage.bind(this,A)),this.workers[A]=a}}_getIdleWorker(){for(let A=0;A<this.pool;A++)if(!(this.workerStatus&1<<A))return A;return-1}_onMessage(A,a){const o=this.workersResolve[A];if(o&&o(a),this.queue.length){const{resolve:t,msg:n,transfer:i}=this.queue.shift();this.workersResolve[A]=t,this.workers[A].postMessage(n,i)}else this.workerStatus^=1<<A}setWorkerCreator(A){this.workerCreator=A}setWorkerLimit(A){this.pool=A}postMessage(A,a){return new Promise(o=>{const t=this._getIdleWorker();t!==-1?(this._initWorker(t),this.workerStatus|=1<<t,this.workersResolve[t]=o,this.workers[t].postMessage(A,a)):this.queue.push({resolve:o,msg:A,transfer:a})})}dispose(){this.workers.forEach(A=>A.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const wa=0,De=2,Da=1,Re=2,Ra=0,ya=1,va=10,Ma=0,ze=9,je=15,Ze=16,$e=22,At=37,et=43,tt=76,at=83,ae=91,ot=97,it=100,nt=103,st=109,gt=122,rt=123,It=131,Bt=132,Ct=133,lt=134,Et=137,ct=138,Qt=139,ut=140,ht=141,dt=142,mt=145,ft=146,pt=148,St=152,wt=153,Dt=154,Rt=155,yt=156,vt=157,Mt=158,xt=165,Ft=166,Gt=1000054e3,Lt=1000054001,bt=1000054004,Ut=1000054005,oe=1000066e3,Nt=1000066004;class QA{constructor(A,a,o,t){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(A.buffer,A.byteOffset+a,o),this._littleEndian=t,this._offset=0}_nextUint8(){const A=this._dataView.getUint8(this._offset);return this._offset+=1,A}_nextUint16(){const A=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,A}_nextUint32(){const A=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,A}_nextUint64(){const A=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,A}_nextInt32(){const A=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,A}_nextUint8Array(A){const a=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,A);return this._offset+=A,a}_skip(A){return this._offset+=A,this}_scan(A,a=0){const o=this._offset;let t=0;for(;this._dataView.getUint8(this._offset)!==a&&t<A;)t++,this._offset++;return t<A&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+o,t)}}const k=[171,75,84,88,32,50,48,187,13,10,26,10];function ye(e){return new TextDecoder().decode(e)}function xa(e){const A=new Uint8Array(e.buffer,e.byteOffset,k.length);if(A[0]!==k[0]||A[1]!==k[1]||A[2]!==k[2]||A[3]!==k[3]||A[4]!==k[4]||A[5]!==k[5]||A[6]!==k[6]||A[7]!==k[7]||A[8]!==k[8]||A[9]!==k[9]||A[10]!==k[10]||A[11]!==k[11])throw new Error("Missing KTX 2.0 identifier.");const a={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},o=17*Uint32Array.BYTES_PER_ELEMENT,t=new QA(e,k.length,o,!0);a.vkFormat=t._nextUint32(),a.typeSize=t._nextUint32(),a.pixelWidth=t._nextUint32(),a.pixelHeight=t._nextUint32(),a.pixelDepth=t._nextUint32(),a.layerCount=t._nextUint32(),a.faceCount=t._nextUint32(),a.levelCount=t._nextUint32(),a.supercompressionScheme=t._nextUint32();const n=t._nextUint32(),i=t._nextUint32(),s=t._nextUint32(),r=t._nextUint32(),g=t._nextUint64(),B=t._nextUint64(),E=3*Math.max(a.levelCount,1)*8,d=new QA(e,k.length+o,E,!0);for(let w=0,D=Math.max(a.levelCount,1);w<D;w++)a.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});const C=new QA(e,n,i,!0);C._skip(4);const l=C._nextUint16(),I=C._nextUint16(),f=C._nextUint16(),p=C._nextUint16(),h={vendorId:l,descriptorType:I,versionNumber:f,colorModel:C._nextUint8(),colorPrimaries:C._nextUint8(),transferFunction:C._nextUint8(),flags:C._nextUint8(),texelBlockDimension:[C._nextUint8(),C._nextUint8(),C._nextUint8(),C._nextUint8()],bytesPlane:[C._nextUint8(),C._nextUint8(),C._nextUint8(),C._nextUint8(),C._nextUint8(),C._nextUint8(),C._nextUint8(),C._nextUint8()],samples:[]},m=(p/4-6)/4;for(let w=0;w<m;w++){const D={bitOffset:C._nextUint16(),bitLength:C._nextUint8(),channelType:C._nextUint8(),samplePosition:[C._nextUint8(),C._nextUint8(),C._nextUint8(),C._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&D.channelType?(D.sampleLower=C._nextInt32(),D.sampleUpper=C._nextInt32()):(D.sampleLower=C._nextUint32(),D.sampleUpper=C._nextUint32()),h.samples[w]=D}a.dataFormatDescriptor.length=0,a.dataFormatDescriptor.push(h);const Q=new QA(e,s,r,!0);for(;Q._offset<r;){const w=Q._nextUint32(),D=Q._scan(w),N=ye(D);if(a.keyValue[N]=Q._nextUint8Array(w-D.byteLength-1),N.match(/^ktx/i)){const _=ye(a.keyValue[N]);a.keyValue[N]=_.substring(0,_.lastIndexOf("\0"))}Q._skip(w%4?4-w%4:0)}if(B<=0)return a;const c=new QA(e,g,B,!0),H=c._nextUint16(),S=c._nextUint16(),T=c._nextUint32(),y=c._nextUint32(),x=c._nextUint32(),G=c._nextUint32(),q=[];for(let w=0,D=Math.max(a.levelCount,1);w<D;w++)q.push({imageFlags:c._nextUint32(),rgbSliceByteOffset:c._nextUint32(),rgbSliceByteLength:c._nextUint32(),alphaSliceByteOffset:c._nextUint32(),alphaSliceByteLength:c._nextUint32()});const L=g+c._offset,v=L+T,b=v+y,F=b+x,P=new Uint8Array(e.buffer,e.byteOffset+L,T),Y=new Uint8Array(e.buffer,e.byteOffset+v,y),K=new Uint8Array(e.buffer,e.byteOffset+b,x),U=new Uint8Array(e.buffer,e.byteOffset+F,G);return a.globalData={endpointCount:H,selectorCount:S,imageDescs:q,endpointsData:P,selectorsData:Y,tablesData:K,extendedData:U},a}let HA,W,$A;const qA={env:{emscripten_notify_memory_growth:function(e){$A=new Uint8Array(W.exports.memory.buffer)}}};class Fa{init(){return HA||(HA=typeof fetch<"u"?fetch("data:application/wasm;base64,"+ve).then(A=>A.arrayBuffer()).then(A=>WebAssembly.instantiate(A,qA)).then(this._init):WebAssembly.instantiate(Buffer.from(ve,"base64"),qA).then(this._init),HA)}_init(A){W=A.instance,qA.env.emscripten_notify_memory_growth(0)}decode(A,a=0){if(!W)throw new Error("ZSTDDecoder: Await .init() before decoding.");const o=A.byteLength,t=W.exports.malloc(o);$A.set(A,t),a=a||Number(W.exports.ZSTD_findDecompressedSize(t,o));const n=W.exports.malloc(a),i=W.exports.ZSTD_decompress(n,a,t,o),s=$A.slice(n,n+i);return W.exports.free(t),W.exports.free(n),s}}const ve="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Ga="display-p3",La="display-p3-linear";({...Ot.spaces[te]});const ba=new URL(""+new URL("basis_transcoder-VXdx5NbI.wasm",import.meta.url).href,import.meta.url).toString(),Ua=new URL(""+new URL("basis_transcoder-o4Hde_L7.js",import.meta.url).href,import.meta.url).toString(),JA=new WeakMap;let PA=0,YA;class J extends Wt{constructor(A){super(A),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Sa,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(A){return this.transcoderPath=A,this}setWorkerLimit(A){return this.workerPool.setWorkerLimit(A),this}async detectSupportAsync(A){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await A.init(),this.detectSupport(A)}detectSupport(A){return A.isWebGPURenderer===!0?this.workerConfig={astcSupported:A.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:A.hasFeature("texture-compression-etc1"),etc2Supported:A.hasFeature("texture-compression-etc2"),dxtSupported:A.hasFeature("texture-compression-s3tc"),bptcSupported:A.hasFeature("texture-compression-bc"),pvrtcSupported:A.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:A.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:A.extensions.has("WEBGL_compressed_texture_astc")&&A.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:A.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:A.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:A.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:A.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:A.extensions.has("WEBGL_compressed_texture_pvrtc")||A.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){const A=new kA(this.manager);A.setPriority(this.priority),A.setCache(this.cache),A.setWithCredentials(this.withCredentials);const a=new kA(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setWithCredentials(this.withCredentials),a.setResponseType("arraybuffer");let o,t;this.transcoderPath===""?(o=A.loadAsync(Ua),t=a.loadAsync(ba)):(A.setPath(this.transcoderPath),o=A.loadAsync("basis_transcoder.js"),a.setPath(this.transcoderPath),t=a.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([o,t]).then(([n,i])=>{const s=J.BasisWorker.toString(),r=["/* constants */","let _EngineFormat = "+JSON.stringify(J.EngineFormat),"let _EngineType = "+JSON.stringify(J.EngineType),"let _TranscoderFormat = "+JSON.stringify(J.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(J.BasisFormat),"/* basis_transcoder.js */",n,"/* worker */",s.substring(s.indexOf("{")+1,s.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([r])),this.transcoderBinary=i,this.workerPool.setWorkerCreator(()=>{const g=new Worker(this.workerSourceURL),B=this.transcoderBinary.slice(0);return g.postMessage({type:"init",config:this.workerConfig,transcoderBinary:B},[B]),g})}),PA>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),PA++}return this.transcoderPending}load(A,a,o,t){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const n=new kA(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setPath(this.path),n.setCrossOrigin(this.crossOrigin),n.setWithCredentials(this.withCredentials),n.setRequestHeader(this.requestHeader),n.setResponseType("arraybuffer"),n.load(A,i=>{this.parse(i,a,t)},o,t)}parse(A,a,o){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(JA.has(A))return JA.get(A).promise.then(a).catch(o);this._createTexture(A).then(t=>a?a(t):null).catch(o)}_createTextureFrom(A,a){const{type:o,error:t,data:{faces:n,width:i,height:s,format:r,type:g,dfdFlags:B}}=A;if(o==="error")return Promise.reject(t);let E;if(a.faceCount===6)E=new ke(n,r,g);else{const d=n[0].mipmaps;E=a.layerCount>1?new Vt(d,i,s,a.layerCount,r,g):new Te(d,i,s,r,g)}return E.minFilter=n[0].mipmaps.length===1?Z:_e,E.magFilter=Z,E.generateMipmaps=!1,E.needsUpdate=!0,E.colorSpace=kt(a),E.premultiplyAlpha=!!(B&Da),E}async _createTexture(A,a={}){const o=xa(new Uint8Array(A)),t=o.vkFormat===oe&&o.dataFormatDescriptor[0].colorModel===167;if(!(o.vkFormat===Ma||t&&!this.workerConfig.astcHDRSupported))return Ta(o);const i=a,s=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:A,taskConfig:i},[A])).then(r=>this._createTextureFrom(r.data,o));return JA.set(A,{promise:s}),s}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),PA--}}J.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};J.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};J.EngineFormat={RGBAFormat:V,RGBA_ASTC_4x4_Format:bA,RGB_BPTC_UNSIGNED_Format:ga,RGBA_BPTC_Format:XA,RGBA_ETC2_EAC_Format:qe,RGBA_PVRTC_4BPPV1_Format:VA,RGBA_S3TC_DXT5_Format:zA,RGB_ETC1_Format:sa,RGB_ETC2_Format:He,RGB_PVRTC_4BPPV1_Format:na,RGBA_S3TC_DXT1_Format:jA};J.EngineType={UnsignedByteType:u,HalfFloatType:oA,FloatType:mA};J.BasisWorker=function(){let e,A,a;const o=_EngineFormat,t=_EngineType,n=_TranscoderFormat,i=_BasisFormat;self.addEventListener("message",function(l){const I=l.data;switch(I.type){case"init":e=I.config,s(I.transcoderBinary);break;case"transcode":A.then(()=>{try{const{faces:f,buffers:p,width:h,height:m,hasAlpha:Q,format:c,type:H,dfdFlags:S}=r(I.buffer);self.postMessage({type:"transcode",id:I.id,data:{faces:f,width:h,height:m,hasAlpha:Q,format:c,type:H,dfdFlags:S}},p)}catch(f){console.error(f),self.postMessage({type:"error",id:I.id,error:f.message})}});break}});function s(l){A=new Promise(I=>{a={wasmBinary:l,onRuntimeInitialized:I},BASIS(a)}).then(()=>{a.initializeBasis(),a.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function r(l){const I=new a.KTX2File(new Uint8Array(l));function f(){I.close(),I.delete()}if(!I.isValid())throw f(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let p;if(I.isUASTC())p=i.UASTC;else if(I.isETC1S())p=i.ETC1S;else if(I.isHDR())p=i.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const h=I.getWidth(),m=I.getHeight(),Q=I.getLayers()||1,c=I.getLevels(),H=I.getFaces(),S=I.getHasAlpha(),T=I.getDFDFlags(),{transcoderFormat:y,engineFormat:x,engineType:G}=E(p,h,m,S);if(!h||!m||!c)throw f(),new Error("THREE.KTX2Loader:	Invalid texture");if(!I.startTranscoding())throw f(),new Error("THREE.KTX2Loader: .startTranscoding failed");const q=[],L=[];for(let v=0;v<H;v++){const b=[];for(let F=0;F<c;F++){const P=[];let Y,K;for(let w=0;w<Q;w++){const D=I.getImageLevelInfo(F,w,v);v===0&&F===0&&w===0&&(D.origWidth%4!==0||D.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),c>1?(Y=D.origWidth,K=D.origHeight):(Y=D.width,K=D.height);let N=new Uint8Array(I.getImageTranscodedSizeInBytes(F,w,0,y));const _=I.transcodeImage(N,F,w,v,y,0,-1,-1);if(G===t.HalfFloatType&&(N=new Uint16Array(N.buffer,N.byteOffset,N.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!_)throw f(),new Error("THREE.KTX2Loader: .transcodeImage failed.");P.push(N)}const U=C(P);b.push({data:U,width:Y,height:K}),L.push(U.buffer)}q.push({mipmaps:b,width:h,height:m,format:x,type:G})}return f(),{faces:q,buffers:L,width:h,height:m,hasAlpha:S,dfdFlags:T,format:x,type:G}}const g=[{if:"astcSupported",basisFormat:[i.UASTC],transcoderFormat:[n.ASTC_4x4,n.ASTC_4x4],engineFormat:[o.RGBA_ASTC_4x4_Format,o.RGBA_ASTC_4x4_Format],engineType:[t.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.BC7_M5,n.BC7_M5],engineFormat:[o.RGBA_BPTC_Format,o.RGBA_BPTC_Format],engineType:[t.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.BC1,n.BC3],engineFormat:[o.RGBA_S3TC_DXT1_Format,o.RGBA_S3TC_DXT5_Format],engineType:[t.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.ETC1,n.ETC2],engineFormat:[o.RGB_ETC2_Format,o.RGBA_ETC2_EAC_Format],engineType:[t.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.ETC1],engineFormat:[o.RGB_ETC1_Format],engineType:[t.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.PVRTC1_4_RGB,n.PVRTC1_4_RGBA],engineFormat:[o.RGB_PVRTC_4BPPV1_Format,o.RGBA_PVRTC_4BPPV1_Format],engineType:[t.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[i.UASTC_HDR],transcoderFormat:[n.BC6H],engineFormat:[o.RGB_BPTC_UNSIGNED_Format],engineType:[t.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.RGBA32,n.RGBA32],engineFormat:[o.RGBAFormat,o.RGBAFormat],engineType:[t.UnsignedByteType,t.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[i.UASTC_HDR],transcoderFormat:[n.RGBA_HALF],engineFormat:[o.RGBAFormat],engineType:[t.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],B={[i.ETC1S]:g.filter(l=>l.basisFormat.includes(i.ETC1S)).sort((l,I)=>l.priorityETC1S-I.priorityETC1S),[i.UASTC]:g.filter(l=>l.basisFormat.includes(i.UASTC)).sort((l,I)=>l.priorityUASTC-I.priorityUASTC),[i.UASTC_HDR]:g.filter(l=>l.basisFormat.includes(i.UASTC_HDR)).sort((l,I)=>l.priorityHDR-I.priorityHDR)};function E(l,I,f,p){const h=B[l];for(let m=0;m<h.length;m++){const Q=h[m];if(Q.if&&!e[Q.if]||!Q.basisFormat.includes(l)||p&&Q.transcoderFormat.length<2||Q.needsPowerOfTwo&&!(d(I)&&d(f)))continue;const c=Q.transcoderFormat[p?1:0],H=Q.engineFormat[p?1:0],S=Q.engineType[0];return{transcoderFormat:c,engineFormat:H,engineType:S}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function d(l){return l<=2?!0:(l&l-1)===0&&l!==0}function C(l){if(l.length===1)return l[0];let I=0;for(let h=0;h<l.length;h++){const m=l[h];I+=m.byteLength}const f=new Uint8Array(I);let p=0;for(let h=0;h<l.length;h++){const m=l[h];f.set(m,p),p+=m.byteLength}return f}};const Na=new Set([V,ZA,dA,hA]),ka=new Set([ae]),KA={[st]:V,[nt]:dA,[it]:hA,[ot]:V,[at]:dA,[tt]:hA,[ae]:V,[et]:V,[At]:V,[$e]:dA,[Ze]:dA,[je]:hA,[ze]:hA,[rt]:ZA,[gt]:ZA,[St]:qe,[pt]:He,[wt]:aa,[Dt]:ta,[Rt]:ea,[yt]:Aa,[oe]:bA,[Mt]:bA,[vt]:bA,[Nt]:TA,[Ft]:TA,[xt]:TA,[lt]:jA,[Ct]:jA,[Bt]:de,[It]:de,[ct]:zA,[Et]:zA,[ut]:$t,[Qt]:Zt,[dt]:jt,[ht]:zt,[ft]:XA,[mt]:XA,[Ut]:VA,[Lt]:VA,[bt]:he,[Gt]:he},tA={[st]:mA,[nt]:mA,[it]:mA,[ot]:oA,[at]:oA,[tt]:oA,[ae]:Ye,[et]:u,[At]:u,[$e]:u,[Ze]:u,[je]:u,[ze]:u,[rt]:Pe,[gt]:Je,[St]:u,[pt]:u,[wt]:u,[Dt]:u,[Rt]:u,[yt]:u,[oe]:oA,[Mt]:u,[vt]:u,[Nt]:oA,[Ft]:u,[xt]:u,[lt]:u,[Ct]:u,[Bt]:u,[It]:u,[ct]:u,[Et]:u,[ut]:u,[Qt]:u,[dt]:u,[ht]:u,[ft]:u,[mt]:u,[Ut]:u,[Lt]:u,[bt]:u,[Gt]:u};async function Ta(e){const{vkFormat:A}=e;if(KA[A]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+A);tA[A]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+A);let a;e.supercompressionScheme===De&&(YA||(YA=new Promise(async i=>{const s=new Fa;await s.init(),i(s)})),a=await YA);const o=[];for(let i=0;i<e.levels.length;i++){const s=Math.max(1,e.pixelWidth>>i),r=Math.max(1,e.pixelHeight>>i),g=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,B=e.levels[i];let E;if(e.supercompressionScheme===wa)E=B.levelData;else if(e.supercompressionScheme===De)E=a.decode(B.levelData,B.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;tA[A]===mA?d=new Float32Array(E.buffer,E.byteOffset,E.byteLength/Float32Array.BYTES_PER_ELEMENT):tA[A]===oA||tA[A]===Ye?d=new Uint16Array(E.buffer,E.byteOffset,E.byteLength/Uint16Array.BYTES_PER_ELEMENT):tA[A]===Pe||tA[A]===Je?d=new Uint32Array(E.buffer,E.byteOffset,E.byteLength/Uint32Array.BYTES_PER_ELEMENT):d=E,o.push({data:d,width:s,height:r,depth:g})}const t=e.levelCount===0||o.length>1;let n;if(Na.has(KA[A]))n=e.pixelDepth===0?new WA(o[0].data,e.pixelWidth,e.pixelHeight):new oa(o[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),n.mipmaps=o,n.minFilter=t?ia:me,n.magFilter=me,n.generateMipmaps=e.levelCount===0,n.normalized=ka.has(A);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(e.faceCount===6){const i=[];for(let s=0;s<6;s++){const r=[];for(const g of o){const B=g.data.length/6;r.push({data:g.data.subarray(s*B,(s+1)*B),width:g.width,height:g.height})}i.push({mipmaps:r,width:e.pixelWidth,height:e.pixelHeight})}n=new ke(i)}else n=new Te(o,e.pixelWidth,e.pixelHeight);n.minFilter=t?_e:Z,n.magFilter=Z}return n.type=tA[A],n.format=KA[A],n.colorSpace=kt(e),n.needsUpdate=!0,n}function kt(e){const A=e.dataFormatDescriptor[0];return A.colorPrimaries===ya?A.transferFunction===Re?te:Xt:A.colorPrimaries===va?A.transferFunction===Re?Ga:La:A.colorPrimaries===Ra?BA:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${A.colorPrimaries}"`),BA)}const _a=new Ke,OA=new Map,aA=new Map;let j=null;function Ha(e){if(!e||typeof window>"u")return null;j||(j=new J,j.setTranscoderPath("./basis/"));try{j.detectSupport(e)}catch{}return j}function Me(e,A,a=!1){return e&&(e.wrapS=a?iA:Oe,e.wrapT=iA,e.anisotropy=8,e.colorSpace=A?te:BA,e.needsUpdate=!0,e)}function X(e,A,a=!0,o=!1){if(!e)return null;if(OA.has(e)){const s=OA.get(e);return A&&A(s),s}if(aA.has(e))return A&&aA.get(e).push(A),null;const t=A?[A]:[];aA.set(e,t);const n=s=>{Me(s,a,o),OA.set(e,s);const r=aA.get(e)||[];aA.delete(e);for(let g=0;g<r.length;g++)r[g](s)};if(e.endsWith(".ktx2")&&j)return j.load(e,s=>n(s),void 0,()=>{aA.delete(e)}),null;const i=_a.load(e,s=>n(s),void 0,()=>{aA.delete(e)});return Me(i,a,o),i}function so(e,A,{isColor:a=!0,clamp:o=!0,renderer:t=null}={}){return e?(!j&&t&&Ha(t),X(e,A,a,o)):null}function go(e,A){if(!e||!A)return!1;const a=String(A).toLowerCase(),o=la[a];if(!o)return!1;if(e.userData?.hero4kRequested===a)return!0;e.userData.hero4kRequested=a;const t=e.userData?.terrestrialUniforms,n=e.userData?.cloudUniforms;return o.map&&X(o.map,i=>{t&&t.uMap?t.uMap.value=i:e.material&&"map"in e.material&&(e.material.map=i,e.material.needsUpdate=!0)},!0),o.normalSpec&&t&&t.uNormalMap?X(o.normalSpec,i=>{t.uNormalMap.value=i,t.uHasNormalMap.value=2},!1):o.normal&&t&&t.uNormalMap&&X(o.normal,i=>{t.uNormalMap.value=i,t.uHasNormalMap.value=1},!1),o.night&&t&&t.uNightMap&&X(o.night,i=>{t.uNightMap.value=i,t.uHasNightMap.value=1},!0),o.clouds&&X(o.clouds,i=>{t&&t.uCloudMap&&(t.uCloudMap.value=i,t.uHasCloudMap.value=1),n&&n.uCloudMap&&(n.uCloudMap.value=i,n.uHasCloudMap.value=1)},!1),!0}const GA={exo_temperate_archipelago:{arch:"temperate_archipelago"},exo_temperate_pangaea:{arch:"temperate_pangaea"},exo_kepler186f:{arch:"temperate_archipelago",tint:16047316},trappist1e:{arch:"temperate_pangaea",tint:15265784},trappist1f:{arch:"eyeball",tint:14479103},trappist1g:{arch:"hycean",tint:13691135},trappist1d:{arch:"temperate_archipelago",tint:15787736},t1b:{arch:"carbon_world",tint:8812658},t1c:{arch:"carbon_world",tint:11573384},t1d:{arch:"temperate_archipelago",tint:15787736},t1e:{arch:"temperate_pangaea",tint:15265784},t1f:{arch:"eyeball",tint:14479103},t1g:{arch:"hycean",tint:13691135},t1h:{arch:"arid_ice",tint:14083830},"Proxima b":{arch:"eyeball"},exo_eyeball:{arch:"eyeball"},exo_hycean:{arch:"hycean"},hycean:{arch:"hycean"},exo_k218b:{arch:"hycean",tint:13629695},k218:{arch:"hycean",tint:13629695},exo_55cnce:{arch:"lava_55cnce"},exo_lava:{arch:"lava_55cnce"},lavaworld:{arch:"lava_55cnce"},exo_pulsar_draugr:{arch:"carbon_world",tint:12110056},trappist1b:{arch:"carbon_world",tint:8812658},trappist1c:{arch:"carbon_world",tint:11573384},exo_super_venus:{arch:"super_venus"},exo_arid_ice:{arch:"arid_ice"},trappist1h:{arch:"arid_ice",tint:14083830},exo_carbon_world:{arch:"carbon_world"},exo_chthonian_core:{arch:"carbon_world",tint:15778480},exo_hotjup:{arch:"hot_jupiter"},hotjup:{arch:"hot_jupiter"},exo_51pegb:{arch:"hot_jupiter",tint:16767144},exo_hd189733b:{arch:"hot_jupiter",tint:5149951},exo_wasp12b:{arch:"hot_jupiter",tint:16744536},exo_iron_rain:{arch:"hot_jupiter",tint:16751212},exo_hr8799:{arch:"hot_jupiter",tint:16758914},exo_j1407b:{arch:"hot_jupiter",tint:16046244},exo_sand_puff:{arch:"super_venus",tint:15915188},exo_kepler16b:{arch:"warm_subneptune",tint:15455920},exo_gj436b:{arch:"warm_subneptune",tint:10137343},exo_hd110067_inner:{arch:"warm_subneptune",tint:16173984},exo_hd110067_outer:{arch:"warm_subneptune",tint:11596031},exo_methane_subneptune:{arch:"warm_subneptune",tint:8837375},rogue:{arch:"warm_subneptune",tint:8943800}},Tt=new Set(["solar","orbital","moons","sky","cave","dualrealms"]);function qa(e,A="solar",a=null){if(Tt.has(A))return null;const o=a?.tex||a?.texKey||a?.atmoKey||"";if(o&&GA[o])return GA[o];const t=String(e||"");return GA[t]?GA[t]:_t.has(A)&&t==="earth"?{arch:"lava_55cnce"}:A==="trappist"&&t==="earth"?{arch:"temperate_pangaea",tint:15265784}:Ht.has(A)&&t==="earth"?{arch:A==="k218"?"hycean":"temperate_archipelago"}:qt.has(A)&&t==="earth"?{arch:"hot_jupiter"}:null}function Ja(e,A,a="solar",o=null){if(!e)return!1;const t=qa(A,a,o);if(!t)return!1;const n=Ea[t.arch];if(!n)return!1;if(e.userData?.exoPbrRequested===t.arch)return!0;e.userData.exoPbrRequested=t.arch;const i=e.userData?.terrestrialUniforms;if(!i)return!1;if(t.tint&&i.uTint){const s=new z(o?.surfaceMod?.tintHex??16777215),r=new z(t.tint);i.uTint.value.copy(s).multiply(r)}return n.map&&X(n.map,s=>{i.uMap&&(i.uMap.value=s)},!0),n.normalSpec&&i.uNormalMap&&X(n.normalSpec,s=>{i.uNormalMap.value=s,i.uHasNormalMap.value=2,i.uNormalStrength&&(i.uNormalStrength.value=t.arch==="hycean"?.65:1.35),t.arch==="carbon_world"&&i.uSpecStrength&&(i.uSpecStrength.value=.42)},!1),n.emissive&&i.uEmissiveMap&&X(n.emissive,s=>{i.uEmissiveMap.value=s,i.uHasEmissiveMap.value=1},!0),!0}const fA=[],pA=[],SA=[],uA=new M,xe=new M,LA=new M,Pa=new M(0,0,1),Fe=new ra,Ya=new M(0,1,0),R={earth:{mode:0,bumpScale:.42,normalStrength:1.85,microRelief:0,microFreq:18,specPower:68,specStrength:1.05,atmoTint:4106495,atmoHaze:.28,sunsetCol:16740400,sunsetStrength:.36,nightGlowStrength:1.55,cloudShadowStrength:.42,cloudDensity:.5,cloudSwirl:1.2,aurora:"earth"},mars:{mode:1,bumpScale:.36,normalStrength:.9,microRelief:0,microFreq:14,specPower:38,specStrength:.42,atmoTint:15110752,atmoHaze:.18,sunsetCol:7253728,sunsetStrength:.36,nightGlowStrength:0,cloudShadowStrength:0},venus:{mode:2,bumpScale:0,microRelief:0,microFreq:9,specPower:18,specStrength:.04,atmoTint:16769698,atmoHaze:.32,sunsetCol:15238696,sunsetStrength:.34,nightGlowStrength:.16,cloudShadowStrength:0,bandFreq:7,turbStrength:0,minnaertK:.72},mercury:{mode:3,bumpScale:.48,microRelief:0,microFreq:18,specPower:12,specStrength:.04,atmoTint:0,atmoHaze:0,sunsetCol:0,sunsetStrength:0,nightGlowStrength:0,cloudShadowStrength:0},moon:{mode:3,bumpScale:.5,normalStrength:1.15,microRelief:0,microFreq:18,specPower:10,specStrength:.03,atmoTint:0,atmoHaze:0,sunsetCol:0,sunsetStrength:0,nightGlowStrength:0,cloudShadowStrength:0},exo_ocean:{mode:4,bumpScale:.62,microRelief:.58,microFreq:16,specPower:58,specStrength:.98,atmoTint:4114674,atmoHaze:.28,sunsetCol:16739896,sunsetStrength:.38,nightGlowStrength:0,cloudShadowStrength:.38,cloudDensity:.48,cloudSwirl:.95},exo_lava:{mode:5,bumpScale:.72,microRelief:.88,microFreq:18,specPower:22,specStrength:.16,atmoTint:16736802,atmoHaze:.18,sunsetCol:16731160,sunsetStrength:.32,nightGlowStrength:1.45,cloudShadowStrength:0,lavaCoverage:1},io:{mode:5,bumpScale:.38,microRelief:0,microFreq:18,specPower:16,specStrength:.06,atmoTint:16762980,atmoHaze:.04,sunsetCol:16746544,sunsetStrength:.08,nightGlowStrength:.65,cloudShadowStrength:0,lavaCoverage:.28},icy_world:{mode:6,bumpScale:.38,microRelief:0,microFreq:12,specPower:48,specStrength:.24,atmoTint:7783672,atmoHaze:.05,sunsetCol:8568575,sunsetStrength:.06,nightGlowStrength:0,cloudShadowStrength:0},pluto:{mode:6,bumpScale:.42,normalStrength:.68,microRelief:0,microFreq:11,specPower:40,specStrength:.18,atmoTint:6601983,atmoHaze:.16,sunsetCol:8961791,sunsetStrength:.22,nightGlowStrength:0,cloudShadowStrength:0},titan:{mode:7,bumpScale:.16,microRelief:0,microFreq:11,specPower:48,specStrength:.36,atmoTint:15771194,atmoHaze:.42,sunsetCol:7125247,sunsetStrength:.34,nightGlowStrength:0,cloudShadowStrength:0},jupiter:{mode:8,bumpScale:0,microRelief:0,microFreq:14,specPower:14,specStrength:0,atmoTint:10405104,atmoHaze:.2,sunsetCol:14459492,sunsetStrength:.22,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:17.5,turbStrength:0,minnaertK:.72,aurora:"jupiter"},saturn:{mode:8,bumpScale:0,microRelief:0,microFreq:12,specPower:14,specStrength:0,atmoTint:15521952,atmoHaze:.22,sunsetCol:14064468,sunsetStrength:.24,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:21,turbStrength:0,minnaertK:.74,aurora:"saturn"},uranus:{mode:8,bumpScale:0,microRelief:0,microFreq:10,specPower:16,specStrength:0,atmoTint:7793394,atmoHaze:.34,sunsetCol:5025496,sunsetStrength:.22,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:9.5,turbStrength:0,polarHood:.22,minnaertK:.68},neptune:{mode:8,bumpScale:0,microRelief:0,microFreq:12,specPower:18,specStrength:0,atmoTint:3901183,atmoHaze:.34,sunsetCol:5425407,sunsetStrength:.24,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:16,turbStrength:0,minnaertK:.68,cirrusStreaks:.62},exo_giant:{mode:8,bumpScale:.26,microRelief:.48,microFreq:13.5,specPower:16,specStrength:.05,atmoTint:9222376,atmoHaze:.28,sunsetCol:15240774,sunsetStrength:.3,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:14,turbStrength:.56,minnaertK:.72}},Ge=new Set(["Europa","Enceladus","Ganymede","Triton","Dione","Tethys","Miranda","Ariel","Titania","Iapetus","exo_arid_ice","eris","makemake","sedna"]),Ka=new Set(["mercury","moon","Phobos","Deimos","Callisto","Mimas","Rhea","Umbriel","Oberon","Charon","ceres","vesta","pallas","exo_carbon_world","exo_chthonian_core"]),Le=new Set(["kepler186","exo_kepler186f","hycean","exo_hycean","k218","exo_k218b","exo_eyeball","exo_temperate_archipelago","exo_temperate_pangaea","t1d","t1e","t1f","t1g","Proxima b","yama"]),be=new Set(["lavaworld","exo_lava","exo_55cnce","exo_pulsar_draugr"]),Ue=new Set(["jupiter","saturn","uranus","neptune","dionysus","hotjup","exo_hotjup","exo_hd189733b","exo_wasp12b","exo_iron_rain","exo_gj436b","exo_j1407b","exo_kepler16b","exo_hr8799","exo_51pegb","exo_hd110067_inner","exo_hd110067_outer","exo_methane_subneptune","exo_sand_puff","rogue","hd189733","wasp12","gj436","j1407b","kepler16","hr8799","peg51","hd110067"]),_t=new Set(["cnc55","toi849b","kepler1520b"]),Ht=new Set(["lhs1140","kepler186","k218","trappist"]),qt=new Set(["hd189733","wasp12","wasp76b","kelt9b","gj436","j1407b","kepler16","hr8799","peg51","hd110067","betapic","pds70","wasp107b","hd80606b","wd1856b","psoj318"]);function Oa(e,A="solar",a=null){if(a&&a.terrestrialProfile&&R[a.terrestrialProfile])return R[a.terrestrialProfile];const o=String(e||"");if(!o)return null;if(o==="jupiter"||o==="saturn"||o==="uranus"||o==="neptune")return R[o];if(o==="Titan")return R.titan;if(o==="pluto")return R.pluto;if(o==="Io")return R.io;if(o==="venus"||o==="dr_venus"||o==="exo_super_venus")return R.venus;if(o==="mars"||o==="dr_mars")return R.mars;if(o==="earth"){if(A==="solar"||A==="planets"||A==="dualrealms"||A==="orbital")return R.earth;if(_t.has(A))return R.exo_lava;if(Ht.has(A))return R.exo_ocean;if(qt.has(A))return R.exo_giant;if(a&&a.texKey){if(be.has(a.texKey))return R.exo_lava;if(Le.has(a.texKey))return R.exo_ocean;if(Ue.has(a.texKey))return R.exo_giant;if(Ge.has(a.texKey))return R.icy_world}return null}return be.has(o)?R.exo_lava:Le.has(o)?R.exo_ocean:Ge.has(o)?R.icy_world:Ka.has(o)?o==="mercury"?R.mercury:R.moon:Ue.has(o)||a&&a.sudarskyCloud?R.exo_giant:null}const Wa=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNorm;
varying vec3 vWorldTan;
varying vec3 vWorldBitan;
varying vec3 vLocal;
varying vec3 vLocalTan;
varying vec3 vLocalBitan;

void main() {
  vUv = uv;
  vLocal = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;

  // Exact OpenGL tangent frame matching Three.js SphereGeometry UV (+u = East, +v = North)
  vec3 nLocal = normalize(normal);
  vec3 tLocal = vec3(nLocal.z, 0.0, -nLocal.x);
  if (length(tLocal) < 0.001) tLocal = vec3(1.0, 0.0, 0.0);
  tLocal = normalize(tLocal);
  vec3 bLocal = normalize(cross(nLocal, tLocal));

  vLocalTan = tLocal;
  vLocalBitan = bLocal;
  vWorldNorm = normalize(mat3(modelMatrix) * nLocal);
  vWorldTan = normalize(mat3(modelMatrix) * tLocal);
  vWorldBitan = normalize(mat3(modelMatrix) * bLocal);

  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Va=`
precision highp float;
#include <common>
#include <logdepthbuf_pars_fragment>

uniform sampler2D uMap;
uniform sampler2D uAux;
uniform float uHasAux;
uniform sampler2D uNormalMap;
uniform float uHasNormalMap; // 0=none, 1=RGB tangent normal (MOLA/LOLA), 2=packed Earth (R=Nx, G=Ny, B=OceanSpec)
uniform float uNormalStrength;
uniform sampler2D uNightMap;
uniform float uHasNightMap;
uniform sampler2D uEmissiveMap;
uniform float uHasEmissiveMap;
uniform sampler2D uCloudMap;
uniform float uHasCloudMap;
uniform float uMode;
uniform float uTime;
uniform float uCloudTime;
uniform vec3 uSunPos;
uniform float uSunlight;
uniform vec3 uStarColor;
uniform float uPlanetR;
uniform vec3 uPlanetPos;
uniform float uBumpScale;
uniform float uMicroRelief;
uniform float uMicroFreq;
uniform float uSpecPower;
uniform float uSpecStrength;
uniform vec3 uAtmoTint;
uniform float uAtmoHaze;
uniform vec3 uSunsetCol;
uniform float uSunsetStrength;
uniform float uNightGlowStrength;
uniform float uCloudShadow;
uniform float uCloudDensity;
uniform float uCloudSwirl;
uniform float uBandFreq;
uniform float uTurbStrength;
uniform float uMinnaertK;
uniform float uCirrusStreaks;
uniform float uPolarHood;
uniform float uLavaCoverage;
uniform float uIceLat;
uniform float uUvShift;
uniform vec3 uTint;
// Ring-on-planet shadow uniforms: x = enabled (0/1), y = innerR, z = outerR
uniform vec3 uRingShadow;
uniform vec3 uRingNormal;
// Hillaire (2020) Transmittance LUT for true physical sunset reddening & view aerial extinction
uniform sampler2D uTransmittanceLUT;
uniform float uHasTransmittance;
uniform float uAtmoRt;
// Real-time analytic Moon-on-Planet & Planet-on-Moon eclipse casters: xyz = worldPos, w = radius
uniform vec4 uEclipseCasters[4];
uniform float uEclipseCount;
uniform float uSunRadius;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNorm;
varying vec3 vWorldTan;
varying vec3 vWorldBitan;
varying vec3 vLocal;
varying vec3 vLocalTan;
varying vec3 vLocalBitan;

${Ve}
#ifdef USE_CLOUD_SHADOW
${ha}
#endif
#ifdef USE_RING_SHADOW
${da}
#endif
${Xe}

// Analytic solar-disk angular occlusion (Umbra + smooth Penumbra + Earth Blood-Moon refraction!)
float evalEclipseShadow(vec3 worldPos, vec3 sunPos, out vec3 bloodTint) {
  bloodTint = vec3(0.0);
  if (uEclipseCount < 0.5 || uSunlight < 0.5) return 1.0;
  vec3 toSun = sunPos - worldPos;
  float dSun = length(toSun);
  if (dSun < 1e-4) return 1.0;
  vec3 L = toSun / dSun;
  float angSun = clamp(uSunRadius / dSun, 0.004, 0.14);
  float minVis = 1.0;
  for (int i = 0; i < 4; i++) {
    if (float(i) >= uEclipseCount) break;
    vec4 caster = uEclipseCasters[i];
    if (caster.w <= 1e-4) continue;
    vec3 toCast = caster.xyz - worldPos;
    float along = dot(toCast, L);
    // Strict shadow-cone cull (along > caster.w AND perp < caster.w + along*tan(angSun)):
    // eliminates the atan(r, 0+) = PI/2 plane-intersection singularity that drew 1px dotted circles/arcs!
    if (along <= caster.w || along >= dSun) continue;
    float perp = length(toCast - L * along);
    if (perp >= caster.w + along * (angSun * 1.04)) continue;
    float dCast = max(length(toCast), caster.w + 1e-4);
    float angCast = asin(clamp(caster.w / dCast, 0.0, 1.0));
    float angSep = asin(clamp(perp / dCast, 0.0, 1.0));
    if (angSep >= angCast + angSun) continue;
    float occ = 0.0;
    if (angSep <= abs(angCast - angSun)) {
      occ = (angCast >= angSun) ? 1.0 : clamp((angCast * angCast) / max(1e-5, angSun * angSun), 0.0, 0.96);
    } else {
      float u = clamp((angCast + angSun - angSep) / max(1e-5, 2.0 * min(angCast, angSun)), 0.0, 1.0);
      float s = u * u * (3.0 - 2.0 * u);
      float maxOcc = (angCast >= angSun) ? 1.0 : clamp((angCast * angCast) / max(1e-5, angSun * angSun), 0.0, 0.96);
      occ = s * maxOcc;
    }
    minVis = min(minVis, 1.0 - occ);
    if (caster.w > uPlanetR * 1.45 && occ > 0.25) {
      float umbraDepth = smoothstep(0.35, 0.98, occ);
      bloodTint = max(bloodTint, vec3(0.32, 0.055, 0.018) * umbraDepth);
    }
  }
  return clamp(minVis, 0.0, 1.0);
}

float lumaOf(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

float heightAt(vec2 uv) {
  float h = lumaOf(texture2D(uMap, uv).rgb);
  if (uHasAux > 0.5) {
    h = texture2D(uAux, uv).b;
  }
  return h;
}

#ifdef USE_EXO_PROCEDURAL
// Fast seam-free 3D procedural micro-heightfield strictly for unmapped exoplanets
// (real Solar System worlds compile WITHOUT this block for instant D3D11 startup!)
float evalMicroHeight(vec3 dir, float mode, float freq) {
  float h = pFbm3(dir * freq);
  if (abs(mode - 4.0) < 0.5) {
    h = pRidgedFbm3(dir * freq) * 0.65 + pFbm3(dir * (freq * 1.85)) * 0.35;
  } else if (abs(mode - 5.0) < 0.5) {
    h = pRidgedFbm3(dir * (freq * 0.9)) * 0.75 + pFbm3(dir * (freq * 1.9)) * 0.25;
  }
  return h;
}

vec2 evalMicroGrad(vec3 dir, vec3 tL, vec3 bL, float mode, float freq) {
  float eps = 0.0028;
  float h0 = evalMicroHeight(dir, mode, freq);
  float ht = evalMicroHeight(normalize(dir + tL * eps), mode, freq);
  float hb = evalMicroHeight(normalize(dir + bL * eps), mode, freq);
  return vec2(h0 - ht, h0 - hb) / eps;
}
#endif

vec3 safeNorm(vec3 v, vec3 fb) {
  float l = length(v);
  return l > 1e-4 ? (v / l) : fb;
}

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = safeNorm(vWorldNorm, vec3(0.0, 1.0, 0.0));
  vec3 T = safeNorm(vWorldTan, vec3(1.0, 0.0, 0.0));
  vec3 B = safeNorm(vWorldBitan, vec3(0.0, 0.0, 1.0));
  vec3 dL = safeNorm(vLocal, vec3(0.0, 1.0, 0.0));
  vec3 tL = safeNorm(vLocalTan, vec3(1.0, 0.0, 0.0));
  vec3 bL = safeNorm(vLocalBitan, vec3(0.0, 0.0, 1.0));

  vec3 toCam = cameraPosition - vWorldPos;
  float camDist = length(toCam);
  vec3 V = toCam / max(camDist, 0.0001);

  vec3 toSun = uSunPos - vWorldPos;
  vec3 L = length(toSun) > 0.001 ? normalize(toSun) : normalize(vec3(1.0, 0.2, 0.5));

  // Distance-fade factor for 3D procedural micro-normals: full crisp relief close-up,
  // silky alias-free attenuation when viewed from afar in the full Solar System!
  float distRatio = camDist / max(uPlanetR, 0.05);
  float closeFade = clamp(1.0 - smoothstep(4.2, 16.0, distRatio), 0.14, 1.0);

  // Never call fract(vUv.x) before texture2D()! Hardware GL_REPEAT wraps seamlessly WITHOUT
  // creating a -1.0 dFdx mipmap discontinuity (which draws a 1-pixel dotted vertical meridian seam!).
  vec2 uvSample = vec2(vUv.x + uUvShift, vUv.y);
  float isGasGiant = step(7.5, uMode);
  float isVenus = step(1.5, uMode) * step(uMode, 2.5);

  // Pillar 5: Domain-warped zonal flow & storm-eddy micro-turbulence (compiled ONLY for exo-giants & Venus!)
  float giantEddy = 0.0;
  float giantStreak = 0.0;
  vec3 giantMicroTint = vec3(1.0);
#ifdef USE_EXO_PROCEDURAL
  if ((isGasGiant > 0.5 || isVenus > 0.5) && uTurbStrength > 0.01) {
    float lat = asin(clamp(dL.y, -1.0, 1.0));
    float eqWeight = cos(lat);
    float driftRate = isVenus > 0.5 ? 0.016 : 0.018;
    float boundedShear = 0.14 * sin(uTime * 0.10) * cos(lat * uBandFreq * 0.45);
    vec3 pFlow = pRotY(dL, -uTime * driftRate + boundedShear);
    vec3 bandEvolve = vec3(0.0, uTime * 0.045, -uTime * 0.025);

    vec3 zCoord = vec3(pFlow.x * 3.8, pFlow.y * max(6.0, uBandFreq * 0.85), pFlow.z * 3.8);
    float q1 = pFbm3(zCoord + vec3(2.3, -1.7, 3.1) + bandEvolve);
    float q2 = pFbm3(zCoord * 2.1 + vec3(q1 * 1.9, -q1 * 0.75, q1 * 1.6) + bandEvolve * 0.65);
    float fineCurl = pFbm3(vec3(pFlow.x * 11.5 + q2 * 2.2, pFlow.y * max(14.0, uBandFreq * 1.65) + q1 * 1.4, pFlow.z * 11.5 - q2 * 2.0) + bandEvolve * 0.5);
    float microWisps = pVNoise3(vec3(pFlow.x * 24.0 + fineCurl * 2.0, pFlow.y * 38.0, pFlow.z * 24.0) + bandEvolve * 0.35);

    giantEddy = (fineCurl - 0.5) * 2.0;
    giantStreak = (microWisps - 0.5) * 2.0;

    float warpScale = uTurbStrength * closeFade * (isVenus > 0.5 ? 0.012 : 0.014);
    float du = (q2 - 0.5) * warpScale * (0.45 + 0.55 * eqWeight) + (fineCurl - 0.5) * warpScale * 0.42;
    float dv = (q1 - 0.5) * warpScale * 0.24 * eqWeight;
    if (isVenus > 0.5) {
      float yWave = 0.014 * eqWeight * sin(dL.y * 5.8) * cos((uvSample.x * 6.28318) - uTime * 0.08);
      du += yWave - uTime * 0.004 * (0.5 + 0.5 * eqWeight);
    }
    uvSample = vec2(uvSample.x + du, clamp(uvSample.y + dv, 0.003, 0.997));

    float detailContrast = (giantEddy * 0.095 + giantStreak * 0.055) * uTurbStrength * closeFade;
    giantMicroTint = vec3(1.0 + detailContrast, 1.0 + detailContrast * 0.92, 1.0 + detailContrast * 0.80);
  }
#endif

  vec3 albedo = texture2D(uMap, uvSample).rgb * uTint * giantMicroTint;

  // Silky authentic Uranus latitudinal methane haze & JWST/Voyager bright polar hood (purely smooth latitude!)
  if (isGasGiant > 0.5 && uPolarHood > 0.01) {
    float absY = abs(dL.y);
    float latBands = 0.985 + 0.025 * sin(absY * 14.0) + 0.015 * cos(absY * 26.0);
    float hood = smoothstep(0.54, 0.92, dL.y) * uPolarHood;
    float southCollar = smoothstep(0.62, 0.90, -dL.y) * uPolarHood * 0.45;
    albedo = albedo * latBands + vec3(0.78, 0.95, 0.98) * (hood + southCollar);
  }

  // Delicate high-altitude stretched horizontal methane cirrus wisps (Neptune Voyager-2 / Hubble scooter streaks!)
  if (isGasGiant > 0.5 && uCirrusStreaks > 0.01) {
    vec3 pJet = pRotY(dL, -uTime * 0.010);
    float jetWarp = pFbm3(vec3(pJet.x * 3.0, pJet.y * 12.0, pJet.z * 3.0));
    float streakBase = pFbm3(vec3(pJet.x * 2.2 + jetWarp * 0.8, pJet.y * 28.0 + jetWarp * 1.4, pJet.z * 2.2));
    float streakFine = pVNoise3(vec3(pJet.x * 5.0, pJet.y * 56.0, pJet.z * 5.0));
    float latBand = exp(-pow((abs(dL.y) - 0.38) / 0.26, 2.0)) + 0.45 * exp(-pow(dL.y / 0.22, 2.0));
    float wisp = smoothstep(0.64, 0.84, streakBase * 0.72 + streakFine * 0.28) * latBand * uCirrusStreaks;
    albedo = mix(albedo, vec3(0.84, 0.94, 1.00), clamp(wisp * 0.58, 0.0, 0.58));
  }

  // Dynamic climate polar ice-cap growth driven by planetary T_eq (all rocky/ocean/ice exoplanets)
  float iceCapMask = 0.0;
  if (uIceLat < 0.99 && (abs(uMode - 4.0) < 0.5 || abs(uMode - 6.0) < 0.5 || abs(uMode - 3.0) < 0.5)) {
    float coastJit = 0.06 * sin(dL.x * 11.0 + uUvShift * 19.0) * cos(dL.z * 9.0 - uUvShift * 13.0);
    iceCapMask = smoothstep(uIceLat - 0.07, uIceLat + 0.07, abs(dL.y) + coastJit);
    albedo = mix(albedo, vec3(0.91, 0.95, 0.99), iceCapMask * 0.88);
  }

  vec3 aux = uHasAux > 0.5 ? texture2D(uAux, vUv).rgb : vec3(0.0);
  vec3 normTex = uHasNormalMap > 0.5 ? texture2D(uNormalMap, uvSample).rgb : vec3(0.5, 0.5, 1.0);

  // Material surface masks (Ocean / Ice / Matte land)
  float oceanMask = 0.0;
  float iceGlossMask = 0.0;
  if (abs(uMode - 0.0) < 0.5) {
    if (uHasNormalMap > 1.5) {
      // Exact 4K NASA coastline specular ocean mask packed into B channel!
      oceanMask = normTex.b;
    } else if (uHasAux > 0.5) {
      oceanMask = aux.r;
    }
    float polarSnow = smoothstep(0.74, 0.90, min(albedo.r, min(albedo.g, albedo.b)));
    iceGlossMask = polarSnow * (1.0 - oceanMask) * 0.24;
  } else if (abs(uMode - 4.0) < 0.5) {
    if (uHasNormalMap > 1.5) {
      // Exact Blender PBR ocean/glacier specular mask packed into B channel!
      oceanMask = normTex.b * (1.0 - iceCapMask * 0.72);
    } else {
      float blueEx = albedo.b - max(albedo.r * 1.04, albedo.g * 0.88);
      oceanMask = smoothstep(0.018, 0.105, blueEx) * (1.0 - iceCapMask * 0.85);
    }
    iceGlossMask = iceCapMask * 0.35;
  } else if (abs(uMode - 1.0) < 0.5) {
    iceGlossMask = smoothstep(0.76, 0.90, abs(dL.y)) * smoothstep(0.50, 0.78, lumaOf(albedo));
  } else if (abs(uMode - 6.0) < 0.5) {
    iceGlossMask = uHasNormalMap > 1.5 ? normTex.b : smoothstep(0.46, 0.76, lumaOf(albedo));
  } else if (abs(uMode - 3.0) < 0.5 && uHasNormalMap > 1.5) {
    // Coherent carbon-world hydrocarbon tar pools & SiC specular sheen
    oceanMask = normTex.b * 0.68;
  } else if (abs(uMode - 7.0) < 0.5) {
    float darkSea = smoothstep(0.42, 0.24, lumaOf(albedo)) * smoothstep(0.45, 0.82, abs(dL.y));
    oceanMask = darkSea * 0.65;
  }

  // ---- PILLAR 1: REAL SPACECRAFT ELEVATION NORMALS (SRTM / MOLA / LOLA) OR CLEAN FALLBACK ----
  float polarIceFlat = (abs(uMode - 0.0) < 0.5) ? smoothstep(0.68, 0.86, min(albedo.r, min(albedo.g, albedo.b))) : 0.0;
  float landReliefMask = (1.0 - oceanMask * 0.98) * (1.0 - polarIceFlat * 0.80);

  vec3 Nb = N;
  if (uHasNormalMap > 0.5) {
    // True tangent-space normal vector from real NASA SRTM / MGS MOLA / LRO LOLA elevation data!
    // Deserts, oceans & flat plains stay 100% smooth; real mountains, canyons & craters pop crisply!
    vec2 nXY = (normTex.rg * 2.0 - 1.0) * uNormalStrength * landReliefMask;
    float nZ = sqrt(max(0.05, 1.0 - clamp(dot(nXY, nXY), 0.0, 0.95)));
    Nb = normalize(T * nXY.x + B * nXY.y + N * nZ);
  } else {
    // Clean fallback for worlds without a dedicated DEM normal map (seam- & pole-damped)
    float seamSafe = smoothstep(0.0, 0.018, min(uvSample.x, 1.0 - uvSample.x));
    float poleSafe = smoothstep(0.97, 0.82, abs(dL.y));
    float uvBumpWeight = uBumpScale * seamSafe * poleSafe;

    vec2 texel = vec2(1.0 / 1024.0, 1.0 / 512.0);
    float hL = heightAt(vec2(uvSample.x - texel.x, uvSample.y));
    float hR = heightAt(vec2(uvSample.x + texel.x, uvSample.y));
    float hD = heightAt(vec2(uvSample.x, clamp(uvSample.y - texel.y, 0.002, 0.998)));
    float hU = heightAt(vec2(uvSample.x, clamp(uvSample.y + texel.y, 0.002, 0.998)));

    // Note: T points East (+u), B points North (+v); slope rising East => normal tilts West (-T)
    vec2 bumpGrad = vec2((hL - hR) * uvBumpWeight * 1.8, (hD - hU) * uvBumpWeight * 1.8) * landReliefMask;
#ifdef USE_EXO_PROCEDURAL
    if (uMicroRelief > 0.01) {
      if (isGasGiant > 0.5 || isVenus > 0.5) {
        float gScale = uMicroRelief * 0.22 * closeFade;
        bumpGrad += vec2(giantEddy * gScale, giantStreak * gScale * 0.85);
      } else {
        vec2 mGrad = evalMicroGrad(dL, tL, bL, uMode, uMicroFreq);
        float microAmp = uMicroRelief * 0.056 * closeFade;
        bumpGrad += mGrad * microAmp * landReliefMask;
      }
    }
#endif
    Nb = normalize(N + T * bumpGrad.x + B * bumpGrad.y);
  }

  float ndlRaw = dot(N, L);
  float ndlBump = dot(Nb, L);
  float ndv = max(dot(N, V), 0.0);
  float ndvBump = max(dot(Nb, V), 0.0);

  // ---- DIFFUSE PHOTOMETRY PER PLANET CLASS ----
  float dayTerm = mix(0.76 + 0.24 * max(ndlBump, 0.0), max(ndlBump, 0.0), uSunlight);

  if (abs(uMode - 3.0) < 0.5 && uSunlight > 0.5) {
    // Mercury / Moon / Cratered worlds: Lommel-Seeliger regolith photometry + sharp raking contrast
    float mu0 = max(ndlBump, 0.0);
    float mu = max(ndvBump, 0.05);
    float ls = (mu0 / (mu0 + mu + 0.15)) * 1.65;
    dayTerm = mix(mu0, ls, 0.44);
  } else if ((isGasGiant > 0.5 || isVenus > 0.5) && uSunlight > 0.5) {
    // Gas/Ice Giants & Venus: Minnaert atmospheric limb darkening (volumetric deep sphere, zero white-clip!)
    float mu0 = max(ndlBump, 0.001);
    float mu = max(ndv, 0.06);
    float k = clamp(uMinnaertK, 0.55, 0.92);
    float minnaert = pow(mu0, k) * pow(mu, 1.0 - k) * 0.96;
    // Soft wrap slightly past geometric terminator for thick atmospheric scattering
    float wrap = smoothstep(-0.14, 0.22, ndlRaw);
    dayTerm = minnaert * wrap;
  }

  // Soft horizon self-shadow preventing harsh bump glitches right at the terminator
  float macroShadow = smoothstep(-0.08, 0.14, ndlRaw);
  float lit = mix(dayTerm, dayTerm * macroShadow, uSunlight);

  // ---- PILLAR 6: ANALYTIC SATURN RING-ON-PLANET SHADOW (SOFT SOLAR-DISK PENUMBRA + ATMOSPHERIC FILL) ----
  float ringShadowFactor = 1.0;
  float ringBounce = 0.0;
#ifdef USE_RING_SHADOW
  if (uRingShadow.x > 0.5 && uSunlight > 0.5 && ndlRaw > -0.05) {
    vec3 rN = normalize(uRingNormal);
    float denom = dot(L, rN);
    if (abs(denom) > 0.004) {
      vec3 rel = vWorldPos - uPlanetPos;
      float tHit = -dot(rel, rN) / denom;
      if (tHit > 0.0) {
        vec3 hitPt = rel + L * tHit;
        float rHit = length(hitPt);
        float uRing = (rHit - uRingShadow.y) / max(0.001, uRingShadow.z - uRingShadow.y);
        if (uRing > -0.02 && uRing < 1.02) {
          float tau = (
            evalSaturnRingProfile(clamp(uRing - 0.016, 0.0, 1.0), 0.0).a * 0.14 +
            evalSaturnRingProfile(clamp(uRing - 0.008, 0.0, 1.0), 0.0).a * 0.22 +
            evalSaturnRingProfile(clamp(uRing,         0.0, 1.0), 0.0).a * 0.28 +
            evalSaturnRingProfile(clamp(uRing + 0.008, 0.0, 1.0), 0.0).a * 0.22 +
            evalSaturnRingProfile(clamp(uRing + 0.016, 0.0, 1.0), 0.0).a * 0.14
          );
          float edgeFade = smoothstep(-0.015, 0.03, uRing) * smoothstep(1.015, 0.96, uRing);
          ringShadowFactor = 1.0 - tau * edgeFade * 0.50;
        }
      }
    }
    float ringSide = abs(dot(N, rN));
    ringBounce = (1.0 - ringShadowFactor) * 0.14 + smoothstep(0.12, 0.72, ringSide) * 0.05;
  }
#endif

  // ---- PILLAR 2: PIXEL-LOCKED TANGENT-RAY CAST CLOUD DROP-SHADOWS ----
  float cloudSh = 1.0;
#ifdef USE_CLOUD_SHADOW
  if (uCloudShadow > 0.001 && uSunlight > 0.5 && ndlRaw > -0.04) {
    float sinElev = max(ndlRaw, 0.26);
    float cloudAlt = 0.010;
    float cDense = 0.0;
    if (uHasCloudMap > 0.5) {
      float cosLat = max(0.28, sqrt(max(0.0, 1.0 - dL.y * dL.y)));
      float duSun = (dot(L, T) * (cloudAlt / sinElev)) / (6.2831853 * cosLat);
      float dvSun = (dot(L, B) * (cloudAlt / sinElev)) / 3.14159265;
      vec2 cUv = vec2(vUv.x - uCloudTime * 0.012 + duSun, clamp(vUv.y + dvSun, 0.002, 0.998));
      cDense = smoothstep(0.10, 0.72, texture2D(uCloudMap, cUv).r);
    } else {
      vec3 sunTanLocal = tL * dot(L, T) + bL * dot(L, B);
      vec3 shadowDir = normalize(dL + sunTanLocal * (cloudAlt / sinElev));
      cDense = evalPlanetCloud(shadowDir, uCloudTime, uCloudDensity, uCloudSwirl);
    }
    float sunFade = smoothstep(-0.02, 0.24, ndlRaw);
    cloudSh = 1.0 - cDense * uCloudShadow * sunFade;
  }
#endif

  // ---- PILLAR 3 + PHASE 2: HILLAIRE (2020) TRANSMITTANCE SUNSET & AERIAL EXTINCTION + REAL ECLIPSES ----
  vec3 eclipseBlood = vec3(0.0);
  float eclipseVis = evalEclipseShadow(vWorldPos, uSunPos, eclipseBlood);

  vec3 directSunColor = vec3(1.0);
  vec3 viewTrans = vec3(1.0);
  if (uHasTransmittance > 0.5 && uSunlight > 0.5) {
    // True Hillaire (2020) Transmittance LUT: optical depth automatically reddens sunlight
    // through amber-gold into deep crimson right across the geometric terminator!
    vec3 tSun = hSampleTransmittance(uTransmittanceLUT, 1.0005, max(-0.08, ndlRaw), 1.0, uAtmoRt);
    vec3 tZenRaw = hSampleTransmittance(uTransmittanceLUT, 1.0005, 0.92, 1.0, uAtmoRt);
    if (dot(tZenRaw, vec3(1.0)) > 0.08) {
      vec3 tZen = max(vec3(0.08), tZenRaw);
      directSunColor = clamp(tSun / tZen, vec3(0.08), vec3(1.22));
      // View-ray extinction toward the grazing limb pairs 1:1 with the Hillaire in-scattering dome!
      vec3 tV = hSampleTransmittance(uTransmittanceLUT, 1.0005, max(0.04, ndv), 1.0, uAtmoRt);
      viewTrans = mix(vec3(1.0), clamp(tV / tZen, vec3(0.32), vec3(1.0)), 0.42);
    }
  } else if (uSunsetStrength > 0.001 && uSunlight > 0.5) {
    float slant = smoothstep(0.32, -0.04, ndlRaw) * smoothstep(-0.14, 0.04, ndlRaw);
    directSunColor = mix(vec3(1.0), mix(vec3(1.0), uSunsetCol * 1.45, 0.78), slant * clamp(uSunsetStrength * 1.5, 0.0, 0.85));
  }

  // Subtle ambient starlight / ring-shine bounce floor (calibrated for Linear HDR + AgX!)
  float amb = mix(0.11, 0.0045, uSunlight);
  float directScale = (isGasGiant > 0.5 ? 1.10 : 1.26);
  vec3 starLitColor = directSunColor * uStarColor;
  vec3 totalLight = vec3(amb) + starLitColor * lit * directScale * cloudSh * ringShadowFactor * eclipseVis + eclipseBlood * max(ndlRaw, 0.0);
  vec3 col = albedo * totalLight * viewTrans;
  if (ringBounce > 0.001) {
    col += vec3(0.92, 0.82, 0.62) * albedo * ringBounce * (0.35 + 0.65 * max(ndlRaw, 0.0)) * eclipseVis;
  }

  // ---- SPECULAR / ROUGHNESS SEPARATION (GGX-STYLE FRESNEL GLINT) ----
  float specMask = clamp(oceanMask + iceGlossMask, 0.0, 1.0);
  if (isVenus > 0.5) specMask = 0.24;
  if (specMask > 0.005 && uSpecStrength > 0.001 && uSunlight > 0.5) {
    vec3 H = normalize(L + V);
    float ndh = max(dot(Nb, H), 0.0);
    // Schlick Fresnel boosts ocean & ice glint at grazing orbital angles (kisses Linear HDR >1.1 at sun glint core!)
    float fresSpec = 0.04 + 0.96 * pow(max(0.0001, 1.0 - max(dot(V, H), 0.0)), 4.0);
    float tightGlint = pow(ndh, uSpecPower) * (0.78 + 1.55 * fresSpec);
    float broadSheen = pow(ndh, max(8.0, uSpecPower * 0.22)) * 0.14 * oceanMask;
    vec3 specTint = (uHasTransmittance > 0.5
      ? mix(vec3(1.0, 0.98, 0.95), directSunColor, 0.65)
      : mix(vec3(1.0, 0.97, 0.92), uSunsetCol * 1.25, smoothstep(0.35, -0.02, ndlRaw) * 0.55)) * uStarColor;
    col += specTint * (tightGlint + broadSheen) * specMask * uSpecStrength * macroShadow * cloudSh * ringShadowFactor * eclipseVis * viewTrans;
  }

  // Legacy in-surface Fresnel limb haze ONLY when no Hillaire LUT atmosphere dome is attached!
  if (uAtmoHaze > 0.005 && uHasTransmittance < 0.5) {
    float limbFres = pow(max(0.0001, 1.0 - ndv), 2.8);
    float dayWeight = mix(0.75, smoothstep(-0.18, 0.36, ndlRaw), uSunlight);
    float termGlow = exp(-pow((ndlRaw - 0.01) / 0.105, 2.0)) * uSunlight;
    vec3 limbCol = mix(uAtmoTint, uSunsetCol, clamp(termGlow * 0.78, 0.0, 0.85));
    col += limbCol * limbFres * (dayWeight * uAtmoHaze + termGlow * uSunsetStrength * 0.55);
    col += uSunsetCol * termGlow * (0.08 + 0.26 * limbFres) * uSunsetStrength * ringShadowFactor;
  }

  // ---- PILLAR 4: LIVING NIGHT SIDE (REAL 4K NASA BLACK MARBLE, GLOWING LAVA VEINS, THERMAL GLOW) ----
  float nightMask = smoothstep(0.06, -0.20, ndlRaw) * uSunlight;
  if (abs(uMode - 0.0) < 0.5) {
    // Subtle dark-ocean night airglow tint in Linear space (keeps oceans distinct from black void without grey wash)
    col += vec3(0.0022, 0.0052, 0.0125) * (0.45 + 0.55 * oceanMask) * nightMask;
    if (uHasNightMap > 0.5) {
      // Real 4K NASA VIIRS Black Marble satellite night lights (linearized sRGB -> boosted so metro hubs sparkle!)
      vec3 bm = texture2D(uNightMap, vUv).rgb;
      float bmLuma = lumaOf(bm);
      vec3 warmCities = mix(bm, bm * vec3(1.16, 0.96, 0.68), 0.38);
      col += warmCities * smoothstep(0.012, 0.14, bmLuma) * uNightGlowStrength * 1.85 * nightMask;
    } else if (uHasAux > 0.5) {
      float citiesRaw = aux.g;
      float cities = pow(max(0.0001, citiesRaw), 1.48);
      float brightCore = smoothstep(0.22, 0.84, citiesRaw);
      vec3 cityCol = mix(vec3(1.00, 0.42, 0.08), vec3(1.15, 0.96, 0.62), brightCore);
      col += cityCol * cities * uNightGlowStrength * 1.35 * nightMask;
    }
  } else if (isVenus > 0.5) {
    // Venus: subtle deep-cloud IR thermal glow through equatorial dark breaks
    float darkBreak = smoothstep(0.42, 0.12, lumaOf(albedo)) * (1.0 - abs(dL.y) * 0.65);
    col += vec3(0.95, 0.24, 0.04) * darkBreak * uNightGlowStrength * nightMask;
  } else if (uHasEmissiveMap > 0.5) {
    // Coherent Blender PBR baked emissive (lava rifts, carbon geothermal cracks, Hot Jupiter deep IR troughs)
    vec3 emTex = texture2D(uEmissiveMap, uvSample).rgb;
    float pulse = 0.90 + 0.10 * sin(uTime * 1.4 + dL.x * 6.0 + dL.z * 5.0);
    float emGain = abs(uMode - 5.0) < 0.5 ? (uNightGlowStrength * 1.55) : (isGasGiant > 0.5 ? 0.95 : 1.25);
    float dayBase = abs(uMode - 5.0) < 0.5 ? 0.52 : 0.20;
    col += emTex * pulse * emGain * (dayBase + 0.95 * nightMask);
  } else if (abs(uMode - 5.0) < 0.5) {
    float texHot = smoothstep(0.26, 0.76, albedo.r - albedo.b * 0.45);
    float magma = texHot * 0.92;
#ifdef USE_EXO_PROCEDURAL
    float crack1 = 1.0 - smoothstep(0.0, 0.095, abs(pVNoise3(dL * 9.5 + vec3(1.3, -2.1, 0.7)) * 2.0 - 1.0));
    float crack2 = 1.0 - smoothstep(0.0, 0.075, abs(pVNoise3(dL * 19.0 - vec3(3.1, 1.4, -2.2)) * 2.0 - 1.0));
    float basinMask = smoothstep(0.32, 0.76, pFbm3(dL * 4.2 + vec3(2.0)));
    float procFissures = (crack1 * 0.85 + crack2 * 0.55) * mix(smoothstep(0.55, 0.85, basinMask), basinMask, uLavaCoverage);
    magma = clamp(max(magma, procFissures * (0.55 + 0.65 * uLavaCoverage)), 0.0, 1.0);
#endif
    float pulse = 0.84 + 0.16 * sin(uTime * 1.6 + dL.x * 8.0 + dL.z * 6.5);
    // Linear HDR magma veins (hottest fissures push > 1.35 so selective bloom ignites lava cracks!)
    vec3 lavaCol = mix(vec3(0.96, 0.14, 0.015), vec3(1.85, 1.05, 0.22), smoothstep(0.35, 0.92, magma));
    col += lavaCol * magma * pulse * uNightGlowStrength * (0.34 + 0.95 * nightMask);
  }

  gl_FragColor = vec4(clamp(col, vec3(0.0), vec3(12.0)), 1.0);
}
`;function Xa(e,A,a="earth"){const o=a==="jupiter"||a==="saturn",t=a==="jupiter"?{colA:3717375,colB:15137023,latDeg:74,widthDeg:2.2,alphaMul:.92}:a==="saturn"?{colA:4368639,colB:15792895,latDeg:76.5,widthDeg:1.9,alphaMul:.92}:{colA:2420878,colB:8148223,latDeg:68.5,widthDeg:2.4,alphaMul:.44},n={uTime:{value:0},uSunPos:{value:new M(0,0,0)},uSunlight:{value:1},uWavelength:{value:0},uUvOnly:{value:o?1:0},uColA:{value:new z(t.colA)},uColB:{value:new z(t.colB)},uLatDeg:{value:t.latDeg},uWidthDeg:{value:t.widthDeg},uAlphaMul:{value:t.alphaMul},uPlanetR:{value:A}},i=new Ne(A*1.005,64,40),s=new UA({uniforms:n,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vLocal;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vLocal = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normalize(normal));
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime;
      uniform vec3 uSunPos;
      uniform float uSunlight;
      uniform float uWavelength;
      uniform float uUvOnly;
      uniform vec3 uColA;
      uniform vec3 uColB;
      uniform float uLatDeg;
      uniform float uWidthDeg;
      uniform float uAlphaMul;
      uniform float uPlanetR;
      varying vec3 vLocal;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;

      ${Ve}

      void main() {
        #include <logdepthbuf_fragment>
        // Giant-planet H2 auroras are strictly far-UV (Hubble STIS) — completely invisible in Optical light!
        float uvGate = mix(1.0, smoothstep(0.35, 0.95, uWavelength), uUvOnly);
        if (uvGate < 0.01) discard;

        float camDist = length(cameraPosition - vWorldPos);
        float zoomVis = smoothstep(14.0, 5.2, camDist / max(uPlanetR, 0.05));
        if (zoomVis < 0.02) discard;

        // True geographic latitude in degrees [0..90] — completely eliminates quadratic polar compression!
        float latDeg = degrees(asin(clamp(abs(vLocal.y), 0.0, 1.0)));
        float poleClear = smoothstep(84.5, 79.5, latDeg);
        if (poleClear < 0.01) discard;

        // Gentle organic 3D-noise drift along the ring (no periodic radial spokes!)
        float wobble = (pFbm3(vLocal * 4.5 + vec3(uTime * 0.04, 0.0, -uTime * 0.03)) - 0.5) * 3.0;
        float bandD = (latDeg - (uLatDeg + wobble)) / max(0.6, uWidthDeg);
        float band = exp(-(bandD * bandD));
        if (band < 0.02) discard;

        // Soft wispy silk-curtain modulation + luminous Hubble-style core filament
        float silk1 = pFbm3(vLocal * 9.0 + vec3(uTime * 0.07, 1.3, -uTime * 0.05));
        float silk2 = pFbm3(vLocal * 18.0 - vec3(uTime * 0.09, -2.1, uTime * 0.06));
        float curtain = smoothstep(0.24, 0.78, silk1 * 0.65 + silk2 * 0.35);

        vec3 N = normalize(vWorldNorm);
        vec3 L = normalize(uSunPos - vWorldPos);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndl = dot(N, L);
        float ndv = abs(dot(N, V));
        // Earth visible aurora shines on night side; Hubble UV giant aurora glows across both day & night oval!
        float illumWeight = mix(
          mix(0.40, smoothstep(0.18, -0.24, ndl), uSunlight),
          0.65 + 0.45 * smoothstep(-0.35, 0.35, ndl),
          uUvOnly
        );
        float limbSoft = (0.55 + 0.55 * pow(max(0.0001, 1.0 - ndv), 1.4)) * smoothstep(0.0, 0.12, ndv);

        float coreHot = pow(band * curtain, 1.4);
        vec3 col = mix(uColA, uColB, clamp(coreHot * 1.15, 0.0, 1.0));
        float alpha = band * curtain * poleClear * illumWeight * limbSoft * uAlphaMul * zoomVis * uvGate;
        if (alpha < 0.006) discard;
        gl_FragColor = vec4(col * (1.25 + 0.55 * uUvOnly), clamp(alpha, 0.0, 0.92));
      }`,transparent:!0,side:Ca,depthWrite:!1,blending:Ae}),r={uniforms:n,mat:s};pA.push(r),s.addEventListener("dispose",()=>{const B=pA.indexOf(r);B>=0&&pA.splice(B,1)});const g=new ee(i,s);return g.scale.copy(e.ball.scale),g.renderOrder=7,e.tilt.add(g),g}function za(e,A){const a=A*16.5,o=new Ia(A*2.15,A*.92,a,36,12,!0);o.rotateX(Math.PI/2),o.translate(0,0,a*.5);const t={uTime:{value:0},uLen:{value:a}},n=new UA({uniforms:t,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying float vAlong;
      varying vec3 vNorm;
      varying vec3 vView;
      uniform float uLen;
      void main() {
        vAlong = clamp(position.z / max(uLen, 0.001), 0.0, 1.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNorm = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime;
      varying float vAlong;
      varying vec3 vNorm;
      varying vec3 vView;
      void main() {
        #include <logdepthbuf_fragment>
        float ndv = clamp(abs(dot(normalize(vNorm), normalize(vView))), 0.0, 1.0);
        float launch = smoothstep(0.03, 0.14, vAlong);
        float decay = pow(max(0.0001, 1.0 - vAlong), 2.25);
        float core = pow(max(0.0001, ndv), 1.75);
        float shimmer = 0.88 + 0.12 * sin(vAlong * 14.0 - uTime * 2.2);
        vec3 col = pow(mix(vec3(1.0, 0.76, 0.30), vec3(1.0, 0.46, 0.14), vAlong), vec3(2.2));
        float alpha = launch * decay * core * shimmer * 0.12;
        if (alpha < 0.002) discard;
        gl_FragColor = vec4(col, alpha);
      }`,transparent:!0,side:Ba,depthWrite:!1,blending:Ae}),i=new ee(o,n);i.renderOrder=5,i.frustumCulled=!1,e.add(i);const s={hostMesh:e,tailMesh:i,uniforms:t,mat:n};SA.push(s),n.addEventListener("dispose",()=>{const r=SA.indexOf(s);r>=0&&SA.splice(r,1)})}function ja(e){if(!e||e.type!=="SphereGeometry"||e.userData?._seamWelded)return!1;const A=e.parameters?.widthSegments,a=e.parameters?.heightSegments,o=e.attributes?.position,t=e.attributes?.normal;if(!A||!a||!o)return!1;const n=A+1;if(o.count<(a+1)*n)return!1;for(let i=0;i<=a;i++){const s=i*n,r=i*n+A;o.setXYZ(r,o.getX(s),o.getY(s),o.getZ(s)),t&&t.setXYZ(r,t.getX(s),t.getY(s),t.getZ(s))}return o.needsUpdate=!0,t&&(t.needsUpdate=!0),e.userData=e.userData||{},e.userData._seamWelded=!0,!0}function ro(e,A,a,{systemId:o="solar",earthAuxUrl:t=null,hostMesh:n=null,bodyMeta:i=null,ringShadow:s=null,starColor:r=null}={}){if(!e||!e.ball||!e.ball.material)return!1;ja(e.ball.geometry);const g=Oa(A,o,i);if(!g)return!1;const B=e.ball.material.map;if(!B&&!e.ball.userData.lazyTex)return!1;let E=null;const d=g.mode===0&&!!t;d&&(E=new Ke().load(t),E.wrapS=Oe,E.wrapT=iA,E.colorSpace=BA);const C={value:1.45},l=!!(s&&s.innerR>0&&s.outerR>s.innerR),I={uMap:{value:B},uAux:{value:E},uHasAux:{value:d?1:0},uNormalMap:{value:null},uHasNormalMap:{value:0},uNormalStrength:{value:g.normalStrength??1.15},uNightMap:{value:null},uHasNightMap:{value:0},uEmissiveMap:{value:null},uHasEmissiveMap:{value:0},uCloudMap:{value:null},uHasCloudMap:{value:0},uMode:{value:g.mode},uTime:{value:0},uCloudTime:C,uSunPos:{value:new M(0,0,0)},uSunlight:{value:1},uStarColor:{value:Array.isArray(r)?new M(r[0],r[1],r[2]):new M(1,1,1)},uPlanetR:{value:a},uPlanetPos:{value:new M(0,0,0)},uBumpScale:{value:g.bumpScale??.6},uMicroRelief:{value:g.microRelief??.55},uMicroFreq:{value:g.microFreq??16},uSpecPower:{value:g.specPower??32},uSpecStrength:{value:g.specStrength??.2},uAtmoTint:{value:new z(g.atmoTint??0)},uAtmoHaze:{value:g.atmoHaze??0},uSunsetCol:{value:new z(g.sunsetCol??0)},uSunsetStrength:{value:g.sunsetStrength??0},uNightGlowStrength:{value:g.nightGlowStrength??0},uCloudShadow:{value:g.cloudShadowStrength??0},uCloudDensity:{value:g.cloudDensity??.5},uCloudSwirl:{value:g.cloudSwirl??1},uBandFreq:{value:g.bandFreq??14},uTurbStrength:{value:g.turbStrength??.45},uMinnaertK:{value:g.minnaertK??.72},uCirrusStreaks:{value:g.cirrusStreaks??0},uPolarHood:{value:g.polarHood??0},uLavaCoverage:{value:g.lavaCoverage??1},uIceLat:{value:i?.surfaceMod?.iceLat??1.05},uUvShift:{value:i?.surfaceMod?.uvShift??0},uTint:{value:new z(i?.surfaceMod?.tintHex??16777215)},uRingShadow:{value:new M(l?1:0,s?.innerR||0,s?.outerR||0)},uRingNormal:{value:new M(0,1,0)},uTransmittanceLUT:{value:null},uHasTransmittance:{value:0},uAtmoRt:{value:1.095},uEclipseCasters:{value:[new xA(0,0,0,0),new xA(0,0,0,0),new xA(0,0,0,0),new xA(0,0,0,0)]},uEclipseCount:{value:0},uSunRadius:{value:2.4}},f={};((g.microRelief||0)>.01||(g.turbStrength||0)>.01||g.mode===5)&&(f.USE_EXO_PROCEDURAL=1),(g.cloudShadowStrength||0)>.001&&(f.USE_CLOUD_SHADOW=1),l&&(f.USE_RING_SHADOW=1);const p=new UA({defines:f,uniforms:I,vertexShader:Wa,fragmentShader:Va}),h={uniforms:I,mat:p,ball:e.ball,tilt:e.tilt,hasRingShadow:l};return fA.push(h),p.addEventListener("dispose",()=>{const m=fA.indexOf(h);m>=0&&fA.splice(m,1)}),e.ball.material=p,e.ball.userData.terrestrialUniforms=I,e.ball.userData.sharedCloudTime=C,Tt.has(o)||Ja(e.ball,A,o,i),g.aurora&&Xa(e,a,g.aurora),A==="mercury"&&n&&o==="solar"&&za(n,a),!0}function Io(e,A,a=2.4){const o=e?.userData?.terrestrialUniforms;if(!o||!o.uEclipseCasters)return!1;const t=o.uEclipseCasters.value,n=Array.isArray(A)?A:[],i=Math.min(4,n.length);for(let s=0;s<4;s++)if(s<i&&n[s]){const r=n[s];t[s].set(r.x||0,r.y||0,r.z||0,r.r||0)}else t[s].set(0,0,0,0);return o.uEclipseCount.value=i,Number.isFinite(a)&&a>0&&(o.uSunRadius.value=a),!0}function Bo(e,A,a=!0,o=!0){const t=Math.min(e||.016,.05);A?uA.copy(A):uA.set(0,0,0);const n=a?1:0;for(let i=0;i<fA.length;i++){const s=fA[i],r=s.uniforms;r.uTime.value+=t,r.uSunPos.value.copy(uA),r.uSunlight.value=n,s.ball&&s.ball.getWorldPosition(r.uPlanetPos.value),s.hasRingShadow&&s.tilt&&(s.tilt.getWorldQuaternion(Fe),r.uRingNormal.value.copy(Ya).applyQuaternion(Fe).normalize())}for(let i=0;i<pA.length;i++){const s=pA[i].uniforms;s.uTime.value+=t,s.uSunPos.value.copy(uA),s.uSunlight.value=n}for(let i=0;i<SA.length;i++){const s=SA[i];s.uniforms.uTime.value+=t,s.hostMesh.getWorldPosition(xe),LA.copy(xe).sub(uA),LA.lengthSq()>1e-6&&(LA.normalize(),s.tailMesh.quaternion.setFromUnitVectors(Pa,LA)),s.tailMesh.visible=!!s.hostMesh.visible&&!!o}}export{Ve as P,da as S,Bo as a,ro as b,za as c,to as d,ao as e,ma as f,no as g,ha as h,Ha as i,oo as j,so as l,io as r,Io as s,go as u};
