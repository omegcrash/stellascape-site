import{S as L}from"./volumetricQuality-BxkhZy23.js";import{c as D,a as y}from"./gpuDiffusion-Gt2Z-wue.js";import{M as E,e as C,c as B,N as M,R as z,V as p,G as R,r as T}from"./three.core-850zSwc6.js";import"./constants-CCnRpzce.js";const G=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,O=`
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

        float magDens = (magA * 1.75 + magB * 1.45 + shockArc) * (0.8 + 0.35 * diffRidge);
        float totalDens = (gwDens * 1.65 + magDens + iptGrid * 1.35) * (0.74 + 0.30 * uCoherence);

        if (totalDens > 0.008) {
          // Quadrupole GW strain polarization palette:
          // + strain crests = luminous emerald-gold; - strain troughs = electric sapphire-cyan; eclipse shock = blazing violet-white!
          vec3 cGwP = vec3(0.38, 0.96, 0.62);
          vec3 cGwX = vec3(0.24, 0.62, 1.0);
          vec3 cGw = (cGwP * gwCrestP * 1.45 + cGwX * gwCrestX * 1.15) / max(0.01, gwCrestP * 1.45 + gwCrestX * 1.15);
          vec3 cMag = mix(vec3(0.54, 0.32, 1.0), vec3(0.76, 0.96, 1.0), clamp(shockArc * 0.7 + magA * 0.5, 0.0, 1.0));

          vec3 empCol = (cGw * gwDens * 1.65 + cMag * magDens) / max(0.01, gwDens * 1.65 + magDens);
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
`;function V(g,w={}){const{radius:n=70,initialLens:x=.25,opacity:P=.94,diffusionSize:A=256}=w,c=D(g,{size:A,symmetryOrder:4,seed:7.37}),e={uCamLocal:{value:new p(0,0,120)},uQuality:L,uRadius:{value:n},uTime:{value:0},uLens:{value:x},uOpacity:{value:P},uCoherence:{value:1},uLemState:{value:.5},uPosA:{value:new p(-.18,0,0)},uPosB:{value:new p(.19,0,0)},uOrbPhase:{value:0},uDiffTex:{value:c.texture}},o=new E(new C(n,48,32),new B({uniforms:e,vertexShader:G,fragmentShader:O,transparent:!0,depthWrite:!1,side:z,blending:M}));o.frustumCulled=!1,o.renderOrder=3;const a=new R;a.name="double-pulsar-j0737-gw",a.add(o);const f=new T;let i=0,u=!1,m=0;return{object3D:a,uniforms:e,get visible(){return a.visible},set visible(t){a.visible=!!t},setLens(t){e.uLens.value=Math.max(0,Math.min(1,Number(t)))},setOpacity(t){e.uOpacity.value=Math.max(.05,Math.min(1.5,Number(t)))},tick(t,b={}){const{lemState:v=.5,coherence:d=1,posA:r=null,posB:s=null,camera:h=null,stepDiffusion:S=!0}=b;if(i+=Math.min(t,.05),r&&e.uPosA.value.copy(r).divideScalar(n),s&&e.uPosB.value.copy(s).divideScalar(n),r&&s?e.uOrbPhase.value=Math.atan2(s.z-r.z,s.x-r.x):e.uOrbPhase.value=i*1.4,m++,!u||S&&m%2===0){const l=y({solid:"octahedron",lemState:v,coherence:d,dustPulse:.48+.25*Math.sin(i*1.5),anisotropy:.44+e.uLens.value*.25});c.step({iterations:u?2:34,Du:l.Du,Dv:l.Dv,feed:l.feed,kill:l.kill,symmetryOrder:4,anisotropy:l.anisotropy,pulse:.48,time:i}),u=!0}e.uDiffTex.value=c.texture,e.uTime.value=i,e.uCoherence.value=d,e.uLemState.value=v,h&&(a.updateMatrixWorld(),f.copy(a.matrixWorld).invert(),e.uCamLocal.value.copy(h.position).applyMatrix4(f))},dispose(){c.dispose(),o.geometry.dispose(),o.material.dispose()}}}export{V as createDoublePulsarNebula};
