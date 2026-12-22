import{S as q}from"./volumetricQuality-shLf-tXR.js";import{N as le}from"./spectralEngine-ChH0Mb_3.js";import{c as j,a as J}from"./gpuDiffusion-BOOnqkdW.js";import{P as E}from"./texturesManifest-CryD1v9B.js";import{l as _}from"./terrestrialSurfaces-DtcByE0W.js";import{e as Q,c as O,N as Y,R as Z,V as U,az as se,M as $,G as ee,r as ae,aC as te,aB as k,_ as N,aA as oe,U as ie,y as D,ak as P,B,q as S,d as X,ac as K}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";import"./three.module-B4FEuj4V.js";const L=96,A=96,z=64;let F=null,H=null,V=null,I=null;function ne(){if(V)return V;const n=new Uint8Array([0,0,0,255]),a=new te(n,1,1,k);return a.colorSpace=N,a.needsUpdate=!0,V=a,a}function ce(){if(I)return I;const n=new Uint8Array(32),a=new oe(n,2,2,2);return a.format=k,a.type=ie,a.minFilter=D,a.magFilter=D,a.wrapS=P,a.wrapT=P,a.wrapR=P,a.colorSpace=N,a.unpackAlignment=1,a.needsUpdate=!0,I=a,a}function ue(n,a){if(F)return a&&a(F),F;if(H)return a&&H.push(a),null;if(typeof window>"u"||typeof Image>"u")return null;H=a?[a]:[];const t=new Image;return t.crossOrigin="anonymous",t.onload=()=>{try{const h=L*8,b=A*8,f=document.createElement("canvas");f.width=h,f.height=b;const d=f.getContext("2d",{willReadFrequently:!0});d.drawImage(t,0,0,h,b);const m=d.getImageData(0,0,h,b).data,u=new Uint8Array(L*A*z*4);for(let s=0;s<z;s++){const e=s%8*L,i=Math.floor(s/8)*A;for(let o=0;o<A;o++){const r=i+(A-1-o),v=(s*A+o)*L*4,p=(r*h+e)*4;u.set(m.subarray(p,p+L*4),v)}}const l=new oe(u,L,A,z);l.format=k,l.type=ie,l.minFilter=D,l.magFilter=D,l.wrapS=P,l.wrapT=P,l.wrapR=P,l.colorSpace=N,l.unpackAlignment=1,l.needsUpdate=!0,F=l;const c=H||[];H=null;for(let s=0;s<c.length;s++)c[s](l)}catch{H=null}},t.onerror=()=>{H=null},t.src=n,null}const ve=`
#include <common>
out vec3 vLocalPos;
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  out float vFragDepth;
  out float vIsPerspective;
#endif

void main() {
  vLocalPos = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
    vFragDepth = 1.0 + gl_Position.w;
    vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
  #endif
}
`,pe=`
precision highp float;
precision highp sampler3D;

#include <common>

#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  uniform float logDepthBufFC;
  in float vFragDepth;
  in float vIsPerspective;
#endif

uniform vec3 uCamLocal;
uniform vec2 uQuality;
uniform float uRadius;
uniform float uTime;
uniform float uLens;
uniform float uOpacity;
uniform float uCoherence;
uniform float uLemState;
uniform float uWavelength;
uniform sampler2D uDiffTex;

uniform sampler3D uMuseVol;
uniform sampler2D uHubbleOpt;
uniform sampler2D uJwstNircam;
uniform sampler2D uJwstMiri;
uniform sampler2D uChandraXray;

uniform float uVolReady;
uniform float uHasHubble;
uniform float uHasNircam;
uniform float uHasMiri;
uniform float uHasChandra;

in vec3 vLocalPos;
out vec4 fragColor;

