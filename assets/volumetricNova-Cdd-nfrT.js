import{S as y}from"./volumetricQuality-shLf-tXR.js";import{c as D,a as P}from"./gpuDiffusion-BOOnqkdW.js";import{M as k,e as L,c as C,N as G,R as T,V as n,G as M,r as N}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const z=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,_=`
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
  uniform vec3 uWdPos;       // White Dwarf position in normalized volume coords
  uniform vec3 uRgPos;       // Red Giant donor position in normalized volume coords
  uniform float uWavelength;
  uniform sampler2D uDiffTex;

  varying vec3 vLocalPos;

  vec3 iptSpectrum(float t) {
    vec3 a = vec3(0.32, 0.28, 0.44);
    vec3 b = vec3(0.46, 0.43, 0.45);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.05, 0.34, 0.66);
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

    // Binary axis from Red Giant donor -> White Dwarf accretor (in ecliptic/orbital XZ plane)
    vec3 binVec = uWdPos - uRgPos;
    float binLen = max(0.08, length(binVec));
    vec3 binDir = binVec / binLen;
    vec3 orbNorm = vec3(0.0, 1.0, 0.0);
    vec3 coriolisDir = normalize(cross(orbNorm, binDir)); // Coriolis deflection of Roche stream!

    // Repeating thermonuclear runaway nova eruption pulse (phase 0 -> 1)
    float novaPhase = fract(uTime * 0.14);
    float novaBlastR = 0.10 + novaPhase * 0.86;
    float novaFade = smoothstep(0.0, 0.12, novaPhase) * (1.0 - smoothstep(0.65, 1.0, novaPhase));

    float w = clamp(uWavelength, -2.0, 2.0);
    float rRaw = clamp((-w - 1.35) / 0.65, 0.0, 1.0);
    float mRaw = exp(-pow((w + 1.35) / 0.42, 2.0));
    float nRaw = exp(-pow((w + 0.70) / 0.42, 2.0));
    float oRaw = exp(-pow(w / 0.46, 2.0));
    float uRaw = exp(-pow((w - 1.00) / 0.52, 2.0));
    float xRaw = clamp((w - 1.15) / 0.85, 0.0, 1.0);
    float wSum = max(1e-4, rRaw + mRaw + nRaw + oRaw + uRaw + xRaw);
    float radioW = rRaw / wSum, miriW = mRaw / wSum, nircamW = nRaw / wSum, optW = oRaw / wSum, uvW = uRaw / wSum, xrayW = xRaw / wSum;

    vec3 accum = vec3(0.0);
    float trans = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (i >= activeSteps) break;
      vec3 p = (ro + rd * t) / uRadius;
      float r = length(p);

      if (r < 0.99) {
        vec3 relWd = p - uWdPos;
        float rWd = length(relWd);
        float rhoWd = length(relWd.xz);
        float azWd = atan(relWd.z, relWd.x);

        vec2 uv = vec2(fract(azWd / (2.0 * PI) + 0.5 - uTime * 0.08), clamp(rWd * 1.1, 0.02, 0.98));
        vec4 diff = texture2D(uDiffTex, uv);
        float diffV = smoothstep(0.05, 0.48, diff.g);
        float diffRidge = smoothstep(0.06, 0.45, diff.b);

        // 1. Shakura-Sunyaev Hot Accretion Disk around the White Dwarf (spiraling plasma)
        float diskR = rhoWd;
        float spiral = 0.55 + 0.45 * cos(azWd * 2.0 - log(max(diskR, 0.02)) * 9.0 - uTime * 2.6);
        float diskThick = 0.028 + diskR * 0.105;
        float accDisk = exp(-pow(relWd.y / diskThick, 2.0))
                      * smoothstep(0.032, 0.072, diskR) * (1.0 - smoothstep(0.24, 0.36, diskR))
                      * (0.75 + 0.85 * spiral + 0.45 * diffV) * 2.1;
        // Blazing UV/X-ray boundary layer & impact hot spot on the disk rim
        float hotCore = exp(-pow(rWd / 0.095, 2.0)) * (1.8 + 1.6 * exp(-novaPhase * 5.0));

        // 2. Curved L1 Roche-Lobe Mass-Transfer Stream (Red Giant -> WD with Coriolis bend)
        float sProj = clamp(dot(p - uRgPos, binDir) / binLen, 0.0, 1.0);
        // Parabolic Coriolis deflection peaking mid-stream
        vec3 streamCenter = mix(uRgPos, uWdPos, sProj) + coriolisDir * (sin(sProj * PI) * binLen * 0.24);
        float dStream = length(p - streamCenter);
        float streamRad = 0.034 + (1.0 - sProj) * 0.044;
        float streamFlow = 0.72 + 0.55 * sin(sProj * 28.0 - uTime * 4.5);
        float rocheStream = exp(-pow(dStream / streamRad, 2.0))
                          * smoothstep(0.04, 0.14, sProj) * (1.0 - smoothstep(0.88, 0.99, sProj))
                          * streamFlow * 3.85;

        // 3. Thermonuclear Runaway (TNR) Bipolar Nova Shock Shell (4,000 km/s, pinched at waist!)
        float mu = abs(relWd.y) / max(rWd, 1e-4);
        // Equatorial wind of the red giant pinches the nova blast into a dramatic bipolar hourglass!
        float bipolarScale = 0.62 + 0.56 * pow(mu, 0.85);
        float rTarget = novaBlastR * bipolarScale;
        float shockWall = exp(-pow((rWd - rTarget) / (0.045 + novaPhase * 0.035), 2.0)) * novaFade;
        // Second fainter remnant shell from the previous 80-year eruption!
        float oldPhase = fract(novaPhase + 0.5);
        float oldTarget = (0.18 + oldPhase * 0.82) * bipolarScale;
        float oldShell = exp(-pow((rWd - oldTarget) / 0.065, 2.0)) * (1.0 - smoothstep(0.55, 1.0, oldPhase)) * 0.52;

        float novaDens = (shockWall * 2.15 + oldShell) * (0.62 + 0.85 * diffRidge + 0.45 * diffV);

        // 4. IPT 6-fold Rhombic-Dodecahedral Standing-Wave Cage when uLens -> 1
        float iptAz = exp(-pow(abs(fract(azWd * 6.0 / (2.0 * PI) + 0.5) - 0.5) * 2.0 / 0.09, 2.0));
        float iptGrid = (shockWall + oldShell + accDisk * 0.7) * iptAz * uLens;

        float diskG   = 1.85 * optW + 1.45 * nircamW + 0.85 * miriW + 0.40 * radioW + 2.40 * uvW + 2.60 * xrayW;
        float streamG = 1.00 * optW + 1.65 * nircamW + 1.35 * miriW + 0.45 * radioW + 0.85 * uvW + 0.25 * xrayW;
        float novaG   = 1.00 * optW + 0.85 * nircamW + 1.20 * miriW + 1.95 * radioW + 1.40 * uvW + 1.55 * xrayW;

        float totalDens = (accDisk * diskG + hotCore * (1.0 + 1.4 * xrayW + 0.8 * uvW) + rocheStream * streamG + novaDens * novaG + iptGrid * 1.35) * (0.74 + 0.30 * uCoherence);

        if (totalDens > 0.008) {
          float tDisk = clamp(1.0 - (diskR - 0.05) / 0.28, 0.0, 1.0);
          vec3 cDisk = mix(vec3(1.0, 0.54, 0.16), vec3(0.62, 0.90, 1.0), smoothstep(0.15, 0.88, tDisk));
          cDisk = mix(cDisk, vec3(0.42, 0.82, 1.55), clamp(uvW * 0.7 + xrayW * 0.92, 0.0, 1.0));
          vec3 cStream = mix(vec3(1.0, 0.28, 0.12), vec3(1.0, 0.88, 0.52), smoothstep(0.15, 0.92, sProj));
          vec3 cNova = mix(vec3(0.58, 0.94, 1.0), vec3(1.0, 0.30, 0.42), smoothstep(0.08, 0.78, novaPhase));
          cNova = mix(cNova, vec3(1.0, 0.74, 0.26), smoothstep(0.45, 0.95, diffRidge) * 0.45);
          cNova = mix(cNova, mix(vec3(0.48, 0.16, 0.76), vec3(1.00, 0.72, 0.22), diffRidge), radioW * 0.85);
          cNova = mix(cNova, vec3(0.32, 0.76, 1.55), xrayW * 0.88);

          float coreG = 1.0 + 1.4 * xrayW + 0.8 * uvW;
          vec3 empCol = (cDisk * (accDisk * diskG + hotCore * coreG) + cStream * rocheStream * streamG + cNova * novaDens * novaG)
                      / max(0.01, accDisk * diskG + hotCore * coreG + rocheStream * streamG + novaDens * novaG);
          vec3 iptCol = iptSpectrum(fract(rWd * 1.15 + diffV * 0.35 + uLemState * 0.28)) * 1.35
                      + vec3(0.86, 0.96, 1.0) * (iptGrid * 0.55 + rocheStream * 0.35);
          vec3 col = mix(empCol, iptCol, uLens);

          float stepDens = totalDens * (dt / uRadius) * 2.2;
          accum += trans * col * stepDens * 1.16;
          trans *= exp(-stepDens * mix(0.54, 0.30, uLens));
          if (trans < 0.04) break;
        }
      }
      t += dt;
    }

    float alpha = clamp((1.0 - trans) * uOpacity, 0.0, 0.94);
    if (alpha < 0.005) discard;
    vec3 mapped = accum / (vec3(1.0) + accum * 0.66);
    gl_FragColor = vec4(pow(clamp(mapped, 0.0, 1.0), vec3(2.2)) * 1.18, alpha);
  }
`;function F(W,w={}){const{radius:r=68,initialLens:x=.25,opacity:R=.94,diffusionSize:S=256}=w,l=D(W,{size:S,symmetryOrder:6,seed:19.46}),e={uCamLocal:{value:new n(0,0,120)},uQuality:y,uRadius:{value:r},uTime:{value:0},uLens:{value:x},uOpacity:{value:R},uCoherence:{value:1},uLemState:{value:.5},uWdPos:{value:new n(-.18,0,0)},uRgPos:{value:new n(.22,0,0)},uWavelength:{value:0},uDiffTex:{value:l.texture}},t=new k(new L(r,48,32),new C({uniforms:e,vertexShader:z,fragmentShader:_,transparent:!0,depthWrite:!1,side:T,blending:G}));t.frustumCulled=!1,t.renderOrder=3;const a=new M;a.name="tcrb-recurrent-nova",a.add(t);const u=new N;let s=0,c=!1,m=0;return{object3D:a,uniforms:e,get visible(){return a.visible},set visible(o){a.visible=!!o},setLens(o){e.uLens.value=Math.max(0,Math.min(1,Number(o)))},setOpacity(o){e.uOpacity.value=Math.max(.05,Math.min(1.5,Number(o)))},tick(o,g={}){const{lemState:d=.5,coherence:f=1,wdPos:p=null,rgPos:v=null,camera:h=null,stepDiffusion:b=!0}=g;if(s+=Math.min(o,.05),p&&e.uWdPos.value.copy(p).divideScalar(r),v&&e.uRgPos.value.copy(v).divideScalar(r),m++,!c||b&&m%2===0){const i=P({solid:"cube",lemState:d,coherence:f,dustPulse:.55+.35*Math.sin(s*.9),anisotropy:.42+e.uLens.value*.25});l.step({iterations:c?2:34,Du:i.Du,Dv:i.Dv,feed:i.feed,kill:i.kill,symmetryOrder:6,anisotropy:i.anisotropy,pulse:.55,time:s}),c=!0}e.uDiffTex.value=l.texture,e.uTime.value=s,e.uCoherence.value=f,e.uLemState.value=d,h&&(a.updateMatrixWorld(),u.copy(a.matrixWorld).invert(),e.uCamLocal.value.copy(h.position).applyMatrix4(u))},dispose(){l.dispose(),t.geometry.dispose(),t.material.dispose()}}}export{F as createNovaNebula};
