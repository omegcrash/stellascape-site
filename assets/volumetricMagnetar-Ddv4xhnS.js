import{S as L}from"./volumetricQuality-BxkhZy23.js";import{c as C,a as T}from"./gpuDiffusion-Gt2Z-wue.js";import{M as S,e as D,c as A,N as P,R,V as z,G as M,r as k}from"./three.core-850zSwc6.js";import"./constants-CCnRpzce.js";const Q=`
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
  uniform float uQpoPulse;
  uniform sampler2D uDiffTex;

  varying vec3 vLocalPos;

  vec3 iptSpectrum(float t) {
    vec3 a = vec3(0.28, 0.28, 0.46);
    vec3 b = vec3(0.46, 0.44, 0.48);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.46, 0.24, 0.08);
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

    // Tilted magnetar dipole axis (slowly rotating with the 7.55 s spin period)
    float spin = uTime * 0.35;
    vec3 magAxis = normalize(vec3(0.32 * cos(spin), 0.90, 0.32 * sin(spin)));
    vec3 uAx = normalize(cross(magAxis, vec3(0.0, 0.0, 1.0)));
    vec3 vAx = cross(magAxis, uAx);

    vec3 accum = vec3(0.0);
    float trans = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (i >= activeSteps) break;
      vec3 p = (ro + rd * t) / uRadius;
      float r = length(p);

      if (r < 0.99 && r > 0.06) {
        float z = dot(p, magAxis);
        vec3 eq = p - z * magAxis;
        float rho = length(eq);
        float sinTh = clamp(rho / r, 0.0, 1.0);
        float cosTh = clamp(z / r, -1.0, 1.0);
        float az = atan(dot(eq, vAx), dot(eq, uAx));

        // 1. Thompson-Lyutikov-Kulkarni (2002) Globally Twisted Force-Free Dipole Flux Ropes
        // Field-line label L = r / sin^(2/p)(theta) with twist index p = 0.82 -> 2/p = 2.44
        float sPow = pow(max(sinTh, 0.04), 2.44);
        float Lshell = r / max(sPow, 0.004);
        // Azimuthal crustal shear twist: northern & southern footpoints twisted by Delta_phi
        float twistAngle = az + cosTh * (1.55 + 0.55 * sin(uTime * 0.45));

        vec2 uv = vec2(fract(twistAngle / (2.0 * PI) + 0.5), clamp(0.5 + cosTh * 0.48, 0.02, 0.98));
        vec4 diff = texture2D(uDiffTex, uv);
        float diffV = smoothstep(0.05, 0.48, diff.g);
        float diffRidge = smoothstep(0.06, 0.45, diff.b);

        // 8 razor-crisp helical magnetic flux ropes arching from magnetic north to south on two L-shells
        float ropeAz = pow(0.5 + 0.5 * cos(twistAngle * 8.0), 14.0);
        float shell1 = exp(-pow((Lshell - 0.54) / 0.042, 2.0));
        float shell2 = exp(-pow((Lshell - 0.86) / 0.054, 2.0)) * 0.85;
        float fluxRopes = (shell1 + shell2) * (0.12 + 2.85 * ropeAz) * smoothstep(0.07, 0.15, r) * (1.0 - smoothstep(0.86, 0.98, r));

        // 2. Seismic Crustal QPO Alfvén Wave Pulses racing along the twisted ropes!
        float alfvenTravel = pow(0.5 + 0.5 * cos(abs(cosTh) * 18.0 - uTime * 3.8), 4.0);
        float quakeRing = exp(-pow((r - (0.18 + fract(uTime * 0.24) * 0.72)) / 0.024, 2.0)) * exp(-pow(cosTh / 0.38, 2.0)) * (0.45 + 1.45 * uQpoPulse);

        // 3. Polar Hard-X-Ray / Gamma Fireball Plumes along +/- magAxis
        float polarCone = exp(-pow(rho / (0.032 + abs(z) * 0.16), 2.0)) * smoothstep(0.08, 0.18, abs(z)) * (1.0 - smoothstep(0.55, 0.90, abs(z)));
        float pairCorona = exp(-pow(r / 0.16, 2.0)) * (0.45 + 0.85 * uQpoPulse);

        // 4. IPT F4 24-cell / 4-fold cuboctahedral crystalline strain cage when uLens -> 1
        float f4Az = exp(-pow(abs(fract(twistAngle * 4.0 / (2.0 * PI) + 0.5) - 0.5) * 2.0 / 0.09, 2.0));
        float f4Lat = exp(-pow(abs(fract(abs(cosTh) * 4.0) - 0.5) * 2.0 / 0.10, 2.0));
        float iptCage = (shell1 + shell2) * max(f4Az, f4Lat) * (0.65 + 0.8 * diffRidge) * uLens;

        float ropeDens = fluxRopes * (0.95 + 1.25 * alfvenTravel * (0.45 + uQpoPulse)) * (0.72 + 0.65 * diffV);
        float totalDens = (ropeDens * 2.25 + quakeRing * 1.15 + polarCone * 1.45 + pairCorona * 0.75 + iptCage * 1.55)
                        * (0.76 + 0.30 * uCoherence);

        if (totalDens > 0.008) {
          // Empirical Magnetar high-energy palette:
          // Deep ultraviolet-indigo twisted ropes -> electric cyan-blue Alfvén bursts -> incandescent violet-white X-ray core & quake shocks
          vec3 cRope = mix(vec3(0.28, 0.22, 0.98), vec3(0.16, 0.88, 1.0), clamp(alfvenTravel * 0.85 + uQpoPulse * 0.35, 0.0, 1.0));
          vec3 cQuake = mix(vec3(0.86, 0.24, 1.0), vec3(0.82, 0.98, 1.0), clamp(uQpoPulse, 0.0, 1.0));
          vec3 cCore = vec3(0.76, 0.94, 1.0);

          vec3 empCol = (cRope * ropeDens * 1.55 + cQuake * (quakeRing * 1.25 + polarCone * 1.15) + cCore * pairCorona)
                      / max(0.01, ropeDens * 1.55 + quakeRing * 1.25 + polarCone * 1.15 + pairCorona);
          vec3 iptCol = iptSpectrum(fract(Lshell * 0.95 + diffRidge * 0.35 + uLemState * 0.28)) * 1.38
                      + vec3(0.84, 0.96, 1.0) * (iptCage * 0.55 + quakeRing * 0.45);
          vec3 col = mix(empCol, iptCol, uLens);

          float stepDens = totalDens * (dt / uRadius) * 2.2;
          accum += trans * col * stepDens * 1.15;
          trans *= exp(-stepDens * mix(0.52, 0.30, uLens));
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
`;function G(d,h={}){const{radius:c=68,initialLens:g=.25,opacity:x=.94,diffusionSize:w=256}=h,l=C(d,{size:w,symmetryOrder:4,seed:18.06}),e={uCamLocal:{value:new z(0,0,120)},uQuality:L,uRadius:{value:c},uTime:{value:0},uLens:{value:g},uOpacity:{value:x},uCoherence:{value:1},uLemState:{value:.5},uQpoPulse:{value:.5},uDiffTex:{value:l.texture}},o=new S(new D(c,48,32),new A({uniforms:e,vertexShader:Q,fragmentShader:_,transparent:!0,depthWrite:!1,side:R,blending:P}));o.frustumCulled=!1,o.renderOrder=3;const a=new M;a.name="magnetar-sgr1806-20",a.add(o);const u=new k;let s=0,r=!1,p=0;return{object3D:a,uniforms:e,get visible(){return a.visible},set visible(t){a.visible=!!t},setLens(t){e.uLens.value=Math.max(0,Math.min(1,Number(t)))},setOpacity(t){e.uOpacity.value=Math.max(.05,Math.min(1.5,Number(t)))},tick(t,b={}){const{lemState:f=.5,coherence:m=1,qpoPulse:n=.5,camera:v=null,stepDiffusion:y=!0}=b;if(s+=Math.min(t,.05),p++,!r||y&&p%2===0){const i=T({solid:"octahedron",lemState:f,coherence:m,dustPulse:n,anisotropy:.45+e.uLens.value*.25});l.step({iterations:r?2:34,Du:i.Du,Dv:i.Dv,feed:i.feed,kill:i.kill,symmetryOrder:4,anisotropy:i.anisotropy,pulse:n,time:s}),r=!0}e.uDiffTex.value=l.texture,e.uTime.value=s,e.uCoherence.value=m,e.uLemState.value=f,e.uQpoPulse.value=n,v&&(a.updateMatrixWorld(),u.copy(a.matrixWorld).invert(),e.uCamLocal.value.copy(v.position).applyMatrix4(u))},dispose(){l.dispose(),o.geometry.dispose(),o.material.dispose()}}}export{G as createMagnetarNebula};
