import{S as rt}from"./volumetricQuality-BxkhZy23.js";import{az as se,aA as V,U as D,y as X,ak as fA,_ as cA,C as G,V as v,r as st,c as P,R as va,d as eA,M as O,e as CA,F as Ee,aB as Sa,aC as lt,aj as RA,Q as gt,h as uA,G as wa,i as le,B as xa,l as _e,aD as ya,t as de,aE as Da,aF as VA,aG as ct,aH as Ra,aI as ut,J as It,Z as Ma,aJ as Ue,aK as ge,aL as ce,aM as Fa,aN as ba,aO as La,aP as Ga,aQ as ue,aR as Ne,aS as Ie,aT as XA,aU as KA,aV as Ta,aW as _a,aX as Ua,aY as Na,aZ as Ct,a_ as Bt,a$ as Ce,b0 as yA,b1 as DA,a7 as lA,b2 as ht,b3 as Et,b4 as dt,x as MA,b5 as ka,a0 as ke,b6 as Ha,b7 as Pa,b8 as qa,ad as mt,a4 as qA}from"./three.core-850zSwc6.js";import"./three.module-Cv4vpqVQ.js";import{a as Ja,E as Ya}from"./texturesManifest-ZR6OqTA0.js";const Wa=3,Oa=12,Ka=.85,ft=Math.PI/180;function zo(e,A=1,o=!1){if(o)return 0;const t=Math.max(4,Math.abs(Number(e)||24)),a=(Number(e)||24)<0?-1:1,n=Math.min(Wa,25.8/t),i=Math.max(0,Math.min(8,Number(A)||1)),r=Math.min(Oa,n*i);return a*r*ft}function Qt(e,A=!1){if(A)return 0;const o=Ka*ft;return Math.max(-o,Math.min(o,Number(e)||0))}const me=`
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
`,pt=`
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
`,vt=`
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
`,za=`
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
`,St=`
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
`,He={earth:{atmoHeight:.095,betaR:[5.4,13.2,31.8],betaMScat:[3.2,3.3,3.6],betaMExt:[3.8,3.9,4.2],betaAbs:[.65,1.95,.12],scaleHR:.16,scaleHM:.045,absCenter:.34,absWidth:.24,mieG:.78,groundAlbedo:[.16,.22,.28],sunIntensity:2.05,aerialStrength:.78,sunsetBoost:1.15,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},mars:{atmoHeight:.068,betaR:[1.6,2.8,5.2],betaMScat:[9.8,5.4,2.7],betaMExt:[11.6,8.2,6.2],betaAbs:[.2,.85,1.45],scaleHR:.22,scaleHM:.14,absCenter:.25,absWidth:.3,mieG:.74,mieForwardTint:[.58,.84,1.25],groundAlbedo:[.42,.18,.1],sunIntensity:1.12,aerialStrength:.54,sunsetBoost:1.05,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},venus:{atmoHeight:.095,betaR:[11.5,9.6,5.2],betaMScat:[9.2,7.8,4.4],betaMExt:[10.4,9,6.2],betaAbs:[.35,.95,2.4],scaleHR:.26,scaleHM:.16,absCenter:.32,absWidth:.34,mieG:.68,groundAlbedo:[.68,.56,.34],sunIntensity:1.1,aerialStrength:.62,sunsetBoost:.95,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},Titan:{atmoHeight:.135,betaR:[12.8,7.6,2.2],betaMScat:[11.2,6.8,2],betaMExt:[12.5,8.8,6.8],betaAbs:[.35,1.35,4.2],scaleHR:.3,scaleHM:.2,absCenter:.28,absWidth:.36,mieG:.7,groundAlbedo:[.38,.22,.08],sunIntensity:1.48,aerialStrength:.72,sunsetBoost:1.08,detachedCol:[3.6,12.5,24],detachedAlt:.68,detachedWidth:.14},pluto:{atmoHeight:.105,betaR:[1.4,4.4,11.8],betaMScat:[1.1,2.4,4.8],betaMExt:[1.3,2.7,5.2],betaAbs:[.05,.08,.05],scaleHR:.24,scaleHM:.14,absCenter:.4,absWidth:.25,mieG:.76,groundAlbedo:[.46,.36,.3],sunIntensity:1.18,aerialStrength:.36,sunsetBoost:.9,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},Triton:{atmoHeight:.058,betaR:[1.6,3.4,6.4],betaMScat:[.9,1.4,2.1],betaMExt:[1,1.6,2.3],betaAbs:[.02,.04,.03],scaleHR:.22,scaleHM:.12,absCenter:.35,absWidth:.25,mieG:.7,groundAlbedo:[.58,.52,.5],sunIntensity:.9,aerialStrength:.28,sunsetBoost:.7,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},jupiter:{atmoHeight:.072,betaR:[4.8,7.6,12.8],betaMScat:[4.2,3.6,2.6],betaMExt:[4.6,4,3.1],betaAbs:[.45,.35,.18],scaleHR:.2,scaleHM:.11,absCenter:.35,absWidth:.28,mieG:.68,groundAlbedo:[.5,.42,.34],sunIntensity:.95,aerialStrength:.4,sunsetBoost:.78,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},saturn:{atmoHeight:.076,betaR:[7.8,7,4.4],betaMScat:[4.8,4.2,2.6],betaMExt:[5.2,4.6,3.2],betaAbs:[.22,.42,1.1],scaleHR:.22,scaleHM:.12,absCenter:.32,absWidth:.3,mieG:.68,groundAlbedo:[.56,.48,.32],sunIntensity:.96,aerialStrength:.42,sunsetBoost:.8,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},uranus:{atmoHeight:.084,betaR:[3.2,11.8,16.2],betaMScat:[2.2,4.8,5.8],betaMExt:[2.6,5.2,6.2],betaAbs:[3.6,.45,.1],scaleHR:.22,scaleHM:.12,absCenter:.36,absWidth:.3,mieG:.66,groundAlbedo:[.46,.72,.76],sunIntensity:1.05,aerialStrength:.5,sunsetBoost:.72,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0},neptune:{atmoHeight:.092,betaR:[2.2,8.8,26.8],betaMScat:[1.6,3.8,7.4],betaMExt:[2,4.2,7.9],betaAbs:[4.8,.85,.12],scaleHR:.22,scaleHM:.12,absCenter:.36,absWidth:.3,mieG:.68,groundAlbedo:[.16,.36,.78],sunIntensity:1.24,aerialStrength:.56,sunsetBoost:.84,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0}};function Va(e,A=null,o=null){let t=null;if(e&&He[e])t={key:e,...He[e]};else if(A){const a=new G(A.dayColor??5155071),n=new G(A.sunsetColor??16740400),i=Math.max(.055,Math.min(.165,(A.scale||1.085)-1)),r=Math.max(.45,Math.min(1.45,A.rimIntensity??.95)),l=18*r,s=[Math.max(.8,a.r*l),Math.max(.8,a.g*l),Math.max(.8,a.b*l)],g=[Math.max(.6,(a.r*.45+n.r*.55)*4.5*r),Math.max(.6,(a.g*.45+n.g*.55)*4.5*r),Math.max(.6,(a.b*.45+n.b*.55)*4.5*r)],c=g.map(u=>u*1.18),C=[Math.max(.08,(1-n.r)*1.4),Math.max(.08,(1-n.g)*1.4),Math.max(.08,(1-n.b)*1.2)];t={key:e||"exo_custom",atmoHeight:i,betaR:s,betaMScat:g,betaMExt:c,betaAbs:C,scaleHR:.21,scaleHM:.1,absCenter:.34,absWidth:.28,mieG:A.mieG??.74,groundAlbedo:[.22,.24,.28],sunIntensity:1.05+.28*r,aerialStrength:Math.min(.76,.42*r),sunsetBoost:.95,detachedCol:[0,0,0],detachedAlt:.72,detachedWidth:0}}if(!t)return null;if(o&&typeof o=="object"){const a=Number.isFinite(o.atmoHeight)?Math.max(.052,Math.min(.17,o.atmoHeight)):t.atmoHeight,n=Number.isFinite(o.scaleHR)?Math.max(.12,Math.min(.32,o.scaleHR)):t.scaleHR,i=`h${Math.round(a*1e3)}_s${Math.round(n*1e3)}`;return{...t,key:`${t.key}:${i}`,atmoHeight:a,scaleHR:n,sunIntensity:Number.isFinite(o.sunIntensity)?o.sunIntensity:t.sunIntensity,aerialStrength:Number.isFinite(o.aerialStrength)?o.aerialStrength:t.aerialStrength}}return t}const Pe=new Map,jA=2;function JA(e,A,o,t,a,n,i){const r=e*t+A*a+o*n,l=e*e+A*A+o*o-i*i,s=r*r-l;if(s<0)return[1e9,-1e9];const g=Math.sqrt(s);return[-r-g,-r+g]}function qe(e,A){const o=Math.max(0,Math.min(1,(1-e)/.28)),t=o*o*(3-2*o),a=t*t,n=Math.exp(-e/Math.max(.02,A.scaleHR))*a,i=Math.exp(-e/Math.max(.015,A.scaleHM))*a,r=Math.max(0,1-Math.abs(e-A.absCenter)/Math.max(.04,A.absWidth))*a;let l=0;const s=A.detachedWidth||0;if(s>.005){const E=(e-(A.detachedAlt??.72))/s,f=Math.max(0,Math.min(1,(1-e)/.16));l=Math.exp(-E*E)*f*f*(3-2*f)}const g=A.detachedCol||[0,0,0],c=A.betaR[0]*n+g[0]*l,C=A.betaR[1]*n+g[1]*l,u=A.betaR[2]*n+g[2]*l,B=A.betaMScat[0]*i,I=A.betaMScat[1]*i,d=A.betaMScat[2]*i,p=A.betaR[0]*n+A.betaMExt[0]*i+A.betaAbs[0]*r+g[0]*l*1.15,h=A.betaR[1]*n+A.betaMExt[1]*i+A.betaAbs[1]*r+g[1]*l*1.15,m=A.betaR[2]*n+A.betaMExt[2]*i+A.betaAbs[2]*r+g[2]*l*1.15;return[c,C,u,B,I,d,p,h,m]}function Je(e,A,o,t,a,n,i){const r=Math.max(n+1e-4,Math.min(i-1e-4,t)),l=Math.max(-1,Math.min(1,a)),s=Math.sqrt(Math.max(1e-5,i*i-n*n)),g=Math.sqrt(Math.max(0,r*r-n*n)),c=r*r*(l*l-1)+i*i,C=Math.max(0,-r*l+Math.sqrt(Math.max(0,c))),u=i-r,B=g+s,I=Math.max(0,Math.min(1,(C-u)/Math.max(1e-5,B-u))),d=Math.max(0,Math.min(1,g/Math.max(1e-5,s))),p=I*(A-1),h=d*(o-1),m=Math.floor(p),E=Math.floor(h),f=Math.min(A-1,m+1),Q=Math.min(o-1,E+1),S=p-m,w=h-E,x=(E*A+m)*4,y=(E*A+f)*4,R=(Q*A+m)*4,J=(Q*A+f)*4,_=[0,0,0];for(let L=0;L<3;L++){const U=e[x+L]*(1-S)+e[y+L]*S,T=e[R+L]*(1-S)+e[J+L]*S;_[L]=(U*(1-w)+T*w)/255}return _}function fe(e,A){if(!A)return null;const o=A.key,t=Pe.get(o);if(t)return t;const a=1,n=Math.max(1e-4,A.atmoHeight),i=a+n,r=Math.sqrt(Math.max(1e-5,i*i-a*a)),l=256,s=64,g=new Uint8Array(l*s*4),c=32;for(let S=0;S<s;S++){const w=(S+.5)/s,x=r*w,y=Math.sqrt(x*x+a*a),R=i-y,J=x+r;for(let _=0;_<l;_++){const L=(_+.5)/l,U=R+L*(J-R),T=U<1e-5?1:Math.max(-1,Math.min(1,(r*r-x*x-U*U)/(2*y*U))),K=Math.sqrt(Math.max(0,1-T*T)),z=JA(0,y,0,K,T,0,i),N=Math.max(0,z[1])/c;let M=0,F=0,k=0;for(let oA=0;oA<c;oA++){const iA=(oA+.5)*N,BA=K*iA,hA=y+T*iA,_A=Math.max(0,Math.min(1,(Math.hypot(BA,hA)-a)/n)),QA=qe(_A,A);M+=QA[6]*N,F+=QA[7]*N,k+=QA[8]*N}const q=(S*l+_)*4;g[q]=Math.round(Math.max(0,Math.min(1,Math.exp(-M)))*255),g[q+1]=Math.round(Math.max(0,Math.min(1,Math.exp(-F)))*255),g[q+2]=Math.round(Math.max(0,Math.min(1,Math.exp(-k)))*255),g[q+3]=255}}const C=32,u=32,B=new Uint8Array(C*u*4),I=24,d=10,p=1/(4*Math.PI),h=A.groundAlbedo||[.22,.24,.28],m=new Array(I);for(let S=0;S<I;S++){const w=S+.5,x=1-2*w/I,y=Math.sqrt(Math.max(0,1-x*x)),R=w*2.399963229728653;m[S]=[y*Math.cos(R),x,y*Math.sin(R)]}for(let S=0;S<u;S++){const w=(S+.5)/u,x=a+1e-4+(i-a-2e-4)*w;for(let y=0;y<C;y++){const R=Math.max(-1,Math.min(1,(y+.5)/C*2-1)),J=Math.sqrt(Math.max(0,1-R*R)),_=R;let L=0,U=0,T=0,K=0,z=0,j=0;for(let oA=0;oA<I;oA++){const[iA,BA,hA]=m[oA],_A=JA(0,x,0,iA,BA,hA,a),QA=JA(0,x,0,iA,BA,hA,i),ve=_A[0]>0,UA=ve?_A[0]:Math.max(0,QA[1]),NA=UA/d;let kA=1,HA=1,PA=1;for(let EA=0;EA<d;EA++){const dA=(EA+.5)*NA,pA=iA*dA,vA=x+BA*dA,mA=hA*dA,nA=Math.hypot(pA,vA,mA),SA=Math.max(0,Math.min(1,(nA-a)/n)),Z=qe(SA,A),Se=Z[0]+Z[3],we=Z[1]+Z[4],xe=Z[2]+Z[5],ye=Z[6],De=Z[7],Re=Z[8],Me=Math.exp(-ye*NA),Fe=Math.exp(-De*NA),be=Math.exp(-Re*NA),Le=(Se-Se*Me)/Math.max(ye,1e-5),Ge=(we-we*Fe)/Math.max(De,1e-5),Te=(xe-xe*be)/Math.max(Re,1e-5);K+=kA*Le,z+=HA*Ge,j+=PA*Te;const Qa=1/Math.max(nA,1e-4),pa=(pA*J+vA*_)*Qa;if(JA(pA,vA,mA,J,_,0,a)[0]<=0){const zA=Je(g,l,s,nA,pa,a,i);L+=kA*Le*zA[0]*p,U+=HA*Ge*zA[1]*p,T+=PA*Te*zA[2]*p}kA*=Me,HA*=Fe,PA*=be}if(ve){const EA=iA*UA,dA=x+BA*UA,pA=hA*UA,vA=Math.max(1e-4,Math.hypot(EA,dA,pA)),mA=Math.max(0,(EA*J+dA*_)/vA);if(mA>0){const nA=Je(g,l,s,a+1e-4,mA,a,i),SA=mA/Math.PI;L+=kA*h[0]*SA*nA[0],U+=HA*h[1]*SA*nA[1],T+=PA*h[2]*SA*nA[2]}}}const N=1/I,M=L*N/Math.max(.08,1-Math.min(.92,K*N)),F=U*N/Math.max(.08,1-Math.min(.92,z*N)),k=T*N/Math.max(.08,1-Math.min(.92,j*N)),q=(S*C+y)*4;B[q]=Math.round(Math.max(0,Math.min(1,M/jA))*255),B[q+1]=Math.round(Math.max(0,Math.min(1,F/jA))*255),B[q+2]=Math.round(Math.max(0,Math.min(1,k/jA))*255),B[q+3]=255}}const E=new se(g,l,s,V,D);E.minFilter=X,E.magFilter=X,E.wrapS=fA,E.wrapT=fA,E.colorSpace=cA,E.generateMipmaps=!1,E.needsUpdate=!0;const f=new se(B,C,u,V,D);f.minFilter=X,f.magFilter=X,f.wrapS=fA,f.wrapT=fA,f.colorSpace=cA,f.generateMipmaps=!1,f.needsUpdate=!0;const Q={baked:!0,transmittanceTex:E,multiScatterTex:f,tData:g,msData:B,profile:A};return Pe.set(o,Q),Q}const Xa=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vLocalPos;
void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,ja=`
precision highp float;
#include <common>
#include <logdepthbuf_pars_fragment>
${St}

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
`;function Za(e,A,o,t=48,a=null){const i=1+e.atmoHeight,r=fe(null,e),l={uTransmittanceLUT:{value:r.transmittanceTex},uMultiScatterLUT:{value:r.multiScatterTex},uSunPos:{value:new v(0,0,0)},uSunLit:{value:1},uStarColor:{value:Array.isArray(a)?new v(a[0],a[1],a[2]):new v(1,1,1)},uInvModelMatrix:{value:new st},uPlanetR:{value:A},uRb:{value:1},uRt:{value:i},uBetaR:{value:new v(...e.betaR)},uBetaMScat:{value:new v(...e.betaMScat)},uBetaMExt:{value:new v(...e.betaMExt)},uBetaAbs:{value:new v(...e.betaAbs)},uScaleHR:{value:e.scaleHR},uScaleHM:{value:e.scaleHM},uAbsCenter:{value:e.absCenter},uAbsWidth:{value:e.absWidth},uMieG:{value:e.mieG??.74},uMieForwardTint:{value:new v(...e.mieForwardTint||[1,1,1])},uSunIntensity:{value:e.sunIntensity??1.25},uAerialStrength:{value:e.aerialStrength??.65},uDetachedCol:{value:new v(...e.detachedCol||[0,0,0])},uDetachedAlt:{value:e.detachedAlt??.72},uDetachedWidth:{value:e.detachedWidth??0}},s=Math.max(24,Math.round(t*.68)),g=new P({vertexShader:Xa,fragmentShader:ja,uniforms:l,transparent:!0,depthWrite:!1,blending:eA,side:va}),c=new O(new CA(A*i,t,s),g);return o&&c.scale.copy(o),c.renderOrder=4,{mesh:c,mat:g,uniforms:l,profile:e}}const Ye=14,Vo=10;function wt(){try{return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function YA(e,A,o){const t=Math.hypot(e,A,o);return!Number.isFinite(t)||t<1e-9?null:{x:e/t,y:A/t,z:o/t}}function We(e,A){if(!e||!A)return 0;const o=Math.max(-1,Math.min(1,e.x*A.x+e.y*A.y+e.z*A.z));return Math.acos(o)*(180/Math.PI)}function Xo({fromPos:e,toPos:A,fromLook:o,toLook:t,requestedSeconds:a=3,maxDegPerSec:n=Ye,maxDurationSec:i=18,reducedMotion:r=wt()}={}){if(r)return{durationSec:.001,swingDeg:0,effectiveDegPerSec:0,instantCut:!0};const l=Math.max(.4,Number(a)||3),s=Math.max(1,Number(n)||Ye),g=e&&o?YA(o.x-e.x,o.y-e.y,o.z-e.z):null,c=A&&t?YA(t.x-A.x,t.y-A.y,t.z-A.z):null,C=We(g,c),u=e&&t?YA(e.x-t.x,e.y-t.y,e.z-t.z):null,B=A&&t?YA(A.x-t.x,A.y-t.y,A.z-t.z):null,I=We(u,B),d=Math.max(C,I),p=d/s,h=Math.min(i,Math.max(l,p)),m=h>0?d/h:0;return{durationSec:h,swingDeg:d,effectiveDegPerSec:m,instantCut:!1}}const FA=[];let ZA=null;function W(e,A,o,t,a){const n=(e%t+t)%t,i=(A%t+t)%t,r=(o%t+t)%t;let l=n*374761393+i*668265263+r*2147483647+a*1274126177|0;return l=Math.imul(l^l>>>13,1274126177),((l^l>>>16)>>>0)/4294967296}function $A(e,A,o,t,a){const n=e*t,i=A*t,r=o*t,l=Math.floor(n),s=Math.floor(i),g=Math.floor(r);let c=n-l,C=i-s,u=r-g;c=c*c*(3-2*c),C=C*C*(3-2*C),u=u*u*(3-2*u);const B=W(l,s,g,t,a),I=W(l+1,s,g,t,a),d=W(l,s+1,g,t,a),p=W(l+1,s+1,g,t,a),h=W(l,s,g+1,t,a),m=W(l+1,s,g+1,t,a),E=W(l,s+1,g+1,t,a),f=W(l+1,s+1,g+1,t,a),Q=B+(I-B)*c,S=d+(p-d)*c,w=h+(m-h)*c,x=E+(f-E)*c,y=Q+(S-Q)*C,R=w+(x-w)*C;return y+(R-y)*u}function Ae(e,A,o,t,a){const n=e*t,i=A*t,r=o*t,l=Math.floor(n),s=Math.floor(i),g=Math.floor(r);let c=9;for(let C=-1;C<=1;C++)for(let u=-1;u<=1;u++)for(let B=-1;B<=1;B++){const I=l+B,d=s+u,p=g+C,h=I+W(I,d,p,t,a+11),m=d+W(I,d,p,t,a+23),E=p+W(I,d,p,t,a+37),f=h-n,Q=m-i,S=E-r,w=f*f+Q*Q+S*S;w<c&&(c=w)}return Math.max(0,1-Math.min(1,Math.sqrt(c)))}function $a(e=48){if(ZA)return ZA;const A=Math.max(32,Math.min(64,e|0)),o=new Uint8Array(A*A*A*4),t=1/A;let a=0;for(let i=0;i<A;i++){const r=(i+.5)*t;for(let l=0;l<A;l++){const s=(l+.5)*t;for(let g=0;g<A;g++){const c=(g+.5)*t,C=$A(c,s,r,4,1),u=$A(c,s,r,8,2),B=$A(c,s,r,16,3),I=C*.56+u*.3+B*.14,d=Ae(c,s,r,4,7),p=Ae(c,s,r,8,13),h=Ae(c,s,r,14,19),m=Math.max(0,Math.min(1,I*.42+d*.42+p*.16)),E=Math.max(0,Math.min(1,p*.62+h*.38)),f=Math.max(0,Math.min(1,u*.55+B*.45)),Q=Math.max(0,Math.min(1,.35+.65*(d*.5+u*.5)));o[a++]=m*255+.5|0,o[a++]=E*255+.5|0,o[a++]=f*255+.5|0,o[a++]=Q*255+.5|0}}}const n=new lt(o,A,A,A);return n.format=V,n.type=D,n.minFilter=X,n.magFilter=X,n.wrapS=RA,n.wrapT=RA,n.wrapR=RA,n.colorSpace=cA,n.unpackAlignment=1,n.needsUpdate=!0,ZA=n,n}const Ao=`
#include <common>
out vec3 vLocalPos;
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  out float vFragDepth;
  out float vIsPerspective;
#endif

void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
    vFragDepth = 1.0 + gl_Position.w;
    vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
  #endif
}
`,eo=`
precision highp float;
precision highp sampler3D;

#include <common>

#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  uniform float logDepthBufFC;
  in float vFragDepth;
  in float vIsPerspective;
#endif

uniform sampler2D uCloudMap;
uniform float uHasCloudMap;
uniform sampler3D uNoise3D;
uniform sampler2D uTransmittanceLUT;
uniform float uHasTransmittance;
uniform float uAtmoRt;

uniform mat4 uInvModelMatrix;
uniform vec3 uSunPos;
uniform float uSunLit;
uniform float uPlanetR;
uniform float uRin;
uniform float uRout;
uniform float uTime;
uniform float uDensity;
uniform float uOpacity;
uniform float uVolBlend;
uniform vec2 uQuality; // x = activeSteps (40 perf / 68 high / 96 cinema), y = jitterScale
uniform vec3 uCloudCol;
uniform vec3 uSunsetCol;

in vec3 vLocalPos;
out vec4 fragColor;

vec2 vRaySphere(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - r * r;
  float disc = b * b - c;
  if (disc < 0.0) return vec2(-1.0);
  float s = sqrt(max(0.0, disc));
  return vec2(-b - s, -b + s);
}

// Dual-lobe Henyey-Greenstein phase function (crisp silver lining + soft backward diffuse glow!)
float cloudPhase(float cosTheta) {
  float g1 = 0.72;
  float g2 = -0.22;
  float d1 = max(1e-4, 1.0 + g1 * g1 - 2.0 * g1 * cosTheta);
  float d2 = max(1e-4, 1.0 + g2 * g2 - 2.0 * g2 * cosTheta);
  float p1 = (1.0 - g1 * g1) / (4.0 * 3.14159265 * pow(d1, 1.5));
  float p2 = (1.0 - g2 * g2) / (4.0 * 3.14159265 * pow(d2, 1.5));
  return clamp(mix(p2, p1, 0.58) * 3.6, 0.25, 4.2);
}

vec3 sampleHillaireSun(float muS) {
  if (uHasTransmittance < 0.5) {
    float slant = smoothstep(0.32, -0.04, muS) * smoothstep(-0.14, 0.04, muS);
    return mix(vec3(1.0), mix(vec3(1.0), uSunsetCol * 1.35, 0.76), slant * 0.72);
  }
  float Rb = 1.0;
  float Rt = max(1.02, uAtmoRt);
  float H = sqrt(max(0.0, Rt * Rt - Rb * Rb));
  float r = 1.006;
  float rho = sqrt(max(0.0, r * r - Rb * Rb));
  float mu = clamp(max(-0.08, muS), -1.0, 1.0);
  float disc = max(0.0, r * r * (mu * mu - 1.0) + Rt * Rt);
  float d = max(0.0, -r * mu + sqrt(disc));
  float dMin = Rt - r;
  float dMax = rho + H;
  float xMu = clamp((d - dMin) / max(1e-4, dMax - dMin), 0.0, 1.0);
  float xR = clamp(rho / max(1e-4, H), 0.0, 1.0);
  vec3 tSun = texture(uTransmittanceLUT, vec2(xMu, xR)).rgb;
  // Normalize against zenith transmittance
  float dz = max(0.0, -r * 0.92 + sqrt(max(0.0, r * r * (0.92 * 0.92 - 1.0) + Rt * Rt)));
  float xz = clamp((dz - dMin) / max(1e-4, dMax - dMin), 0.0, 1.0);
  vec3 tZen = max(vec3(0.08), texture(uTransmittanceLUT, vec2(xz, xR)).rgb);
  return clamp(tSun / tZen, vec3(0.08), vec3(1.25));
}

// Convert unit local direction d to exact Three.js SphereGeometry equirectangular UV
// Three.js SphereGeometry: x = -r cos(phi) sin(theta), y = r cos(theta), z = r sin(phi) sin(theta)
// phi = u * 2*PI => atan(z, -x) maps phi in [-PI, PI] -> u in [0, 1] matching texture2D(uCloudMap, vUv) 1:1!
vec2 sphereDirToUv(vec3 d) {
  float phi = atan(d.z, -d.x);
  float u = phi / 6.28318530718;
  if (u < 0.0) u += 1.0;
  float v = 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.14159265359;
  return vec2(u, clamp(v, 0.002, 0.998));
}

float evalCloudDensity(vec3 p, float hNorm) {
  // Smooth vertical cumulus profile: crisp flat cloud base, rounded billowing tops
  float hProf = smoothstep(0.0, 0.20, hNorm) * smoothstep(1.0, 0.42, hNorm);
  if (hProf < 0.005) return 0.0;

  vec3 dir = p / max(length(p), 1e-4);
  vec2 uv = sphereDirToUv(dir);
  vec2 cUv = vec2(uv.x - uTime * 0.012, uv.y);

  float baseCov = 0.0;
  if (uHasCloudMap > 0.5) {
    baseCov = smoothstep(0.08, 0.84, texture(uCloudMap, cUv).r);
  } else {
    // Seamless 3D macro coverage for habitable exoplanets without NASA satellite clouds
    vec3 q = dir * 1.45 + vec3(uTime * 0.025, 0.0, -uTime * 0.018);
    vec4 nMacro = texture(uNoise3D, q * 0.55);
    float itcz = 0.08 * exp(-pow(dir.y / 0.24, 2.0));
    baseCov = smoothstep(1.0 - uDensity - 0.14, 1.0 - uDensity + 0.34, nMacro.r + itcz);
  }
  if (baseCov < 0.015) return 0.0;

  // Hardware-trilinear 3D Perlin-Worley cumulus sculpting & edge erosion!
  vec3 uvw = dir * 3.6 + vec3(uTime * 0.018, hNorm * 0.45, -uTime * 0.014);
  vec4 n1 = texture(uNoise3D, uvw);
  vec4 n2 = texture(uNoise3D, uvw * 2.35 + vec3(0.31, -0.17, 0.43));

  // Taper taller anvil tops cleanly with altitude (cumulonimbus puffs!)
  float topMask = smoothstep(0.20 + n1.a * 0.65, 0.05, hNorm * 0.85);
  float shape = baseCov * mix(0.62, 1.24, n1.r) * (0.45 + 0.55 * topMask);
  float erode = mix(0.18, 0.42, 1.0 - baseCov) * (1.0 - n2.g);
  float d = max(0.0, shape - erode) * hProf;
  return clamp(d * 2.15, 0.0, 1.65);
}

void main() {
  #if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
    gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
  #endif

  if (uVolBlend < 0.01) discard;

  float invR = 1.0 / max(uPlanetR, 1e-4);
  vec3 ro = (uInvModelMatrix * vec4(cameraPosition, 1.0)).xyz * invR;
  vec3 pFrag = vLocalPos * invR;
  vec3 delta = pFrag - ro;
  if (length(delta) < 1e-5) discard;
  vec3 rd = normalize(delta);

  vec2 hitOut = vRaySphere(ro, rd, uRout);
  if (hitOut.y <= 0.0) discard;
  vec2 hitIn = vRaySphere(ro, rd, uRin);

  float tStart = max(0.0, hitOut.x);
  float tEnd = (hitIn.x > 0.0) ? hitIn.x : hitOut.y;
  if (tEnd <= tStart + 1e-5) discard;

  vec3 sunLocal = (uInvModelMatrix * vec4(uSunPos, 1.0)).xyz * invR;
  vec3 L = length(sunLocal) > 1e-4 ? normalize(sunLocal) : normalize(vec3(1.0, 0.2, 0.5));
  vec3 fillL = normalize(-ro + vec3(0.35, 0.25, 0.2));
  vec3 sunDir = normalize(mix(fillL, L, uSunLit));

  // Quality-tiered step count: 22 steps on High, 44 on Cinema 4K (0 jitter in Cinema!)
  int steps = (uQuality.x > 76.0) ? 44 : 22;
  float segLen = tEnd - tStart;
  float dt = segLen / float(steps);
  float shellH = max(1e-4, uRout - uRin);

  // Interleaved gradient noise dither (disabled automatically when uQuality.y == 0 in Cinema 4K!)
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float jitter = (ign - 0.5) * uQuality.y;

  float cosTheta = dot(rd, sunDir);
  float phase = cloudPhase(cosTheta);

  vec3 accum = vec3(0.0);
  float transmittance = 1.0;

  for (int i = 0; i < 44; i++) {
    if (i >= steps || transmittance < 0.025) break;
    float t = tStart + (float(i) + 0.5 + jitter) * dt;
    vec3 p = ro + rd * t;
    float rp = length(p);
    float hNorm = clamp((rp - uRin) / shellH, 0.0, 1.0);

    float dens = evalCloudDensity(p, hNorm);
    if (dens < 0.006) continue;

    vec3 up = p / max(rp, 1e-4);
    float muS = dot(up, sunDir);

    // 3-step Beer-Lambert sunward self-shadowing + powder effect (billowy sunlit tops vs cool undersides!)
    float sunTau = 0.0;
    float sunStep = shellH * 0.42;
    for (int s = 1; s <= 3; s++) {
      vec3 sp = p + sunDir * (float(s) * sunStep);
      float sr = length(sp);
      if (sr > uRout) break;
      float sh = clamp((sr - uRin) / shellH, 0.0, 1.0);
      sunTau += evalCloudDensity(sp, sh) * sunStep;
    }
    float beer = exp(-sunTau * 32.0);
    float powder = 1.0 - exp(-sunTau * 64.0) * 0.55;
    float lightEnergy = max(beer * (0.48 + 0.52 * powder), 0.24 * exp(-sunTau * 9.0));

    float dayLit = smoothstep(-0.14, 0.28, muS);
    vec3 sunCol = sampleHillaireSun(muS);
    // Warm golden-rose sunset kiss along terminator clouds + subtle Rayleigh sky ambient on shadowed cloud bases
    vec3 skyAmb = vec3(0.20, 0.28, 0.44) * smoothstep(-0.08, 0.35, muS) * (0.35 + 0.65 * hNorm);
    vec3 directScatter = uCloudCol * sunCol * lightEnergy * mix(0.82, phase, 0.46) * 1.18 * dayLit;
    vec3 nightFloor = vec3(0.0022, 0.0028, 0.0040) * (1.0 - dayLit);
    vec3 sampleCol = mix(uCloudCol * 0.88, directScatter + skyAmb * 0.35 + nightFloor, uSunLit);

    // Physically stable energy-conserving step integration
    float sigmaT = dens * 54.0;
    float stepTrans = exp(-sigmaT * dt);
    float stepAlpha = 1.0 - stepTrans;
    accum += transmittance * sampleCol * stepAlpha;
    transmittance *= stepTrans;
  }

  float rawAlpha = (1.0 - transmittance) * uOpacity * uVolBlend;
  // Fade smoothly on unlit deep night side so city lights shine through dark clouds cleanly!
  vec3 fragDir = normalize(pFrag);
  float nightFade = smoothstep(-0.24, 0.14, mix(1.0, dot(fragDir, sunDir), uSunLit));
  float alpha = clamp(rawAlpha * (0.04 + 0.96 * nightFade), 0.0, 0.94);
  if (alpha < 0.008) discard;

  vec3 outCol = clamp(accum / max(1.0 - transmittance, 1e-4), vec3(0.0), vec3(6.0));
  fragColor = vec4(outCol, alpha);
}
`;function to(e,A,o,t=48){if(!e||!e.ball||!A||!A.clouds)return null;const a=e.ball.userData?.terrestrialUniforms,n=e.ball.userData?.sharedCloudTime||{value:1.45},i=1.0035,r=1.0185,l=Math.max(24,Math.round(t*.68)),s=$a(48),g={uCloudMap:{value:e.ball.userData?.cloudUniforms?.uCloudMap?.value||null},uHasCloudMap:{value:e.ball.userData?.cloudUniforms?.uHasCloudMap?.value||0},uNoise3D:{value:s},uTransmittanceLUT:{value:a?.uTransmittanceLUT?.value||null},uHasTransmittance:{value:a?.uHasTransmittance?.value||0},uAtmoRt:{value:a?.uAtmoRt?.value||1.095},uInvModelMatrix:{value:new st},uSunPos:{value:new v(0,0,0)},uSunLit:{value:1},uPlanetR:{value:o},uRin:{value:i},uRout:{value:r},uTime:n,uDensity:{value:A.clouds.density??.5},uOpacity:{value:Math.min(.94,(A.clouds.opacity??.68)*1.28)},uVolBlend:{value:0},uQuality:rt,uCloudCol:{value:new G(A.clouds.color??16317439)},uSunsetCol:{value:new G(A.sunsetColor??16740400)}},c=new P({glslVersion:Sa,vertexShader:Ao,fragmentShader:eo,uniforms:g,transparent:!0,depthWrite:!1,depthTest:!0,side:Ee}),C=new O(new CA(o*r,t,l),c);C.renderOrder=3,C.visible=!1,e.ball.add(C);const u=Qt(A.clouds.speed??.0055,!1),B={mesh:C,mat:c,uniforms:g,ball:e.ball,radius:o,speed:u};return e.ball.userData.volumetricCloudUniforms=g,e.ball.userData.volumetricCloudMesh=C,FA.push(B),c.addEventListener("dispose",()=>{const I=FA.indexOf(B);I>=0&&FA.splice(I,1)}),{mesh:C,mat:c,uniforms:g}}const Oe=new v,Ke=new v;function ao(e,A,o=!0){const t=o?1:0,a=rt.value.x<=44,n=!!(e&&typeof e.getWorldPosition=="function");n&&e.getWorldPosition(Oe);for(let i=0;i<FA.length;i++){const r=FA[i],l=r.uniforms,s=r.ball;if(!s)continue;const g=s.userData?.cloudUniforms,c=s.userData?.terrestrialUniforms;g&&g.uHasCloudMap&&g.uHasCloudMap.value>.5&&l.uHasCloudMap.value<.5&&(l.uCloudMap.value=g.uCloudMap.value,l.uHasCloudMap.value=1),c&&c.uHasTransmittance&&c.uHasTransmittance.value>.5&&l.uHasTransmittance.value<.5&&(l.uTransmittanceLUT.value=c.uTransmittanceLUT.value,l.uHasTransmittance.value=1,l.uAtmoRt.value=c.uAtmoRt.value);let C=0;if(!a&&n&&s.visible){r.mesh.updateWorldMatrix(!0,!1),r.mesh.getWorldPosition(Ke);const B=Oe.distanceTo(Ke)/Math.max(r.radius,.05),I=Math.max(0,Math.min(1,(4.7-B)/(4.7-3.4)));C=I*I*(3-2*I)}l.uVolBlend.value=C,r.mesh.visible=C>.01,g&&g.uFade2D&&(g.uFade2D.value=1-C),r.mesh.visible&&(A&&l.uSunPos.value.copy(A),l.uSunLit.value=t,l.uInvModelMatrix.value.copy(r.mesh.matrixWorld).invert())}}const ze=new gt,oo=new v(0,1,0),IA={earth:{dayColor:4040447,sunsetColor:16740400,haloColor:5159167,scale:1.095,rimIntensity:.96,haloIntensity:.92,rimPower:3.3,haloPower:3.6,mieG:.76,clouds:{color:16317439,opacity:.68,speed:.0055,density:.5,swirl:1.15}},venus:{dayColor:16770208,sunsetColor:15108136,haloColor:16765562,scale:1.095,rimIntensity:.84,haloIntensity:.76,rimPower:2.85,haloPower:3.3,mieG:.74},mars:{dayColor:15111270,sunsetColor:7252696,haloColor:14254164,scale:1.068,rimIntensity:.48,haloIntensity:.56,rimPower:3.8,haloPower:4.4,mieG:.74},jupiter:{dayColor:10930416,sunsetColor:14460008,haloColor:9418982,scale:1.072,rimIntensity:.72,haloIntensity:.46,rimPower:3.3,haloPower:3.6},saturn:{dayColor:15521692,sunsetColor:13211214,haloColor:14862208,scale:1.076,rimIntensity:.74,haloIntensity:.48,rimPower:3.2,haloPower:3.5},uranus:{dayColor:8121074,sunsetColor:4895960,haloColor:7003376,scale:1.084,rimIntensity:.92,haloIntensity:.58,rimPower:2.9,haloPower:3.3},neptune:{dayColor:3899647,sunsetColor:5425407,haloColor:2911999,scale:1.092,rimIntensity:1.04,haloIntensity:.72,rimPower:2.85,haloPower:3.2},Titan:{dayColor:15771194,sunsetColor:7125247,haloColor:15242802,scale:1.135,rimIntensity:1.18,haloIntensity:.85,rimPower:2.25,haloPower:2.65},pluto:{dayColor:6601983,sunsetColor:9484543,haloColor:5811967,scale:1.105,rimIntensity:.82,haloIntensity:.58,rimPower:3.4,haloPower:3.5},Triton:{dayColor:9488618,sunsetColor:12114160,haloColor:8173792,scale:1.058,rimIntensity:.45,haloIntensity:.28,rimPower:3.8,haloPower:4.1},t1d:{dayColor:7914730,sunsetColor:16737844,haloColor:6468832,scale:1.072,rimIntensity:.85,haloIntensity:.52,rimPower:3.1,haloPower:3.4},t1f:{dayColor:9099e3,sunsetColor:16739900,haloColor:7653104,scale:1.08,rimIntensity:.94,haloIntensity:.58,rimPower:3,haloPower:3.3,clouds:{color:15595263,opacity:.34,speed:.02,density:.5,swirl:.9}},t1g:{dayColor:6598884,sunsetColor:16736820,haloColor:5546200,scale:1.085,rimIntensity:.9,haloIntensity:.56,rimPower:2.9,haloPower:3.2},"Proxima b":{dayColor:5552368,sunsetColor:16735792,haloColor:4761828,scale:1.08,rimIntensity:.96,haloIntensity:.58,rimPower:3,haloPower:3.3,clouds:{color:15792383,opacity:.32,speed:.022,density:.46,swirl:.95}},hotjup:{dayColor:16739370,sunsetColor:14234136,haloColor:16733216,scale:1.145,rimIntensity:1.24,haloIntensity:.88,rimPower:2.2,haloPower:2.5},hycean:{dayColor:3070186,sunsetColor:6615256,haloColor:2410208,scale:1.11,rimIntensity:1.1,haloIntensity:.76,rimPower:2.55,haloPower:2.9,clouds:{color:15137791,opacity:.34,speed:.024,density:.48,swirl:.8}},rogue:{dayColor:7364776,sunsetColor:4735096,haloColor:6049428,scale:1.075,rimIntensity:.52,haloIntensity:.34,rimPower:3.2,haloPower:3.5},exo_j1407b:{dayColor:16766606,sunsetColor:15241794,haloColor:16042104,scale:1.125,rimIntensity:1.24,haloIntensity:.86,rimPower:2.35,haloPower:2.65},exo_kepler16b:{dayColor:14205594,sunsetColor:16746052,haloColor:10273004,scale:1.092,rimIntensity:1.08,haloIntensity:.68,rimPower:2.8,haloPower:3.1},exo_55cnce:{dayColor:16738852,sunsetColor:16758860,haloColor:15221268,scale:1.086,rimIntensity:1.05,haloIntensity:.72,rimPower:2.5,haloPower:2.8},exo_hd189733b:{dayColor:1733375,sunsetColor:6481663,haloColor:1595647,scale:1.128,rimIntensity:1.32,haloIntensity:.92,rimPower:2.25,haloPower:2.65},exo_wasp12b:{dayColor:16728598,sunsetColor:16751150,haloColor:16721936,scale:1.165,rimIntensity:1.38,haloIntensity:.96,rimPower:2.05,haloPower:2.4},exo_gj436b:{dayColor:6849279,sunsetColor:5696767,haloColor:7756031,scale:1.145,rimIntensity:1.18,haloIntensity:.84,rimPower:2.3,haloPower:2.65},exo_hd110067_inner:{dayColor:16041096,sunsetColor:15237704,haloColor:15381622,scale:1.095,rimIntensity:.92,haloIntensity:.62,rimPower:2.75,haloPower:3.1},exo_hd110067_outer:{dayColor:7135474,sunsetColor:5023462,haloColor:5819632,scale:1.102,rimIntensity:.98,haloIntensity:.66,rimPower:2.7,haloPower:3.05},exo_hr8799:{dayColor:16743992,sunsetColor:16761960,haloColor:15751204,scale:1.132,rimIntensity:1.16,haloIntensity:.8,rimPower:2.35,haloPower:2.7},exo_51pegb:{dayColor:16749108,sunsetColor:15222808,haloColor:16741926,scale:1.138,rimIntensity:1.22,haloIntensity:.84,rimPower:2.25,haloPower:2.55},exo_k218b:{dayColor:2808042,sunsetColor:6617304,haloColor:2015964,scale:1.115,rimIntensity:1.14,haloIntensity:.8,rimPower:2.5,haloPower:2.85,clouds:{color:15269119,opacity:.38,speed:.028,density:.52,swirl:.82}},exo_kepler186f:{dayColor:5941480,sunsetColor:16738356,haloColor:6862052,scale:1.084,rimIntensity:.98,haloIntensity:.62,rimPower:2.9,haloPower:3.25,clouds:{color:16051428,opacity:.34,speed:.02,density:.48,swirl:.92}},yama:{dayColor:8176860,sunsetColor:14455392,haloColor:6862032,scale:1.078,rimIntensity:.9,haloIntensity:.56,rimPower:3,haloPower:3.3,clouds:{color:15791871,opacity:.28,speed:.016,density:.44,swirl:.85}},dr_mars:{dayColor:15242340,sunsetColor:7647964,haloColor:14189140,scale:1.06,rimIntensity:.62,haloIntensity:.38,rimPower:3.5,haloPower:3.8},dionysus:{dayColor:9335512,sunsetColor:14710952,haloColor:8019656,scale:1.095,rimIntensity:.85,haloIntensity:.56,rimPower:2.8,haloPower:3.1}};IA.exo_hotjup=IA.hotjup;IA.exo_hycean=IA.hycean;IA.exo_lava=IA.lavaworld;const xt=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vLocalDir;
  void main() {
    vLocalDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,io=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vWorldTan;
  varying vec3 vWorldBitan;
  varying vec3 vLocalDir;
  varying vec3 vLocalTan;
  varying vec3 vLocalBitan;
  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    vec3 nL = normalize(normal);
    vec3 tL = vec3(nL.z, 0.0, -nL.x);
    if (length(tL) < 0.001) tL = vec3(1.0, 0.0, 0.0);
    tL = normalize(tL);
    vec3 bL = normalize(cross(nL, tL));
    vLocalTan = tL;
    vLocalBitan = bL;

    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * nL);
    vWorldTan = normalize(mat3(modelMatrix) * tL);
    vWorldBitan = normalize(mat3(modelMatrix) * bL);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,yt=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform sampler2D uCloudMap;
  uniform float uHasCloudMap;
  uniform vec3 uSunPos;
  uniform float uSunLit;
  uniform vec3 uStarColor;
  uniform vec3 uCloudCol;
  uniform vec3 uSunsetCol;
  uniform float uOpacity;
  uniform float uFade2D;
  uniform float uTime;
  uniform float uDensity;
  uniform float uSwirl;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vWorldTan;
  varying vec3 vWorldBitan;
  varying vec3 vLocalDir;
  varying vec3 vLocalTan;
  varying vec3 vLocalBitan;

  ${me}
  ${pt}

  void main() {
    #include <logdepthbuf_fragment>
    if (uFade2D < 0.01) discard;
    vec3 d = length(vLocalDir) > 1e-4 ? normalize(vLocalDir) : vec3(0.0, 1.0, 0.0);
    vec3 N = length(vWorldNorm) > 1e-4 ? normalize(vWorldNorm) : vec3(0.0, 1.0, 0.0);
    vec3 T = length(vWorldTan) > 1e-4 ? normalize(vWorldTan) : vec3(1.0, 0.0, 0.0);
    vec3 B = length(vWorldBitan) > 1e-4 ? normalize(vWorldBitan) : vec3(0.0, 0.0, 1.0);
    vec3 L = normalize(uSunPos - vWorldPos);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndl = dot(N, L);

    float cloud = 0.0;
    float selfRelief = 1.0;
    if (uHasCloudMap > 0.5) {
      // Real 4K NASA global satellite cloud mosaic (hardware RepeatWrapping avoids dFdx meridian seam!)
      vec2 cUv = vec2(vUv.x - uTime * 0.012, vUv.y);
      cloud = smoothstep(0.06, 0.84, texture2D(uCloudMap, cUv).r);
      if (cloud < 0.015) discard;
      // Subtle sunlit cloud-top relief sampling slightly sunward along the real satellite cloud deck
      float cosLat = max(0.28, sqrt(max(0.0, 1.0 - d.y * d.y)));
      vec2 off = vec2(dot(L, T) / (6.2831853 * cosLat), dot(L, B) / 3.14159265) * 0.0032;
      float sunward = texture2D(uCloudMap, vec2(cUv.x + off.x, clamp(cUv.y + off.y, 0.002, 0.998))).r;
      selfRelief = clamp(1.0 + (cloud - sunward) * 0.58, 0.76, 1.22);
    } else {
      cloud = evalPlanetCloud(d, uTime, uDensity, uSwirl);
      if (cloud < 0.015) discard;
      vec3 lT = length(vLocalTan) > 1e-4 ? normalize(vLocalTan) : vec3(1.0, 0.0, 0.0);
      vec3 lB = length(vLocalBitan) > 1e-4 ? normalize(vLocalBitan) : vec3(0.0, 0.0, 1.0);
      vec3 sunTanLocal = lT * dot(L, T) + lB * dot(L, B);
      float sunwardCloud = evalPlanetCloud(normalize(d + sunTanLocal * 0.0055), uTime, uDensity, uSwirl);
      selfRelief = clamp(1.0 + (cloud - sunwardCloud) * 0.52, 0.72, 1.24);
    }

    float dayLit = smoothstep(-0.14, 0.34, ndl);
    // Physically honest Linear cloud illumination: passive clouds go dark on the night hemisphere!
    float lit = mix(0.82, 0.0025 + 0.99 * dayLit * selfRelief, uSunLit);
    // Warm golden-rose sunset illumination kissing high cloud tops along the terminator!
    float sunsetWarm = exp(-pow((ndl - 0.01) / 0.135, 2.0)) * uSunLit;
    vec3 col = mix(uCloudCol, mix(uCloudCol, uSunsetCol * 1.25, 0.70), sunsetWarm * 0.78) * lit * uStarColor;

    float limbThick = 0.90 + 0.22 * pow(max(0.0001, 1.0 - max(dot(N, V), 0.0)), 1.8);
    float nightFade = smoothstep(-0.22, 0.14, mix(1.0, ndl, uSunLit));
    float effOpacity = uHasCloudMap > 0.5 ? 0.92 : uOpacity;
    float alpha = clamp(cloud * effOpacity * uFade2D * limbThick * (0.02 + 0.98 * nightFade), 0.0, 0.92);
    if (alpha < 0.012) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,bA=[];function AA(e,A){bA.push(e),A&&typeof A.addEventListener=="function"&&A.addEventListener("dispose",()=>{const o=bA.indexOf(e);o>=0&&bA.splice(o,1)})}function no(e){return e&&IA[e]||null}function jo(e,A,o,t=36,a=null){if(a?.hillaireOverrides?.noAtmosphere)return null;const n=no(A);if(!e||!e.tilt||!e.ball||!n)return null;const i=e.ball.scale,r=Math.max(20,Math.round(t*.65)),l=Array.isArray(a?.starColor)?a.starColor:null,s=Va(A,n,a?.hillaireOverrides||null),g=Za(s,o,i,Math.max(40,t),l);e.tilt.add(g.mesh);const c=fe(null,s),C=e.ball?.userData?.terrestrialUniforms;c&&c.baked&&C&&C.uTransmittanceLUT&&(C.uTransmittanceLUT.value=c.transmittanceTex,C.uHasTransmittance.value=1,C.uAtmoRt.value=1+s.atmoHeight),AA({uniforms:g.uniforms,speed:0,trackMesh:g.mesh,hillaireProfile:s,hillaireBall:e.ball,lutsBound:!!(c&&c.baked)},g.mat);let u=null;if(n.clouds){const I=e.ball.userData?.terrestrialUniforms,d=e.ball.userData?.sharedCloudTime||{value:1.45};I&&(I.uCloudDensity&&(I.uCloudDensity.value=n.clouds.density),I.uCloudSwirl&&(I.uCloudSwirl.value=n.clouds.swirl));const p=Qt(n.clouds.speed,!1),h={uCloudMap:{value:null},uHasCloudMap:{value:0},uSunPos:{value:new v(0,0,0)},uSunLit:{value:1},uStarColor:{value:l?new v(l[0],l[1],l[2]):new v(1,1,1)},uCloudCol:{value:new G(n.clouds.color)},uSunsetCol:{value:new G(n.sunsetColor)},uOpacity:{value:n.clouds.opacity},uFade2D:{value:1},uTime:d,uDensity:{value:n.clouds.density},uSwirl:{value:n.clouds.swirl}},m=new P({vertexShader:io,fragmentShader:yt,uniforms:h,transparent:!0,depthWrite:!1,side:Ee});u=new O(new CA(o*1.0085,t,r),m),u.renderOrder=3,e.ball.add(u),e.ball.userData.cloudUniforms=h,AA({uniforms:h,speed:p,isCloudDrift:!0},m),(A==="earth"||A==="exo_kepler186f"||A==="exo_k218b"||A==="hycean"||A==="Proxima b"||A==="t1f"||A==="yama")&&to(e,n,o,Math.max(40,t))}e.atmo={hillaireMesh:g.mesh,limbMesh:g.mesh,haloMesh:g.mesh,cloudMesh:u};const B=e.ball.userData?.terrestrialUniforms?.uHasAux?.value>.5;return A==="earth"&&!B&&lo(e,o,t),e.atmo}const ro=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vLocalDir;
  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,so=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform sampler2D uEarthMap;
  uniform vec3 uSunPos;
  uniform float uSunLit;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vLocalDir;

  float h3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float n3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(h3(i + vec3(0,0,0)), h3(i + vec3(1,0,0)), f.x),
          mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x),
          mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    #include <logdepthbuf_fragment>
    if (uSunLit < 0.1) discard;
    vec3 N = normalize(vWorldNorm);
    vec3 L = normalize(uSunPos - vWorldPos);
    float ndl = dot(N, L);
    float nightMask = smoothstep(0.06, -0.24, ndl);
    if (nightMask < 0.01) discard;

    // Sample Earth's actual equirectangular texture to restrict cities strictly to habitable continents!
    vec3 tex = texture2D(uEarthMap, vUv).rgb;
    float oceanScore = tex.b - max(tex.r, tex.g) * 0.92;
    float isLand = smoothstep(0.06, -0.05, oceanScore);
    float notIce = smoothstep(0.74, 0.56, abs(vLocalDir.y)) * smoothstep(0.78, 0.55, min(tex.r, min(tex.g, tex.b)));
    float habitable = isLand * notIce;
    if (habitable < 0.05) discard;

    // Multi-scale metropolitan clusters & delicate golden highway web
    vec3 p = vLocalDir;
    float macro = n3(p * 18.0 + vec3(2.1, -1.4, 3.2));
    float hubs = smoothstep(0.60, 0.84, n3(p * 46.0 + vec3(macro * 2.5)));
    float webs = smoothstep(0.72, 0.90, 1.0 - abs(n3(p * 78.0) * 2.0 - 1.0)) * smoothstep(0.42, 0.72, macro);
    float spark = pow(n3(p * 150.0), 3.0) * smoothstep(0.48, 0.75, macro);
    float lights = (hubs * 1.15 + webs * 0.45 + spark * 1.55) * habitable * nightMask;
    if (lights < 0.015) discard;

    vec3 col = mix(vec3(1.00, 0.64, 0.22), vec3(1.00, 0.92, 0.68), clamp(hubs * 0.7 + spark * 0.5, 0.0, 1.0));
    gl_FragColor = vec4(col * lights * 1.25, clamp(lights, 0.0, 0.95));
  }
`;function lo(e,A,o=44){if(!e||!e.ball||!e.ball.material||!e.ball.material.map)return null;const t={uEarthMap:{value:e.ball.material.map},uSunPos:{value:new v(0,0,0)},uSunLit:{value:1}},a=new P({vertexShader:ro,fragmentShader:so,uniforms:t,transparent:!0,depthWrite:!1,blending:eA}),n=new O(new CA(A*1.003,o,Math.max(16,Math.round(o*.6))),a);return n.scale.copy(e.ball.scale),n.renderOrder=2,e.ball.add(n),AA({uniforms:t,speed:0},a),n}const Dt=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  varying float vAngle;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vAngle = atan(position.y, position.x);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,go=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunPos;
  uniform vec3 uPlanetPos;
  uniform vec3 uRingNormal;
  uniform float uPlanetR;
  uniform float uOblateY;
  uniform float uSunLit;
  uniform float uSunlight;

  varying vec2 vUv;
  varying float vAngle;
  varying vec3 vWorldPos;

  ${vt}
  ${za}

  float ringHash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    #include <logdepthbuf_fragment>
    float u = vUv.x;
    vec4 prof = evalSaturnRingProfile(u, vAngle);
    if (prof.a < 0.008) discard;

    vec3 col = prof.rgb;
    float alpha = prof.a;

    // Silky continuous ice-ringlet sheen (zero blocky pixel/stairstep hash aliasing at any zoom!)
    float smoothSheen = 0.97 + 0.03 * sin(u * 210.0) * cos(vAngle * 24.0 + u * 40.0);
    col *= smoothSheen;

    // Analytic oblate planet-on-ring eclipse shadow with soft solar penumbra!
    float litFlag = min(uSunLit, uSunlight);
    vec3 toSun = normalize(uSunPos - vWorldPos);
    vec3 rel = vWorldPos - uPlanetPos;
    float along = dot(rel, toSun); // negative => behind Saturn relative to the Sun
    float shadow = 1.0;
    if (litFlag > 0.5 && along < 0.0) {
      vec3 perp = rel - toSun * along;
      vec3 rN = normalize(uRingNormal);
      float pAxis = dot(perp, rN);
      vec3 pEq = perp - rN * pAxis;
      float dEllip = length(pEq + rN * (pAxis / max(0.72, uOblateY)));
      shadow = mix(0.055, 1.0, smoothstep(uPlanetR * 0.965, uPlanetR * 1.038, dEllip));
    }

    // Physically grounded phase lighting:
    //  - Opposition surge (Seeliger effect) when front-lit
    //  - Backlit Mie forward-scattering ice shimmer when looking back toward the Sun!
    vec3 V = normalize(cameraPosition - vWorldPos);
    float cosBack = dot(V, -toSun);
    float cosFront = dot(V, toSun);
    float mieForward = clamp(hgPhase(cosBack, 0.58) * 0.52, 0.0, 0.95) * (1.0 - alpha * 0.45);
    float opposition = pow(max(0.0, cosFront), 5.0) * 0.18;
    // Slight darkening on unlit side of ring plane (optical transmission)
    vec3 rN = normalize(uRingNormal);
    float sameSide = sign(dot(V, rN)) * sign(dot(toSun, rN));
    float sideFactor = sameSide >= 0.0 ? 1.04 : (0.76 + 0.38 * mieForward);

    vec3 litCol = col * (sideFactor + opposition) + vec3(1.0, 0.96, 0.88) * (mieForward * 0.34);
    litCol *= mix(1.0, shadow, litFlag);

    gl_FragColor = vec4(litCol, clamp(alpha * 0.96, 0.0, 0.96));
  }
`,aA=[];function Zo(e,A,o,t={}){const a={uMap:{value:e||null},uSunPos:{value:new v(0,0,0)},uPlanetPos:{value:new v(0,0,0)},uRingNormal:{value:new v(0,1,0)},uPlanetR:{value:A},uOblateY:{value:t.oblateY??.902},uSunLit:{value:1},uSunlight:{value:1}},n=new P({vertexShader:Dt,fragmentShader:go,uniforms:a,transparent:!0,side:uA,depthWrite:!1}),i={uniforms:a,mesh:o||null,tilt:t.tiltRef||null,mat:n};return aA.push(i),n.addEventListener("dispose",()=>{const r=aA.indexOf(i);r>=0&&aA.splice(r,1)}),n}function $o({colorHex:e=14476012,opacity:A=.56,planetRadius:o=.2,planetMeshRef:t=null}={}){const a={uColor:{value:new G(e)},uOpacity:{value:A},uSunPos:{value:new v(0,0,0)},uPlanetPos:{value:new v(0,0,0)},uPlanetR:{value:o},uSunLit:{value:1},uSunlight:{value:1}},n=new P({vertexShader:Dt,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform vec3 uSunPos;
      uniform vec3 uPlanetPos;
      uniform float uPlanetR;
      uniform float uSunLit;
      uniform float uSunlight;
      varying vec2 vUv;
      varying float vAngle;
      varying vec3 vWorldPos;
      void main() {
        #include <logdepthbuf_fragment>
        float u = vUv.x;
        float env = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u);
        float bands = 0.72 + 0.28 * sin(u * 48.0 + 0.5) * cos(u * 19.0);
        float grain = 0.92 + 0.14 * sin(vAngle * 72.0 + u * 140.0);
        float litFlag = min(uSunLit, uSunlight);
        vec3 toSun = normalize(uSunPos - vWorldPos);
        vec3 rel = vWorldPos - uPlanetPos;
        float along = dot(rel, toSun);
        float shadow = 1.0;
        if (litFlag > 0.5 && along < 0.0) {
          float dPerp = length(rel - toSun * along);
          shadow = mix(0.08, 1.0, smoothstep(uPlanetR * 0.94, uPlanetR * 1.05, dPerp));
        }
        vec3 V = normalize(cameraPosition - vWorldPos);
        float mie = 1.0 + 0.35 * pow(max(0.0, dot(V, -toSun)), 3.0);
        float a = env * bands * uOpacity;
        if (a < 0.008) discard;
        gl_FragColor = vec4(uColor * grain * mie * shadow, clamp(a, 0.0, 0.92));
      }
    `,uniforms:a,transparent:!0,side:uA,depthWrite:!1}),i={uniforms:a,mesh:t||null,tilt:null,mat:n};return aA.push(i),n.addEventListener("dispose",()=>{const r=aA.indexOf(i);r>=0&&aA.splice(r,1)}),n}const Be=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,Ve=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uColor;
  uniform vec3 uTipColor;
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    #include <logdepthbuf_fragment>
    // vUv.y: 0 at vent -> 1 at tip; vUv.x: wrap around cone
    float u = vUv.y;
    float streaks = 0.55 + 0.45 * sin(vUv.x * 25.1327 + u * 6.0 - uTime * 3.2);
    float pulse = 0.78 + 0.22 * sin(u * 14.0 - uTime * 4.5);
    float env = smoothstep(0.0, 0.14, u) * pow(max(1e-4, 1.0 - clamp(u, 0.0, 1.0)), 1.65);
    float a = env * streaks * pulse * uIntensity;
    if (a < 0.005) discard;
    vec3 col = mix(uColor, uTipColor, u);
    gl_FragColor = vec4(col * a * 1.4, clamp(a, 0.0, 0.88));
  }
`;function Ai(e,A,o){if(!e||!e.ball)return null;if(A==="Enceladus"){const t=new wa,a={uColor:{value:new G(13168895)},uTipColor:{value:new G(6207743)},uTime:{value:0},uIntensity:{value:.72}},n=new P({vertexShader:Be,fragmentShader:Ve,uniforms:a,transparent:!0,depthWrite:!1,blending:eA,side:uA}),i=[[0,0,0,1],[.22,.18,.16,.82],[-.2,.14,-.18,.78]];for(const[r,l,s,g]of i){const c=o*.95*g,C=new le(o*.28*g,o*.05,c,16,1,!0);C.translate(0,-c*.5,0);const u=new O(C,n);u.position.set(s*o*.4,-o*.94,-s*o*.3),u.rotation.set(r,0,l),u.renderOrder=3,t.add(u)}return e.ball.add(t),AA({uniforms:a,speed:1},n),t}if(A==="Io"){const t={uColor:{value:new G(16750640)},uTipColor:{value:new G(8964351)},uTime:{value:0},uIntensity:{value:.62}},a=new P({vertexShader:Be,fragmentShader:Ve,uniforms:t,transparent:!0,depthWrite:!1,blending:eA,side:uA}),n=o*.55,i=new le(o*.34,o*.04,n,16,1,!0);i.translate(0,n*.5,0);const r=new O(i,a);return r.position.set(o*.88,o*.38,0),r.rotation.z=-1.12,r.renderOrder=3,e.ball.add(r),AA({uniforms:t,speed:1.2},a),r}return null}function ei(e,A){if(!e||!e.ball)return null;const o={uSunPos:{value:new v(0,0,0)},uSunLit:{value:0},uCloudCol:{value:new G(16739116)},uOpacity:{value:.44},uTime:{value:0},uDensity:{value:.58},uSwirl:{value:1.45}},t=new P({vertexShader:xt,fragmentShader:yt,uniforms:o,transparent:!0,depthWrite:!1,blending:eA}),a=new O(new CA(A*1.012,36,22),t);return a.renderOrder=3,e.ball.add(a),AA({uniforms:o,speed:.085},t),a}const co=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocal;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  void main() {
    vLocal = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,uo=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  varying vec3 vLocal;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;

  float h3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float n3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(h3(i + vec3(0,0,0)), h3(i + vec3(1,0,0)), f.x),
          mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x),
          mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }
  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * n3(p); p = p * 2.1 + vec3(1.7, -2.1, 1.3); a *= 0.5; }
    return v;
  }

  void main() {
    #include <logdepthbuf_fragment>
    // Boiling K0IV orange-amber convective photosphere flowing toward the L1 tidal nozzle (vLocal.x -> 0)!
    vec3 p = vLocal * 6.5 + vec3(uTime * 0.45, uTime * 0.14, -uTime * 0.18);
    float gran = fbm(p);
    float fine = fbm(p * 2.6 - vec3(uTime * 0.7, 0.0, 0.0));
    float cells = clamp(gran * 0.72 + fine * 0.42, 0.0, 1.0);

    vec3 N = normalize(vWorldNorm);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float limb = 0.52 + 0.56 * pow(ndv, 0.55);
    float fres = pow(max(1e-4, 1.0 - clamp(ndv, 0.0, 1.0)), 2.5);

    // Bright incandescent white-gold tidal overflow glow right at the L1 tip (length(vLocal) near 0)
    float tipHeat = exp(-length(vLocal) * 5.2);

    vec3 darkSpot = vec3(0.58, 0.14, 0.03);
    vec3 orangeMid = vec3(1.00, 0.46, 0.10);
    vec3 goldBright = vec3(1.00, 0.84, 0.42);
    vec3 col = mix(darkSpot, orangeMid, smoothstep(0.18, 0.62, cells));
    col = mix(col, goldBright, smoothstep(0.58, 0.92, cells));
    col = col * limb + vec3(1.00, 0.48, 0.12) * fres * 0.92;
    col = mix(col, vec3(1.00, 0.94, 0.78), tipHeat * 0.75);

    gl_FragColor = vec4(col, 1.0);
  }
