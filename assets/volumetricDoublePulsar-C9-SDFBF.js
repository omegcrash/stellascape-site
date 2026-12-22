import{S as R}from"./volumetricQuality-shLf-tXR.js";import{c as y,a as D}from"./gpuDiffusion-BOOnqkdW.js";import{M as L,e as C,c as E,N as M,R as W,V as p,G as B,r as G}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const z=`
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
  uniform vec3 uPosA;       // Millisecond Pulsar A (22.7 ms) in normalized volume coords
  uniform vec3 uPosB;       // Slow Pulsar B (2.77 s) in normalized volume coords
  uniform float uOrbPhase;  // Live binary orbital phase angle (radians)
  uniform float uWavelength;
  uniform sampler2D uDiffTex;

  varying vec3 vLocalPos;

  vec3 iptSpectrum(float t) {
    vec3 a = vec3(0.28, 0.34, 0.44);
    vec3 b = vec3(0.46, 0.44, 0.46);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.16, 0.42, 0.76);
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

    vec3 binVec = uPosB - uPosA;
    float binLen = max(0.08, length(binVec));
    vec3 binDir = binVec / binLen;
    // Magnetospheric bow-shock apex near Pulsar B (Pulsar A's spin-down wind is ~3,600x stronger!)
    vec3 eclipseApex = mix(uPosA, uPosB, 0.78);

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

      if (r < 0.99 && r > 0.05) {
        float rho = length(p.xz);
        float z = p.y;
        float phi = atan(p.z, p.x);

        vec2 uv = vec2(fract(phi / (2.0 * PI) + 0.5), clamp(r, 0.02, 0.98));
        vec4 diff = texture2D(uDiffTex, uv);
        float diffV = smoothstep(0.05, 0.48, diff.g);
        float diffRidge = smoothstep(0.06, 0.45, diff.b);

        // -----------------------------------------------------------------
        // 1. EXACT PETERS-MATHEWS (1963) TWO-ARMED QUADRUPOLE GW SPIRAL
        //    Phase: 2 * (uOrbPhase - phi - kGw * r), vertical polar pattern (1 + cos^2(i))/2
        // -----------------------------------------------------------------
        float kGw = 14.5;
        float gwPhase = 2.0 * (uOrbPhase - phi - kGw * r);
        float hPlus = cos(gwPhase);
        float hCross = sin(gwPhase);

        // Two glowing spiral arms tracing peak quadrupole + and x metric strain crests
        float gwCrestP = pow(max(0.0, hPlus), 4.0);
        float gwCrestX = pow(max(0.0, -hPlus), 4.0);
        // Strongest in orbital wave-zone plane, with authentic 3D quadrupole polar shells!
        float gwPlane = exp(-pow(z / (0.045 + r * 0.24), 2.0)) * 0.92 + 0.22 * exp(-pow(z / 0.65, 2.0));
        float gwEnv = smoothstep(0.14, 0.26, r) * (1.0 - smoothstep(0.76, 0.98, r)) / (0.28 + r * 1.15);
        float gwDens = (gwCrestP * 1.45 + gwCrestX * 1.15) * gwPlane * gwEnv * (0.72 + 0.48 * diffV);

        // -----------------------------------------------------------------
        // 2. DUAL INTERSECTING PULSAR MAGNETOSPHERES & ECLIPSE SHOCK (Lyne 2004)
        // -----------------------------------------------------------------
        vec3 relA = p - uPosA;
        float rA = length(relA);
        float sinA = clamp(length(relA.xz) / max(rA, 1e-4), 0.0, 1.0);
        float LA = rA / max(sinA * sinA, 0.01);
        float magA = exp(-pow((LA - 0.22) / 0.045, 2.0)) * smoothstep(0.03, 0.07, rA) * (1.0 - smoothstep(0.24, 0.34, rA))
                   * (0.4 + 1.2 * pow(0.5 + 0.5 * cos(atan(relA.z, relA.x) * 6.0 + uTime * 3.5), 6.0));

        vec3 relB = p - uPosB;
        float rB = length(relB);
        float sinB = clamp(length(relB.xz) / max(rB, 1e-4), 0.0, 1.0);
        float LB = rB / max(sinB * sinB, 0.01);
        float magB = exp(-pow((LB - 0.16) / 0.040, 2.0)) * smoothstep(0.03, 0.06, rB) * (1.0 - smoothstep(0.18, 0.28, rB))
                   * (0.4 + 1.1 * pow(0.5 + 0.5 * cos(atan(relB.z, relB.x) * 4.0 - uTime * 1.4), 6.0));

        // Relativistic wind collision bow-shock cap wrapping around Pulsar B (Lyne et al. 2004 eclipse!)
        vec3 relE = p - eclipseApex;
        float zE = dot(relE, binDir);
        float rhoE = length(relE - zE * binDir);
        float shockArc = exp(-pow((rhoE * rhoE * 4.2 - max(0.0, zE + 0.02)) / 0.038, 2.0))
                       * smoothstep(-0.04, 0.02, zE) * exp(-length(relE) * 6.5) * 2.2;

        // 3. IPT 4-fold F4 Spacetime Metric Interference Lattice when uLens -> 1
        float iptAz = exp(-pow(abs(fract(phi * 4.0 / (2.0 * PI) + 0.5) - 0.5) * 2.0 / 0.09, 2.0));
        float iptGrid = gwDens * iptAz * (0.6 + 0.8 * diffRidge) * uLens;

        // Double Pulsar PSR J0737-3039 6-band physics:
        // Radio: dual pulsar magnetospheres & eclipse shock blaze | IR: dark (stripped ancient neutron stars)
        // Chandra X-Ray: wind-collision eclipse bow shock & hot pulsar polar caps blaze!
        float gwG  = 1.65 * optW + 0.35 * nircamW + 0.20 * miriW + 1.35 * radioW + 0.85 * uvW + 0.25 * xrayW;
        float magG = 1.00 * optW + 0.30 * nircamW + 0.18 * miriW + 2.15 * radioW + 1.45 * uvW + 2.65 * xrayW;

        float magDens = (magA * 1.75 + magB * 1.45 + shockArc * (1.0 + 1.2 * xrayW)) * (0.8 + 0.35 * diffRidge) * magG;
        float totalDens = (gwDens * gwG + magDens + iptGrid * 1.35) * (0.74 + 0.30 * uCoherence);

        if (totalDens > 0.008) {
          vec3 cGwP = vec3(0.38, 0.96, 0.62);
          vec3 cGwX = vec3(0.24, 0.62, 1.0);
          vec3 cGw = (cGwP * gwCrestP * 1.45 + cGwX * gwCrestX * 1.15) / max(0.01, gwCrestP * 1.45 + gwCrestX * 1.15);
          cGw = mix(cGw, vec3(0.86, 0.42, 0.96), radioW * 0.65);
          vec3 cMag = mix(vec3(0.54, 0.32, 1.0), vec3(0.76, 0.96, 1.0), clamp(shockArc * 0.7 + magA * 0.5, 0.0, 1.0));
          cMag = mix(cMag, vec3(1.00, 0.72, 0.24), radioW * 0.75);
          cMag = mix(cMag, vec3(0.36, 0.86, 1.60), xrayW * 0.88);

          vec3 empCol = (cGw * gwDens * gwG + cMag * magDens) / max(0.01, gwDens * gwG + magDens);
          vec3 iptCol = iptSpectrum(fract(hCross * 0.45 + r * 0.95 + uLemState * 0.25)) * 1.35
                      + vec3(0.86, 0.96, 1.0) * (iptGrid * 0.55 + shockArc * 0.45);
          vec3 col = mix(empCol, iptCol, uLens);

          float stepDens = totalDens * (dt / uRadius) * 2.2;
          accum += trans * col * stepDens * 1.16;
          trans *= exp(-stepDens * mix(0.50, 0.28, uLens));
          if (trans < 0.04) break;
        }
      }
      t += dt;
    }

    float alpha = clamp((1.0 - trans) * uOpacity, 0.0, 0.94);
    if (alpha < 0.005) discard;
    vec3 mapped = accum / (vec3(1.0) + accum * 0.65);
    gl_FragColor = vec4(pow(clamp(mapped, 0.0, 1.0), vec3(2.2)) * 1.18, alpha);
  }
`;function X(h,g={}){const{radius:n=70,initialLens:x=.25,opacity:P=.94,diffusionSize:b=256}=g,c=y(h,{size:b,symmetryOrder:4,seed:7.37}),e={uCamLocal:{value:new p(0,0,120)},uQuality:R,uRadius:{value:n},uTime:{value:0},uLens:{value:x},uOpacity:{value:P},uCoherence:{value:1},uLemState:{value:.5},uPosA:{value:new p(-.18,0,0)},uPosB:{value:new p(.19,0,0)},uOrbPhase:{value:0},uWavelength:{value:0},uDiffTex:{value:c.texture}},o=new L(new C(n,48,32),new E({uniforms:e,vertexShader:z,fragmentShader:T,transparent:!0,depthWrite:!1,side:W,blending:M}));o.frustumCulled=!1,o.renderOrder=3;const a=new B;a.name="double-pulsar-j0737-gw",a.add(o);const m=new G;let r=0,u=!1,f=0;return{object3D:a,uniforms:e,get visible(){return a.visible},set visible(t){a.visible=!!t},setLens(t){e.uLens.value=Math.max(0,Math.min(1,Number(t)))},setOpacity(t){e.uOpacity.value=Math.max(.05,Math.min(1.5,Number(t)))},tick(t,S={}){const{lemState:v=.5,coherence:d=1,posA:i=null,posB:l=null,camera:w=null,stepDiffusion:A=!0}=S;if(r+=Math.min(t,.05),i&&e.uPosA.value.copy(i).divideScalar(n),l&&e.uPosB.value.copy(l).divideScalar(n),i&&l?e.uOrbPhase.value=Math.atan2(l.z-i.z,l.x-i.x):e.uOrbPhase.value=r*1.4,f++,!u||A&&f%2===0){const s=D({solid:"octahedron",lemState:v,coherence:d,dustPulse:.48+.25*Math.sin(r*1.5),anisotropy:.44+e.uLens.value*.25});c.step({iterations:u?2:34,Du:s.Du,Dv:s.Dv,feed:s.feed,kill:s.kill,symmetryOrder:4,anisotropy:s.anisotropy,pulse:.48,time:r}),u=!0}e.uDiffTex.value=c.texture,e.uTime.value=r,e.uCoherence.value=d,e.uLemState.value=v,w&&(a.updateMatrixWorld(),m.copy(a.matrixWorld).invert(),e.uCamLocal.value.copy(w.position).applyMatrix4(m))},dispose(){c.dispose(),o.geometry.dispose(),o.material.dispose()}}}export{X as createDoublePulsarNebula};
