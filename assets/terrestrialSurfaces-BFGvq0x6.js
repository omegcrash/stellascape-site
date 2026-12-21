import{Q as me,V as u,C as h,c as C,F as X,d as z,e as N,f as I,u as ye,j as k,G as be,k as J,B as Ce,n as ee,y as fe,a2 as de,a7 as ve}from"./three.module-9m266HQl.js";import{a as Pe}from"./texturesManifest-Cx-JMYKb.js";const Le=3,_e=12,Me=.85,pe=Math.PI/180;function oo(e,n=1,a=!1){if(a)return 0;const o=Math.max(4,Math.abs(Number(e)||24)),l=(Number(e)||24)<0?-1:1,s=Math.min(Le,25.8/o),r=Math.max(0,Math.min(8,Number(n)||1)),t=Math.min(_e,s*r);return l*t*pe}function Re(e,n=!1){if(n)return 0;const a=Me*pe;return Math.max(-a,Math.min(a,Number(e)||0))}const Q=`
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
`,he=`
float evalPlanetCloud(vec3 localDir, float cloudTime, float density, float swirl) {
  vec3 d = normalize(localDir);
  // Gentle differential trade-wind rotation + subtle Hadley latitude shear
  float lat = asin(clamp(d.y, -1.0, 1.0));
  float shear = 1.0 + 0.28 * cos(lat * 3.0);
  vec3 p = pRotY(d, cloudTime * shear);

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
`,ge=`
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
  // Subtle micro-ringlet color warmth variation
  col *= (0.91 + 0.14 * r3);

  return vec4(col, tau);
}
`,Z=`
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
`,oe=14,ao=10;function xe(){try{return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function V(e,n,a){const o=Math.hypot(e,n,a);return!Number.isFinite(o)||o<1e-9?null:{x:e/o,y:n/o,z:a/o}}function ae(e,n){if(!e||!n)return 0;const a=Math.max(-1,Math.min(1,e.x*n.x+e.y*n.y+e.z*n.z));return Math.acos(a)*(180/Math.PI)}function to({fromPos:e,toPos:n,fromLook:a,toLook:o,requestedSeconds:l=3,maxDegPerSec:s=oe,maxDurationSec:r=18,reducedMotion:t=xe()}={}){if(t)return{durationSec:.001,swingDeg:0,effectiveDegPerSec:0,instantCut:!0};const i=Math.max(.4,Number(l)||3),g=Math.max(1,Number(s)||oe),d=e&&a?V(a.x-e.x,a.y-e.y,a.z-e.z):null,L=n&&o?V(o.x-n.x,o.y-n.y,o.z-n.z):null,y=ae(d,L),c=e&&o?V(e.x-o.x,e.y-o.y,e.z-o.z):null,P=n&&o?V(n.x-o.x,n.y-o.y,n.z-o.z):null,v=ae(c,P),x=Math.max(y,v),M=x/g,p=Math.min(r,Math.max(i,M)),b=p>0?x/p:0;return{durationSec:p,swingDeg:x,effectiveDegPerSec:b,instantCut:!1}}const te=new me,Te=new u(0,1,0),W={earth:{dayColor:4040447,sunsetColor:16740400,haloColor:5159167,scale:1.095,rimIntensity:.96,haloIntensity:.92,rimPower:3.3,haloPower:3.6,mieG:.76,clouds:{color:16317439,opacity:.68,speed:.0055,density:.5,swirl:1.15}},venus:{dayColor:16770208,sunsetColor:15108136,haloColor:16765562,scale:1.095,rimIntensity:.84,haloIntensity:.76,rimPower:2.85,haloPower:3.3,mieG:.74},mars:{dayColor:15111270,sunsetColor:7252696,haloColor:14254164,scale:1.068,rimIntensity:.48,haloIntensity:.56,rimPower:3.8,haloPower:4.4,mieG:.74},jupiter:{dayColor:10930416,sunsetColor:14460008,haloColor:9418982,scale:1.072,rimIntensity:.72,haloIntensity:.46,rimPower:3.3,haloPower:3.6},saturn:{dayColor:15521692,sunsetColor:13211214,haloColor:14862208,scale:1.076,rimIntensity:.74,haloIntensity:.48,rimPower:3.2,haloPower:3.5},uranus:{dayColor:8121074,sunsetColor:4895960,haloColor:7003376,scale:1.084,rimIntensity:.92,haloIntensity:.58,rimPower:2.9,haloPower:3.3},neptune:{dayColor:3899647,sunsetColor:5425407,haloColor:2911999,scale:1.092,rimIntensity:1.04,haloIntensity:.72,rimPower:2.85,haloPower:3.2},Titan:{dayColor:15771194,sunsetColor:7125247,haloColor:15242802,scale:1.135,rimIntensity:1.18,haloIntensity:.85,rimPower:2.25,haloPower:2.65},pluto:{dayColor:6601983,sunsetColor:9484543,haloColor:5811967,scale:1.105,rimIntensity:.82,haloIntensity:.58,rimPower:3.4,haloPower:3.5},Triton:{dayColor:9488618,sunsetColor:12114160,haloColor:8173792,scale:1.058,rimIntensity:.45,haloIntensity:.28,rimPower:3.8,haloPower:4.1},t1d:{dayColor:7914730,sunsetColor:16737844,haloColor:6468832,scale:1.072,rimIntensity:.85,haloIntensity:.52,rimPower:3.1,haloPower:3.4},t1f:{dayColor:9099e3,sunsetColor:16739900,haloColor:7653104,scale:1.08,rimIntensity:.94,haloIntensity:.58,rimPower:3,haloPower:3.3,clouds:{color:15595263,opacity:.34,speed:.02,density:.5,swirl:.9}},t1g:{dayColor:6598884,sunsetColor:16736820,haloColor:5546200,scale:1.085,rimIntensity:.9,haloIntensity:.56,rimPower:2.9,haloPower:3.2},"Proxima b":{dayColor:5552368,sunsetColor:16735792,haloColor:4761828,scale:1.08,rimIntensity:.96,haloIntensity:.58,rimPower:3,haloPower:3.3,clouds:{color:15792383,opacity:.32,speed:.022,density:.46,swirl:.95}},hotjup:{dayColor:16739370,sunsetColor:14234136,haloColor:16733216,scale:1.145,rimIntensity:1.24,haloIntensity:.88,rimPower:2.2,haloPower:2.5},hycean:{dayColor:3070186,sunsetColor:6615256,haloColor:2410208,scale:1.11,rimIntensity:1.1,haloIntensity:.76,rimPower:2.55,haloPower:2.9,clouds:{color:15137791,opacity:.34,speed:.024,density:.48,swirl:.8}},rogue:{dayColor:7364776,sunsetColor:4735096,haloColor:6049428,scale:1.075,rimIntensity:.52,haloIntensity:.34,rimPower:3.2,haloPower:3.5},exo_j1407b:{dayColor:16766606,sunsetColor:15241794,haloColor:16042104,scale:1.125,rimIntensity:1.24,haloIntensity:.86,rimPower:2.35,haloPower:2.65},exo_kepler16b:{dayColor:14205594,sunsetColor:16746052,haloColor:10273004,scale:1.092,rimIntensity:1.08,haloIntensity:.68,rimPower:2.8,haloPower:3.1},exo_55cnce:{dayColor:16738852,sunsetColor:16758860,haloColor:15221268,scale:1.086,rimIntensity:1.05,haloIntensity:.72,rimPower:2.5,haloPower:2.8},exo_hd189733b:{dayColor:1733375,sunsetColor:6481663,haloColor:1595647,scale:1.128,rimIntensity:1.32,haloIntensity:.92,rimPower:2.25,haloPower:2.65,clouds:{color:12251903,opacity:.48,speed:.095,density:.56,swirl:.32}},exo_wasp12b:{dayColor:16728598,sunsetColor:16751150,haloColor:16721936,scale:1.165,rimIntensity:1.38,haloIntensity:.96,rimPower:2.05,haloPower:2.4},exo_gj436b:{dayColor:6849279,sunsetColor:5696767,haloColor:7756031,scale:1.145,rimIntensity:1.18,haloIntensity:.84,rimPower:2.3,haloPower:2.65},exo_hd110067_inner:{dayColor:16041096,sunsetColor:15237704,haloColor:15381622,scale:1.095,rimIntensity:.92,haloIntensity:.62,rimPower:2.75,haloPower:3.1},exo_hd110067_outer:{dayColor:7135474,sunsetColor:5023462,haloColor:5819632,scale:1.102,rimIntensity:.98,haloIntensity:.66,rimPower:2.7,haloPower:3.05},exo_hr8799:{dayColor:16743992,sunsetColor:16761960,haloColor:15751204,scale:1.132,rimIntensity:1.16,haloIntensity:.8,rimPower:2.35,haloPower:2.7},exo_51pegb:{dayColor:16749108,sunsetColor:15222808,haloColor:16741926,scale:1.138,rimIntensity:1.22,haloIntensity:.84,rimPower:2.25,haloPower:2.55},exo_k218b:{dayColor:2808042,sunsetColor:6617304,haloColor:2015964,scale:1.115,rimIntensity:1.14,haloIntensity:.8,rimPower:2.5,haloPower:2.85,clouds:{color:15269119,opacity:.38,speed:.028,density:.52,swirl:.82}},exo_kepler186f:{dayColor:5941480,sunsetColor:16738356,haloColor:6862052,scale:1.084,rimIntensity:.98,haloIntensity:.62,rimPower:2.9,haloPower:3.25,clouds:{color:16051428,opacity:.34,speed:.02,density:.48,swirl:.92}},yama:{dayColor:8176860,sunsetColor:14455392,haloColor:6862032,scale:1.078,rimIntensity:.9,haloIntensity:.56,rimPower:3,haloPower:3.3,clouds:{color:15791871,opacity:.28,speed:.016,density:.44,swirl:.85}},dr_mars:{dayColor:15242340,sunsetColor:7647964,haloColor:14189140,scale:1.06,rimIntensity:.62,haloIntensity:.38,rimPower:3.5,haloPower:3.8},dionysus:{dayColor:9335512,sunsetColor:14710952,haloColor:8019656,scale:1.095,rimIntensity:.85,haloIntensity:.56,rimPower:2.8,haloPower:3.1}};W.exo_hotjup=W.hotjup;W.exo_hycean=W.hycean;W.exo_lava=W.lavaworld;const j=`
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
`,Ae=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunPos;
  uniform float uSunLit;
  uniform vec3 uDayCol;
  uniform vec3 uSunsetCol;
  uniform float uIntensity;
  uniform float uPower;
  uniform float uMieG;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;

  ${Z}

  void main() {
    #include <logdepthbuf_fragment>
    vec3 N = normalize(vWorldNorm);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunPos - vWorldPos);

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    // Smooth Fresnel limb that feathers cleanly right at the horizon so it blends seamlessly into the outer halo
    float fres = pow(max(0.0001, 1.0 - ndv), uPower) * smoothstep(0.0, 0.22, ndv);

    // Sun-lit hemisphere weighting + narrow physically warm Rayleigh sunset terminator
    float ndl = dot(N, L);
    float dayMask = mix(0.78, smoothstep(-0.22, 0.36, ndl), uSunLit);
    float sunsetBand = exp(-pow((ndl + 0.01) / 0.145, 2.0)) * uSunLit;
    // Henyey-Greenstein Mie forward-scattering solar aureole when looking toward the host star
    float cosTheta = dot(-V, L);
    float mie = clamp(hgPhase(cosTheta, uMieG) * 0.42, 0.0, 1.4) * smoothstep(-0.32, 0.18, ndl) * uSunLit;
    float rayleigh = rayleighPhase(cosTheta) * 0.32 + 0.68;
    // Delicate night-side airglow so limb stays softly legible
    float nightGlow = 0.055 * (1.0 - dayMask) * uSunLit;

    vec3 col = mix(uDayCol * rayleigh, uSunsetCol * 1.18, clamp(sunsetBand * 0.78, 0.0, 0.86));
    col += mix(uDayCol, uSunsetCol, 0.45) * mie * 0.65;
    float strength = fres * (dayMask + sunsetBand * 0.48 + mie * 0.35 + nightGlow) * uIntensity;
    if (strength < 0.003) discard;
    gl_FragColor = vec4(col * strength, clamp(strength, 0.0, 0.96));
  }
`,Ne=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunPos;
  uniform float uSunLit;
  uniform vec3 uPlanetPos;
  uniform float uPlanetR;
  uniform float uAtmoR;
  uniform vec3 uInvScale;
  uniform vec3 uHaloCol;
  uniform vec3 uSunsetCol;
  uniform float uIntensity;
  uniform float uPower;
  uniform float uMieG;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;

  ${Z}

  void main() {
    #include <logdepthbuf_fragment>
    vec3 rd = normalize(vWorldPos - cameraPosition);
    vec3 ro = cameraPosition - uPlanetPos;

    // Closest approach of camera ray to the planet center (exact tangent-limb altitude!)
    float tClosest = max(0.0, -dot(ro, rd));
    vec3 closestPt = ro + rd * tClosest;

    // Account for planet oblateness cleanly
    float b = length(closestPt * uInvScale);
    float atmoThick = max(0.001, uAtmoR - uPlanetR);
    float hNorm = clamp((b - uPlanetR * 0.992) / atmoThick, 0.0, 1.0);

    // Exponential barometric atmosphere decay: peaks right at the planet limb (hNorm=0),
    // fades smoothly to exact 0.0 well before the outer BackSide mesh silhouette!
    float scaleH = max(2.8, uPower * 1.28);
    float barometric = exp(-hNorm * scaleH) * smoothstep(1.0, 0.42, hNorm);
    if (barometric < 0.003) discard;

    // Evaluate illumination at the exact tangent limb normal (100% terminator-locked!)
    vec3 limbN = length(closestPt) > 0.0001 ? normalize(closestPt) : normalize(vWorldNorm);
    vec3 limbWorld = uPlanetPos + closestPt;
    vec3 L = normalize(uSunPos - limbWorld);
    float ndl = dot(limbN, L);

    float dayMask = mix(0.76, smoothstep(-0.24, 0.34, ndl), uSunLit);
    float sunsetBand = exp(-pow((ndl + 0.015) / 0.16, 2.0)) * uSunLit;
    // Forward-scattering Mie aureole (gossamer backlit ring on Earth, Titan, Pluto, Saturn!)
    float cosTheta = dot(rd, L);
    float mie = clamp(hgPhase(cosTheta, uMieG) * 0.55, 0.0, 1.8) * smoothstep(-0.35, 0.25, ndl) * uSunLit;
    float nightAirglow = 0.045 * (1.0 - dayMask) * uSunLit;

    // Shift outer exosphere slightly bluer/purer at higher altitudes, warm amber at low terminator slant
    vec3 altCol = mix(uHaloCol, uHaloCol * vec3(0.86, 0.96, 1.12), hNorm * 0.55);
    vec3 col = mix(altCol, uSunsetCol * 1.15, clamp(sunsetBand * (0.72 - hNorm * 0.30), 0.0, 0.80));
    col += mix(uSunsetCol, vec3(1.0, 0.95, 0.88), 0.45) * mie * 0.48;

    float strength = barometric * (dayMask + sunsetBand * 0.46 + mie * 0.52 + nightAirglow) * uIntensity * 1.12;
    if (strength < 0.003) discard;
    gl_FragColor = vec4(col * strength, clamp(strength, 0.0, 0.95));
  }
`,ze=`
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
`,Se=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform sampler2D uCloudMap;
  uniform float uHasCloudMap;
  uniform vec3 uSunPos;
  uniform float uSunLit;
  uniform vec3 uCloudCol;
  uniform vec3 uSunsetCol;
  uniform float uOpacity;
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

  ${Q}
  ${he}

  void main() {
    #include <logdepthbuf_fragment>
    vec3 d = normalize(vLocalDir);
    vec3 N = normalize(vWorldNorm);
    vec3 T = normalize(vWorldTan);
    vec3 B = normalize(vWorldBitan);
    vec3 L = normalize(uSunPos - vWorldPos);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndl = dot(N, L);

    float cloud = 0.0;
    float selfRelief = 1.0;
    if (uHasCloudMap > 0.5) {
      // Real 4K NASA global satellite cloud mosaic (gentle differential drift synced 1:1 with surface shadows!)
      vec2 cUv = vec2(fract(vUv.x - uTime * 0.012), vUv.y);
      cloud = smoothstep(0.06, 0.84, texture2D(uCloudMap, cUv).r);
      if (cloud < 0.015) discard;
      // Subtle sunlit cloud-top relief sampling slightly sunward along the real satellite cloud deck
      float cosLat = max(0.28, sqrt(max(0.0, 1.0 - d.y * d.y)));
      vec2 off = vec2(dot(L, T) / (6.2831853 * cosLat), dot(L, B) / 3.14159265) * 0.0032;
      float sunward = texture2D(uCloudMap, vec2(fract(cUv.x + off.x), clamp(cUv.y + off.y, 0.002, 0.998))).r;
      selfRelief = clamp(1.0 + (cloud - sunward) * 0.58, 0.76, 1.22);
    } else {
      cloud = evalPlanetCloud(d, uTime, uDensity, uSwirl);
      if (cloud < 0.015) discard;
      vec3 sunTanLocal = normalize(vLocalTan) * dot(L, T) + normalize(vLocalBitan) * dot(L, B);
      float sunwardCloud = evalPlanetCloud(normalize(d + sunTanLocal * 0.0055), uTime, uDensity, uSwirl);
      selfRelief = clamp(1.0 + (cloud - sunwardCloud) * 0.52, 0.72, 1.24);
    }

    float dayLit = smoothstep(-0.14, 0.34, ndl);
    float lit = mix(0.86, 0.035 + 0.99 * dayLit * selfRelief, uSunLit);
    // Warm golden-rose sunset illumination kissing high cloud tops along the terminator!
    float sunsetWarm = exp(-pow((ndl - 0.01) / 0.135, 2.0)) * uSunLit;
    vec3 col = mix(uCloudCol, mix(uCloudCol, uSunsetCol * 1.25, 0.70), sunsetWarm * 0.78) * lit;

    float limbThick = 0.90 + 0.22 * pow(max(0.0001, 1.0 - max(dot(N, V), 0.0)), 1.8);
    float nightFade = smoothstep(-0.24, 0.12, mix(1.0, ndl, uSunLit));
    float effOpacity = uHasCloudMap > 0.5 ? 0.92 : uOpacity;
    float alpha = clamp(cloud * effOpacity * limbThick * (0.10 + 0.90 * nightFade), 0.0, 0.92);
    if (alpha < 0.012) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,A=[];function Y(e,n){A.push(e),n&&typeof n.addEventListener=="function"&&n.addEventListener("dispose",()=>{const a=A.indexOf(e);a>=0&&A.splice(a,1)})}function De(e){return e&&W[e]||null}function lo(e,n,a,o=36){const l=De(n);if(!e||!e.tilt||!e.ball||!l)return null;const s=e.ball.scale,r=Math.max(20,Math.round(o*.65)),t=new u(1/Math.max(.5,s.x||1),1/Math.max(.5,s.y||1),1/Math.max(.5,s.z||1)),i={uSunPos:{value:new u(0,0,0)},uSunLit:{value:1},uDayCol:{value:new h(l.dayColor)},uSunsetCol:{value:new h(l.sunsetColor)},uIntensity:{value:l.rimIntensity},uPower:{value:l.rimPower},uMieG:{value:l.mieG??.74}},g=new C({vertexShader:j,fragmentShader:Ae,uniforms:i,transparent:!0,depthWrite:!1,blending:z,side:X}),d=new N(new I(a*1.004,o,r),g);d.scale.copy(s),d.renderOrder=4,e.tilt.add(d),Y({uniforms:i,speed:0},g);const L=a*Math.max(l.scale||1.08,1.068),y={uSunPos:{value:new u(0,0,0)},uSunLit:{value:1},uPlanetPos:{value:new u(0,0,0)},uPlanetR:{value:a},uAtmoR:{value:L},uInvScale:{value:t},uHaloCol:{value:new h(l.haloColor)},uSunsetCol:{value:new h(l.sunsetColor)},uIntensity:{value:l.haloIntensity},uPower:{value:l.haloPower},uMieG:{value:l.mieG??.74}},c=new C({vertexShader:j,fragmentShader:Ne,uniforms:y,transparent:!0,depthWrite:!1,blending:z,side:ye}),P=new N(new I(L,o,r),c);P.scale.copy(s),P.renderOrder=2,e.tilt.add(P),Y({uniforms:y,speed:0,trackMesh:e.ball},c);let v=null;if(l.clouds){const M=e.ball.userData?.terrestrialUniforms,p=e.ball.userData?.sharedCloudTime||{value:1.45};M&&(M.uCloudDensity&&(M.uCloudDensity.value=l.clouds.density),M.uCloudSwirl&&(M.uCloudSwirl.value=l.clouds.swirl));const b=Re(l.clouds.speed,!1),S={uCloudMap:{value:null},uHasCloudMap:{value:0},uSunPos:{value:new u(0,0,0)},uSunLit:{value:1},uCloudCol:{value:new h(l.clouds.color)},uSunsetCol:{value:new h(l.sunsetColor)},uOpacity:{value:l.clouds.opacity},uTime:p,uDensity:{value:l.clouds.density},uSwirl:{value:l.clouds.swirl}},D=new C({vertexShader:ze,fragmentShader:Se,uniforms:S,transparent:!0,depthWrite:!1,side:X});v=new N(new I(a*1.0085,o,r),D),v.renderOrder=3,e.ball.add(v),e.ball.userData.cloudUniforms=S,Y({uniforms:S,speed:b,isCloudDrift:!0},D)}e.atmo={limbMesh:d,haloMesh:P,cloudMesh:v};const x=e.ball.userData?.terrestrialUniforms?.uHasAux?.value>.5;return n==="earth"&&!x&&ke(e,a,o),e.atmo}const Ee=`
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
`,Ie=`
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
`;function ke(e,n,a=44){if(!e||!e.ball||!e.ball.material||!e.ball.material.map)return null;const o={uEarthMap:{value:e.ball.material.map},uSunPos:{value:new u(0,0,0)},uSunLit:{value:1}},l=new N(new I(n*1.003,a,Math.max(16,Math.round(a*.6))),new C({vertexShader:Ee,fragmentShader:Ie,uniforms:o,transparent:!0,depthWrite:!1,blending:z}));return l.scale.copy(e.ball.scale),l.renderOrder=2,e.ball.add(l),A.push({uniforms:o,speed:0}),l}const we=`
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
`,We=`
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

  ${ge}
  ${Z}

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
`,E=[];function no(e,n,a,o={}){const l={uMap:{value:e||null},uSunPos:{value:new u(0,0,0)},uPlanetPos:{value:new u(0,0,0)},uRingNormal:{value:new u(0,1,0)},uPlanetR:{value:n},uOblateY:{value:o.oblateY??.902},uSunLit:{value:1},uSunlight:{value:1}},s=new C({vertexShader:we,fragmentShader:We,uniforms:l,transparent:!0,side:k,depthWrite:!1}),r={uniforms:l,mesh:a||null,tilt:o.tiltRef||null,mat:s};return E.push(r),s.addEventListener("dispose",()=>{const t=E.indexOf(r);t>=0&&E.splice(t,1)}),s}function ro({colorHex:e=14476012,opacity:n=.56,planetRadius:a=.2,planetMeshRef:o=null}={}){const l={uColor:{value:new h(e)},uOpacity:{value:n},uSunPos:{value:new u(0,0,0)},uPlanetPos:{value:new u(0,0,0)},uPlanetR:{value:a},uSunLit:{value:1},uSunlight:{value:1}},s=new C({vertexShader:we,fragmentShader:`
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
    `,uniforms:l,transparent:!0,side:k,depthWrite:!1}),r={uniforms:l,mesh:o||null,tilt:null,mat:s};return E.push(r),s.addEventListener("dispose",()=>{const t=E.indexOf(r);t>=0&&E.splice(t,1)}),s}const $=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,le=`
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
    float env = smoothstep(0.0, 0.14, u) * pow(1.0 - u, 1.65);
    float a = env * streaks * pulse * uIntensity;
    if (a < 0.005) discard;
    vec3 col = mix(uColor, uTipColor, u);
    gl_FragColor = vec4(col * a * 1.4, clamp(a, 0.0, 0.88));
  }
`;function io(e,n,a){if(!e||!e.ball)return null;if(n==="Enceladus"){const o=new be,l={uColor:{value:new h(13168895)},uTipColor:{value:new h(6207743)},uTime:{value:0},uIntensity:{value:.72}},s=new C({vertexShader:$,fragmentShader:le,uniforms:l,transparent:!0,depthWrite:!1,blending:z,side:k}),r=[[0,0,0,1],[.22,.18,.16,.82],[-.2,.14,-.18,.78]];for(const[t,i,g,d]of r){const L=a*.95*d,y=new J(a*.28*d,a*.05,L,16,1,!0);y.translate(0,-L*.5,0);const c=new N(y,s);c.position.set(g*a*.4,-a*.94,-g*a*.3),c.rotation.set(t,0,i),c.renderOrder=3,o.add(c)}return e.ball.add(o),A.push({uniforms:l,speed:1}),o}if(n==="Io"){const o={uColor:{value:new h(16750640)},uTipColor:{value:new h(8964351)},uTime:{value:0},uIntensity:{value:.62}},l=new C({vertexShader:$,fragmentShader:le,uniforms:o,transparent:!0,depthWrite:!1,blending:z,side:k}),s=a*.55,r=new J(a*.34,a*.04,s,16,1,!0);r.translate(0,s*.5,0);const t=new N(r,l);return t.position.set(a*.88,a*.38,0),t.rotation.z=-1.12,t.renderOrder=3,e.ball.add(t),A.push({uniforms:o,speed:1.2}),t}return null}function so(e,n){if(!e||!e.ball)return null;const a={uSunPos:{value:new u(0,0,0)},uSunLit:{value:0},uCloudCol:{value:new h(16739116)},uOpacity:{value:.44},uTime:{value:0},uDensity:{value:.58},uSwirl:{value:1.45}},o=new N(new I(n*1.012,36,22),new C({vertexShader:j,fragmentShader:Se,uniforms:a,transparent:!0,depthWrite:!1,blending:z}));return o.renderOrder=3,e.ball.add(o),A.push({uniforms:a,speed:.085}),o}const Ge=`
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
`,Fe=`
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
    float fres = pow(1.0 - ndv, 2.5);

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
`,He=`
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
`;function uo(){const e={uTime:{value:0}},n=new C({vertexShader:Ge,fragmentShader:Fe,uniforms:e,side:k});A.push({uniforms:e,speed:1});const a=32,o=(a+1)*2,l=new Float32Array(o*2*3),s=new Float32Array(o*2*2),r=[];for(let p=0;p<2;p++){const b=p*o;for(let S=0;S<=a;S++){const D=S/a,m=b+S*2;s[m*2]=D,s[m*2+1]=0,s[(m+1)*2]=D,s[(m+1)*2+1]=1,S<a&&r.push(m,m+1,m+2,m+1,m+3,m+2)}}const t=new Ce;t.setAttribute("position",new ee(l,3)),t.setAttribute("uv",new ee(s,2)),t.setIndex(r);const i={uTime:{value:0}},g=new C({vertexShader:$,fragmentShader:He,uniforms:i,transparent:!0,depthWrite:!1,blending:z,side:k});A.push({uniforms:i,speed:1});const d=new N(t,g);d.frustumCulled=!1,d.renderOrder=4;const L={uColor:{value:new h(10282239)},uTipColor:{value:new h(16777215)},uTime:{value:0},uIntensity:{value:1.05}},y=new N(new I(.45,16,12),new C({vertexShader:j,fragmentShader:`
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
      `,uniforms:L,transparent:!0,depthWrite:!1,blending:z}));y.renderOrder=5,A.push({uniforms:L,speed:1});const c=new u,P=new u,v=new u,x=new u,M=new u(0,1,0);return{rocheMat:n,bridgeMesh:d,hotSpotMesh:y,updateBridge(p,b,S,D=.24){const m=t.attributes.position.array;for(let G=0;G<=a;G++){const w=G/a,R=1-w;c.set(R*R*p.x+2*R*w*b.x+w*w*S.x,R*R*p.y+2*R*w*b.y+w*w*S.y,R*R*p.z+2*R*w*b.z+w*w*S.z),P.set(2*R*(b.x-p.x)+2*w*(S.x-b.x),2*R*(b.y-p.y)+2*w*(S.y-b.y),2*R*(b.z-p.z)+2*w*(S.z-b.z)).normalize(),v.crossVectors(P,M).normalize(),x.crossVectors(P,v).normalize();const T=D*(.52+.72*Math.sin(w*Math.PI)+.45*w*w);let _=G*2*3;m[_]=c.x-v.x*T,m[_+1]=c.y-v.y*T,m[_+2]=c.z-v.z*T,m[_+3]=c.x+v.x*T,m[_+4]=c.y+v.y*T,m[_+5]=c.z+v.z*T,_=(o+G*2)*3,m[_]=c.x-x.x*T,m[_+1]=c.y-x.y*T,m[_+2]=c.z-x.z*T,m[_+3]=c.x+x.x*T,m[_+4]=c.y+x.y*T,m[_+5]=c.z+x.z*T}t.attributes.position.needsUpdate=!0,t.computeBoundingSphere(),y.position.copy(S),y.scale.setScalar(Math.max(.6,D*2.2))}}}function co(e,n,a=!0){const o=Math.min(.05,e||.016),l=a?1:0,s=xe();for(let r=0;r<A.length;r++){const t=A[r];n&&t.uniforms.uSunPos&&t.uniforms.uSunPos.value.copy(n),t.uniforms.uSunLit&&(t.uniforms.uSunLit.value=l),t.trackMesh&&t.uniforms.uPlanetPos&&t.trackMesh.getWorldPosition(t.uniforms.uPlanetPos.value),t.speed&&t.uniforms.uTime&&(!t.isCloudDrift||!s)&&(t.uniforms.uTime.value+=o*t.speed)}for(let r=0;r<E.length;r++){const t=E[r];if(n&&t.uniforms.uSunPos.value.copy(n),t.uniforms.uSunLit.value=l,t.uniforms.uSunlight&&(t.uniforms.uSunlight.value=l),t.mesh&&t.mesh.getWorldPosition(t.uniforms.uPlanetPos.value),t.uniforms.uRingNormal){const i=t.tilt||t.mesh;i&&(i.getWorldQuaternion(te),t.uniforms.uRingNormal.value.copy(Te).applyQuaternion(te).normalize())}}}const Oe=new fe,K=new Map;function F(e,n){if(!e)return null;if(K.has(e)){const o=K.get(e);return n&&n(o),o}const a=Oe.load(e,o=>{n&&n(o)});return a.wrapS=de,a.wrapT=ve,a.anisotropy=8,K.set(e,a),a}function mo(e,n){if(!e||!n)return!1;const a=String(n).toLowerCase(),o=Pe[a];if(!o)return!1;if(e.userData?.hero4kRequested===a)return!0;e.userData.hero4kRequested=a;const l=e.userData?.terrestrialUniforms,s=e.userData?.cloudUniforms;return o.map&&F(o.map,r=>{l&&l.uMap?l.uMap.value=r:e.material&&"map"in e.material&&(e.material.map=r,e.material.needsUpdate=!0)}),o.normalSpec&&l&&l.uNormalMap?F(o.normalSpec,r=>{l.uNormalMap.value=r,l.uHasNormalMap.value=2}):o.normal&&l&&l.uNormalMap&&F(o.normal,r=>{l.uNormalMap.value=r,l.uHasNormalMap.value=1}),o.night&&l&&l.uNightMap&&F(o.night,r=>{l.uNightMap.value=r,l.uHasNightMap.value=1}),o.clouds&&F(o.clouds,r=>{l&&l.uCloudMap&&(l.uCloudMap.value=r,l.uHasCloudMap.value=1),s&&s.uCloudMap&&(s.uCloudMap.value=r,s.uHasCloudMap.value=1)}),!0}const O=[],U=[],B=[],H=new u,ne=new u,q=new u,Ue=new u(0,0,1),re=new me,Be=new u(0,1,0),f={earth:{mode:0,bumpScale:.42,normalStrength:1.85,microRelief:0,microFreq:18,specPower:68,specStrength:1.05,atmoTint:4106495,atmoHaze:.28,sunsetCol:16740400,sunsetStrength:.36,nightGlowStrength:1.55,cloudShadowStrength:.42,cloudDensity:.5,cloudSwirl:1.2,aurora:"earth"},mars:{mode:1,bumpScale:.36,normalStrength:.9,microRelief:0,microFreq:14,specPower:38,specStrength:.42,atmoTint:15110752,atmoHaze:.18,sunsetCol:7253728,sunsetStrength:.36,nightGlowStrength:0,cloudShadowStrength:0},venus:{mode:2,bumpScale:0,microRelief:0,microFreq:9,specPower:18,specStrength:.04,atmoTint:16769698,atmoHaze:.32,sunsetCol:15238696,sunsetStrength:.34,nightGlowStrength:.16,cloudShadowStrength:0,bandFreq:7,turbStrength:0,minnaertK:.72},mercury:{mode:3,bumpScale:.48,microRelief:0,microFreq:18,specPower:12,specStrength:.04,atmoTint:0,atmoHaze:0,sunsetCol:0,sunsetStrength:0,nightGlowStrength:0,cloudShadowStrength:0},moon:{mode:3,bumpScale:.5,normalStrength:1.15,microRelief:0,microFreq:18,specPower:10,specStrength:.03,atmoTint:0,atmoHaze:0,sunsetCol:0,sunsetStrength:0,nightGlowStrength:0,cloudShadowStrength:0},exo_ocean:{mode:4,bumpScale:.62,microRelief:.58,microFreq:16,specPower:58,specStrength:.98,atmoTint:4114674,atmoHaze:.28,sunsetCol:16739896,sunsetStrength:.38,nightGlowStrength:0,cloudShadowStrength:.38,cloudDensity:.48,cloudSwirl:.95},exo_lava:{mode:5,bumpScale:.72,microRelief:.88,microFreq:18,specPower:22,specStrength:.16,atmoTint:16736802,atmoHaze:.18,sunsetCol:16731160,sunsetStrength:.32,nightGlowStrength:1.45,cloudShadowStrength:0,lavaCoverage:1},io:{mode:5,bumpScale:.38,microRelief:0,microFreq:18,specPower:16,specStrength:.06,atmoTint:16762980,atmoHaze:.04,sunsetCol:16746544,sunsetStrength:.08,nightGlowStrength:.65,cloudShadowStrength:0,lavaCoverage:.28},icy_world:{mode:6,bumpScale:.38,microRelief:0,microFreq:12,specPower:48,specStrength:.24,atmoTint:7783672,atmoHaze:.05,sunsetCol:8568575,sunsetStrength:.06,nightGlowStrength:0,cloudShadowStrength:0},pluto:{mode:6,bumpScale:.42,microRelief:0,microFreq:11,specPower:40,specStrength:.18,atmoTint:6601983,atmoHaze:.16,sunsetCol:8961791,sunsetStrength:.22,nightGlowStrength:0,cloudShadowStrength:0},titan:{mode:7,bumpScale:.16,microRelief:0,microFreq:11,specPower:48,specStrength:.36,atmoTint:15771194,atmoHaze:.42,sunsetCol:7125247,sunsetStrength:.34,nightGlowStrength:0,cloudShadowStrength:0},jupiter:{mode:8,bumpScale:0,microRelief:0,microFreq:14,specPower:14,specStrength:0,atmoTint:10405104,atmoHaze:.2,sunsetCol:14459492,sunsetStrength:.22,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:17.5,turbStrength:0,minnaertK:.72,aurora:"jupiter"},saturn:{mode:8,bumpScale:0,microRelief:0,microFreq:12,specPower:14,specStrength:0,atmoTint:15521952,atmoHaze:.22,sunsetCol:14064468,sunsetStrength:.24,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:21,turbStrength:0,minnaertK:.74,aurora:"saturn"},uranus:{mode:8,bumpScale:0,microRelief:0,microFreq:10,specPower:16,specStrength:0,atmoTint:7793394,atmoHaze:.34,sunsetCol:5025496,sunsetStrength:.22,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:9.5,turbStrength:0,polarHood:.22,minnaertK:.68},neptune:{mode:8,bumpScale:0,microRelief:0,microFreq:12,specPower:18,specStrength:0,atmoTint:3901183,atmoHaze:.34,sunsetCol:5425407,sunsetStrength:.24,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:16,turbStrength:0,minnaertK:.68,cirrusStreaks:.62},exo_giant:{mode:8,bumpScale:.26,microRelief:.48,microFreq:13.5,specPower:16,specStrength:.05,atmoTint:9222376,atmoHaze:.28,sunsetCol:15240774,sunsetStrength:.3,nightGlowStrength:0,cloudShadowStrength:0,bandFreq:14,turbStrength:.56,minnaertK:.72}},ie=new Set(["Europa","Enceladus","Ganymede","Triton","Dione","Tethys","Miranda","Ariel","Titania","Iapetus","exo_arid_ice","eris","makemake","sedna"]),Ve=new Set(["mercury","moon","Phobos","Deimos","Callisto","Mimas","Rhea","Umbriel","Oberon","Charon","ceres","vesta","pallas","exo_carbon_world","exo_chthonian_core"]),se=new Set(["kepler186","exo_kepler186f","hycean","exo_hycean","k218","exo_k218b","exo_eyeball","exo_temperate_archipelago","exo_temperate_pangaea","t1d","t1e","t1f","t1g","Proxima b","yama"]),ue=new Set(["lavaworld","exo_lava","exo_55cnce","exo_iron_rain","exo_pulsar_draugr","t1b"]),ce=new Set(["jupiter","saturn","uranus","neptune","dionysus","hotjup","exo_hotjup","exo_hd189733b","exo_wasp12b","exo_gj436b","exo_j1407b","exo_kepler16b","exo_hr8799","exo_51pegb","exo_hd110067_inner","exo_hd110067_outer","exo_methane_subneptune","exo_sand_puff","rogue","hd189733","wasp12","gj436","j1407b","kepler16","hr8799","peg51","hd110067"]),qe=new Set(["cnc55","toi849b","wasp76b","kelt9b","kepler1520b"]),je=new Set(["lhs1140","kepler186","k218"]),Ye=new Set(["hd189733","wasp12","gj436","j1407b","kepler16","hr8799","peg51","hd110067","betapic","pds70","wasp107b","hd80606b","wd1856b","psoj318"]);function Ke(e,n="solar",a=null){if(a&&a.terrestrialProfile&&f[a.terrestrialProfile])return f[a.terrestrialProfile];const o=String(e||"");if(!o)return null;if(o==="jupiter"||o==="saturn"||o==="uranus"||o==="neptune")return f[o];if(o==="Titan")return f.titan;if(o==="pluto")return f.pluto;if(o==="Io")return f.io;if(o==="venus"||o==="dr_venus"||o==="exo_super_venus")return f.venus;if(o==="mars"||o==="dr_mars")return f.mars;if(o==="earth"){if(n==="solar"||n==="planets"||n==="dualrealms"||n==="orbital")return f.earth;if(qe.has(n))return f.exo_lava;if(je.has(n))return f.exo_ocean;if(Ye.has(n))return f.exo_giant;if(a&&a.texKey){if(ue.has(a.texKey))return f.exo_lava;if(se.has(a.texKey))return f.exo_ocean;if(ce.has(a.texKey))return f.exo_giant;if(ie.has(a.texKey))return f.icy_world}return null}return ue.has(o)?f.exo_lava:se.has(o)?f.exo_ocean:ie.has(o)?f.icy_world:Ve.has(o)?o==="mercury"?f.mercury:f.moon:ce.has(o)||a&&a.sudarskyCloud?f.exo_giant:null}const Xe=`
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
`,Je=`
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
uniform sampler2D uCloudMap;
uniform float uHasCloudMap;
uniform float uMode;
uniform float uTime;
uniform float uCloudTime;
uniform vec3 uSunPos;
uniform float uSunlight;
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

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNorm;
varying vec3 vWorldTan;
varying vec3 vWorldBitan;
varying vec3 vLocal;
varying vec3 vLocalTan;
varying vec3 vLocalBitan;

${Q}
#ifdef USE_CLOUD_SHADOW
${he}
#endif
#ifdef USE_RING_SHADOW
${ge}
#endif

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

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNorm);
  vec3 T = normalize(vWorldTan);
  vec3 B = normalize(vWorldBitan);
  vec3 dL = normalize(vLocal);
  vec3 tL = normalize(vLocalTan);
  vec3 bL = normalize(vLocalBitan);

  vec3 toCam = cameraPosition - vWorldPos;
  float camDist = length(toCam);
  vec3 V = toCam / max(camDist, 0.0001);

  vec3 toSun = uSunPos - vWorldPos;
  vec3 L = length(toSun) > 0.001 ? normalize(toSun) : normalize(vec3(1.0, 0.2, 0.5));

  // Distance-fade factor for 3D procedural micro-normals: full crisp relief close-up,
  // silky alias-free attenuation when viewed from afar in the full Solar System!
  float distRatio = camDist / max(uPlanetR, 0.05);
  float closeFade = clamp(1.0 - smoothstep(4.2, 16.0, distRatio), 0.14, 1.0);

  vec2 uvSample = vec2(fract(vUv.x + uUvShift), vUv.y);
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
    float jetShear = cos(lat * uBandFreq * 0.45) * 0.45 + 0.55;
    float driftRate = isVenus > 0.5 ? 0.014 : 0.0065;
    vec3 pFlow = pRotY(dL, -uTime * driftRate * jetShear);

    vec3 zCoord = vec3(pFlow.x * 3.8, pFlow.y * max(6.0, uBandFreq * 0.85), pFlow.z * 3.8);
    float q1 = pFbm3(zCoord + vec3(2.3, -1.7, 3.1));
    float q2 = pFbm3(zCoord * 2.1 + vec3(q1 * 1.9, -q1 * 0.75, q1 * 1.6));
    float fineCurl = pFbm3(vec3(pFlow.x * 11.5 + q2 * 2.2, pFlow.y * max(14.0, uBandFreq * 1.65) + q1 * 1.4, pFlow.z * 11.5 - q2 * 2.0));
    float microWisps = pVNoise3(vec3(pFlow.x * 24.0 + fineCurl * 2.0, pFlow.y * 38.0, pFlow.z * 24.0));

    giantEddy = (fineCurl - 0.5) * 2.0;
    giantStreak = (microWisps - 0.5) * 2.0;

    float warpScale = uTurbStrength * closeFade * (isVenus > 0.5 ? 0.011 : 0.0068);
    float du = (q2 - 0.5) * warpScale * (0.45 + 0.55 * eqWeight) + (fineCurl - 0.5) * warpScale * 0.42;
    float dv = (q1 - 0.5) * warpScale * 0.24 * eqWeight;
    if (isVenus > 0.5) {
      float yWave = 0.014 * eqWeight * sin(dL.y * 5.8) * cos((uvSample.x * 6.28318) - uTime * 0.08);
      du += yWave - uTime * 0.004 * (0.5 + 0.5 * eqWeight);
    }
    uvSample = vec2(fract(uvSample.x + du), clamp(uvSample.y + dv, 0.003, 0.997));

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

  // Dynamic climate polar ice-cap growth driven by planetary T_eq (mode 4 exo_ocean)
  float iceCapMask = 0.0;
  if (uIceLat < 0.99 && abs(uMode - 4.0) < 0.5) {
    float coastJit = 0.06 * sin(dL.x * 11.0 + uUvShift * 19.0) * cos(dL.z * 9.0 - uUvShift * 13.0);
    iceCapMask = smoothstep(uIceLat - 0.07, uIceLat + 0.07, abs(dL.y) + coastJit);
    albedo = mix(albedo, vec3(0.91, 0.95, 0.99), iceCapMask * 0.92);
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
    float blueEx = albedo.b - max(albedo.r * 1.04, albedo.g * 0.88);
    oceanMask = smoothstep(0.018, 0.105, blueEx) * (1.0 - iceCapMask * 0.85);
    iceGlossMask = iceCapMask * 0.35;
  } else if (abs(uMode - 1.0) < 0.5) {
    iceGlossMask = smoothstep(0.76, 0.90, abs(dL.y)) * smoothstep(0.50, 0.78, lumaOf(albedo));
  } else if (abs(uMode - 6.0) < 0.5) {
    float brightIce = smoothstep(0.46, 0.76, lumaOf(albedo));
    iceGlossMask = brightIce;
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
    float hL = heightAt(vec2(clamp(uvSample.x - texel.x, 0.002, 0.998), uvSample.y));
    float hR = heightAt(vec2(clamp(uvSample.x + texel.x, 0.002, 0.998), uvSample.y));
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
      vec2 cUv = vec2(fract(vUv.x - uCloudTime * 0.012 + duSun), clamp(vUv.y + dvSun, 0.002, 0.998));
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

  // ---- PILLAR 3: ANALYTIC RAYLEIGH SUNSET TERMINATOR + DAYSIDE AERIAL LIMB HAZE ----
  // Physically narrow slant-path extinction: sunlight warms to amber-gold right at the terminator
  // instead of painting a muddy brown stripe across the night hemisphere!
  vec3 directSunColor = vec3(1.0);
  if (uSunsetStrength > 0.001 && uSunlight > 0.5) {
    float slant = smoothstep(0.32, -0.04, ndlRaw) * smoothstep(-0.14, 0.04, ndlRaw);
    directSunColor = mix(vec3(1.0), mix(vec3(1.0), uSunsetCol * 1.45, 0.78), slant * clamp(uSunsetStrength * 1.5, 0.0, 0.85));
  }

  // Subtle ambient starlight / ring-shine bounce floor
  float amb = mix(0.24, 0.024, uSunlight);
  float directScale = (isGasGiant > 0.5 ? 1.12 : 1.24);
  vec3 col = albedo * (amb + directSunColor * lit * directScale * cloudSh * ringShadowFactor);
  if (ringBounce > 0.001) {
    col += vec3(0.92, 0.82, 0.62) * albedo * ringBounce * (0.35 + 0.65 * max(ndlRaw, 0.0));
  }

  // ---- SPECULAR / ROUGHNESS SEPARATION (GGX-STYLE FRESNEL GLINT) ----
  float specMask = clamp(oceanMask + iceGlossMask, 0.0, 1.0);
  if (isVenus > 0.5) specMask = 0.24;
  if (specMask > 0.005 && uSpecStrength > 0.001 && uSunlight > 0.5) {
    vec3 H = normalize(L + V);
    float ndh = max(dot(Nb, H), 0.0);
    // Schlick Fresnel boosts ocean & ice glint at grazing orbital angles (classic STO/ISS look!)
    float fresSpec = 0.04 + 0.96 * pow(max(0.0001, 1.0 - max(dot(V, H), 0.0)), 4.0);
    float tightGlint = pow(ndh, uSpecPower) * (0.65 + 1.35 * fresSpec);
    float broadSheen = pow(ndh, max(8.0, uSpecPower * 0.22)) * 0.16 * oceanMask;
    vec3 specTint = mix(vec3(1.0, 0.97, 0.92), uSunsetCol * 1.25, smoothstep(0.35, -0.02, ndlRaw) * 0.55);
    col += specTint * (tightGlint + broadSheen) * specMask * uSpecStrength * macroShadow * cloudSh * ringShadowFactor;
  }

  // Subtle in-surface Rayleigh aerial perspective toward the sunlit horizon limb
  if (uAtmoHaze > 0.005) {
    float limbFres = pow(max(0.0001, 1.0 - ndv), 2.8);
    float dayWeight = mix(0.75, smoothstep(-0.18, 0.36, ndlRaw), uSunlight);
    float termGlow = exp(-pow((ndlRaw - 0.01) / 0.105, 2.0)) * uSunlight;
    vec3 limbCol = mix(uAtmoTint, uSunsetCol, clamp(termGlow * 0.78, 0.0, 0.85));
    col += limbCol * limbFres * (dayWeight * uAtmoHaze + termGlow * uSunsetStrength * 0.55);
    // Subtle twilight horizon scatter hugging ONLY the narrow sunset edge
    col += uSunsetCol * termGlow * (0.08 + 0.26 * limbFres) * uSunsetStrength * ringShadowFactor;
  }

  // ---- PILLAR 4: LIVING NIGHT SIDE (REAL 4K NASA BLACK MARBLE, GLOWING LAVA VEINS, THERMAL GLOW) ----
  float nightMask = smoothstep(0.06, -0.20, ndlRaw) * uSunlight;
  if (abs(uMode - 0.0) < 0.5) {
    // Slight dark-ocean night airglow tint so oceans & continents stay subtly distinguishable at night
    col += vec3(0.010, 0.020, 0.042) * (0.45 + 0.55 * oceanMask) * nightMask;
    if (uHasNightMap > 0.5) {
      // Real 4K NASA VIIRS Black Marble satellite night lights (real Nile, Cairo, Europe, Tokyo, US!)
      vec3 bm = texture2D(uNightMap, vUv).rgb;
      float bmLuma = lumaOf(bm);
      vec3 warmCities = mix(bm, bm * vec3(1.12, 0.96, 0.72), 0.35);
      col += warmCities * smoothstep(0.03, 0.22, bmLuma) * uNightGlowStrength * 1.15 * nightMask;
    } else if (uHasAux > 0.5) {
      float citiesRaw = aux.g;
      float cities = pow(max(0.0001, citiesRaw), 1.38);
      float brightCore = smoothstep(0.22, 0.84, citiesRaw);
      vec3 cityCol = mix(vec3(1.00, 0.56, 0.16), vec3(1.00, 0.94, 0.74), brightCore);
      col += cityCol * cities * uNightGlowStrength * nightMask;
    }
  } else if (isVenus > 0.5) {
    // Venus: subtle deep-cloud IR thermal glow through equatorial dark breaks
    float darkBreak = smoothstep(0.54, 0.26, lumaOf(albedo)) * (1.0 - abs(dL.y) * 0.65);
    col += vec3(0.95, 0.34, 0.08) * darkBreak * uNightGlowStrength * nightMask;
  } else if (abs(uMode - 5.0) < 0.5) {
    float texHot = smoothstep(0.38, 0.82, albedo.r - albedo.b * 0.45);
    float magma = texHot * 0.92;
#ifdef USE_EXO_PROCEDURAL
    float crack1 = 1.0 - smoothstep(0.0, 0.095, abs(pVNoise3(dL * 9.5 + vec3(1.3, -2.1, 0.7)) * 2.0 - 1.0));
    float crack2 = 1.0 - smoothstep(0.0, 0.075, abs(pVNoise3(dL * 19.0 - vec3(3.1, 1.4, -2.2)) * 2.0 - 1.0));
    float basinMask = smoothstep(0.32, 0.76, pFbm3(dL * 4.2 + vec3(2.0)));
    float procFissures = (crack1 * 0.85 + crack2 * 0.55) * mix(smoothstep(0.55, 0.85, basinMask), basinMask, uLavaCoverage);
    magma = clamp(max(magma, procFissures * (0.55 + 0.65 * uLavaCoverage)), 0.0, 1.0);
#endif
    float pulse = 0.84 + 0.16 * sin(uTime * 1.6 + dL.x * 8.0 + dL.z * 6.5);
    vec3 lavaCol = mix(vec3(0.96, 0.18, 0.02), vec3(1.00, 0.74, 0.20), smoothstep(0.35, 0.92, magma));
    col += lavaCol * magma * pulse * uNightGlowStrength * (0.28 + 0.82 * nightMask);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;function $e(e,n,a="earth"){const o=a==="jupiter"||a==="saturn",l=a==="jupiter"?{colA:3717375,colB:15137023,latDeg:74,widthDeg:2.2,alphaMul:.92}:a==="saturn"?{colA:4368639,colB:15792895,latDeg:76.5,widthDeg:1.9,alphaMul:.92}:{colA:2420878,colB:8148223,latDeg:68.5,widthDeg:2.4,alphaMul:.44},s={uTime:{value:0},uSunPos:{value:new u(0,0,0)},uSunlight:{value:1},uWavelength:{value:0},uUvOnly:{value:o?1:0},uColA:{value:new h(l.colA)},uColB:{value:new h(l.colB)},uLatDeg:{value:l.latDeg},uWidthDeg:{value:l.widthDeg},uAlphaMul:{value:l.alphaMul},uPlanetR:{value:n}},r=new I(n*1.005,64,40),t=new C({uniforms:s,vertexShader:`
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

      ${Q}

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
      }`,transparent:!0,side:X,depthWrite:!1,blending:z}),i={uniforms:s,mat:t};U.push(i),t.addEventListener("dispose",()=>{const d=U.indexOf(i);d>=0&&U.splice(d,1)});const g=new N(r,t);return g.scale.copy(e.ball.scale),g.renderOrder=7,e.tilt.add(g),g}function Qe(e,n){const a=n*16.5,o=new J(n*2.15,n*.92,a,36,12,!0);o.rotateX(Math.PI/2),o.translate(0,0,a*.5);const l={uTime:{value:0},uLen:{value:a}},s=new C({uniforms:l,vertexShader:`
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
        vec3 col = mix(vec3(1.0, 0.76, 0.30), vec3(1.0, 0.46, 0.14), vAlong);
        float alpha = launch * decay * core * shimmer * 0.24;
        if (alpha < 0.003) discard;
        gl_FragColor = vec4(col, alpha);
      }`,transparent:!0,side:k,depthWrite:!1,blending:z}),r=new N(o,s);r.renderOrder=5,r.frustumCulled=!1,e.add(r);const t={hostMesh:e,tailMesh:r,uniforms:l,mat:s};B.push(t),s.addEventListener("dispose",()=>{const i=B.indexOf(t);i>=0&&B.splice(i,1)})}function fo(e,n,a,{systemId:o="solar",earthAuxUrl:l=null,hostMesh:s=null,bodyMeta:r=null,ringShadow:t=null}={}){if(!e||!e.ball||!e.ball.material)return!1;const i=Ke(n,o,r);if(!i)return!1;const g=e.ball.material.map;if(!g&&!e.ball.userData.lazyTex)return!1;let d=null;const L=i.mode===0&&!!l;L&&(d=new fe().load(l),d.wrapS=de,d.wrapT=ve);const y={value:1.45},c=!!(t&&t.innerR>0&&t.outerR>t.innerR),P={uMap:{value:g},uAux:{value:d},uHasAux:{value:L?1:0},uNormalMap:{value:null},uHasNormalMap:{value:0},uNormalStrength:{value:i.normalStrength??1.15},uNightMap:{value:null},uHasNightMap:{value:0},uCloudMap:{value:null},uHasCloudMap:{value:0},uMode:{value:i.mode},uTime:{value:0},uCloudTime:y,uSunPos:{value:new u(0,0,0)},uSunlight:{value:1},uPlanetR:{value:a},uPlanetPos:{value:new u(0,0,0)},uBumpScale:{value:i.bumpScale??.6},uMicroRelief:{value:i.microRelief??.55},uMicroFreq:{value:i.microFreq??16},uSpecPower:{value:i.specPower??32},uSpecStrength:{value:i.specStrength??.2},uAtmoTint:{value:new h(i.atmoTint??0)},uAtmoHaze:{value:i.atmoHaze??0},uSunsetCol:{value:new h(i.sunsetCol??0)},uSunsetStrength:{value:i.sunsetStrength??0},uNightGlowStrength:{value:i.nightGlowStrength??0},uCloudShadow:{value:i.cloudShadowStrength??0},uCloudDensity:{value:i.cloudDensity??.5},uCloudSwirl:{value:i.cloudSwirl??1},uBandFreq:{value:i.bandFreq??14},uTurbStrength:{value:i.turbStrength??.45},uMinnaertK:{value:i.minnaertK??.72},uCirrusStreaks:{value:i.cirrusStreaks??0},uPolarHood:{value:i.polarHood??0},uLavaCoverage:{value:i.lavaCoverage??1},uIceLat:{value:r?.surfaceMod?.iceLat??1.05},uUvShift:{value:r?.surfaceMod?.uvShift??0},uTint:{value:new h(r?.surfaceMod?.tintHex??16777215)},uRingShadow:{value:new u(c?1:0,t?.innerR||0,t?.outerR||0)},uRingNormal:{value:new u(0,1,0)}},v={};((i.microRelief||0)>.01||(i.turbStrength||0)>.01||i.mode===5)&&(v.USE_EXO_PROCEDURAL=1),(i.cloudShadowStrength||0)>.001&&(v.USE_CLOUD_SHADOW=1),c&&(v.USE_RING_SHADOW=1);const x=new C({defines:v,uniforms:P,vertexShader:Xe,fragmentShader:Je}),M={uniforms:P,mat:x,ball:e.ball,tilt:e.tilt,hasRingShadow:c};return O.push(M),x.addEventListener("dispose",()=>{const p=O.indexOf(M);p>=0&&O.splice(p,1)}),e.ball.material=x,e.ball.userData.terrestrialUniforms=P,e.ball.userData.sharedCloudTime=y,i.aurora&&$e(e,a,i.aurora),n==="mercury"&&s&&o==="solar"&&Qe(s,a),!0}function vo(e,n,a=!0,o=!0){const l=Math.min(e||.016,.05);n?H.copy(n):H.set(0,0,0);const s=a?1:0;for(let r=0;r<O.length;r++){const t=O[r],i=t.uniforms;i.uTime.value+=l,i.uSunPos.value.copy(H),i.uSunlight.value=s,t.ball&&t.ball.getWorldPosition(i.uPlanetPos.value),t.hasRingShadow&&t.tilt&&(t.tilt.getWorldQuaternion(re),i.uRingNormal.value.copy(Be).applyQuaternion(re).normalize())}for(let r=0;r<U.length;r++){const t=U[r].uniforms;t.uTime.value+=l,t.uSunPos.value.copy(H),t.uSunlight.value=s}for(let r=0;r<B.length;r++){const t=B[r];t.uniforms.uTime.value+=l,t.hostMesh.getWorldPosition(ne),q.copy(ne).sub(H),q.lengthSq()>1e-6&&(q.normalize(),t.tailMesh.quaternion.setFromUnitVectors(Ue,q)),t.tailMesh.visible=!!t.hostMesh.visible&&!!o}}export{oe as R,to as a,co as b,ro as c,vo as d,so as e,fo as f,lo as g,io as h,uo as i,no as j,ao as k,Qe as l,oo as m,xe as p,mo as u};