`,Io=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  varying vec2 vUv;

  void main() {
    #include <logdepthbuf_fragment>
    // vUv.x: 0 at orange subgiant L1 spout -> 1 at blazing blue primary impact shock!
    float u = vUv.x;
    float radial = sin(vUv.y * 3.14159265);
    float core = pow(max(0.0, radial), 1.5);
    float flow1 = 0.55 + 0.45 * sin(u * 26.0 - uTime * 5.2 + vUv.y * 6.2831);
    float flow2 = 0.62 + 0.38 * cos(u * 42.0 - uTime * 7.8 - vUv.y * 12.566);
    float ends = smoothstep(0.0, 0.08, u) * smoothstep(1.0, 0.90, u);
    float shock = exp(-pow((u - 0.92) / 0.10, 2.0)) * 1.45;

    vec3 colOrange = vec3(1.00, 0.54, 0.14);
    vec3 colGold = vec3(1.00, 0.86, 0.54);
    vec3 colBlueHot = vec3(0.66, 0.90, 1.00);
    vec3 col = mix(colOrange, colGold, smoothstep(0.05, 0.55, u));
    col = mix(col, colBlueHot, smoothstep(0.45, 0.94, u));

    float intensity = (core * flow1 * flow2 * ends * 1.25 + shock * core);
    if (intensity < 0.01) discard;
    gl_FragColor = vec4(col * intensity * 1.55, clamp(intensity, 0.0, 0.95));
  }
`;function ti(){const e={uTime:{value:0}},A=new P({vertexShader:co,fragmentShader:uo,uniforms:e,side:uA});AA({uniforms:e,speed:1},A);const o=32,t=(o+1)*2,a=new Float32Array(t*2*3),n=new Float32Array(t*2*2),i=[];for(let h=0;h<2;h++){const m=h*t;for(let E=0;E<=o;E++){const f=E/o,Q=m+E*2;n[Q*2]=f,n[Q*2+1]=0,n[(Q+1)*2]=f,n[(Q+1)*2+1]=1,E<o&&i.push(Q,Q+1,Q+2,Q+1,Q+3,Q+2)}}const r=new xa;r.setAttribute("position",new _e(a,3)),r.setAttribute("uv",new _e(n,2)),r.setIndex(i);const l={uTime:{value:0}},s=new P({vertexShader:Be,fragmentShader:Io,uniforms:l,transparent:!0,depthWrite:!1,blending:eA,side:uA});AA({uniforms:l,speed:1},s);const g=new O(r,s);g.frustumCulled=!1,g.renderOrder=4;const c={uColor:{value:new G(10282239)},uTipColor:{value:new G(16777215)},uTime:{value:0},uIntensity:{value:1.05}},C=new O(new CA(.45,16,12),new P({vertexShader:xt,fragmentShader:`
        precision highp float;
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uTime;
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;
        void main() {
          #include <logdepthbuf_fragment>
          vec3 N = normalize(vWorldNorm);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float core = pow(clamp(dot(N, V), 0.0, 1.0), 1.4);
          float pulse = 0.82 + 0.18 * sin(uTime * 6.5);
          vec3 col = mix(vec3(0.48, 0.84, 1.0), vec3(1.0, 0.98, 0.92), core);
          gl_FragColor = vec4(col * core * pulse * 1.8, clamp(core * pulse, 0.0, 0.95));
        }
      `,uniforms:c,transparent:!0,depthWrite:!1,blending:eA}));C.renderOrder=5,AA({uniforms:c,speed:1},C.material);const u=new v,B=new v,I=new v,d=new v,p=new v(0,1,0);return{rocheMat:A,bridgeMesh:g,hotSpotMesh:C,updateBridge(h,m,E,f=.24){const Q=r.attributes.position.array;for(let S=0;S<=o;S++){const w=S/o,x=1-w;u.set(x*x*h.x+2*x*w*m.x+w*w*E.x,x*x*h.y+2*x*w*m.y+w*w*E.y,x*x*h.z+2*x*w*m.z+w*w*E.z),B.set(2*x*(m.x-h.x)+2*w*(E.x-m.x),2*x*(m.y-h.y)+2*w*(E.y-m.y),2*x*(m.z-h.z)+2*w*(E.z-m.z)).normalize(),I.crossVectors(B,p).normalize(),d.crossVectors(B,I).normalize();const y=f*(.52+.72*Math.sin(w*Math.PI)+.45*w*w);let R=S*2*3;Q[R]=u.x-I.x*y,Q[R+1]=u.y-I.y*y,Q[R+2]=u.z-I.z*y,Q[R+3]=u.x+I.x*y,Q[R+4]=u.y+I.y*y,Q[R+5]=u.z+I.z*y,R=(t+S*2)*3,Q[R]=u.x-d.x*y,Q[R+1]=u.y-d.y*y,Q[R+2]=u.z-d.z*y,Q[R+3]=u.x+d.x*y,Q[R+4]=u.y+d.y*y,Q[R+5]=u.z+d.z*y}r.attributes.position.needsUpdate=!0,r.computeBoundingSphere(),C.position.copy(E),C.scale.setScalar(Math.max(.6,f*2.2))}}}function ai(e,A,o=!0,t=null,a=null){const n=Math.min(.05,e||.016),i=o?1:0,r=wt();for(let l=0;l<bA.length;l++){const s=bA[l];if(s.hillaireProfile&&!s.lutsBound&&t){const g=fe(t,s.hillaireProfile);if(g&&g.baked){s.uniforms.uTransmittanceLUT.value=g.transmittanceTex,s.uniforms.uMultiScatterLUT.value=g.multiScatterTex;const c=s.hillaireBall?.userData?.terrestrialUniforms;c&&c.uTransmittanceLUT&&(c.uTransmittanceLUT.value=g.transmittanceTex,c.uHasTransmittance.value=1,c.uAtmoRt.value=1+s.hillaireProfile.atmoHeight),s.lutsBound=!0}}A&&s.uniforms.uSunPos&&s.uniforms.uSunPos.value.copy(A),s.uniforms.uSunLit&&(s.uniforms.uSunLit.value=i),s.trackMesh&&(s.uniforms.uInvModelMatrix&&(s.trackMesh.updateWorldMatrix(!0,!1),s.uniforms.uInvModelMatrix.value.copy(s.trackMesh.matrixWorld).invert()),s.uniforms.uPlanetPos&&s.trackMesh.getWorldPosition(s.uniforms.uPlanetPos.value)),s.speed&&s.uniforms.uTime&&(!s.isCloudDrift||!r)&&(s.uniforms.uTime.value+=n*s.speed)}for(let l=0;l<aA.length;l++){const s=aA[l];if(A&&s.uniforms.uSunPos.value.copy(A),s.uniforms.uSunLit.value=i,s.uniforms.uSunlight&&(s.uniforms.uSunlight.value=i),s.mesh&&s.mesh.getWorldPosition(s.uniforms.uPlanetPos.value),s.uniforms.uRingNormal){const g=s.tilt||s.mesh;g&&(g.getWorldQuaternion(ze),s.uniforms.uRingNormal.value.copy(oo).applyQuaternion(ze).normalize())}}ao(a,A,o)}class Co{constructor(A=4){this.pool=A,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(A){if(!this.workers[A]){const o=this.workerCreator();o.addEventListener("message",this._onMessage.bind(this,A)),this.workers[A]=o}}_getIdleWorker(){for(let A=0;A<this.pool;A++)if(!(this.workerStatus&1<<A))return A;return-1}_onMessage(A,o){const t=this.workersResolve[A];if(t&&t(o),this.queue.length){const{resolve:a,msg:n,transfer:i}=this.queue.shift();this.workersResolve[A]=a,this.workers[A].postMessage(n,i)}else this.workerStatus^=1<<A}setWorkerCreator(A){this.workerCreator=A}setWorkerLimit(A){this.pool=A}postMessage(A,o){return new Promise(t=>{const a=this._getIdleWorker();a!==-1?(this._initWorker(a),this.workerStatus|=1<<a,this.workersResolve[a]=t,this.workers[a].postMessage(A,o)):this.queue.push({resolve:t,msg:A,transfer:o})})}dispose(){this.workers.forEach(A=>A.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const Bo=0,Xe=2,ho=1,je=2,Eo=0,mo=1,fo=10,Qo=0,Rt=9,Mt=15,Ft=16,bt=22,Lt=37,Gt=43,Tt=76,_t=83,Qe=91,Ut=97,Nt=100,kt=103,Ht=109,Pt=122,qt=123,Jt=131,Yt=132,Wt=133,Ot=134,Kt=137,zt=138,Vt=139,Xt=140,jt=141,Zt=142,$t=145,Aa=146,ea=148,ta=152,aa=153,oa=154,ia=155,na=156,ra=157,sa=158,la=165,ga=166,ca=1000054e3,ua=1000054001,Ia=1000054004,Ca=1000054005,pe=1000066e3,Ba=1000066004;class wA{constructor(A,o,t,a){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(A.buffer,A.byteOffset+o,t),this._littleEndian=a,this._offset=0}_nextUint8(){const A=this._dataView.getUint8(this._offset);return this._offset+=1,A}_nextUint16(){const A=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,A}_nextUint32(){const A=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,A}_nextUint64(){const A=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,A}_nextInt32(){const A=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,A}_nextUint8Array(A){const o=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,A);return this._offset+=A,o}_skip(A){return this._offset+=A,this}_scan(A,o=0){const t=this._offset;let a=0;for(;this._dataView.getUint8(this._offset)!==o&&a<A;)a++,this._offset++;return a<A&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+t,a)}}const H=[171,75,84,88,32,50,48,187,13,10,26,10];function Ze(e){return new TextDecoder().decode(e)}function po(e){const A=new Uint8Array(e.buffer,e.byteOffset,H.length);if(A[0]!==H[0]||A[1]!==H[1]||A[2]!==H[2]||A[3]!==H[3]||A[4]!==H[4]||A[5]!==H[5]||A[6]!==H[6]||A[7]!==H[7]||A[8]!==H[8]||A[9]!==H[9]||A[10]!==H[10]||A[11]!==H[11])throw new Error("Missing KTX 2.0 identifier.");const o={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},t=17*Uint32Array.BYTES_PER_ELEMENT,a=new wA(e,H.length,t,!0);o.vkFormat=a._nextUint32(),o.typeSize=a._nextUint32(),o.pixelWidth=a._nextUint32(),o.pixelHeight=a._nextUint32(),o.pixelDepth=a._nextUint32(),o.layerCount=a._nextUint32(),o.faceCount=a._nextUint32(),o.levelCount=a._nextUint32(),o.supercompressionScheme=a._nextUint32();const n=a._nextUint32(),i=a._nextUint32(),r=a._nextUint32(),l=a._nextUint32(),s=a._nextUint64(),g=a._nextUint64(),c=3*Math.max(o.levelCount,1)*8,C=new wA(e,H.length+t,c,!0);for(let M=0,F=Math.max(o.levelCount,1);M<F;M++)o.levels.push({levelData:new Uint8Array(e.buffer,e.byteOffset+C._nextUint64(),C._nextUint64()),uncompressedByteLength:C._nextUint64()});const u=new wA(e,n,i,!0);u._skip(4);const B=u._nextUint16(),I=u._nextUint16(),d=u._nextUint16(),p=u._nextUint16(),h={vendorId:B,descriptorType:I,versionNumber:d,colorModel:u._nextUint8(),colorPrimaries:u._nextUint8(),transferFunction:u._nextUint8(),flags:u._nextUint8(),texelBlockDimension:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],bytesPlane:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],samples:[]},m=(p/4-6)/4;for(let M=0;M<m;M++){const F={bitOffset:u._nextUint16(),bitLength:u._nextUint8(),channelType:u._nextUint8(),samplePosition:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&F.channelType?(F.sampleLower=u._nextInt32(),F.sampleUpper=u._nextInt32()):(F.sampleLower=u._nextUint32(),F.sampleUpper=u._nextUint32()),h.samples[M]=F}o.dataFormatDescriptor.length=0,o.dataFormatDescriptor.push(h);const E=new wA(e,r,l,!0);for(;E._offset<l;){const M=E._nextUint32(),F=E._scan(M),k=Ze(F);if(o.keyValue[k]=E._nextUint8Array(M-F.byteLength-1),k.match(/^ktx/i)){const q=Ze(o.keyValue[k]);o.keyValue[k]=q.substring(0,q.lastIndexOf("\0"))}E._skip(M%4?4-M%4:0)}if(g<=0)return o;const f=new wA(e,s,g,!0),Q=f._nextUint16(),S=f._nextUint16(),w=f._nextUint32(),x=f._nextUint32(),y=f._nextUint32(),R=f._nextUint32(),J=[];for(let M=0,F=Math.max(o.levelCount,1);M<F;M++)J.push({imageFlags:f._nextUint32(),rgbSliceByteOffset:f._nextUint32(),rgbSliceByteLength:f._nextUint32(),alphaSliceByteOffset:f._nextUint32(),alphaSliceByteLength:f._nextUint32()});const _=s+f._offset,L=_+w,U=L+x,T=U+y,K=new Uint8Array(e.buffer,e.byteOffset+_,w),z=new Uint8Array(e.buffer,e.byteOffset+L,x),j=new Uint8Array(e.buffer,e.byteOffset+U,y),N=new Uint8Array(e.buffer,e.byteOffset+T,R);return o.globalData={endpointCount:Q,selectorCount:S,imageDescs:J,endpointsData:K,selectorsData:z,tablesData:j,extendedData:N},o}let ee,$,he;const te={env:{emscripten_notify_memory_growth:function(e){he=new Uint8Array($.exports.memory.buffer)}}};class vo{init(){return ee||(ee=typeof fetch<"u"?fetch("data:application/wasm;base64,"+$e).then(A=>A.arrayBuffer()).then(A=>WebAssembly.instantiate(A,te)).then(this._init):WebAssembly.instantiate(Buffer.from($e,"base64"),te).then(this._init),ee)}_init(A){$=A.instance,te.env.emscripten_notify_memory_growth(0)}decode(A,o=0){if(!$)throw new Error("ZSTDDecoder: Await .init() before decoding.");const t=A.byteLength,a=$.exports.malloc(t);he.set(A,a),o=o||Number($.exports.ZSTD_findDecompressedSize(a,t));const n=$.exports.malloc(o),i=$.exports.ZSTD_decompress(n,o,a,t),r=he.slice(n,n+i);return $.exports.free(a),$.exports.free(n),r}}const $e="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",So="display-p3",wo="display-p3-linear";({...ya.spaces[de]});const xo=new URL(""+new URL("basis_transcoder-VXdx5NbI.wasm",import.meta.url).href,import.meta.url).toString(),yo=new URL(""+new URL("basis_transcoder-o4Hde_L7.js",import.meta.url).href,import.meta.url).toString(),ae=new WeakMap;let oe=0,ie;class Y extends Da{constructor(A){super(A),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Co,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(A){return this.transcoderPath=A,this}setWorkerLimit(A){return this.workerPool.setWorkerLimit(A),this}async detectSupportAsync(A){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await A.init(),this.detectSupport(A)}detectSupport(A){return A.isWebGPURenderer===!0?this.workerConfig={astcSupported:A.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:A.hasFeature("texture-compression-etc1"),etc2Supported:A.hasFeature("texture-compression-etc2"),dxtSupported:A.hasFeature("texture-compression-s3tc"),bptcSupported:A.hasFeature("texture-compression-bc"),pvrtcSupported:A.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:A.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:A.extensions.has("WEBGL_compressed_texture_astc")&&A.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:A.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:A.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:A.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:A.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:A.extensions.has("WEBGL_compressed_texture_pvrtc")||A.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){const A=new VA(this.manager);A.setPriority(this.priority),A.setCache(this.cache),A.setWithCredentials(this.withCredentials);const o=new VA(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setWithCredentials(this.withCredentials),o.setResponseType("arraybuffer");let t,a;this.transcoderPath===""?(t=A.loadAsync(yo),a=o.loadAsync(xo)):(A.setPath(this.transcoderPath),t=A.loadAsync("basis_transcoder.js"),o.setPath(this.transcoderPath),a=o.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([t,a]).then(([n,i])=>{const r=Y.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(Y.EngineFormat),"let _EngineType = "+JSON.stringify(Y.EngineType),"let _TranscoderFormat = "+JSON.stringify(Y.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Y.BasisFormat),"/* basis_transcoder.js */",n,"/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=i,this.workerPool.setWorkerCreator(()=>{const s=new Worker(this.workerSourceURL),g=this.transcoderBinary.slice(0);return s.postMessage({type:"init",config:this.workerConfig,transcoderBinary:g},[g]),s})}),oe>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),oe++}return this.transcoderPending}load(A,o,t,a){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const n=new VA(this.manager);n.setPriority(this.priority),n.setCache(this.cache),n.setPath(this.path),n.setCrossOrigin(this.crossOrigin),n.setWithCredentials(this.withCredentials),n.setRequestHeader(this.requestHeader),n.setResponseType("arraybuffer"),n.load(A,i=>{this.parse(i,o,a)},t,a)}parse(A,o,t){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(ae.has(A))return ae.get(A).promise.then(o).catch(t);this._createTexture(A).then(a=>o?o(a):null).catch(t)}_createTextureFrom(A,o){const{type:t,error:a,data:{faces:n,width:i,height:r,format:l,type:s,dfdFlags:g}}=A;if(t==="error")return Promise.reject(a);let c;if(o.faceCount===6)c=new ct(n,l,s);else{const C=n[0].mipmaps;c=o.layerCount>1?new Ra(C,i,r,o.layerCount,l,s):new ut(C,i,r,l,s)}return c.minFilter=n[0].mipmaps.length===1?X:It,c.magFilter=X,c.generateMipmaps=!1,c.needsUpdate=!0,c.colorSpace=ha(o),c.premultiplyAlpha=!!(g&ho),c}async _createTexture(A,o={}){const t=po(new Uint8Array(A)),a=t.vkFormat===pe&&t.dataFormatDescriptor[0].colorModel===167;if(!(t.vkFormat===Qo||a&&!this.workerConfig.astcHDRSupported))return Mo(t);const i=o,r=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:A,taskConfig:i},[A])).then(l=>this._createTextureFrom(l.data,t));return ae.set(A,{promise:r}),r}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),oe--}}Y.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};Y.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};Y.EngineFormat={RGBAFormat:V,RGBA_ASTC_4x4_Format:KA,RGB_BPTC_UNSIGNED_Format:qa,RGBA_BPTC_Format:ce,RGBA_ETC2_EAC_Format:Bt,RGBA_PVRTC_4BPPV1_Format:ge,RGBA_S3TC_DXT5_Format:ue,RGB_ETC1_Format:Pa,RGB_ETC2_Format:Ct,RGB_PVRTC_4BPPV1_Format:Ha,RGBA_S3TC_DXT1_Format:Ie};Y.EngineType={UnsignedByteType:D,HalfFloatType:lA,FloatType:MA};Y.BasisWorker=function(){let e,A,o;const t=_EngineFormat,a=_EngineType,n=_TranscoderFormat,i=_BasisFormat;self.addEventListener("message",function(B){const I=B.data;switch(I.type){case"init":e=I.config,r(I.transcoderBinary);break;case"transcode":A.then(()=>{try{const{faces:d,buffers:p,width:h,height:m,hasAlpha:E,format:f,type:Q,dfdFlags:S}=l(I.buffer);self.postMessage({type:"transcode",id:I.id,data:{faces:d,width:h,height:m,hasAlpha:E,format:f,type:Q,dfdFlags:S}},p)}catch(d){console.error(d),self.postMessage({type:"error",id:I.id,error:d.message})}});break}});function r(B){A=new Promise(I=>{o={wasmBinary:B,onRuntimeInitialized:I},BASIS(o)}).then(()=>{o.initializeBasis(),o.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(B){const I=new o.KTX2File(new Uint8Array(B));function d(){I.close(),I.delete()}if(!I.isValid())throw d(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let p;if(I.isUASTC())p=i.UASTC;else if(I.isETC1S())p=i.ETC1S;else if(I.isHDR())p=i.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const h=I.getWidth(),m=I.getHeight(),E=I.getLayers()||1,f=I.getLevels(),Q=I.getFaces(),S=I.getHasAlpha(),w=I.getDFDFlags(),{transcoderFormat:x,engineFormat:y,engineType:R}=c(p,h,m,S);if(!h||!m||!f)throw d(),new Error("THREE.KTX2Loader:	Invalid texture");if(!I.startTranscoding())throw d(),new Error("THREE.KTX2Loader: .startTranscoding failed");const J=[],_=[];for(let L=0;L<Q;L++){const U=[];for(let T=0;T<f;T++){const K=[];let z,j;for(let M=0;M<E;M++){const F=I.getImageLevelInfo(T,M,L);L===0&&T===0&&M===0&&(F.origWidth%4!==0||F.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),f>1?(z=F.origWidth,j=F.origHeight):(z=F.width,j=F.height);let k=new Uint8Array(I.getImageTranscodedSizeInBytes(T,M,0,x));const q=I.transcodeImage(k,T,M,L,x,0,-1,-1);if(R===a.HalfFloatType&&(k=new Uint16Array(k.buffer,k.byteOffset,k.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!q)throw d(),new Error("THREE.KTX2Loader: .transcodeImage failed.");K.push(k)}const N=u(K);U.push({data:N,width:z,height:j}),_.push(N.buffer)}J.push({mipmaps:U,width:h,height:m,format:y,type:R})}return d(),{faces:J,buffers:_,width:h,height:m,hasAlpha:S,dfdFlags:w,format:y,type:R}}const s=[{if:"astcSupported",basisFormat:[i.UASTC],transcoderFormat:[n.ASTC_4x4,n.ASTC_4x4],engineFormat:[t.RGBA_ASTC_4x4_Format,t.RGBA_ASTC_4x4_Format],engineType:[a.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.BC7_M5,n.BC7_M5],engineFormat:[t.RGBA_BPTC_Format,t.RGBA_BPTC_Format],engineType:[a.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.BC1,n.BC3],engineFormat:[t.RGBA_S3TC_DXT1_Format,t.RGBA_S3TC_DXT5_Format],engineType:[a.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.ETC1,n.ETC2],engineFormat:[t.RGB_ETC2_Format,t.RGBA_ETC2_EAC_Format],engineType:[a.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.ETC1],engineFormat:[t.RGB_ETC1_Format],engineType:[a.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.PVRTC1_4_RGB,n.PVRTC1_4_RGBA],engineFormat:[t.RGB_PVRTC_4BPPV1_Format,t.RGBA_PVRTC_4BPPV1_Format],engineType:[a.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[i.UASTC_HDR],transcoderFormat:[n.BC6H],engineFormat:[t.RGB_BPTC_UNSIGNED_Format],engineType:[a.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[i.ETC1S,i.UASTC],transcoderFormat:[n.RGBA32,n.RGBA32],engineFormat:[t.RGBAFormat,t.RGBAFormat],engineType:[a.UnsignedByteType,a.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[i.UASTC_HDR],transcoderFormat:[n.RGBA_HALF],engineFormat:[t.RGBAFormat],engineType:[a.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],g={[i.ETC1S]:s.filter(B=>B.basisFormat.includes(i.ETC1S)).sort((B,I)=>B.priorityETC1S-I.priorityETC1S),[i.UASTC]:s.filter(B=>B.basisFormat.includes(i.UASTC)).sort((B,I)=>B.priorityUASTC-I.priorityUASTC),[i.UASTC_HDR]:s.filter(B=>B.basisFormat.includes(i.UASTC_HDR)).sort((B,I)=>B.priorityHDR-I.priorityHDR)};function c(B,I,d,p){const h=g[B];for(let m=0;m<h.length;m++){const E=h[m];if(E.if&&!e[E.if]||!E.basisFormat.includes(B)||p&&E.transcoderFormat.length<2||E.needsPowerOfTwo&&!(C(I)&&C(d)))continue;const f=E.transcoderFormat[p?1:0],Q=E.engineFormat[p?1:0],S=E.engineType[0];return{transcoderFormat:f,engineFormat:Q,engineType:S}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function C(B){return B<=2?!0:(B&B-1)===0&&B!==0}function u(B){if(B.length===1)return B[0];let I=0;for(let h=0;h<B.length;h++){const m=B[h];I+=m.byteLength}const d=new Uint8Array(I);let p=0;for(let h=0;h<B.length;h++){const m=B[h];d.set(m,p),p+=m.byteLength}return d}};const Do=new Set([V,Ce,DA,yA]),Ro=new Set([Qe]),ne={[Ht]:V,[kt]:DA,[Nt]:yA,[Ut]:V,[_t]:DA,[Tt]:yA,[Qe]:V,[Gt]:V,[Lt]:V,[bt]:DA,[Ft]:DA,[Mt]:yA,[Rt]:yA,[qt]:Ce,[Pt]:Ce,[ta]:Bt,[ea]:Ct,[aa]:Na,[oa]:Ua,[ia]:_a,[na]:Ta,[pe]:KA,[sa]:KA,[ra]:KA,[Ba]:XA,[ga]:XA,[la]:XA,[Ot]:Ie,[Wt]:Ie,[Yt]:Ne,[Jt]:Ne,[zt]:ue,[Kt]:ue,[Xt]:Ga,[Vt]:La,[Zt]:ba,[jt]:Fa,[Aa]:ce,[$t]:ce,[Ca]:ge,[ua]:ge,[Ia]:Ue,[ca]:Ue},rA={[Ht]:MA,[kt]:MA,[Nt]:MA,[Ut]:lA,[_t]:lA,[Tt]:lA,[Qe]:dt,[Gt]:D,[Lt]:D,[bt]:D,[Ft]:D,[Mt]:D,[Rt]:D,[qt]:Et,[Pt]:ht,[ta]:D,[ea]:D,[aa]:D,[oa]:D,[ia]:D,[na]:D,[pe]:lA,[sa]:D,[ra]:D,[Ba]:lA,[ga]:D,[la]:D,[Ot]:D,[Wt]:D,[Yt]:D,[Jt]:D,[zt]:D,[Kt]:D,[Xt]:D,[Vt]:D,[Zt]:D,[jt]:D,[Aa]:D,[$t]:D,[Ca]:D,[ua]:D,[Ia]:D,[ca]:D};async function Mo(e){const{vkFormat:A}=e;if(ne[A]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+A);rA[A]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+A);let o;e.supercompressionScheme===Xe&&(ie||(ie=new Promise(async i=>{const r=new vo;await r.init(),i(r)})),o=await ie);const t=[];for(let i=0;i<e.levels.length;i++){const r=Math.max(1,e.pixelWidth>>i),l=Math.max(1,e.pixelHeight>>i),s=e.pixelDepth?Math.max(1,e.pixelDepth>>i):0,g=e.levels[i];let c;if(e.supercompressionScheme===Bo)c=g.levelData;else if(e.supercompressionScheme===Xe)c=o.decode(g.levelData,g.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let C;rA[A]===MA?C=new Float32Array(c.buffer,c.byteOffset,c.byteLength/Float32Array.BYTES_PER_ELEMENT):rA[A]===lA||rA[A]===dt?C=new Uint16Array(c.buffer,c.byteOffset,c.byteLength/Uint16Array.BYTES_PER_ELEMENT):rA[A]===Et||rA[A]===ht?C=new Uint32Array(c.buffer,c.byteOffset,c.byteLength/Uint32Array.BYTES_PER_ELEMENT):C=c,t.push({data:C,width:r,height:l,depth:s})}const a=e.levelCount===0||t.length>1;let n;if(Do.has(ne[A]))n=e.pixelDepth===0?new se(t[0].data,e.pixelWidth,e.pixelHeight):new lt(t[0].data,e.pixelWidth,e.pixelHeight,e.pixelDepth),n.mipmaps=t,n.minFilter=a?ka:ke,n.magFilter=ke,n.generateMipmaps=e.levelCount===0,n.normalized=Ro.has(A);else{if(e.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(e.faceCount===6){const i=[];for(let r=0;r<6;r++){const l=[];for(const s of t){const g=s.data.length/6;l.push({data:s.data.subarray(r*g,(r+1)*g),width:s.width,height:s.height})}i.push({mipmaps:l,width:e.pixelWidth,height:e.pixelHeight})}n=new ct(i)}else n=new ut(t,e.pixelWidth,e.pixelHeight);n.minFilter=a?It:X,n.magFilter=X}return n.type=rA[A],n.format=ne[A],n.colorSpace=ha(e),n.needsUpdate=!0,n}function ha(e){const A=e.dataFormatDescriptor[0];return A.colorPrimaries===mo?A.transferFunction===je?de:Ma:A.colorPrimaries===fo?A.transferFunction===je?So:wo:A.colorPrimaries===Eo?cA:(console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${A.colorPrimaries}"`),cA)}const Fo=new mt,re=new Map,sA=new Map;let gA=null;function oi(e){if(!e||typeof window>"u")return null;gA||(gA=new Y,gA.setTranscoderPath("./basis/"));try{gA.detectSupport(e)}catch{}return gA}function At(e,A){return e&&(e.wrapS=RA,e.wrapT=fA,e.anisotropy=8,e.colorSpace=A?de:cA,e.needsUpdate=!0,e)}function tA(e,A,o=!0){if(!e)return null;if(re.has(e)){const i=re.get(e);return A&&A(i),i}if(sA.has(e))return A&&sA.get(e).push(A),null;const t=A?[A]:[];sA.set(e,t);const a=i=>{At(i,o),re.set(e,i);const r=sA.get(e)||[];sA.delete(e);for(let l=0;l<r.length;l++)r[l](i)};if(e.endsWith(".ktx2")&&gA)return gA.load(e,i=>a(i),void 0,()=>{sA.delete(e)}),null;const n=Fo.load(e,i=>a(i),void 0,()=>{sA.delete(e)});return At(n,o),n}function ii(e,A){if(!e||!A)return!1;const o=String(A).toLowerCase(),t=Ja[o];if(!t)return!1;if(e.userData?.hero4kRequested===o)return!0;e.userData.hero4kRequested=o;const a=e.userData?.terrestrialUniforms,n=e.userData?.cloudUniforms;return t.map&&tA(t.map,i=>{a&&a.uMap?a.uMap.value=i:e.material&&"map"in e.material&&(e.material.map=i,e.material.needsUpdate=!0)},!0),t.normalSpec&&a&&a.uNormalMap?tA(t.normalSpec,i=>{a.uNormalMap.value=i,a.uHasNormalMap.value=2},!1):t.normal&&a&&a.uNormalMap&&tA(t.normal,i=>{a.uNormalMap.value=i,a.uHasNormalMap.value=1},!1),t.night&&a&&a.uNightMap&&tA(t.night,i=>{a.uNightMap.value=i,a.uHasNightMap.value=1},!0),t.clouds&&tA(t.clouds,i=>{a&&a.uCloudMap&&(a.uCloudMap.value=i,a.uHasCloudMap.value=1),n&&n.uCloudMap&&(n.uCloudMap.value=i,n.uHasCloudMap.value=1)},!1),!0}const WA={exo_temperate_archipelago:{arch:"temperate_archipelago"},exo_temperate_pangaea:{arch:"temperate_pangaea"},exo_kepler186f:{arch:"temperate_archipelago",tint:16047316},trappist1e:{arch:"temperate_pangaea",tint:15265784},trappist1f:{arch:"eyeball",tint:14479103},trappist1g:{arch:"hycean",tint:13691135},trappist1d:{arch:"temperate_archipelago",tint:15787736},t1b:{arch:"carbon_world",tint:8812658},t1c:{arch:"carbon_world",tint:11573384},t1d:{arch:"temperate_archipelago",tint:15787736},t1e:{arch:"temperate_pangaea",tint:15265784},t1f:{arch:"eyeball",tint:14479103},t1g:{arch:"hycean",tint:13691135},t1h:{arch:"arid_ice",tint:14083830},"Proxima b":{arch:"eyeball"},exo_eyeball:{arch:"eyeball"},exo_hycean:{arch:"hycean"},hycean:{arch:"hycean"},exo_k218b:{arch:"hycean",tint:13629695},k218:{arch:"hycean",tint:13629695},exo_55cnce:{arch:"lava_55cnce"},exo_lava:{arch:"lava_55cnce"},lavaworld:{arch:"lava_55cnce"},exo_pulsar_draugr:{arch:"carbon_world",tint:12110056},trappist1b:{arch:"carbon_world",tint:8812658},trappist1c:{arch:"carbon_world",tint:11573384},exo_super_venus:{arch:"super_venus"},exo_arid_ice:{arch:"arid_ice"},trappist1h:{arch:"arid_ice",tint:14083830},exo_carbon_world:{arch:"carbon_world"},exo_chthonian_core:{arch:"carbon_world",tint:15778480},exo_hotjup:{arch:"hot_jupiter"},hotjup:{arch:"hot_jupiter"},exo_51pegb:{arch:"hot_jupiter",tint:16767144},exo_hd189733b:{arch:"hot_jupiter",tint:5149951},exo_wasp12b:{arch:"hot_jupiter",tint:16744536},exo_iron_rain:{arch:"hot_jupiter",tint:16751212},exo_hr8799:{arch:"hot_jupiter",tint:16758914},exo_j1407b:{arch:"hot_jupiter",tint:16046244},exo_sand_puff:{arch:"super_venus",tint:15915188},exo_kepler16b:{arch:"warm_subneptune",tint:15455920},exo_gj436b:{arch:"warm_subneptune",tint:10137343},exo_hd110067_inner:{arch:"warm_subneptune",tint:16173984},exo_hd110067_outer:{arch:"warm_subneptune",tint:11596031},exo_methane_subneptune:{arch:"warm_subneptune",tint:8837375},rogue:{arch:"warm_subneptune",tint:8943800}},Ea=new Set(["solar","orbital","moons","sky","cave","dualrealms"]);function bo(e,A="solar",o=null){if(Ea.has(A))return null;const t=o?.tex||o?.texKey||o?.atmoKey||"";if(t&&WA[t])return WA[t];const a=String(e||"");return WA[a]?WA[a]:da.has(A)&&a==="earth"?{arch:"lava_55cnce"}:A==="trappist"&&a==="earth"?{arch:"temperate_pangaea",tint:15265784}:ma.has(A)&&a==="earth"?{arch:A==="k218"?"hycean":"temperate_archipelago"}:fa.has(A)&&a==="earth"?{arch:"hot_jupiter"}:null}function Lo(e,A,o="solar",t=null){if(!e)return!1;const a=bo(A,o,t);if(!a)return!1;const n=Ya[a.arch];if(!n)return!1;if(e.userData?.exoPbrRequested===a.arch)return!0;e.userData.exoPbrRequested=a.arch;const i=e.userData?.terrestrialUniforms;if(!i)return!1;if(a.tint&&i.uTint){const r=new G(t?.surfaceMod?.tintHex??16777215),l=new G(a.tint);i.uTint.value.copy(r).multiply(l)}return n.map&&tA(n.map,r=>{i.uMap&&(i.uMap.value=r)},!0),n.normalSpec&&i.uNormalMap&&tA(n.normalSpec,r=>{i.uNormalMap.value=r,i.uHasNormalMap.value=2,i.uNormalStrength&&(i.uNormalStrength.value=a.arch==="hycean"?.65:1.35),a.arch==="carbon_world"&&i.uSpecStrength&&(i.uSpecStrength.value=.42)},!1),n.emissive&&i.uEmissiveMap&&tA(n.emissive,r=>{i.uEmissiveMap.value=r,i.uHasEmissiveMap.value=1},!0),!0}const LA=[],GA=[],TA=[],xA=new v,et=new v,OA=new v,Go=new v(0,0,1),tt=new gt,To=new v(0,1,0),b={earth:{mode:0,bumpScale:.42,normalStrength:1.85,microRelief:0,microFreq:18,specPower:68,specStrength:1.05,atmoTint:4106495,atmoHaze:.28,sunsetCol:16740400,sunsetStrength:.36,nightGlowStrength:1.55,cloudShadowStrength:.42,cloudDensity:.5,cloudSwirl:1.2,aurora:"earth"},mars:{mode:1,bumpScale:.36,normalStrength:.9,microRelief:0,microFreq:14,specPower:38,specStrength:.42,atmoTint:15110752,atmoHaze:.18,sunsetCol:7253728,sunsetStrength:.36,nightGlowStrength:0,cloudShadowStrength:0},venus:{mode:2,bumpScale:0,microRelief:0,microFreq:9,specPower:18,specStrength:.04,atmoTint:16769698,atmoHaze:.32,sunsetCol:15238696,sunsetStrength:.34,nightGlowStrength:.16,cloudShadowStrength:0,bandFreq:7,turbStrength:0,minnaertK:.72},mercury:{mode:3,bumpScale:.48,microRelief:0,microFreq:18,specPower:12,specStrength:.04,atmoTint:0,atmoHaze:0,sunsetCol:0,sunsetStrength:0,nightGlowStrength:0,cloudShadowStrength:0},moon:{mode:3,bumpScale:.5,normalStrength:1.15,microRelief:0,microFreq:18,specPower:10,specStrength:.03,atmoTint:0,atmoHaze:0,sunsetCol:0,sunsetStrength:0,nightGlowStrength:0,cloudShadowStrength:0},exo_ocean:{mode:4,bumpScale:.62,microRelief:.58,microFreq:16,specPower:58,specStrength:.98,atmoTint:4114674,atmoHaze:.28,sunsetCol:16739896,sunsetStrength:.38,nightGlowStrength:0,cloudShadowStrength:.38,cloudDensity:.48,cloudSwirl:.95},exo_lava:{mode:5,bumpScale:.72,microRelief:.88,microFreq:18,specPower:22,specStrength:.16,atmoTint:16736802,atmoHaze:.18,sunsetCol:16731160,sunsetStrength:.32,nightGlowStrength:1.45,cloudShadowStrength:0,lavaCoverage:1},io:{mode:5,bumpScale:.38,microRelief:0,microFreq:18,specPower:16,specStrength:.06,atmoTint:16762980,atmoHaze:.04,sunsetCol:16746544,sunsetStrength:.08,nightGlowStrength:.65,cloudShadowStrength:0,lavaCoverage:.28},icy_world:{mode:6,bumpScale:.38,microRelief:0,microFreq:12,specPower:48,specStrength:.24,atmoTint:7783672,atmoHaze:.05,sunsetCol:8568575,sunsetStrength:.06,nightGlowStrength:0,cloudShadowStrength:0},pluto:{mode:6,bumpScale:.42,normalStrength:.68,microRelief:0,microFreq:11,specPower:40,specStrength:.18,atmoTint:6601983,atmoHaze:.16,sunsetCol:8961791,sunsetStrength:.22,nightGlowStrength:0,cloudShadowStrength:0},titan:{mode:7,bumpScale:.16,microRelief:0,microFreq:11,specPower:48,specStrength:.36,atmoTint:15771194,atmoHaze:.42,sunsetCol:7125247,sunsetStrength:.34,nightGlowStrength:0,cloudShadowStrength:0},jupiter:{mode:8,bumpScale:0,microRelief:0,microFreq:14,specPower:14,specStrength:0,atmoTint:10405104,atmoHaze:.2,sunsetCol:14459492,sunsetStrength:.22,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:17.5,turbStrength:0,minnaertK:.72,aurora:"jupiter"},saturn:{mode:8,bumpScale:0,microRelief:0,microFreq:12,specPower:14,specStrength:0,atmoTint:15521952,atmoHaze:.22,sunsetCol:14064468,sunsetStrength:.24,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:21,turbStrength:0,minnaertK:.74,aurora:"saturn"},uranus:{mode:8,bumpScale:0,microRelief:0,microFreq:10,specPower:16,specStrength:0,atmoTint:7793394,atmoHaze:.34,sunsetCol:5025496,sunsetStrength:.22,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:9.5,turbStrength:0,polarHood:.22,minnaertK:.68},neptune:{mode:8,bumpScale:0,microRelief:0,microFreq:12,specPower:18,specStrength:0,atmoTint:3901183,atmoHaze:.34,sunsetCol:5425407,sunsetStrength:.24,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:16,turbStrength:0,minnaertK:.68,cirrusStreaks:.62},exo_giant:{mode:8,bumpScale:.26,microRelief:.48,microFreq:13.5,specPower:16,specStrength:.05,atmoTint:9222376,atmoHaze:.28,sunsetCol:15240774,sunsetStrength:.3,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:14,turbStrength:.56,minnaertK:.72}},at=new Set(["Europa","Enceladus","Ganymede","Triton","Dione","Tethys","Miranda","Ariel","Titania","Iapetus","exo_arid_ice","eris","makemake","sedna"]),_o=new Set(["mercury","moon","Phobos","Deimos","Callisto","Mimas","Rhea","Umbriel","Oberon","Charon","ceres","vesta","pallas","exo_carbon_world","exo_chthonian_core"]),ot=new Set(["kepler186","exo_kepler186f","hycean","exo_hycean","k218","exo_k218b","exo_eyeball","exo_temperate_archipelago","exo_temperate_pangaea","t1d","t1e","t1f","t1g","Proxima b","yama"]),it=new Set(["lavaworld","exo_lava","exo_55cnce","exo_pulsar_draugr"]),nt=new Set(["jupiter","saturn","uranus","neptune","dionysus","hotjup","exo_hotjup","exo_hd189733b","exo_wasp12b","exo_iron_rain","exo_gj436b","exo_j1407b","exo_kepler16b","exo_hr8799","exo_51pegb","exo_hd110067_inner","exo_hd110067_outer","exo_methane_subneptune","exo_sand_puff","rogue","hd189733","wasp12","gj436","j1407b","kepler16","hr8799","peg51","hd110067"]),da=new Set(["cnc55","toi849b","kepler1520b"]),ma=new Set(["lhs1140","kepler186","k218","trappist"]),fa=new Set(["hd189733","wasp12","wasp76b","kelt9b","gj436","j1407b","kepler16","hr8799","peg51","hd110067","betapic","pds70","wasp107b","hd80606b","wd1856b","psoj318"]);function Uo(e,A="solar",o=null){if(o&&o.terrestrialProfile&&b[o.terrestrialProfile])return b[o.terrestrialProfile];const t=String(e||"");if(!t)return null;if(t==="jupiter"||t==="saturn"||t==="uranus"||t==="neptune")return b[t];if(t==="Titan")return b.titan;if(t==="pluto")return b.pluto;if(t==="Io")return b.io;if(t==="venus"||t==="dr_venus"||t==="exo_super_venus")return b.venus;if(t==="mars"||t==="dr_mars")return b.mars;if(t==="earth"){if(A==="solar"||A==="planets"||A==="dualrealms"||A==="orbital")return b.earth;if(da.has(A))return b.exo_lava;if(ma.has(A))return b.exo_ocean;if(fa.has(A))return b.exo_giant;if(o&&o.texKey){if(it.has(o.texKey))return b.exo_lava;if(ot.has(o.texKey))return b.exo_ocean;if(nt.has(o.texKey))return b.exo_giant;if(at.has(o.texKey))return b.icy_world}return null}return it.has(t)?b.exo_lava:ot.has(t)?b.exo_ocean:at.has(t)?b.icy_world:_o.has(t)?t==="mercury"?b.mercury:b.moon:nt.has(t)||o&&o.sudarskyCloud?b.exo_giant:null}const No=`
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
`,ko=`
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

${me}
#ifdef USE_CLOUD_SHADOW
${pt}
#endif
#ifdef USE_RING_SHADOW
${vt}
#endif
${St}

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
`;function Ho(e,A,o="earth"){const t=o==="jupiter"||o==="saturn",a=o==="jupiter"?{colA:3717375,colB:15137023,latDeg:74,widthDeg:2.2,alphaMul:.92}:o==="saturn"?{colA:4368639,colB:15792895,latDeg:76.5,widthDeg:1.9,alphaMul:.92}:{colA:2420878,colB:8148223,latDeg:68.5,widthDeg:2.4,alphaMul:.44},n={uTime:{value:0},uSunPos:{value:new v(0,0,0)},uSunlight:{value:1},uWavelength:{value:0},uUvOnly:{value:t?1:0},uColA:{value:new G(a.colA)},uColB:{value:new G(a.colB)},uLatDeg:{value:a.latDeg},uWidthDeg:{value:a.widthDeg},uAlphaMul:{value:a.alphaMul},uPlanetR:{value:A}},i=new CA(A*1.005,64,40),r=new P({uniforms:n,vertexShader:`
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

      ${me}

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
      }`,transparent:!0,side:Ee,depthWrite:!1,blending:eA}),l={uniforms:n,mat:r};GA.push(l),r.addEventListener("dispose",()=>{const g=GA.indexOf(l);g>=0&&GA.splice(g,1)});const s=new O(i,r);return s.scale.copy(e.ball.scale),s.renderOrder=7,e.tilt.add(s),s}function Po(e,A){const o=A*16.5,t=new le(A*2.15,A*.92,o,36,12,!0);t.rotateX(Math.PI/2),t.translate(0,0,o*.5);const a={uTime:{value:0},uLen:{value:o}},n=new P({uniforms:a,vertexShader:`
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
      }`,transparent:!0,side:uA,depthWrite:!1,blending:eA}),i=new O(t,n);i.renderOrder=5,i.frustumCulled=!1,e.add(i);const r={hostMesh:e,tailMesh:i,uniforms:a,mat:n};TA.push(r),n.addEventListener("dispose",()=>{const l=TA.indexOf(r);l>=0&&TA.splice(l,1)})}function qo(e){if(!e||e.type!=="SphereGeometry"||e.userData?._seamWelded)return!1;const A=e.parameters?.widthSegments,o=e.parameters?.heightSegments,t=e.attributes?.position,a=e.attributes?.normal;if(!A||!o||!t)return!1;const n=A+1;if(t.count<(o+1)*n)return!1;for(let i=0;i<=o;i++){const r=i*n,l=i*n+A;t.setXYZ(l,t.getX(r),t.getY(r),t.getZ(r)),a&&a.setXYZ(l,a.getX(r),a.getY(r),a.getZ(r))}return t.needsUpdate=!0,a&&(a.needsUpdate=!0),e.userData=e.userData||{},e.userData._seamWelded=!0,!0}function ni(e,A,o,{systemId:t="solar",earthAuxUrl:a=null,hostMesh:n=null,bodyMeta:i=null,ringShadow:r=null,starColor:l=null}={}){if(!e||!e.ball||!e.ball.material)return!1;qo(e.ball.geometry);const s=Uo(A,t,i);if(!s)return!1;const g=e.ball.material.map;if(!g&&!e.ball.userData.lazyTex)return!1;let c=null;const C=s.mode===0&&!!a;C&&(c=new mt().load(a),c.wrapS=RA,c.wrapT=fA,c.colorSpace=cA);const u={value:1.45},B=!!(r&&r.innerR>0&&r.outerR>r.innerR),I={uMap:{value:g},uAux:{value:c},uHasAux:{value:C?1:0},uNormalMap:{value:null},uHasNormalMap:{value:0},uNormalStrength:{value:s.normalStrength??1.15},uNightMap:{value:null},uHasNightMap:{value:0},uEmissiveMap:{value:null},uHasEmissiveMap:{value:0},uCloudMap:{value:null},uHasCloudMap:{value:0},uMode:{value:s.mode},uTime:{value:0},uCloudTime:u,uSunPos:{value:new v(0,0,0)},uSunlight:{value:1},uStarColor:{value:Array.isArray(l)?new v(l[0],l[1],l[2]):new v(1,1,1)},uPlanetR:{value:o},uPlanetPos:{value:new v(0,0,0)},uBumpScale:{value:s.bumpScale??.6},uMicroRelief:{value:s.microRelief??.55},uMicroFreq:{value:s.microFreq??16},uSpecPower:{value:s.specPower??32},uSpecStrength:{value:s.specStrength??.2},uAtmoTint:{value:new G(s.atmoTint??0)},uAtmoHaze:{value:s.atmoHaze??0},uSunsetCol:{value:new G(s.sunsetCol??0)},uSunsetStrength:{value:s.sunsetStrength??0},uNightGlowStrength:{value:s.nightGlowStrength??0},uCloudShadow:{value:s.cloudShadowStrength??0},uCloudDensity:{value:s.cloudDensity??.5},uCloudSwirl:{value:s.cloudSwirl??1},uBandFreq:{value:s.bandFreq??14},uTurbStrength:{value:s.turbStrength??.45},uMinnaertK:{value:s.minnaertK??.72},uCirrusStreaks:{value:s.cirrusStreaks??0},uPolarHood:{value:s.polarHood??0},uLavaCoverage:{value:s.lavaCoverage??1},uIceLat:{value:i?.surfaceMod?.iceLat??1.05},uUvShift:{value:i?.surfaceMod?.uvShift??0},uTint:{value:new G(i?.surfaceMod?.tintHex??16777215)},uRingShadow:{value:new v(B?1:0,r?.innerR||0,r?.outerR||0)},uRingNormal:{value:new v(0,1,0)},uTransmittanceLUT:{value:null},uHasTransmittance:{value:0},uAtmoRt:{value:1.095},uEclipseCasters:{value:[new qA(0,0,0,0),new qA(0,0,0,0),new qA(0,0,0,0),new qA(0,0,0,0)]},uEclipseCount:{value:0},uSunRadius:{value:2.4}},d={};((s.microRelief||0)>.01||(s.turbStrength||0)>.01||s.mode===5)&&(d.USE_EXO_PROCEDURAL=1),(s.cloudShadowStrength||0)>.001&&(d.USE_CLOUD_SHADOW=1),B&&(d.USE_RING_SHADOW=1);const p=new P({defines:d,uniforms:I,vertexShader:No,fragmentShader:ko}),h={uniforms:I,mat:p,ball:e.ball,tilt:e.tilt,hasRingShadow:B};return LA.push(h),p.addEventListener("dispose",()=>{const m=LA.indexOf(h);m>=0&&LA.splice(m,1)}),e.ball.material=p,e.ball.userData.terrestrialUniforms=I,e.ball.userData.sharedCloudTime=u,Ea.has(t)||Lo(e.ball,A,t,i),s.aurora&&Ho(e,o,s.aurora),A==="mercury"&&n&&t==="solar"&&Po(n,o),!0}function ri(e,A,o=2.4){const t=e?.userData?.terrestrialUniforms;if(!t||!t.uEclipseCasters)return!1;const a=t.uEclipseCasters.value,n=Array.isArray(A)?A:[],i=Math.min(4,n.length);for(let r=0;r<4;r++)if(r<i&&n[r]){const l=n[r];a[r].set(l.x||0,l.y||0,l.z||0,l.r||0)}else a[r].set(0,0,0,0);return t.uEclipseCount.value=i,Number.isFinite(o)&&o>0&&(t.uSunRadius.value=o),!0}function si(e,A,o=!0,t=!0){const a=Math.min(e||.016,.05);A?xA.copy(A):xA.set(0,0,0);const n=o?1:0;for(let i=0;i<LA.length;i++){const r=LA[i],l=r.uniforms;l.uTime.value+=a,l.uSunPos.value.copy(xA),l.uSunlight.value=n,r.ball&&r.ball.getWorldPosition(l.uPlanetPos.value),r.hasRingShadow&&r.tilt&&(r.tilt.getWorldQuaternion(tt),l.uRingNormal.value.copy(To).applyQuaternion(tt).normalize())}for(let i=0;i<GA.length;i++){const r=GA[i].uniforms;r.uTime.value+=a,r.uSunPos.value.copy(xA),r.uSunlight.value=n}for(let i=0;i<TA.length;i++){const r=TA[i];r.uniforms.uTime.value+=a,r.hostMesh.getWorldPosition(et),OA.copy(et).sub(xA),OA.lengthSq()>1e-6&&(OA.normalize(),r.tailMesh.quaternion.setFromUnitVectors(Go,OA)),r.tailMesh.visible=!!r.hostMesh.visible&&!!t}}export{Ye as R,Xo as a,ai as b,$o as c,si as d,ei as e,ni as f,jo as g,Ai as h,oi as i,ti as j,Zo as k,Vo as l,Po as m,zo as n,wt as p,ri as s,ii as u};