float hash3(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash3(i + vec3(0.0, 0.0, 0.0)), hash3(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(hash3(i + vec3(0.0, 1.0, 0.0)), hash3(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(hash3(i + vec3(0.0, 0.0, 1.0)), hash3(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(hash3(i + vec3(0.0, 1.0, 1.0)), hash3(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z
  );
}

float fbm3Fast(vec3 p) {
  float v = 0.62 * noise3(p);
  p = p * 2.06 + vec3(2.1, -1.7, 2.9);
  v += 0.38 * noise3(p);
  return v;
}

float fbm3(vec3 p) {
  float v = 0.0;
  float a = 0.52;
  for (int i = 0; i < 3; i++) {
    v += a * noise3(p);
    p = p * 2.04 + vec3(2.1, -1.7, 2.9);
    a *= 0.48;
  }
  return v;
}

vec3 iptSpectrum(float t) {
  vec3 a = vec3(0.32, 0.30, 0.44);
  vec3 b = vec3(0.46, 0.44, 0.46);
  vec3 c = vec3(1.0, 1.0, 1.0);
  vec3 d = vec3(0.08, 0.36, 0.68);
  return clamp(a + b * cos(6.28318 * (c * t + d)), 0.0, 1.0);
}

vec2 intersectBox(vec3 ro, vec3 rd, vec3 bMin, vec3 bMax) {
  vec3 invD = 1.0 / (rd + vec3(1e-7));
  vec3 t0 = (bMin - ro) * invD;
  vec3 t1 = (bMax - ro) * invD;
  vec3 tmin = min(t0, t1);
  vec3 tmax = max(t0, t1);
  float tNear = max(max(tmin.x, tmin.y), tmin.z);
  float tFar = min(min(tmax.x, tmax.y), tmax.z);
  if (tFar < max(tNear, 0.0)) return vec2(-1.0);
  return vec2(max(tNear, 0.0), tFar);
}

void main() {
  #if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
    gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
  #endif

  if (uVolReady < 0.002) discard;

  vec3 ro = uCamLocal;
  vec3 rd = normalize(vLocalPos - uCamLocal);

  // Physical aspect box of NASA's cylindrical VLT MUSE 4-cloud volume (X: 1.76, Y: 1.76, Z_depth: 1.36)
  // Full physical depth proportions (~0.77 ratio) so all 4 clouds are genuinely round, sculptural 3D
  // elephant trunks from every 360-degree angle & fly-through canyon!
  const float HALF_XY = 0.88;
  const float HALF_Z  = 0.68;
  // Directional tap strictly upward/upper-right toward NGC 6611 ionizing O-stars (zero +Z camera cheat,
  // so top crests blaze with UV photoevaporation while lower front trunks stay rich dark molecular dust!)
  const vec3 LIGHT_STEP = vec3(0.014, 0.052, 0.004);

  // Compute exact 6-band physical observatory weights (matching spectralEngine.js)
  float w = clamp(uWavelength, -2.0, 2.0);
  float rRaw = clamp((-w - 1.35) / 0.65, 0.0, 1.0);
  float mRaw = exp(-pow((w + 1.35) / 0.42, 2.0));
  float nRaw = exp(-pow((w + 0.70) / 0.42, 2.0));
  float oRaw = exp(-pow(w / 0.46, 2.0));
  float uRaw = exp(-pow((w - 1.00) / 0.52, 2.0));
  float xRaw = clamp((w - 1.15) / 0.85, 0.0, 1.0);
  float wSum = max(1e-4, rRaw + mRaw + nRaw + oRaw + uRaw + xRaw);
  float radioW  = rRaw / wSum;
  float miriW   = mRaw / wSum;
  float nircamW = nRaw / wSum;
  float optW    = oRaw / wSum;
  float uvW     = uRaw / wSum;
  float xrayW   = xRaw / wSum;

  // Soft view-angle blend: crisp real 2D cavern from Earth's front view -> true 3D volumetric
  // Eagle Nebula cavity mist when orbiting 35-90 deg around or flying between the 4 pillars!
  float frontAlign = abs(rd.z);
  float bgViewFade = smoothstep(0.26, 0.76, frontAlign);
  float sideCav3dMix = clamp(1.0 - bgViewFade * 0.78, 0.22, 1.0);

  vec3 acc = vec3(0.0);
  float trans = 1.0;

  // --------------------------------------------------------------------------
  // PASS 1: Tight-AABB 3D Volumetric Raymarch Through NASA's 4 Cylindrical VLT MUSE Pillars!
  // Zero 2x2 screen-door weave: smooth volumetric opacity + organic 3D fBM cloud billowing!
  // --------------------------------------------------------------------------
  vec3 boxHalf = vec3(HALF_XY, HALF_XY, HALF_Z) * uRadius;
  vec2 boxHit = intersectBox(ro, rd, -boxHalf, boxHalf);
  if (boxHit.y > boxHit.x) {
    const int MAX_STEPS = 96;
    int activeSteps = int(clamp(uQuality.x, 48.0, 96.0));
    float dt = (boxHit.y - boxHit.x) / float(activeSteps);
    float ds = dt / uRadius;

    // Gentle non-periodic pixel jitter (eliminates both contour banding AND 2x2 IGN diagonal hatch!)
    float jitter = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
    float t = boxHit.x + dt * (0.35 + 0.30 * jitter * (0.4 + uQuality.y));

    for (int i = 0; i < MAX_STEPS; i++) {
      if (i >= activeSteps) break;
      vec3 p = (ro + rd * t) / uRadius;
      float r = length(p);

      vec3 uvw = vec3(
        p.x / (2.0 * HALF_XY) + 0.5,
        p.y / (2.0 * HALF_XY) + 0.5,
        0.5 - p.z / (2.0 * HALF_Z)
      );

      float edgeX = smoothstep(0.0, 0.045, uvw.x) * smoothstep(1.0, 0.955, uvw.x);
      float edgeY = smoothstep(0.0, 0.045, uvw.y) * smoothstep(1.0, 0.955, uvw.y);
      float edgeZ = smoothstep(0.0, 0.035, uvw.z) * smoothstep(1.0, 0.965, uvw.z);
      float boxMask = edgeX * edgeY * edgeZ;

      if (boxMask > 0.002) {
        // Fast 2-octave cloud displacement + single VLT MUSE volume tap first (3.5x faster empty-space skip!)
        float warp = fbm3Fast(p * 4.6 + vec3(0.0, -uTime * 0.004, 0.0));
        vec3 uvwW = clamp(uvw + (vec3(warp, 1.0 - warp, warp - 0.5) - 0.5) * vec3(0.032, 0.028, 0.048), 0.002, 0.998);
        vec4 vox = texture(uMuseVol, uvwW);

        // True 3D Volumetric Eagle Nebula Cavity Mist wrapping the 4 pillars for 360-deg fly-throughs
        float cav3dEnv = smoothstep(0.98, 0.30, length(p / vec3(HALF_XY, HALF_XY, HALF_Z))) * boxMask;
        float cav3d = cav3dEnv * pow(clamp(warp * 1.12, 0.0, 1.0), 1.35) * (0.30 + 0.70 * vox.a) * sideCav3dMix;
        if (cav3d > 0.018 && (optW + nircamW + miriW + uvW + xrayW) > 0.02) {
          vec3 mistOpt = mix(vec3(0.28, 0.16, 0.07), vec3(0.06, 0.36, 0.48), smoothstep(-0.35, 0.42, p.y));
          vec3 mistNir = mix(vec3(0.24, 0.11, 0.05), vec3(0.09, 0.22, 0.36), smoothstep(-0.25, 0.48, p.y));
          vec3 mistMir = mix(vec3(0.12, 0.10, 0.18), vec3(0.46, 0.16, 0.06), smoothstep(-0.15, 0.52, p.y));
          vec3 mistUv  = vec3(0.14, 0.28, 0.85) * 0.40;
          vec3 mistXr  = vec3(0.16, 0.08, 0.34) * smoothstep(-0.15, 0.55, p.y) * 0.30;
          vec3 mistCol = mistOpt * optW * 0.46
                       + mistNir * nircamW * 0.40
                       + mistMir * miriW * 0.44
                       + mistUv  * uvW
                       + mistXr  * xrayW;
          acc += trans * mistCol * cav3d * (1.0 - vox.r * 0.85) * ds * 1.25;
        }

        // Dense 4-pillar volumetric gas branch: feathery translucent wisps outside -> rich billowing dust inside!
        if (vox.r + vox.a * 0.32 + vox.b > 0.12) {
          float billow = fbm3(p * 8.2 + vec3(warp * 1.45, -warp * 1.10, warp * 1.25));
          float wisp = fbm3Fast(p * 15.0 - vec3(warp * 1.2, billow * 1.0, -warp * 1.1));
          float cloudTex = billow * 0.65 + wisp * 0.35;

          // Feathery multi-density cloud profile (NO hard solid-statue shell, NO ridged3 crystal veins!)
          float softEnv = clamp(vox.r * 0.84 + vox.a * 0.40, 0.0, 1.0) * boxMask;
          float gasDens = smoothstep(0.28, 0.94, softEnv * (0.40 + 1.15 * cloudTex));
          float dustCore = smoothstep(0.12, 0.86, vox.r * (0.55 + 0.85 * billow)) * boxMask;
          float core = vox.b * (0.68 + 0.52 * billow) * boxMask;

          if (gasDens + dustCore + core > 0.008) {
            // 2-tap volumetric Beer-Lambert self-shadowing from NGC 6611 O-stars above
            float occ1 = texture(uMuseVol, clamp(uvwW + LIGHT_STEP * 0.75, 0.002, 0.998)).r;
            float occ2 = texture(uMuseVol, clamp(uvwW + LIGHT_STEP * 1.85, 0.002, 0.998)).r;
            float sunTrans = exp(-(occ1 * 0.9 + occ2 * 0.8) * 1.85);
            float powder = 1.0 - exp(-gasDens * 3.4);
            float wispEdge = clamp(gasDens * (1.0 - dustCore * 0.84), 0.0, 1.0) * (0.28 + 1.05 * sunTrans);

            // Sample co-registered real observatory plates at exact sub-pixel (u, v)
            vec2 plateUv = clamp(uvw.xy, 0.003, 0.997);
            vec3 cHubble = texture(uHubbleOpt, plateUv).rgb * uHasHubble;
            vec3 cNircam = texture(uJwstNircam, plateUv).rgb * uHasNircam;
            vec3 cMiri   = texture(uJwstMiri, plateUv).rgb * uHasMiri;
            if (uHasNircam < 0.5) cNircam = cHubble * vec3(1.15, 0.68, 0.40);
            if (uHasMiri < 0.5)   cMiri   = cHubble * vec3(0.55, 0.72, 0.82);

            vec3 dustHubble = min(cHubble, vec3(0.62));
            vec3 dustNircam = min(cNircam, vec3(0.78));
            vec3 dustMiri   = min(cMiri,   vec3(0.90));
            float hubLuma   = max(dustHubble.r, max(dustHubble.g, dustHubble.b));
            float miriLuma  = max(dustMiri.r, max(dustMiri.g, dustMiri.b));

            // ---- Band 1: Hubble WFC3 Optical SHO (550 nm) ----
            // Deep velvety espresso-umber dust trunks + airy backlit turquoise/gold photoevaporating wisps!
            vec3 umberBase = mix(vec3(0.055, 0.028, 0.014), vec3(0.46, 0.27, 0.10), clamp(sunTrans * 0.85 + wisp * 0.22, 0.0, 1.0));
            vec3 cloudColOpt = mix(umberBase, dustHubble * vec3(1.14, 0.88, 0.56), 0.66);
            vec3 wispColOpt = mix(vec3(0.16, 0.68, 0.88), vec3(0.96, 0.78, 0.42), smoothstep(0.32, 0.78, wisp));
            vec3 emitOpt = cloudColOpt * (dustCore * (0.24 + 0.92 * sunTrans) + gasDens * 0.24 * powder) * 2.95
              + wispColOpt * wispEdge * (0.55 + 1.25 * sunTrans) * 1.45;
            float absOpt = dustCore * 17.5 + gasDens * 3.6;

            // ---- Band 2: JWST NIRCam Near-IR (2.0 um) ----
            // Airy, glowing translucent copper-amber gas tendrils unveiling deep ruby-crimson knots!
            vec3 nirTint = mix(vec3(0.34, 0.13, 0.05), dustNircam * 1.30, 0.84);
            vec3 emitNircam = nirTint * (dustCore * (0.50 + 0.78 * sunTrans) + gasDens * 0.42) * 2.55
              + mix(vec3(0.92, 0.46, 0.18), vec3(1.00, 0.22, 0.16), smoothstep(0.48, 0.86, wisp)) * wispEdge * 1.15;
            float absNircam = dustCore * 7.2 + gasDens * 1.8;

            // ---- Band 3: JWST MIRI Mid-IR (11.3 um) ----
            // Soft, ghostly, billowing slate-blue / velvet-indigo PAH clouds + glowing terracotta tips!
            vec3 miriCool = mix(vec3(0.10, 0.22, 0.39), vec3(0.42, 0.68, 0.88), clamp(sunTrans * 0.65 + wisp * 0.35, 0.0, 1.0));
            vec3 miriTint = mix(miriCool, dustMiri * vec3(0.92, 1.16, 1.48), 0.72);
            vec3 emitMiri = miriTint * (dustCore * (0.56 + 0.70 * sunTrans) + gasDens * 0.46) * 2.45
              + dustMiri * vec3(0.88, 1.05, 1.32) * core * 1.15
              + mix(vec3(0.42, 0.74, 0.96), vec3(0.96, 0.48, 0.22), smoothstep(0.48, 0.88, sunTrans)) * wispEdge * 0.90;
            float absMiri = dustCore * 8.5 + gasDens * 2.0;

            // ---- Band 4: ALMA Sub-mm Radio (1.3 mm CO J=1->0) ----
            // Optical gas & stars vanish; ONLY frigid 15 K dense molecular cores inside the 4 pillars glow!
            vec3 coCol = mix(vec3(0.24, 0.07, 0.58), vec3(0.96, 0.34, 0.06), smoothstep(0.08, 0.54, core));
            coCol = mix(coCol, vec3(1.00, 0.90, 0.42), smoothstep(0.54, 0.92, core));
            float miriWeight = 0.55 + 1.05 * clamp(miriLuma * 1.8, 0.0, 1.0);
            vec3 emitRadio = coCol * (pow(core, 1.15) * 4.80 + dustCore * 0.22 * billow) * miriWeight;
            float absRadio = dustCore * 1.10;

            // ---- Band 5: GALEX / HST Ultraviolet (180 nm) ----
            // Dark billowing molecular dust with luminous electric-sapphire UV photoevaporating wisps!
            vec3 emitUv = vec3(0.02, 0.04, 0.11) * dustCore * 0.50
              + vec3(0.30, 0.54, 1.45) * wispEdge * (1.45 + 1.95 * hubLuma) * (0.45 + 1.10 * sunTrans)
              + vec3(0.76, 0.88, 1.55) * pow(clamp(wispEdge * sunTrans, 0.0, 1.0), 1.5) * 1.65;
            float absUv = dustCore * 19.0 + gasDens * 3.8;

            // ---- Band 6: Chandra ACIS X-Ray (0.5-8 keV) ----
            // Cold dust turns into a whisper-faint ghostly indigo spatial anchor so X-ray stars shine right through!
            vec3 emitXray = vec3(0.10, 0.16, 0.42) * wispEdge * 0.40;
            float absXray = dustCore * 0.18;

            vec3 emit = emitOpt * optW
              + emitNircam * nircamW
              + emitMiri * miriW
              + emitRadio * radioW
              + emitUv * uvW
              + emitXray * xrayW;

            float absorb = absOpt * optW
              + absNircam * nircamW
              + absMiri * miriW
              + absRadio * radioW
              + absUv * uvW
              + absXray * xrayW;

            // Empirical <-> IPT Harmonic Standing-Wave Lens Blend (preserving full IPT interactivity!)
            if (uLens > 0.005) {
              vec2 sUv = vec2(
                atan(p.z, p.x) / 6.2831853 + 0.5,
                asin(clamp(p.y / max(r, 0.0001), -1.0, 1.0)) / 3.1415926 + 0.5
              );
              float diffVal = texture(uDiffTex, sUv).g;
              float stand = 0.5 + 0.5 * sin(r * 22.0 - uTime * 0.9 + diffVal * 4.5 + uLemState * 3.14159);
              vec3 iptCol = iptSpectrum(r * 0.85 + diffVal * 0.55 + uCoherence * 0.25);
              float lum = max(max(emit.r, emit.g), emit.b);
              emit = mix(
                emit,
                iptCol * (lum * (0.95 + 0.75 * stand) + (dustCore * 0.45 + wispEdge * 0.75) * diffVal),
                uLens * 0.85
              );
            }

            float sigmaT = absorb + 0.09 * max(emit.r, max(emit.g, emit.b));
            acc += trans * emit * ds * 1.42;
            trans *= exp(-sigmaT * ds * 1.28);
            if (trans < 0.012) break;
          }
        }
      }
      t += dt;
    }
  }

  // --------------------------------------------------------------------------
  // PASS 2: Zero-Smear Real Eagle Nebula Cavern Backdrop & Chandra ACIS X-Ray!
  // Uses full 8-depth dilated VLT MUSE footprint inpainting (covering ALL 4 pillars)
  // and tight white-core Chandra X-Ray point sources with smooth circular FOV vignette!
  // --------------------------------------------------------------------------
  if (trans > 0.015 && bgViewFade > 0.004 && abs(rd.z) > 0.06) {
    // Ionized Eagle Nebula cavern behind the 4 pillars (z = -0.22 R)
    float tCav = (-0.22 * uRadius - ro.z) / rd.z;
    if (tCav > 0.0) {
      vec3 pCav = (ro + rd * tCav) / uRadius;
      vec2 cavUv = pCav.xy / (2.0 * HALF_XY) + 0.5;
      if (cavUv.x > 0.0 && cavUv.x < 1.0 && cavUv.y > 0.0 && cavUv.y < 1.0) {
        float cEdge = smoothstep(0.0, 0.17, cavUv.x) * smoothstep(1.0, 0.83, cavUv.x)
                    * smoothstep(0.0, 0.17, cavUv.y) * smoothstep(1.0, 0.83, cavUv.y)
                    * smoothstep(0.94, 0.40, length(pCav.xy));
        if (cEdge > 0.002) {
          float footA = max(
            max(texture(uMuseVol, vec3(cavUv, 0.06)).a, texture(uMuseVol, vec3(cavUv, 0.14)).a),
            max(texture(uMuseVol, vec3(cavUv, 0.25)).a, texture(uMuseVol, vec3(cavUv, 0.38)).a)
          );
          float footB = max(
            max(texture(uMuseVol, vec3(cavUv, 0.50)).a, texture(uMuseVol, vec3(cavUv, 0.62)).a),
            max(texture(uMuseVol, vec3(cavUv, 0.74)).a, texture(uMuseVol, vec3(cavUv, 0.86)).a)
          );
          float inFoot = smoothstep(0.08, 0.42, max(footA, footB));

          vec3 bgHub = texture(uHubbleOpt, cavUv).rgb * uHasHubble;
          vec3 bgNir = texture(uJwstNircam, cavUv).rgb * uHasNircam;
          vec3 bgMir = texture(uJwstMiri, cavUv).rgb * uHasMiri;

          if (inFoot > 0.01) {
            vec3 fillHub = mix(vec3(0.24, 0.17, 0.09), vec3(0.07, 0.25, 0.36), smoothstep(0.22, 0.74, cavUv.y));
            vec3 fillNir = mix(vec3(0.15, 0.09, 0.05), vec3(0.06, 0.14, 0.24), smoothstep(0.25, 0.75, cavUv.y));
            vec3 fillMir = mix(vec3(0.10, 0.04, 0.02), vec3(0.28, 0.09, 0.04), smoothstep(0.32, 0.80, cavUv.y));
            bgHub = mix(bgHub, fillHub, inFoot);
            bgNir = mix(bgNir, fillNir, inFoot);
            bgMir = mix(bgMir, fillMir, inFoot);
          }

          if (uHasNircam < 0.5) bgNir = bgHub * vec3(1.15, 0.68, 0.40);
          if (uHasMiri < 0.5)   bgMir = bgHub * vec3(0.55, 0.72, 0.82);

          float bgHubLuma = max(bgHub.r, max(bgHub.g, bgHub.b));
          vec3 bgUv = vec3(0.18, 0.34, 1.05) * bgHubLuma * 0.42;

          vec3 cavEmit = (bgHub * 1.05 * optW
                        + bgNir * 1.12 * nircamW
                        + bgMir * 0.90 * miriW
                        + bgUv  * uvW) * cEdge * bgViewFade;

          if (uLens > 0.005) {
            float rCav = length(pCav.xy);
            vec3 iptBg = iptSpectrum(rCav * 0.9 + uCoherence * 0.25);
            float lumBg = max(cavEmit.r, max(cavEmit.g, cavEmit.b));
            cavEmit = mix(cavEmit, iptBg * lumBg, uLens * 0.78);
          }

          acc += trans * cavEmit;
        }
      }
    }

    // Real Chandra ACIS X-Ray Detections (0.5-8 keV):
    // Tightened incandescent white cores + true keV RGB energy halos + circular vignette (zero square crop!)
    if (xrayW > 0.01 && uHasChandra > 0.5) {
      float tCh = (0.0 - ro.z) / rd.z;
      if (tCh > 0.0) {
        vec3 pCh = (ro + rd * tCh) / uRadius;
        vec2 chUv = pCh.xy / (2.0 * HALF_XY) + 0.5;
        if (chUv.x > 0.0 && chUv.x < 1.0 && chUv.y > 0.0 && chUv.y < 1.0) {
          float chRadFade = smoothstep(0.88, 0.42, length(pCh.xy));
          float chEdge = smoothstep(0.0, 0.14, chUv.x) * smoothstep(1.0, 0.86, chUv.x)
                       * smoothstep(0.0, 0.14, chUv.y) * smoothstep(1.0, 0.86, chUv.y)
                       * chRadFade;
          vec3 chRaw = texture(uChandraXray, chUv).rgb;
          float chPeak = max(chRaw.r, max(chRaw.g, chRaw.b));
          float chTight = pow(clamp((chPeak - 0.018) / 0.982, 0.0, 1.0), 1.48);
          vec3 chHue = chRaw / max(chPeak, 1e-4);
          vec3 chStar = mix(chHue * 1.15, vec3(1.00, 0.99, 0.97), smoothstep(0.24, 0.72, chPeak)) * chTight * 2.85;
          acc += trans * chStar * chEdge * bgViewFade * xrayW;
        }
      }
    }
  }

  // Gentle soft highlight roll-off (keeping rich Linear HDR dynamic range for AgX!)
  vec3 col = acc / (1.0 + acc * 0.42);
  float lumaOut = max(col.r, max(col.g, col.b));
  float alpha = clamp((1.0 - trans) * 0.96 + lumaOut * 1.25, 0.0, 1.0) * uOpacity * uVolReady;
  if (alpha < 0.004) discard;
  fragColor = vec4(col, alpha);
}
`,me=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aKind;
  attribute float aPhase;

  uniform float uTime;
  uniform float uDpr;
  uniform float uOpacity;
  uniform float uWavelength;

  varying vec3 vColor;
  varying float vKind;
  varying float vTwinkle;
  varying float vOpacity;

  void main() {
    vColor = aColor;
    vKind = aKind;
    vOpacity = uOpacity;

    float radioW = clamp((-uWavelength - 1.35) / 0.65, 0.0, 1.0);
    float miriW = exp(-pow((uWavelength + 1.35) / 0.42, 2.0));
    float nircamW = exp(-pow((uWavelength + 0.70) / 0.42, 2.0));
    float optW = exp(-pow(uWavelength / 0.46, 2.0));
    float uvW = exp(-pow((uWavelength - 1.00) / 0.52, 2.0));
    float xrayW = clamp((uWavelength - 1.15) / 0.85, 0.0, 1.0);
    float wSum = max(1e-4, radioW + miriW + nircamW + optW + uvW + xrayW);
    radioW /= wSum; miriW /= wSum; nircamW /= wSum; optW /= wSum; uvW /= wSum; xrayW /= wSum;

    float visGain = 1.0;
    if (aKind > 0.45 && aKind < 0.72) {
      // Embedded newborn protostars inside the 4 VLT MUSE 3D clouds: hidden in Optical/UV, ruby in NIRCam!
      float xFlare = aPhase > 0.48 ? 1.55 : 0.06;
      visGain = 0.03 * optW + 0.02 * uvW + 2.35 * nircamW + 0.22 * miriW + 0.02 * radioW + xFlare * xrayW;
      vColor = mix(aColor, vec3(1.0, 0.34, 0.20), nircamW * 0.72);
      vColor = mix(vColor, vec3(0.32, 0.78, 1.0), xrayW * 0.92);
    } else {
      // Subtle 3D NGC 6611 cluster parallax stars: gentle in Optical (real plate carries main stars),
      // vanish in MIRI & ALMA Radio, flare sapphire-violet X-ray coronae in Chandra!
      float xCorona = (aKind > 0.72 || aPhase > 0.46) ? 1.45 : 0.08;
      visGain = 0.58 * optW + 0.65 * nircamW + 0.88 * uvW + 0.06 * miriW + 0.02 * radioW + xCorona * xrayW;
      vColor = mix(aColor, vec3(0.68, 0.84, 1.0), uvW * 0.55);
      vColor = mix(vColor, vec3(0.42, 0.74, 1.0), xrayW * 0.90);
    }

    vTwinkle = (0.88 + 0.12 * sin(uTime * 1.8 + aPhase * 6.28318)) * visGain;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(16.0, -mvPos.z);
    gl_PointSize = clamp(aSize * (162.0 / dist) * uDpr * sqrt(max(0.03, visGain)), 1.0, 14.0);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`,fe=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  varying vec3 vColor;
  varying float vKind;
  varying float vTwinkle;
  varying float vOpacity;

  void main() {
    #include <logdepthbuf_fragment>
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;

    float core = exp(-r2 * 36.0);
    float halo = exp(-r2 * 9.0) * 0.30;
    float spikes = 0.0;
    if (vKind > 0.78) {
      float sx = exp(-abs(uv.y) * 22.0) * exp(-abs(uv.x) * 3.2);
      float sy = exp(-abs(uv.x) * 22.0) * exp(-abs(uv.y) * 3.2);
      spikes = (sx + sy) * 0.45;
    }
    float gain = vKind > 0.78 ? 0.72 : 0.44;
    float intensity = (core * 1.15 + halo + spikes) * gain * vTwinkle;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(core * 0.45, 0.0, 0.55));
    float alpha = clamp(intensity, 0.0, 0.92) * vOpacity;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col * intensity, alpha);
  }
`;function re(n){let a=n>>>0;return function(){a=a+1831565813>>>0;let t=Math.imul(a^a>>>15,1|a);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function de(n){const a=re(16015),t=[],h=[],b=[],f=[],d=[],m=(e,i,o,r,v,p,w,y)=>{e*e+i*i+o*o>.96*.96||(t.push(e*n,i*n,o*n),h.push(r,v,p),b.push(w),f.push(y),d.push(a()))};for(let e=0;e<950;e++){const i=(a()*2-1)*.92,o=(a()*2-1)*.92,r=(a()*2-1)*.68,v=a()<.45,p=a()<.025,[w,y,g]=v?[.68,.88,1]:[1,.88,.68];m(i,o,r,w,y,g,p?2.8+a()*2.2:.9+a()*1.4,p?1:0)}const u=[[-.44,-.56,-.34,-.24,.56,-.3],[-.22,-.44,-.05,-.14,.14,-.02],[-.02,-.62,.06,.12,.34,.1],[.24,-.58,.34,.42,-.02,.38]];for(let e=0;e<320;e++){const i=u[e%4],o=a(),r=i[0]+(i[3]-i[0])*o+(a()-.5)*.1,v=i[1]+(i[4]-i[1])*o+(a()-.5)*.08,p=i[2]+(i[5]-i[2])*o+(a()-.5)*.09;m(r,v,p,1,.45+a()*.32,.22,1.5+a()*2,.6)}const l=new B;l.setAttribute("position",new S(t,3)),l.setAttribute("aColor",new S(h,3)),l.setAttribute("aSize",new S(b,1)),l.setAttribute("aKind",new S(f,1)),l.setAttribute("aPhase",new S(d,1));const c=new O({vertexShader:me,fragmentShader:fe,uniforms:{uTime:{value:0},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)},uOpacity:{value:.96},uWavelength:{value:0}},transparent:!0,depthWrite:!1,blending:X}),s=new K(l,c);return s.renderOrder=2,s.frustumCulled=!1,{pts:s,geo:l,mat:c}}const he=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute float aSize;
  attribute float aKind;   // 0 = pillar warm dust wisp, 0.5 = ionized canyon gas puff, 1 = fine backlit dust mote
  attribute float aPhase;

  uniform float uTime;
  uniform float uDpr;
  uniform float uOpacity;
  uniform float uWavelength;

  varying float vKind;
  varying float vPhase;
  varying float vAlpha;
  varying vec3 vTint;

  void main() {
    vKind = aKind;
    vPhase = aPhase;

    float radioW = clamp((-uWavelength - 1.35) / 0.65, 0.0, 1.0);
    float miriW = exp(-pow((uWavelength + 1.35) / 0.42, 2.0));
    float nircamW = exp(-pow((uWavelength + 0.70) / 0.42, 2.0));
    float optW = exp(-pow(uWavelength / 0.46, 2.0));
    float uvW = exp(-pow((uWavelength - 1.00) / 0.52, 2.0));
    float xrayW = clamp((uWavelength - 1.15) / 0.85, 0.0, 1.0);
    float wSum = max(1e-4, radioW + miriW + nircamW + optW + uvW + xrayW);
    radioW /= wSum; miriW /= wSum; nircamW /= wSum; optW /= wSum; uvW /= wSum; xrayW /= wSum;

    // Gentle living convective drift (strictly calm, Rule 7 safe!)
    float ang = uTime * 0.06 + aPhase * 6.28318;
    vec3 drifted = position + vec3(cos(ang), sin(ang * 0.7) * 0.6, sin(ang)) * (aKind > 0.75 ? 0.55 : 0.95);

    vec3 colOpt, colNir, colMir, colRad, colUv, colXr;
    float gain = 1.0;

    if (aKind < 0.25) {
      // Warm backlit dust wisps clinging around NASA's 4 VLT MUSE trunks
      colOpt = mix(vec3(0.66, 0.44, 0.22), vec3(0.28, 0.72, 0.88), clamp(position.y / 52.0 + 0.5, 0.0, 1.0));
      colNir = vec3(0.88, 0.44, 0.20);
      colMir = mix(vec3(0.38, 0.62, 0.82), vec3(0.92, 0.46, 0.22), fract(aPhase * 7.3));
      colRad = vec3(0.88, 0.42, 0.14);
      colUv  = vec3(0.34, 0.56, 1.25);
      colXr  = vec3(0.12, 0.18, 0.46);
      gain = 1.0 * optW + 0.95 * nircamW + 0.90 * miriW + 0.55 * radioW + 0.85 * uvW + 0.14 * xrayW;
    } else if (aKind < 0.75) {
      // Airy turquoise [O III] & golden H-alpha ionized gas puffs filling the 3D canyon
      colOpt = mix(vec3(0.68, 0.42, 0.18), vec3(0.14, 0.64, 0.82), clamp(position.y / 48.0 + 0.55, 0.0, 1.0));
      colNir = vec3(0.55, 0.36, 0.28);
      colMir = vec3(0.76, 0.30, 0.12);
      colRad = vec3(0.18, 0.06, 0.36);
      colUv  = vec3(0.28, 0.46, 1.15);
      colXr  = vec3(0.18, 0.10, 0.42);
      gain = 0.85 * optW + 0.70 * nircamW + 0.72 * miriW + 0.04 * radioW + 0.55 * uvW + 0.16 * xrayW;
    } else {
      // Fine glittering interstellar dust motes catching NGC 6611 starlight as you fly through!
      colOpt = mix(vec3(1.00, 0.84, 0.58), vec3(0.68, 0.92, 1.00), fract(aPhase * 11.7));
      colNir = vec3(1.00, 0.58, 0.32);
      colMir = vec3(0.64, 0.82, 0.96);
      colRad = vec3(0.95, 0.62, 0.28);
      colUv  = vec3(0.64, 0.80, 1.00);
      colXr  = vec3(0.45, 0.74, 1.00);
      gain = 0.90 * optW + 1.15 * nircamW + 0.25 * miriW + 0.12 * radioW + 1.05 * uvW + 0.45 * xrayW;
    }

    vTint = colOpt * optW + colNir * nircamW + colMir * miriW + colRad * radioW + colUv * uvW + colXr * xrayW;

    vec4 mvPos = modelViewMatrix * vec4(drifted, 1.0);
    float dist = max(6.0, -mvPos.z);
    // Smooth near-camera fade so flying RIGHT THROUGH puffs never pops or blocks the viewport!
    float nearFade = smoothstep(8.0, 32.0, dist);
    float farFade = smoothstep(420.0, 180.0, dist);
    // Delicate airy opacity (0.055) preserves crisp dark pillar silhouettes while adding rich 3D particle parallax!
    vAlpha = uOpacity * gain * nearFade * farFade * (aKind > 0.75 ? 0.46 : 0.055);

    float ptPx = aSize * (162.0 / dist) * uDpr;
    gl_PointSize = clamp(ptPx, aKind > 0.75 ? 1.2 : 10.0, aKind > 0.75 ? 5.2 : 104.0);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`,ge=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  uniform sampler2D uPuffTex;

  varying float vKind;
  varying float vPhase;
  varying float vAlpha;
  varying vec3 vTint;

  void main() {
    #include <logdepthbuf_fragment>
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;

    if (vKind > 0.75) {
      // Soft sparkling interstellar dust mote
      float mote = exp(-r2 * 11.0);
      float a = mote * vAlpha;
      if (a < 0.004) discard;
      gl_FragColor = vec4(vTint * mote * 1.15, a);
      return;
    }

    // Single-tap pre-baked wispy cloud-puff texture (15x faster than per-fragment fbm2!)
    float ang = vPhase * 6.28318 + uTime * 0.025 * (vPhase > 0.5 ? 1.0 : -1.0);
    float c = cos(ang), s = sin(ang);
    vec2 ruv = (mat2(c, -s, s, c) * uv) * 0.5 + 0.5;
    float puff = texture2D(uPuffTex, ruv).r;
    float a = puff * vAlpha;
    if (a < 0.002) discard;
    gl_FragColor = vec4(vTint * (0.78 + 0.45 * puff), a);
  }
`;let G=null;function xe(){if(G)return G;const n=128,a=new Uint8Array(n*n*4),t=(d,m)=>{const u=Math.sin(d*127.1+m*311.7)*43758.5453;return u-Math.floor(u)},h=(d,m)=>{const u=Math.floor(d),l=Math.floor(m);let c=d-u,s=m-l;c=c*c*(3-2*c),s=s*s*(3-2*s);const e=t(u,l),i=t(u+1,l),o=t(u,l+1),r=t(u+1,l+1);return(e+(i-e)*c)*(1-s)+(o+(r-o)*c)*s};let b=0;for(let d=0;d<n;d++){const m=d/(n-1)*2-1;for(let u=0;u<n;u++){const l=u/(n-1)*2-1,c=l*l+m*m;let s=0;if(c<1){const i=.56*h(l*2.5+7.3,m*2.5+4.1)+.29*h(l*5.2+13.7,m*5.2-8.2)+.15*h(l*10.6-4.5,m*10.6+19.3),o=Math.pow(1-c,2.25),r=Math.max(0,Math.min(1,(i-.24)/.62));s=o*(r*r*(3-2*r))}const e=Math.max(0,Math.min(255,Math.round(s*255)));a[b++]=e,a[b++]=e,a[b++]=e,a[b++]=255}}const f=new te(a,n,n,k);return f.minFilter=D,f.magFilter=D,f.wrapS=P,f.wrapT=P,f.colorSpace=N,f.needsUpdate=!0,G=f,f}function be(n){const a=re(16099),t=[],h=[],b=[],f=[],d=(s,e,i,o,r)=>{s*s+e*e+i*i>.96*.96||(t.push(s*n,e*n,i*n),h.push(o),b.push(r),f.push(a()))},m=[[-.44,-.58,-.44,-.24,.56,-.36],[-.22,-.46,-.06,-.14,.16,-.02],[-.02,-.62,.1,.12,.36,.14],[.26,-.56,.44,.42,.02,.48]];for(let s=0;s<180;s++){const e=m[s%4],i=a(),o=.08+.07*(1-i),r=.11+.06*(1-i),v=e[0]+(e[3]-e[0])*i+(a()-.5)*o*2,p=e[1]+(e[4]-e[1])*i+(a()-.5)*.14,w=e[2]+(e[5]-e[2])*i+(a()-.5)*r*2;d(v,p,w,22+a()*26,0)}for(let s=0;s<100;s++){const e=(a()*2-1)*.78,i=(a()*2-1)*.76,o=(a()*2-1)*.62;d(e,i,o,32+a()*40,.5)}for(let s=0;s<1100;s++){const e=m[s%4],i=a(),o=s<760,r=o?e[0]+(e[3]-e[0])*i+(a()-.5)*.34:(a()*2-1)*.86,v=o?e[1]+(e[4]-e[1])*i+(a()-.5)*.28:(a()*2-1)*.86,p=o?e[2]+(e[5]-e[2])*i+(a()-.5)*.32:(a()*2-1)*.66;d(r,v,p,1.3+a()*2.4,1)}const u=new B;u.setAttribute("position",new S(t,3)),u.setAttribute("aSize",new S(h,1)),u.setAttribute("aKind",new S(b,1)),u.setAttribute("aPhase",new S(f,1));const l=new O({vertexShader:he,fragmentShader:ge,uniforms:{uTime:{value:0},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)},uOpacity:{value:.96},uWavelength:{value:0},uPuffTex:{value:xe()}},transparent:!0,depthWrite:!1,blending:X}),c=new K(u,l);return c.name="PillarsM16_VolumetricGasPuffs",c.renderOrder=2,c.frustumCulled=!1,{pts:c,geo:u,mat:l}}function we(n,a={}){const t=a.radius??70,h=a.diffusionSize??256,b=j(n,{size:h,seed:1618}),f=new Q(t,48,32),d=ne(),m=ce();let u=!1,l=!1,c=0,s=!1;const e=new O({glslVersion:se,vertexShader:ve,fragmentShader:pe,uniforms:{uCamLocal:{value:new U},uQuality:q,uRadius:{value:t},uTime:{value:0},uLens:{value:a.initialLens??0},uOpacity:{value:a.opacity??.96},uCoherence:{value:.72},uLemState:{value:.5},uWavelength:{value:0},uDiffTex:{value:b.texture},uMuseVol:{value:F||m},uHubbleOpt:{value:d},uJwstNircam:{value:d},uJwstMiri:{value:d},uChandraXray:{value:d},uVolReady:{value:0},uHasHubble:{value:0},uHasNircam:{value:0},uHasMiri:{value:0},uHasChandra:{value:0}},transparent:!0,depthWrite:!1,side:Z,blending:Y});ue(E.museVolume,g=>{s||(e.uniforms.uMuseVol.value=g,u=!0)}),_(E.hubbleOpt,g=>{s||(e.uniforms.uHubbleOpt.value=g,e.uniforms.uHasHubble.value=1,l=!0)},{isColor:!0,clamp:!0,renderer:n}),_(E.jwstNircam,g=>{s||(e.uniforms.uJwstNircam.value=g,e.uniforms.uHasNircam.value=1)},{isColor:!0,clamp:!0,renderer:n}),_(E.jwstMiri,g=>{s||(e.uniforms.uJwstMiri.value=g,e.uniforms.uHasMiri.value=1)},{isColor:!0,clamp:!0,renderer:n}),_(E.chandraXray,g=>{s||(e.uniforms.uChandraXray.value=g,e.uniforms.uHasChandra.value=1)},{isColor:!0,clamp:!0,renderer:n});const i=new $(f,e);i.name="PillarsM16_RealData3D",i.renderOrder=1,i.frustumCulled=!1;const o=new ee;o.name="Showstopper_PillarsM16_Real3D",o.add(i);const r=de(t);r.mat.uniforms.uOpacity.value=a.opacity??.96,o.add(r.pts);const v=be(t);v.mat.uniforms.uOpacity.value=a.opacity??.96,o.add(v.pts);const p=new ae,w=new U;let y=!0;return{object3D:o,get visible(){return y},set visible(g){y=!!g,o.visible=y},get ready(){return u&&e.uniforms.uHasHubble.value>.5&&e.uniforms.uHasNircam.value>.5&&e.uniforms.uHasMiri.value>.5&&e.uniforms.uHasChandra.value>.5},setLens(g){e.uniforms.uLens.value=Math.max(0,Math.min(1,g))},setOpacity(g){const C=Math.max(0,Math.min(1,g));e.uniforms.uOpacity.value=C,r.mat.uniforms.uOpacity.value=C,v.mat.uniforms.uOpacity.value=C},tick(g,C={}){if(!y)return;const T=Math.min(.05,Math.max(.001,g||.016));e.uniforms.uTime.value+=T,r.mat.uniforms.uTime.value=e.uniforms.uTime.value,v.mat.uniforms.uTime.value=e.uniforms.uTime.value,u&&l&&c<1&&(c=Math.min(1,c+T*3.5),e.uniforms.uVolReady.value=c);const x=C.coherence??.72,W=C.lemState??.5;e.uniforms.uCoherence.value=x,e.uniforms.uLemState.value=W;const M=J(x);b.step(1,M),e.uniforms.uDiffTex.value=b.texture,C.camera&&(o.updateWorldMatrix(!0,!1),p.copy(o.matrixWorld).invert(),w.copy(C.camera.position).applyMatrix4(p),e.uniforms.uCamLocal.value.copy(w))},dispose(){s=!0,f.dispose(),e.dispose(),r.geo.dispose(),r.mat.dispose(),v.geo.dispose(),v.mat.dispose(),b.dispose()}}}const ye=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,We=`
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
  ${le}

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  vec3 hash33(vec3 p) {
    return vec3(
      hash(p + vec3(1.1, 2.3, 3.7)),
      hash(p + vec3(4.9, 1.7, 2.1)),
      hash(p + vec3(2.7, 5.3, 1.3))
    );
  }

  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.08 + vec3(2.1, -1.7, 2.9);
      a *= 0.5;
    }
    return v;
  }

  float ridged(vec3 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) {
      float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
      v += a * n * n;
      p = p * 2.14 + vec3(1.8, 2.7, -2.1);
      a *= 0.48;
    }
    return v;
  }

  float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
    vec3 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - r;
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

  // Cellular Voronoi web ridge distance for Cosmic Web 3D dark-matter filaments!
  float cosmicWebFilament(vec3 p) {
    vec3 ip = floor(p), fp = fract(p);
    float d1 = 8.0, d2 = 8.0, d3 = 8.0;
    for (int z = -1; z <= 1; z++) {
      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          vec3 g = vec3(float(x), float(y), float(z));
          vec3 o = hash33(ip + g) * 0.78 + 0.11;
          float d = length(g + o - fp);
          if (d < d1) { d3 = d2; d2 = d1; d1 = d; }
          else if (d < d2) { d3 = d2; d2 = d; }
          else if (d < d3) { d3 = d; }
        }
      }
    }
    // Triple-cell intersection edges (d2 - d1 near 0 AND d3 - d1 near 0) form true 1D 3D-space filaments!
    float wall = exp(-pow((d2 - d1) / 0.12, 2.0));
    float fil = exp(-pow((d3 - d1) / 0.18, 2.0)) * wall;
    return fil;
  }

  // Dedicated Mode 1: Real-time Interactive Gravitational Lensing (Einstein Cross + Abell 2218 Arcs!)
  vec4 renderEinsteinCross(vec3 ro, vec3 rd) {
    // Project camera ray onto the lens plane passing through the origin perpendicular to view ray
    vec3 viewFwd = normalize(-ro);
    vec3 refUp = abs(viewFwd.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 right = normalize(cross(viewFwd, refUp));
    vec3 up = normalize(cross(right, viewFwd));

    float tPlane = -dot(ro, viewFwd) / max(0.001, dot(rd, viewFwd));
    if (tPlane < 0.0) return vec4(0.0);
    vec3 hitP = (ro + rd * tPlane) / uRadius;
    vec2 theta = vec2(dot(hitP, right), dot(hitP, up));
    float b = length(theta);
    if (b > 0.96) return vec4(0.0);

    // 1. Golden Foreground Barred-Spiral Lens Galaxy (ZW 2237+030) sitting at the center!
    vec2 gPos = rot2(0.45) * theta;
    float gRad = length(gPos * vec2(1.0, 1.65));
    float bulge = exp(-gRad * gRad * 46.0) * 2.2 + exp(-gRad * 6.8) * 1.15;
    float gBar = exp(-pow(gPos.y / 0.045, 2.0)) * exp(-pow(gPos.x / 0.22, 2.0)) * 0.85;
    vec3 col = mix(vec3(1.00, 0.78, 0.42), vec3(1.00, 0.96, 0.84), exp(-gRad * 9.0)) * (bulge + gBar);

    // 2. Real Quadrupole + Isothermal Gravitational Lens Equation:
    //    beta = theta - theta_E^2 * theta / (|theta|^2 + r_c^2) - gamma * (theta.x, -theta.y)
    //    Notice how orbiting the camera slightly shifts the effective source alignment (beta0),
    //    making the 4 Einstein Cross quasar diamonds & Abell 2218 arcs dynamically stretch & merge!
    float camAz = atan(ro.x, ro.z);
    float camEl = asin(clamp(ro.y / max(1.0, length(ro)), -1.0, 1.0));
    vec2 shear = vec2(0.195 * cos(0.32), 0.195 * sin(0.32));
    float thetaE = 0.28;
    vec2 defl = (thetaE * thetaE) * theta / (dot(theta, theta) + 0.0055);
    vec2 quad = vec2(shear.x * theta.x + shear.y * theta.y, shear.y * theta.x - shear.x * theta.y);
    vec2 beta = theta - defl - quad;

    // Distant Quasar Q2237+0305 (8 Billion ly) slightly offset by orbital parallax -> iconic 4-image Einstein Cross!
    vec2 srcQ = vec2(0.014 * sin(camAz * 1.5 + uTime * 0.18), 0.012 * sin(camEl * 2.0 + 0.35));
    float dQ = length(beta - srcQ);
    float qCore = exp(-dQ * dQ / (0.013 * 0.013));
    float qHalo = exp(-dQ * dQ / (0.040 * 0.040)) * 0.42;
    // Hubble 4-point diffraction spikes on each lensed quasar diamond!
    float qSpk = (exp(-abs(beta.x - srcQ.x) / 0.0065) * exp(-abs(beta.y - srcQ.y) / 0.072)
                + exp(-abs(beta.y - srcQ.y) / 0.0065) * exp(-abs(beta.x - srcQ.x) / 0.072)) * 0.85;
    col += mix(vec3(0.45, 0.84, 1.00), vec3(1.00, 0.99, 0.95), qCore) * (qCore * 4.6 + qHalo + qSpk) * smoothstep(0.08, 0.17, b);

    // 3. Sweeping Abell 2218 Concentric Sapphire & Gold Tangential Einstein Arcs!
    float thetaE2 = 0.54;
    vec2 beta2 = theta - (thetaE2 * thetaE2) * theta / (dot(theta, theta) + 0.012) - quad * 0.55;
    vec2 srcArc1 = vec2(0.11 * cos(camAz * 0.8 + 0.7), 0.09 * sin(camEl * 1.4 - 0.5));
    vec2 srcArc2 = vec2(-0.14 * sin(camAz * 0.6 + 1.2), -0.10 * cos(camEl * 1.1 + 0.3));
    float dA1 = length(beta2 - srcArc1);
    float dA2 = length(beta2 - srcArc2);
    float arcBlue = exp(-pow(dA1 / 0.036, 2.0)) * smoothstep(0.28, 0.44, b) * smoothstep(0.84, 0.62, b);
    float arcGold = exp(-pow(dA2 / 0.030, 2.0)) * smoothstep(0.32, 0.48, b) * smoothstep(0.86, 0.64, b);
    // Faint complete outer Einstein ring shimmer tracing the critical curve
    float critRing = exp(-pow((b - thetaE2) / 0.022, 2.0)) * (0.20 + 0.16 * sin(atan(theta.y, theta.x) * 6.0 - uTime * 0.8));

    col += vec3(0.26, 0.72, 1.00) * (arcBlue * 2.15 + critRing * 0.65);
    col += vec3(1.00, 0.72, 0.34) * arcGold * 1.85;

    if (uLens > 0.005) {
      float stand = 0.5 + 0.5 * sin(b * 34.0 - uTime * 1.2 + uLemState * 3.14159);
      col = mix(col, iptSpectrum(b * 1.2 + uCoherence * 0.3) * (max(col.r, max(col.g, col.b)) * (0.85 + 0.7 * stand) + 0.18 * smoothstep(0.85, 0.2, b)), uLens * 0.85);
    }

    vec3 outCol = col / (1.0 + col * 0.52);
    float alpha = clamp(max(outCol.r, max(outCol.g, outCol.b)) * 1.35, 0.0, 1.0) * smoothstep(0.95, 0.72, b) * uOpacity;
    return vec4(outCol, alpha);
  }

  vec4 sampleShowstopper(vec3 p, float diffVal, float t) {
    float r = length(p);
    if (r > 0.99) return vec4(0.0);
    vec3 emit = vec3(0.0);
    float absorb = 0.0;
    float sphereFade = smoothstep(0.98, 0.72, r);

    // ------------------------------------------------------------------
    // MODE 0: PILLARS OF CREATION (M16 · Eagle Nebula)
    // 3 towering vertical elephant-trunk dark dust pillars + UV rims + HH jets!
    // ------------------------------------------------------------------
    if (uMode == 0) {
      float turb = fbm(p * 3.8 + vec3(0.0, -t * 0.010, 0.0));
      float detail = ridged(p * 8.2 + fbm(p * 4.2) * 1.35);
      float crag = fbm(p * 11.5 + vec3(turb * 1.8));
      // Strong billowing molecular-cloud warp so pillars read as sculpted craggy Hubble/JWST elephant trunks!
      vec3 pw = p + vec3(
        0.135 * (turb - 0.5) + 0.055 * (crag - 0.5),
        0.075 * (detail - 0.5),
        0.135 * (turb - 0.5) - 0.050 * (crag - 0.5)
      );

      // Luminous Hubble SHO turquoise-cyan [O III] upper backdrop + warm golden-amber Hα cavern
      float bgGas = exp(-pow((p.y - 0.14) / 0.72, 2.0)) * exp(-pow(p.z / 0.65, 2.0)) * (0.48 + 0.82 * turb) * sphereFade;
      vec3 colTeal = vec3(0.12, 0.64, 0.82);
      vec3 colAmber = vec3(0.96, 0.58, 0.22);
      emit += mix(colAmber, colTeal, smoothstep(-0.28, 0.42, p.y)) * bgGas * 1.45;

      // Three iconic M16 Pillars + sculpted billowing crown heads (EGGs / dust globules!)
      float d1 = sdCapsule(pw, vec3(-0.42, -0.84, 0.04), vec3(-0.18, 0.52, 0.01), 0.155 - 0.045 * smoothstep(-0.6, 0.48, pw.y));
      float h1 = length(pw - vec3(-0.20, 0.50, 0.02)) - 0.125;
      float d2 = sdCapsule(pw, vec3(-0.02, -0.86, -0.02), vec3(0.12, 0.24, 0.00), 0.132 - 0.035 * smoothstep(-0.6, 0.25, pw.y));
      float h2 = length(pw - vec3(0.11, 0.25, 0.01)) - 0.105;
      float d3 = sdCapsule(pw, vec3(0.32, -0.86, 0.05), vec3(0.42, -0.06, 0.02), 0.118 - 0.028 * smoothstep(-0.6, 0.0, pw.y));
      float h3 = length(pw - vec3(0.41, -0.05, 0.02)) - 0.090;
      float dBase = pw.y + 0.64 - 0.14 * turb;
      float dPillar = min(min(min(d1, h1), min(d2, h2)), min(min(d3, h3), dBase));
      // Carve ragged cloud wisps & evaporative clefts right into the surface SDF!
      dPillar += (crag - 0.52) * 0.075 - (detail - 0.5) * 0.045;

      // Dense cold molecular dust interior (dark sculpted Beer–Lambert silhouette in Optical -> melts translucent in JWST IR!)
      float inDust = smoothstep(0.03, -0.035, dPillar) * smoothstep(0.95, 0.68, r);
      // Blazing sunlit UV photoevaporation ionization rim hugging the crests & sunlit upper flanks!
      float rim = exp(-pow(dPillar / 0.032, 2.0)) * smoothstep(-0.55, 0.36, p.y) * (0.75 + 1.15 * detail) * sphereFade;
      // Subtle translucent edge scatter only along outer dust skin (keeps inner pillar hearts rich dark umber!)
      float dustSkin = smoothstep(0.04, -0.005, dPillar) * smoothstep(-0.045, 0.01, dPillar) * (0.45 + 0.65 * turb);

      // Iconic JWST crimson-ruby newborn Herbig-Haro protostellar jets erupting from pillar crests!
      float hh1 = exp(-pow(length(p - vec3(-0.18, 0.55, 0.03)) / 0.052, 2.0));
      float hh2 = exp(-pow(length(p - vec3(0.12, 0.28, 0.01)) / 0.046, 2.0));
      float hh3 = exp(-pow(length(p - vec3(0.42, -0.03, 0.03)) / 0.044, 2.0));
      float hhJets = (hh1 + hh2 + hh3) * (0.95 + 0.65 * detail);

      emit += mix(vec3(0.24, 0.86, 1.00), vec3(1.00, 0.88, 0.52), smoothstep(0.15, 0.65, detail)) * rim * 3.15;
      emit += vec3(0.58, 0.32, 0.14) * dustSkin * 0.85;
      emit += vec3(1.00, 0.18, 0.24) * hhJets * 5.2;
      absorb = inDust * (24.0 + 14.0 * turb);
    }

    // ------------------------------------------------------------------
    // MODE 2: SUPERNOVA 1987A (Triple Pearl-Necklace Rings · LMC)
    // Tilted equatorial shock ring with 28 blazing diamond pearls + twin outer polar rings!
    // ------------------------------------------------------------------
    else if (uMode == 2) {
      vec3 g = p;
      g.xy = rot2(0.24) * g.xy;
      // Classic 43-degree tilt of SN 1987A's equatorial ring
      float ct = 0.74, st = 0.67;
      vec3 d = vec3(g.x, g.y * ct - g.z * st, g.y * st + g.z * ct);
      float rad = length(d.xz);
      float ang = atan(d.z, d.x);
      float turb = fbm(d * 6.5 - vec3(0.0, t * 0.06, 0.0));

      // 1. Bright Inner Equatorial Ring (r = 0.44) studded with 28 blazing diamond shock pearls!
      float eqRingDist = length(vec2(rad - 0.44, d.y * 1.45));
      float eqRing = exp(-pow(eqRingDist / 0.056, 2.0));
      float pearlWave = pow(0.5 + 0.5 * cos(ang * 28.0 + 0.35 * sin(ang * 5.0)), 3.6);
      float pearlPulse = 0.78 + 0.22 * sin(uTime * 2.2 + ang * 7.0);
      float pearls = exp(-pow(eqRingDist / 0.044, 2.0)) * pearlWave * pearlPulse;

      // 2. Twin Luminous Outer Polar Hourglass Rings (iconic Hubble figure-8 rose loops!)
      float rOutN = length(vec2(length(d.xz - vec2(0.06, 0.02)) - 0.70, (d.y - 0.42) * 1.35));
      float rOutS = length(vec2(length(d.xz + vec2(0.06, 0.02)) - 0.70, (d.y + 0.42) * 1.35));
      float outerRings = (exp(-pow(rOutN / 0.056, 2.0)) + exp(-pow(rOutS / 0.056, 2.0))) * (0.68 + 0.65 * turb) * sphereFade;

      // 3. Inner Expanding Debris "Keyhole" & JWST Hidden Neutron-Star Glow
      float debris = exp(-pow(length(d * vec3(1.42, 0.78, 1.30)) / 0.24, 2.0)) * (0.62 + 0.85 * turb);
      float nsCore = exp(-dot(d, d) * 95.0) * 3.8;

      float xWLocal = clamp(uWavelength - 1.0, 0.0, 1.0);
      emit += vec3(1.00, 0.50, 0.24) * eqRing * 4.8 * (1.0 - 0.65 * xWLocal);
      emit += vec3(1.00, 0.96, 0.84) * pearls * 15.5 * (1.0 - 0.55 * xWLocal);
      emit += vec3(0.98, 0.36, 0.54) * outerRings * 3.8 * (1.0 - 0.75 * xWLocal);
      emit += mix(vec3(0.30, 0.76, 1.00), vec3(1.00, 0.72, 0.56), turb) * debris * 3.2;
      emit += vec3(0.82, 0.96, 1.00) * nsCore;
      // In Chandra X-Ray (+2), the entire equatorial shock ring blazes in electric cyan-violet X-ray fire!
      emit += vec3(0.24, 0.76, 1.00) * (eqRing * 7.2 + pearls * 14.0 + nsCore * 2.5) * xWLocal;
      absorb = 0.0;
    }

    // ------------------------------------------------------------------
    // MODE 3: OMEGA CENTAURI (NGC 5139 · Globular Cluster Substrate)
    // Soft golden Plummer unresolved core light backing 32,000 resolved GPU stars!
    // ------------------------------------------------------------------
    else if (uMode == 3) {
      float plummer = pow(1.0 + (r / 0.28) * (r / 0.28), -2.4) * smoothstep(0.96, 0.42, r);
      vec3 col = mix(vec3(1.00, 0.80, 0.50), vec3(1.00, 0.96, 0.86), exp(-r * 4.5));
      emit += col * plummer * 2.85;
      absorb = 0.0;
    }

    // ------------------------------------------------------------------
    // MODE 4: KILONOVA NEUTRON STAR MERGER (GW170817 / GRB 170817A)
    // Spiraling neutron stars, golden-violet tidal tails, off-axis GRB jet & r-process shell!
    // ------------------------------------------------------------------
    else if (uMode == 4) {
      vec3 g = p;
      g.xy = rot2(-0.34) * g.xy;
      float rad = length(g.xz);
      float ang = atan(g.z, g.x);
      float turb = fbm(g * 5.2 - vec3(0.0, t * 0.25, 0.0));
      float rays = ridged(g * 8.0 - vec3(t * 0.4, 0.0, 0.0));

      // 1. Expanding r-process Gold-Forge Kilonova Shell:
      //    Lanthanide-poor hot blue polar wind + gold-forging crimson-amber equatorial ejecta!
      float polarMask = pow(abs(g.y) / max(r, 0.001), 1.4);
      float shellR = 0.34 + 0.04 * sin(t * 0.8);
      float shell = exp(-pow((r - shellR) / 0.14, 2.0)) * (0.65 + 0.75 * turb) * sphereFade;
      vec3 kilonovaCol = mix(vec3(1.00, 0.32, 0.14), vec3(0.32, 0.74, 1.00), polarMask);
      kilonovaCol = mix(kilonovaCol, vec3(1.00, 0.80, 0.32), (1.0 - polarMask) * 0.42 * turb);

      // 2. Twin Spiraling Tidal Ejecta Tails flung out by the inspiraling neutron stars!
      float spPhase = ang * 2.0 - rad * 9.5 + t * 2.2;
      float tidalArms = pow(0.5 + 0.5 * cos(spPhase), 3.0) * exp(-pow(g.y / 0.075, 2.0))
                      * smoothstep(0.06, 0.18, rad) * smoothstep(0.86, 0.42, rad) * (0.55 + 0.9 * rays);

      // 3. Blazing Relativistic Off-Axis Gamma-Ray / X-Ray Jet (GRB 170817A) along +/- Y axis!
      float jDist = length(g.xz);
      float jW = 0.018 + 0.095 * abs(g.y);
      float jet = exp(-pow(jDist / jW, 2.0)) * smoothstep(0.04, 0.12, abs(g.y))
                * smoothstep(0.95, 0.58, abs(g.y)) * (0.65 + 0.95 * rays);

      // 4. Twin Merging Neutron-Star Hearts orbiting tightly inside the core
      float orb = t * 4.8;
      vec3 ns1 = vec3(0.055 * cos(orb), 0.0, 0.055 * sin(orb));
      vec3 ns2 = -ns1;
      float cores = (exp(-dot(g - ns1, g - ns1) * 420.0) + exp(-dot(g - ns2, g - ns2) * 420.0)) * 6.5;

      emit += kilonovaCol * shell * 2.8;
      emit += vec3(1.00, 0.66, 0.24) * tidalArms * 2.9;
      emit += mix(vec3(0.58, 0.36, 1.00), vec3(0.88, 0.97, 1.00), exp(-pow(jDist / (jW * 0.45), 2.0))) * jet * 5.2;
      emit += vec3(0.86, 0.96, 1.00) * cores;
      absorb = 0.0;
    }

    // ------------------------------------------------------------------
    // MODE 5: THE COSMIC WEB & LANIAKEA SUPERCLUSTER
    // Luminous 3D cellular dark-matter filaments converging on the Great Attractor!
    // ------------------------------------------------------------------
    else {
      float filA = cosmicWebFilament(p * 3.4 + vec3(0.4, -0.2, 0.3));
      float filB = cosmicWebFilament(p * 6.2 - vec3(1.1, 0.7, -0.5)) * 0.55;
      float web = (filA + filB) * sphereFade;
      // Luminous Great Attractor Supercluster Nexus near the center!
      float attractor = exp(-r * r * 14.0) * 1.9 + exp(-r * 3.6) * 0.55;
      vec3 colFil = mix(vec3(0.24, 0.46, 1.00), vec3(0.76, 0.54, 1.00), filA);
      vec3 colNexus = vec3(1.00, 0.80, 0.46);
      emit += mix(colFil, colNexus, clamp(attractor * 0.55, 0.0, 1.0)) * web * 2.6;
      emit += colNexus * attractor * 0.95;
      absorb = 0.0;
    }

    // True 6-Band Multi-Wavelength Radiative Physics (ALMA Radio / JWST MIRI / JWST NIRCam / Hubble Optical / UV / Chandra X-Ray)!
    float hotMask = clamp(max(emit.r, max(emit.g, emit.b)) * 0.25, 0.0, 1.0);
    vec4 specSample = applySixBandNebulaPhysics(vec4(emit, absorb), uWavelength, hotMask);
    emit = specSample.rgb;
    absorb = specSample.a;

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

    // Mode 1 (Einstein Cross) uses exact real-time gravitational ray-deflection!
    if (uMode == 1) {
      vec4 lensCol = renderEinsteinCross(ro, rd);
      if (lensCol.a < 0.004) discard;
      gl_FragColor = lensCol;
      return;
    }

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
        vec4 s = sampleShowstopper(p, diffVal, uTime);
        float sigmaT = s.a + 0.15 * max(s.r, max(s.g, s.b));
        acc += trans * s.rgb * ds * 1.18;
        trans *= exp(-sigmaT * ds * 1.45);
        if (trans < 0.015) break;
      }
      t += dt;
    }

    vec3 col = acc / (1.0 + acc * 0.62);
    float alpha = clamp((1.0 - trans) + max(col.r, max(col.g, col.b)) * 0.94, 0.0, 1.0) * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Ce=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aKind;
  attribute float aPhase;

  uniform float uTime;
  uniform float uDpr;
  uniform float uOpacity;
  uniform float uWavelength;

  varying vec3 vColor;
  varying float vKind;
  varying float vTwinkle;
  varying float vOpacity;

  void main() {
    vColor = aColor;
    vKind = aKind;
    vOpacity = uOpacity;

    // Physical 6-band stellar visibility:
    // - Regular optical stars dim sharply in JWST MIRI (-1.35) & ALMA Radio (-2.0)!
    // - Embedded dusty protostars (0.45 < aKind < 0.72) blaze ruby-gold in JWST NIRCam (-0.70)!
    // - Young magnetic coronae (OB & flaring protostars) blaze sapphire-violet in Chandra X-Ray (+2.0)!
    float radioW = clamp((-uWavelength - 1.35) / 0.65, 0.0, 1.0);
    float miriW = exp(-pow((uWavelength + 1.35) / 0.42, 2.0));
    float nircamW = exp(-pow((uWavelength + 0.70) / 0.42, 2.0));
    float optW = exp(-pow(uWavelength / 0.46, 2.0));
    float uvW = exp(-pow((uWavelength - 1.00) / 0.52, 2.0));
    float xrayW = clamp((uWavelength - 1.15) / 0.85, 0.0, 1.0);
    float wSum = max(1e-4, radioW + miriW + nircamW + optW + uvW + xrayW);
    radioW /= wSum; miriW /= wSum; nircamW /= wSum; optW /= wSum; uvW /= wSum; xrayW /= wSum;

    float visGain = 1.0;
    if (aKind > 0.45 && aKind < 0.72) {
      // Hidden embedded protostars inside dust pillars: invisible in Optical/UV, blazing in NIRCam!
      float xFlare = aPhase > 0.52 ? 1.85 : 0.08;
      visGain = 0.05 * optW + 0.03 * uvW + 2.85 * nircamW + 0.72 * miriW + 0.08 * radioW + xFlare * xrayW;
      vColor = mix(aColor, vec3(1.0, 0.36, 0.24), nircamW * 0.65);
      vColor = mix(vColor, vec3(0.32, 0.78, 1.0), xrayW * 0.90);
    } else {
      // Cluster & background photospheres: dim dramatically in MIRI/Radio, ignite as X-ray coronae in Chandra!
      float xCorona = (aKind > 0.72 || aPhase > 0.42) ? 1.75 : 0.10;
      visGain = 1.0 * optW + 1.12 * nircamW + 1.25 * uvW + 0.14 * miriW + 0.04 * radioW + xCorona * xrayW;
      vColor = mix(aColor, vec3(0.68, 0.84, 1.0), uvW * 0.55);
      vColor = mix(vColor, vec3(0.36, 0.76, 1.0), xrayW * 0.88);
    }

    vTwinkle = (0.88 + 0.12 * sin(uTime * 1.8 + aPhase * 6.28318)) * visGain;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(16.0, -mvPos.z);
    gl_PointSize = clamp(aSize * (172.0 / dist) * uDpr * sqrt(max(0.04, visGain)), 1.0, 16.0);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`,Me=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  varying vec3 vColor;
  varying float vKind;
  varying float vTwinkle;
  varying float vOpacity;

  void main() {
    #include <logdepthbuf_fragment>
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;

    float core = exp(-r2 * 34.0);
    float halo = exp(-r2 * 8.5) * 0.36;
    float spikes = 0.0;
    if (vKind > 0.78) {
      float sx = exp(-abs(uv.y) * 20.0) * exp(-abs(uv.x) * 3.0);
      float sy = exp(-abs(uv.x) * 20.0) * exp(-abs(uv.y) * 3.0);
      spikes = (sx + sy) * 0.58;
    }
    float gain = vKind > 0.78 ? 0.85 : 0.48;
    float intensity = (core * 1.2 + halo + spikes) * gain * vTwinkle;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(core * 0.5, 0.0, 0.6));
    float alpha = clamp(intensity, 0.0, 0.95) * vOpacity;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col * intensity, alpha);
  }
`;function Se(n){let a=n>>>0;return function(){a=a+1831565813>>>0;let t=Math.imul(a^a>>>15,1|a);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Re(n,a){if(n!==0&&n!==3&&n!==5)return null;const t=Se(8701+n*997),h=[],b=[],f=[],d=[],m=[],u=(e,i,o,r,v,p,w,y)=>{e*e+i*i+o*o>.96*.96||(h.push(e*a,i*a,o*a),b.push(r,v,p),f.push(w),d.push(y),m.push(t()))};if(n===0){for(let i=0;i<2400;i++){const o=(t()*2-1)*.92,r=(t()*2-1)*.92,v=(t()*2-1)*.65,p=t()<.42,w=t()<.03,[y,g,C]=p?[.68,.88,1]:[1,.88,.68];u(o,r,v,y,g,C,w?3.4+t()*2.8:1+t()*1.6,w?1:0)}const e=[[-.36,-.82,-.18,.54],[0,-.84,.1,.24],[.34,-.84,.4,-.06]];for(let i=0;i<700;i++){const o=e[i%3],r=t(),v=o[0]+(o[2]-o[0])*r+(t()-.5)*.14,p=o[1]+(o[3]-o[1])*r+(t()-.5)*.08,w=(t()-.5)*.12;u(v,p,w,1,.48+t()*.35,.24,1.8+t()*2.4,.6)}}else if(n===3)for(let i=0;i<32e3;i++){const o=.02+t()*.955,r=Math.min(.94,.28/Math.sqrt(Math.pow(o,-2/3)-1)),v=t()*Math.PI*2,p=Math.acos(2*t()-1),w=r*Math.sin(p)*Math.cos(v),y=r*Math.cos(p)*.9,g=r*Math.sin(p)*Math.sin(v),C=t();let T,x,W,M,R=0;C<.07?(T=.52,x=.8,W=1,M=2+Math.pow(t(),2.2)*3,M>4&&(R=1)):C<.24?(T=1,x=.58+t()*.18,W=.28+t()*.12,M=1.7+Math.pow(t(),2.4)*3.2,M>4.2&&(R=1)):(T=1,x=.88+t()*.1,W=.68+t()*.22,M=.95+Math.pow(t(),4.2)*2.2),u(w,y,g,T,x,W,M,R)}else if(n===5){const e=[];e.push([0,0,0]);for(let o=0;o<22;o++){const r=.22+t()*.64,v=t()*Math.PI*2,p=Math.acos(2*t()-1);e.push([r*Math.sin(p)*Math.cos(v),r*Math.cos(p),r*Math.sin(p)*Math.sin(v)])}const i=[];for(let o=0;o<e.length;o++)for(let r=o+1;r<e.length;r++)Math.hypot(e[o][0]-e[r][0],e[o][1]-e[r][1],e[o][2]-e[r][2])<.56&&i.push([e[o],e[r]]);for(let o=0;o<26e3;o++){let r,v,p,w=!1;if(o<4200){const x=e[o<1400?0:o%e.length],W=Math.pow(t(),1.8)*(o<1400?.18:.11),M=t()*Math.PI*2,R=Math.acos(2*t()-1);r=x[0]+W*Math.sin(R)*Math.cos(M),v=x[1]+W*Math.cos(R),p=x[2]+W*Math.sin(R)*Math.sin(M),w=!0}else{const x=i[o%i.length],W=t(),M=Math.sin(W*Math.PI)*.06,R=.022+.032*Math.sin(W*Math.PI);r=x[0][0]+(x[1][0]-x[0][0])*W+(t()-.5)*R*2+M*(x[0][1]-x[1][1]),v=x[0][1]+(x[1][1]-x[0][1])*W+(t()-.5)*R*2+M*(x[0][2]-x[1][2]),p=x[0][2]+(x[1][2]-x[0][2])*W+(t()-.5)*R*2}const[y,g,C]=w?[1,.84,.52]:t()<.58?[.56,.78,1]:[.84,.68,1],T=w&&t()<.04;u(r,v,p,y,g,C,T?3.2+t()*2.4:.95+Math.pow(t(),3.8)*2.1,T?1:0)}}const l=new B;l.setAttribute("position",new S(h,3)),l.setAttribute("aColor",new S(b,3)),l.setAttribute("aSize",new S(f,1)),l.setAttribute("aKind",new S(d,1)),l.setAttribute("aPhase",new S(m,1));const c=new O({vertexShader:Ce,fragmentShader:Me,uniforms:{uTime:{value:0},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)},uOpacity:{value:.96},uWavelength:{value:0}},transparent:!0,depthWrite:!1,blending:X}),s=new K(l,c);return s.renderOrder=2,s.frustumCulled=!1,{pts:s,geo:l,mat:c}}function Oe(n,a={}){const t=a.radius??70,h=a.mode??0;if(h===0)return we(n,a);const b=a.diffusionSize??256,f=j(n,{size:b,seed:1618+h*71}),d=new Q(t,48,32),m=new O({vertexShader:ye,fragmentShader:We,uniforms:{uCamLocal:{value:new U},uQuality:q,uRadius:{value:t},uTime:{value:0},uLens:{value:a.initialLens??0},uOpacity:{value:a.opacity??.96},uCoherence:{value:.72},uLemState:{value:.5},uWavelength:{value:0},uMode:{value:h},uDiffTex:{value:f.texture}},transparent:!0,depthWrite:!1,side:Z,blending:Y}),u=new $(d,m);u.renderOrder=1,u.frustumCulled=!1;const l=new ee;l.name="Showstopper_Mode"+h,l.add(u);const c=Re(h,t);c&&(c.mat.uniforms.uOpacity.value=a.opacity??.96,l.add(c.pts));const s=new ae,e=new U;let i=!0;return{object3D:l,get visible(){return i},set visible(o){i=!!o,l.visible=i},setLens(o){m.uniforms.uLens.value=Math.max(0,Math.min(1,o))},setOpacity(o){const r=Math.max(0,Math.min(1,o));m.uniforms.uOpacity.value=r,c&&(c.mat.uniforms.uOpacity.value=r)},tick(o,r={}){if(!i)return;const v=Math.min(.05,Math.max(.001,o||.016));m.uniforms.uTime.value+=v,c&&(c.mat.uniforms.uTime.value=m.uniforms.uTime.value);const p=r.coherence??.72,w=r.lemState??.5;m.uniforms.uCoherence.value=p,m.uniforms.uLemState.value=w;const y=J(p);f.step(1,y),m.uniforms.uDiffTex.value=f.texture,r.camera&&(l.updateWorldMatrix(!0,!1),s.copy(l.matrixWorld).invert(),e.copy(r.camera.position).applyMatrix4(s),m.uniforms.uCamLocal.value.copy(e))},dispose(){d.dispose(),m.dispose(),c&&(c.geo.dispose(),c.mat.dispose()),f.dispose()}}}export{Oe as createShowstopperScene};
