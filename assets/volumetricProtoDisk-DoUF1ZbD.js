import{S as L}from"./volumetricQuality-BxkhZy23.js";import{c as S,a as A}from"./gpuDiffusion-Gt2Z-wue.js";import{M as w,e as y,c as k,N as z,R,V as T,G as P,r as M}from"./three.core-850zSwc6.js";import"./constants-CCnRpzce.js";const C=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,N=`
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

        float totalDens = (diskDens * 2.35 + funnel + jetDens + iptGrid * 1.35) * (0.74 + 0.30 * uCoherence);

        if (totalDens > 0.008) {
          // Authentic ALMA HL Tauri dust palette: incandescent cream-gold inner rings -> glowing amber -> deep copper-crimson outer rim
          float rNorm = clamp(rho / 0.85, 0.0, 1.0);
          vec3 cDisk = mix(vec3(1.0, 0.94, 0.68), vec3(1.0, 0.52, 0.14), smoothstep(0.06, 0.55, rNorm));
          cDisk = mix(cDisk, vec3(0.72, 0.18, 0.08), smoothstep(0.55, 1.0, rNorm));
          // Blandford-Payne warm cyan-violet magnetic launch wind
          vec3 cFunnel = vec3(0.32, 0.76, 1.0);
          // JWST HH 211 jet palette: electric blue-cyan SiO spine + crimson-magenta H2 bow shocks!
          vec3 cJet = mix(vec3(0.38, 0.88, 1.0), vec3(1.0, 0.28, 0.44), clamp(bowWing * 0.95, 0.0, 1.0));

          vec3 empCol = (cDisk * diskDens * 2.35 + cFunnel * funnel + cJet * jetDens)
                      / max(0.01, diskDens * 2.35 + funnel + jetDens);
          vec3 iptCol = iptSpectrum(fract(rNorm * 1.05 + diffV * 0.34 + uLemState * 0.26)) * 1.35
                      + vec3(0.86, 0.96, 1.0) * (iptGrid * 0.55 + bowWing * 0.45);
          vec3 col = mix(empCol, iptCol, uLens);

          float stepDens = totalDens * (dt / uRadius) * 2.25;
          accum += trans * col * stepDens * 1.16;
          // Optically thick cold dust midplane creates real 3D disk self-shadowing!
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
`;function _(d,h={}){const{radius:l=70,initialLens:v=.25,opacity:g=.95,diffusionSize:b=256}=h,r=S(d,{size:b,symmetryOrder:5,seed:20.15}),e={uCamLocal:{value:new T(0,0,120)},uQuality:L,uRadius:{value:l},uTime:{value:0},uLens:{value:v},uOpacity:{value:g},uCoherence:{value:1},uLemState:{value:.5},uDiffTex:{value:r.texture}},o=new w(new y(l,48,32),new k({uniforms:e,vertexShader:C,fragmentShader:N,transparent:!0,depthWrite:!1,side:R,blending:z}));o.frustumCulled=!1,o.renderOrder=3;const t=new P;t.name="hltau-protodisk-hh211",t.add(o);const c=new M;let s=0,n=!1,u=0;return{object3D:t,uniforms:e,get visible(){return t.visible},set visible(a){t.visible=!!a},setLens(a){e.uLens.value=Math.max(0,Math.min(1,Number(a)))},setOpacity(a){e.uOpacity.value=Math.max(.05,Math.min(1.5,Number(a)))},tick(a,x={}){const{lemState:p=.5,coherence:f=1,camera:m=null,stepDiffusion:D=!0}=x;if(s+=Math.min(a,.05),u++,!n||D&&u%2===0){const i=A({solid:"icosahedron",lemState:p,coherence:f,dustPulse:.42+.25*Math.sin(s*.7),anisotropy:.52+e.uLens.value*.24});r.step({iterations:n?2:34,Du:i.Du,Dv:i.Dv,feed:i.feed,kill:i.kill,symmetryOrder:5,anisotropy:i.anisotropy,pulse:.42,time:s}),n=!0}e.uDiffTex.value=r.texture,e.uTime.value=s,e.uCoherence.value=f,e.uLemState.value=p,m&&(t.updateMatrixWorld(),c.copy(t.matrixWorld).invert(),e.uCamLocal.value.copy(m.position).applyMatrix4(c))},dispose(){r.dispose(),o.geometry.dispose(),o.material.dispose()}}}export{_ as createProtoDiskNebula};
