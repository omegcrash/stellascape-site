import{S as b}from"./volumetricQuality-shLf-tXR.js";import{c as S,a as W}from"./gpuDiffusion-BOOnqkdW.js";import{M as D,e as L,c as A,N as k,R as y,V as z,G as T,r as C}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const M=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,P=`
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
  uniform sampler2D uDiffTex;

  varying vec3 vLocalPos;

  vec3 iptSpectrum(float t) {
    vec3 a = vec3(0.34, 0.28, 0.42);
    vec3 b = vec3(0.46, 0.44, 0.44);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.04, 0.34, 0.68);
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

    float jitter = fract(sin(dot(floor(gl_FragCoord.xy), vec2(127.1, 311.7))) * 43758.5453);
    float t = tStart + dt * (0.5 + (jitter - 0.5) * uQuality.y);

    float w = clamp(uWavelength, -2.0, 2.0);
    float rRaw = clamp((-w - 1.35) / 0.65, 0.0, 1.0);
    float mRaw = exp(-pow((w + 1.35) / 0.42, 2.0));
    float nRaw = exp(-pow((w + 0.70) / 0.42, 2.0));
    float oRaw = exp(-pow(w / 0.46, 2.0));
    float uRaw = exp(-pow((w - 1.00) / 0.52, 2.0));
    float xRaw = clamp((w - 1.15) / 0.85, 0.0, 1.0);
    float wSum = max(1e-4, rRaw + mRaw + nRaw + oRaw + uRaw + xRaw);
    float radioW = rRaw / wSum, miriW = mRaw / wSum, nircamW = nRaw / wSum, optW = oRaw / wSum, uvW = uRaw / wSum, xrayW = xRaw / wSum;

    // HL Tauri disk lies in the system's orbital XZ plane (y = spin/jet axis!)
    vec3 accum = vec3(0.0);
    float trans = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (i >= activeSteps) break;
      vec3 p = (ro + rd * t) / uRadius;
      float r = length(p);

      if (r < 0.99) {
        float rho = length(p.xz);
        float z = p.y;
        float az = atan(p.z, p.x);

        // Differential Keplerian rotation (omega ~ r^(-3/2)) shears dust rings cleanly!
        float kepAz = az - uTime * 0.28 / pow(max(rho, 0.14), 1.15);
        vec2 uv = vec2(fract(kepAz / (2.0 * PI) + 0.5), clamp(rho * 1.05, 0.02, 0.98));
        vec4 diff = texture2D(uDiffTex, uv);
        float diffV = smoothstep(0.05, 0.48, diff.g);
        float diffRidge = smoothstep(0.06, 0.45, diff.b);

        // -----------------------------------------------------------------
        // 1. EXACT ALMA HL TAURI MILLIMETER DUST DISK + 4 LINDBLAD GAPS
        //    Normalized to 110 AU outer disk -> gaps at 0.12, 0.294, 0.584, 0.670
        // -----------------------------------------------------------------
        float scaleH = 0.014 + pow(rho, 1.25) * 0.058; // flared hydrostatic disk height H/R ~ R^1.25
        float vertProf = exp(-pow(z / scaleH, 2.0));
        float radProf = smoothstep(0.05, 0.10, rho) * (1.0 - smoothstep(0.76, 0.92, rho)) * (1.25 / (0.22 + rho * 1.45));

        // 4 razor-sharp planet-carving dark Lindblad resonance gaps (ALMA Partnership 2015!)
        float g1 = 1.0 - 0.88 * exp(-pow((rho - 0.19) / 0.022, 2.0));
        float g2 = 1.0 - 0.92 * exp(-pow((rho - 0.34) / 0.028, 2.0));
        float g3 = 1.0 - 0.90 * exp(-pow((rho - 0.56) / 0.026, 2.0));
        float g4 = 1.0 - 0.86 * exp(-pow((rho - 0.67) / 0.024, 2.0));
        float almaRings = g1 * g2 * g3 * g4;

        float spiralShear = 0.72 + 0.38 * cos(kepAz * 2.0 + rho * 18.0) * (0.5 + 0.5 * diffV);
        float diskDens = vertProf * radProf * almaRings * spiralShear * (0.78 + 0.45 * diffV);

        // -----------------------------------------------------------------
        // 2. BLANDFORD-PAYNE MAGNETOCENTRIFUGAL FUNNEL (> 30 deg launch angle)
        // -----------------------------------------------------------------
        float azAbs = abs(z);
        float funnelR = 0.045 + pow(azAbs, 0.75) * 0.36;
        float funnel = exp(-pow((rho - funnelR) / (0.026 + azAbs * 0.03), 2.0))
                     * smoothstep(0.04, 0.14, azAbs) * (1.0 - smoothstep(0.45, 0.82, azAbs))
                     * (0.45 + 0.75 * pow(0.5 + 0.5 * cos(az * 6.0 - azAbs * 14.0 + uTime * 1.8), 4.0)) * 0.72;

        // -----------------------------------------------------------------
        // 3. JWST HH 211 SUPERSONIC BIPOLAR JET + PAIRED BOW-SHOCK BULLETS
        // -----------------------------------------------------------------
        float jetR = 0.015 + azAbs * 0.042;
        float jetSpine = exp(-pow(rho / jetR, 2.0)) * smoothstep(0.05, 0.12, azAbs) * (1.0 - smoothstep(0.84, 0.97, azAbs));
        // Paired supersonic jet bullets marching outward along +/- y with bow-shock wings!
        float knotCoord = azAbs * 6.5 - uTime * 0.75;
        float knotFrac = fract(knotCoord) - 0.5;
        // Parabolic bow-shock wing behind each bullet!
        float bowWing = exp(-pow((knotFrac + rho * rho * 3.8) / 0.14, 2.0))
                      * exp(-pow(rho / (0.045 + azAbs * 0.11), 2.0))
                      * smoothstep(0.16, 0.28, azAbs) * (1.0 - smoothstep(0.82, 0.96, azAbs));
        float jetDens = (jetSpine * 1.65 + bowWing * 2.15) * (0.8 + 0.4 * diffRidge);

        // 4. IPT 5-fold Keplerian Resonance Lattice when uLens -> 1
        float iptAz = exp(-pow(abs(fract(az * 5.0 / (2.0 * PI) + 0.5) - 0.5) * 2.0 / 0.09, 2.0));
        float iptGrid = (diskDens * 0.9 + funnel * 1.1) * iptAz * uLens;

        // HL Tauri + HH 211 true multi-wavelength showcase:
        // ALMA Radio (-2.0): razor-sharp concentric millimeter dust rings & planet gaps BLAZE, jet fades!
        // JWST MIRI (-1.35): warm inner silicate & water disk glows | JWST NIRCam (-0.70): HH 211 bipolar jet BLAZES!
        // UV (+1.0): polar outflow funnel | Chandra X-Ray (+2.0): newborn protostar coronal flare ONLY!
        float innerWarm = exp(-rho * 3.2);
        float diskG   = 1.85 * optW + 0.95 * nircamW + (0.65 + 1.85 * innerWarm) * miriW + 3.20 * radioW + 0.25 * uvW + 0.04 * xrayW;
        float funnelG = 1.00 * optW + 1.35 * nircamW + 0.65 * miriW + 0.12 * radioW + 2.30 * uvW + 0.35 * xrayW;
        float jetG    = 1.00 * optW + 2.35 * nircamW + 1.15 * miriW + 0.16 * radioW + 1.25 * uvW + 0.35 * xrayW;
        float xFlare  = exp(-r * r * 72.0) * (1.2 * uvW + 5.2 * xrayW);

        float totalDens = (diskDens * diskG + funnel * funnelG + jetDens * jetG + xFlare + iptGrid * 1.35) * (0.74 + 0.30 * uCoherence);

        if (totalDens > 0.008) {
          float rNorm = clamp(rho / 0.85, 0.0, 1.0);
          vec3 cDisk = mix(vec3(1.0, 0.94, 0.68), vec3(1.0, 0.52, 0.14), smoothstep(0.06, 0.55, rNorm));
          cDisk = mix(cDisk, vec3(0.72, 0.18, 0.08), smoothstep(0.55, 1.0, rNorm));
          cDisk = mix(cDisk, mix(vec3(1.00, 0.96, 0.72), vec3(0.95, 0.36, 0.08), rNorm), radioW * 0.65);
          cDisk = mix(cDisk, mix(vec3(0.50, 0.78, 0.96), vec3(1.00, 0.52, 0.20), innerWarm), miriW * 0.65);
          vec3 cFunnel = mix(vec3(0.32, 0.76, 1.0), vec3(0.42, 0.62, 1.45), uvW * 0.85);
          vec3 cJet = mix(vec3(0.38, 0.88, 1.0), vec3(1.0, 0.28, 0.44), clamp(bowWing * 0.95, 0.0, 1.0));
          vec3 cFlare = vec3(0.55, 0.88, 1.65);

          float empW = diskDens * diskG + funnel * funnelG + jetDens * jetG + xFlare;
          vec3 empCol = (cDisk * diskDens * diskG + cFunnel * funnel * funnelG + cJet * jetDens * jetG + cFlare * xFlare)
                      / max(0.01, empW);
          vec3 iptCol = iptSpectrum(fract(rNorm * 1.05 + diffV * 0.34 + uLemState * 0.26)) * 1.35
                      + vec3(0.86, 0.96, 1.0) * (iptGrid * 0.55 + bowWing * 0.45);
          vec3 col = mix(empCol, iptCol, uLens);

          float stepDens = totalDens * (dt / uRadius) * 2.25;
          accum += trans * col * stepDens * 1.16;
          trans *= exp(-stepDens * mix(0.76, 0.34, uLens));
          if (trans < 0.04) break;
        }
      }
      t += dt;
    }

    float alpha = clamp((1.0 - trans) * uOpacity, 0.0, 0.95);
    if (alpha < 0.005) discard;
    vec3 mapped = accum / (vec3(1.0) + accum * 0.68);
    gl_FragColor = vec4(pow(clamp(mapped, 0.0, 1.0), vec3(2.2)) * 1.18, alpha);
  }
`;function I(d,v={}){const{radius:n=70,initialLens:h=.25,opacity:w=.95,diffusionSize:x=256}=v,r=S(d,{size:x,symmetryOrder:5,seed:20.15}),e={uCamLocal:{value:new z(0,0,120)},uQuality:b,uRadius:{value:n},uTime:{value:0},uLens:{value:h},uOpacity:{value:w},uCoherence:{value:1},uLemState:{value:.5},uWavelength:{value:0},uDiffTex:{value:r.texture}},o=new D(new L(n,48,32),new A({uniforms:e,vertexShader:M,fragmentShader:P,transparent:!0,depthWrite:!1,side:y,blending:k}));o.frustumCulled=!1,o.renderOrder=3;const a=new T;a.name="hltau-protodisk-hh211",a.add(o);const c=new C;let l=0,s=!1,u=0;return{object3D:a,uniforms:e,get visible(){return a.visible},set visible(t){a.visible=!!t},setLens(t){e.uLens.value=Math.max(0,Math.min(1,Number(t)))},setOpacity(t){e.uOpacity.value=Math.max(.05,Math.min(1.5,Number(t)))},tick(t,g={}){const{lemState:f=.5,coherence:p=1,camera:m=null,stepDiffusion:R=!0}=g;if(l+=Math.min(t,.05),u++,!s||R&&u%2===0){const i=W({solid:"icosahedron",lemState:f,coherence:p,dustPulse:.42+.25*Math.sin(l*.7),anisotropy:.52+e.uLens.value*.24});r.step({iterations:s?2:34,Du:i.Du,Dv:i.Dv,feed:i.feed,kill:i.kill,symmetryOrder:5,anisotropy:i.anisotropy,pulse:.42,time:l}),s=!0}e.uDiffTex.value=r.texture,e.uTime.value=l,e.uCoherence.value=p,e.uLemState.value=f,m&&(a.updateMatrixWorld(),c.copy(a.matrixWorld).invert(),e.uCamLocal.value.copy(m.position).applyMatrix4(c))},dispose(){r.dispose(),o.geometry.dispose(),o.material.dispose()}}}export{I as createProtoDiskNebula};
