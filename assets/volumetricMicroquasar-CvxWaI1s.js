import{S as g}from"./volumetricQuality-shLf-tXR.js";import{c as D,a as k}from"./gpuDiffusion-BOOnqkdW.js";import{M as A,e as W,c as y,N as z,R as E,V as T,G as C,r as L}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const P=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,M=`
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
    vec3 a = vec3(0.30, 0.30, 0.44);
    vec3 b = vec3(0.46, 0.44, 0.46);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.55, 0.30, 0.08);
    return clamp(a + b * cos(6.28318 * (c * t + d)), 0.0, 1.0);
  }

  // Exact Special-Relativistic Doppler factor delta = 1 / (gamma * (1 - beta * cosTheta))
  float dopplerDelta(float beta, float cosTheta) {
    float gamma = inversesqrt(max(1e-4, 1.0 - beta * beta));
    return 1.0 / (gamma * max(0.15, 1.0 - beta * cosTheta));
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

    // Precession axis sweeps horizontally-diagonally across frame so BOTH corkscrew jets shine!
    vec3 jetAxis = normalize(vec3(0.86, 0.42, 0.28));
    vec3 uAx = normalize(cross(jetAxis, vec3(0.0, 1.0, 0.0)));
    vec3 vAx = cross(jetAxis, uAx);

    // Exact Margon (1984) SS 433 cone half-angle: 19.85 deg -> tan(19.85 deg) = 0.3610
    float tanCone = 0.3610;
    float betaJet = 0.2602;
    float precFreq = 16.5; // corkscrew turns visible across the 1-pc VLBI scale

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

      if (r < 0.99 && r > 0.04) {
        float z = dot(p, jetAxis);
        vec3 eq = p - z * jetAxis;
        float rho = length(eq);
        float az = atan(dot(eq, vAx), dot(eq, uAx));
        float zAbs = abs(z);

        vec2 uv = vec2(fract(az / (2.0 * PI) + 0.5), clamp(r, 0.02, 0.98));
        vec4 diff = texture2D(uDiffTex, uv);
        float diffV = smoothstep(0.05, 0.48, diff.g);
        float diffRidge = smoothstep(0.06, 0.45, diff.b);

        // -----------------------------------------------------------------
        // 1. EXACT MARGON (1984) 0.26c PRECESSING CONICAL CORKSCREW JETS
        //    Ballistic parcels at distance zAbs along +/- jetAxis were launched
        //    at retarded time t_ret = uTime - zAbs / v_jet -> helical phase phi(zAbs)!
        // -----------------------------------------------------------------
        // Exact cylindrical distance to the Margon 0.26c conical corkscrew helix
        float sideSign = z >= 0.0 ? 1.0 : -1.0;
        float helPhase = uTime * 2.2 - zAbs * precFreq;
        float targetPhi = sideSign > 0.0 ? helPhase : (helPhase + PI);
        float helixR = zAbs * tanCone;
        float dPhi = abs(atan(sin(az - targetPhi), cos(az - targetPhi)));
        float dHelix = length(vec2(rho - helixR, dPhi * max(0.05, helixR)));
        float jetRad = 0.038 + zAbs * 0.032;
        float corkStream = exp(-pow(dHelix / jetRad, 2.0)) * smoothstep(0.06, 0.14, zAbs) * (1.0 - smoothstep(0.86, 0.98, zAbs));

        // Whisper-thin hollow precession cone envelope so the helical corkscrew coils pop crisply
        float coneEnv = exp(-pow((rho - helixR) / (0.020 + zAbs * 0.025), 2.0))
                      * smoothstep(0.08, 0.18, zAbs) * (1.0 - smoothstep(0.76, 0.95, zAbs)) * 0.10;

        // Live Special-Relativistic Doppler beaming of the 0.26c ballistic velocity vector!
        vec3 vJetDir = normalize(jetAxis * sideSign + (uAx * cos(targetPhi) + vAx * sin(targetPhi)) * tanCone);
        float cosView = dot(vJetDir, -rd);                   // > 0 when jet approaches camera!
        float deltaJet = dopplerDelta(betaJet, cosView);
        float beamGain = pow(clamp(deltaJet, 0.65, 1.85), 2.2);

        float jetDens = (corkStream * 9.5 + coneEnv) * beamGain * (0.85 + 0.45 * diffRidge);

        // -----------------------------------------------------------------
        // 2. SUPER-EDDINGTON ACCRETION DISK WITH RELATIVISTIC DOPPLER BEAMING
        // -----------------------------------------------------------------
        float diskThick = 0.022 + rho * 0.14;
        float disk = exp(-pow(z / diskThick, 2.0)) * smoothstep(0.05, 0.09, rho) * (1.0 - smoothstep(0.26, 0.40, rho));
        // Tangential Keplerian velocity vector in the disk plane (v_disk ~ 0.35c near ISCO)
        vec3 tanDir = normalize(-sin(az) * uAx + cos(az) * vAx);
        float betaDisk = 0.32 * sqrt(0.09 / max(rho, 0.06));
        float deltaDisk = dopplerDelta(min(0.45, betaDisk), dot(tanDir, -rd));
        float diskSpiral = 0.65 + 0.45 * cos(az * 2.0 - log(max(rho, 0.04)) * 8.0 - uTime * 2.8);
        float diskDens = disk * diskSpiral * pow(clamp(deltaDisk, 0.5, 2.0), 2.2) * (0.8 + 0.45 * diffV) * 3.4;

        // -----------------------------------------------------------------
        // 3. W50 "MANATEE" SUPERNOVA REMNANT EARS punched by the corkscrew jets
        // -----------------------------------------------------------------
        float w50R = length(vec2(z / 0.84, rho / 0.50));
        float outerEnv = smoothstep(0.98, 0.68, r);
        float w50Wall = exp(-pow((w50R - 0.78) / 0.11, 2.0)) * (0.45 + 0.75 * diffV) * 0.34 * outerEnv;

        // 4. IPT 6-fold Relativistic Helical Flux Grid when uLens -> 1
        float iptAz = exp(-pow(abs(fract(az * 6.0 / (2.0 * PI) + 0.5) - 0.5) * 2.0 / 0.09, 2.0));
        float iptGrid = (coneEnv * 2.5 + w50Wall) * iptAz * uLens;

        // SS 433 6-band physics:
        // VLBI Radio: entire 0.26c corkscrew & W50 ears blaze | MIRI: dusty equatorial disk ruff
        // Chandra X-Ray: inner baryonic jet base & super-Eddington BH engine blaze while outer W50 fades!
        float innerJetMask = exp(-zAbs * 2.8);
        float jetG  = 0.55 * optW + 0.75 * nircamW + 0.35 * miriW + 1.05 * radioW + 0.85 * uvW + (0.25 + 1.65 * innerJetMask) * xrayW;
        float diskG = 0.45 * optW + 0.85 * nircamW + 1.25 * miriW + 0.35 * radioW + 1.15 * uvW + 1.45 * xrayW;
        float w50G  = 1.00 * optW + 0.55 * nircamW + 0.80 * miriW + 2.25 * radioW + 0.45 * uvW + 0.08 * xrayW;

        float totalDens = (jetDens * jetG + diskDens * diskG + w50Wall * w50G + iptGrid * 1.3) * (0.74 + 0.30 * uCoherence) * outerEnv;

        if (totalDens > 0.008) {
          float shiftJet = clamp((deltaJet - 0.84) / 0.32, 0.0, 1.0);
          vec3 cJet = mix(vec3(1.0, 0.20, 0.10), vec3(0.18, 0.78, 1.0), smoothstep(0.10, 0.85, shiftJet));
          cJet = mix(cJet, vec3(0.75, 0.95, 1.0), smoothstep(0.75, 1.0, shiftJet));
          cJet = mix(cJet, mix(vec3(0.55, 0.18, 0.82), vec3(1.00, 0.74, 0.24), shiftJet), radioW * 0.75);
          cJet = mix(cJet, vec3(0.32, 0.80, 1.55), xrayW * 0.85);

          float shiftDisk = clamp((deltaDisk - 0.68) / 0.72, 0.0, 1.0);
          vec3 cDisk = mix(vec3(0.96, 0.32, 0.10), vec3(0.72, 0.94, 1.0), smoothstep(0.15, 0.88, shiftDisk));
          cDisk = mix(cDisk, vec3(0.98, 0.52, 0.20), miriW * 0.75);
          vec3 cW50 = mix(vec3(0.28, 0.72, 0.66), vec3(0.58, 0.24, 0.88), radioW * 0.85);

          vec3 empCol = (cJet * jetDens * jetG + cDisk * diskDens * diskG + cW50 * w50Wall * w50G)
                      / max(0.01, jetDens * jetG + diskDens * diskG + w50Wall * w50G);
          vec3 iptCol = iptSpectrum(fract(shiftJet * 0.85 + diffRidge * 0.32 + uLemState * 0.25)) * 1.38
                      + vec3(0.88, 0.96, 1.0) * (corkStream * 0.45 + iptGrid * 0.45);
          vec3 col = mix(empCol, iptCol, uLens);

          float stepDens = totalDens * (dt / uRadius) * 2.15;
          accum += trans * col * stepDens * 1.16;
          trans *= exp(-stepDens * mix(0.54, 0.30, uLens));
          if (trans < 0.04) break;
        }
      }
      t += dt;
    }

    float alpha = clamp((1.0 - trans) * uOpacity, 0.0, 0.95);
    if (alpha < 0.005) discard;
    vec3 mapped = accum / (vec3(1.0) + accum * 0.65);
    gl_FragColor = vec4(pow(clamp(mapped, 0.0, 1.0), vec3(2.2)) * 1.18, alpha);
  }
`;function O(v,h={}){const{radius:c=70,initialLens:x=.25,opacity:w=.94,diffusionSize:b=256}=h,s=D(v,{size:b,symmetryOrder:6,seed:4.33}),e={uCamLocal:{value:new T(0,0,120)},uQuality:g,uRadius:{value:c},uTime:{value:0},uLens:{value:x},uOpacity:{value:w},uCoherence:{value:1},uLemState:{value:.5},uWavelength:{value:0},uDiffTex:{value:s.texture}},i=new A(new W(c,48,32),new y({uniforms:e,vertexShader:P,fragmentShader:M,transparent:!0,depthWrite:!1,side:E,blending:z}));i.frustumCulled=!1,i.renderOrder=3;const t=new C;t.name="ss433-microquasar-w50",t.add(i);const n=new L;let r=0,l=!1,u=0;return{object3D:t,uniforms:e,get visible(){return t.visible},set visible(a){t.visible=!!a},setLens(a){e.uLens.value=Math.max(0,Math.min(1,Number(a)))},setOpacity(a){e.uOpacity.value=Math.max(.05,Math.min(1.5,Number(a)))},tick(a,R={}){const{lemState:f=.5,coherence:p=1,bhPos:m=null,camera:d=null,stepDiffusion:S=!0}=R;if(r+=Math.min(a,.05),m&&t.position.copy(m),u++,!l||S&&u%2===0){const o=k({solid:"cube",lemState:f,coherence:p,dustPulse:.5+.3*Math.sin(r*1.1),anisotropy:.52+e.uLens.value*.25});s.step({iterations:l?2:34,Du:o.Du,Dv:o.Dv,feed:o.feed,kill:o.kill,symmetryOrder:6,anisotropy:o.anisotropy,pulse:.5,time:r}),l=!0}e.uDiffTex.value=s.texture,e.uTime.value=r,e.uCoherence.value=p,e.uLemState.value=f,d&&(t.updateMatrixWorld(),n.copy(t.matrixWorld).invert(),e.uCamLocal.value.copy(d.position).applyMatrix4(n))},dispose(){s.dispose(),i.geometry.dispose(),i.material.dispose()}}}export{O as createMicroquasarNebula};
