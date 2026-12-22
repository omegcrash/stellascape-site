import{S}from"./volumetricQuality-shLf-tXR.js";import{c as R,a as g}from"./gpuDiffusion-BOOnqkdW.js";import{M as W,e as D,c as k,N as L,R as M,V as P,G as z,r as T}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const C=`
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
  uniform float uWavelength;
  uniform sampler2D uDiffTex;

  varying vec3 vLocalPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash(i + vec3(0,0,0)), n100 = hash(i + vec3(1,0,0));
    float n010 = hash(i + vec3(0,1,0)), n110 = hash(i + vec3(1,1,0));
    float n001 = hash(i + vec3(0,0,1)), n101 = hash(i + vec3(1,0,1));
    float n011 = hash(i + vec3(0,1,1)), n111 = hash(i + vec3(1,1,1));
    return mix(
      mix(mix(n000, n100, f.x), mix(n010, n110, f.x), f.y),
      mix(mix(n001, n101, f.x), mix(n011, n111, f.x), f.y),
      f.z
    );
  }

  // Exact Wilkin (1996, Eq. 9) analytic bow shock radius R(theta)
  float wilkinR(float th, float r0) {
    float t = clamp(th, 0.0, 2.75);
    if (t < 0.02) return r0 * (1.0 + t * t * 0.2);
    float s = sin(t);
    float c = cos(t);
    float inside = max(0.0, 3.0 * (1.0 - t * c / max(s, 1e-4)));
    return (r0 / max(s, 1e-4)) * sqrt(inside);
  }

  vec3 iptSpectrum(float t) {
    vec3 a = vec3(0.34, 0.28, 0.42);
    vec3 b = vec3(0.46, 0.43, 0.42);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.02, 0.30, 0.64);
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

    // Star's runaway velocity vector sweeping cleanly across the frame (Spitzer side-on crescent!)
    vec3 velDir = normalize(vec3(0.95, 0.26, -0.16));
    vec3 uAx = normalize(cross(velDir, vec3(0.0, 1.0, 0.0)));
    vec3 vAx = cross(velDir, uAx);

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

      if (r < 0.99 && r > 0.08) {
        vec3 dir = p / r;
        float cosTh = clamp(dot(dir, velDir), -1.0, 1.0);
        float th = acos(cosTh);
        vec3 perp = p - dot(p, velDir) * velDir;
        float az = atan(dot(perp, vAx), dot(perp, uAx));

        // Sample GPU reaction-diffusion flowing downstream along the shock surface
        vec2 uv = vec2(fract(az / (2.0 * PI) + 0.5), fract(th / 2.6 - uTime * 0.14));
        vec4 diff = texture2D(uDiffTex, uv);
        float diffV = smoothstep(0.05, 0.48, diff.g);
        float diffRidge = smoothstep(0.06, 0.46, diff.b);

        // Standoff distance R_0 = 0.28 in normalized volume units
        float r0 = 0.28;
        float rWilk = wilkinR(th, r0);

        // Kelvin-Helmholtz & Vishniac thin-shell ripples peeling downstream from the apex
        float khWave = noise3(p * 5.4 - velDir * (uTime * 0.42)) - 0.5;
        float rPerturbed = rWilk + khWave * 0.085 * smoothstep(0.15, 1.8, th);

        // Primary Wilkin shock sheet + two nested swept acoustic dust waves behind it
        float thick = mix(0.036, 0.024, uLens) * (0.72 + 0.65 * th);
        float bow1 = exp(-pow((r - rPerturbed) / thick, 2.0));
        float bow2 = exp(-pow((r - (rPerturbed * 1.16 + 0.025)) / (thick * 1.35), 2.0)) * 0.72;
        float bow3 = exp(-pow((r - (rPerturbed * 1.34 + 0.05)) / (thick * 1.75), 2.0)) * 0.40;

        // Ambient swept ISM streaks streaming parallel to -velDir outside the shock
        float ismStream = pow(0.5 + 0.5 * cos(length(perp) * 32.0 + khWave * 5.0), 4.0)
                        * smoothstep(rPerturbed, rPerturbed + 0.16, r) * (1.0 - smoothstep(0.75, 0.98, r)) * 0.22;

        // Natural drop-off far downstream & sharp limb brightening
        float thFade = (1.0 - smoothstep(1.55, 2.25, th)) * (1.0 - smoothstep(0.84, 0.99, r));
        float apexBoost = 1.15 + 2.35 * exp(-th * th * 3.2);

        // IPT 5-fold Mach-cone standing-wave lattice when uLens -> 1
        float iptAz = exp(-pow(abs(fract(az * 5.0 / (2.0 * PI) + 0.5) - 0.5) * 2.0 / 0.09, 2.0));
        float iptArc = exp(-pow(abs(fract(th * 6.0 / PI - uTime * 0.25) - 0.5) * 2.0 / 0.11, 2.0));
        float iptGrid = (bow1 + bow2 * 0.7) * max(iptAz, iptArc) * thFade * uLens;

        // Zeta Ophiuchi Wilkin bow shock 6-band physics:
        // Spitzer/WISE MIRI (-1.35): entire dusty bow arc BLAZES | Optical: crisp fainter H-alpha/dust bow
        // Radio: synchrotron compressed apex | UV: fierce O-star wind rim | X-Ray: hot shock nose ONLY!
        float apexOnly = exp(-th * th * 4.5);
        float bowGain = 0.78 * optW + 1.15 * nircamW + 1.65 * miriW + (0.35 + 1.35 * apexOnly) * radioW + 0.85 * uvW + (0.05 + 1.45 * apexOnly) * xrayW;
        float ismGain = 0.80 * optW + 0.90 * nircamW + 1.35 * miriW + 0.55 * radioW + 0.35 * uvW + 0.02 * xrayW;

        float bowDens = (bow1 * 1.65 + bow2 + bow3) * thFade * apexBoost * (0.58 + 0.85 * diffV + 0.55 * diffRidge) * (0.72 + 0.30 * uCoherence) * bowGain;
        float totalDens = bowDens + ismStream * ismGain + iptGrid * 1.35;

        if (totalDens > 0.008) {
          float thNorm = clamp(th / 2.2, 0.0, 1.0);
          vec3 cBow = mix(vec3(1.0, 0.92, 0.56), vec3(1.0, 0.36, 0.12), smoothstep(0.0, 0.55, thNorm));
          cBow = mix(cBow, vec3(0.86, 0.16, 0.28), smoothstep(0.52, 1.0, thNorm));
          cBow = mix(cBow, mix(vec3(0.48, 0.16, 0.76), vec3(1.00, 0.74, 0.24), apexOnly), radioW * 0.88);
          cBow = mix(cBow, vec3(0.38, 0.66, 1.42), uvW * 0.78);
          cBow = mix(cBow, vec3(0.28, 0.82, 1.58), xrayW * 0.92);
          vec3 cIsm = vec3(0.18, 0.66, 0.62);

          vec3 empCol = (cBow * bowDens + cIsm * ismStream * ismGain) / max(0.01, bowDens + ismStream * ismGain);
          vec3 iptCol = iptSpectrum(fract(thNorm * 0.95 + diffV * 0.34 + uLemState * 0.28)) * 1.35
                      + vec3(0.88, 0.96, 1.0) * iptGrid * 0.55;
          vec3 col = mix(empCol, iptCol, uLens);

          float stepDens = totalDens * (dt / uRadius) * 2.15;
          accum += trans * col * stepDens * 1.15;
          trans *= exp(-stepDens * mix(0.58, 0.32, uLens));
          if (trans < 0.04) break;
        }
      }
      t += dt;
    }

    float alpha = clamp((1.0 - trans) * uOpacity, 0.0, 0.94);
    if (alpha < 0.005) discard;
    vec3 mapped = accum / (vec3(1.0) + accum * 0.68);
    gl_FragColor = vec4(pow(clamp(mapped, 0.0, 1.0), vec3(2.2)) * 1.18, alpha);
  }
`;function I(v,h={}){const{radius:l=70,initialLens:d=.25,opacity:w=.94,diffusionSize:x=256}=h,r=R(v,{size:x,symmetryOrder:5,seed:19.96}),e={uCamLocal:{value:new P(0,0,120)},uQuality:S,uRadius:{value:l},uTime:{value:0},uLens:{value:d},uOpacity:{value:w},uCoherence:{value:1},uLemState:{value:.5},uWavelength:{value:0},uDiffTex:{value:r.texture}},o=new W(new D(l,48,32),new k({uniforms:e,vertexShader:C,fragmentShader:O,transparent:!0,depthWrite:!1,side:M,blending:L}));o.frustumCulled=!1,o.renderOrder=3;const t=new z;t.name="zeta-oph-bow-shock",t.add(o);const n=new T;let s=0,c=!1,f=0;return{object3D:t,uniforms:e,get visible(){return t.visible},set visible(a){t.visible=!!a},setLens(a){e.uLens.value=Math.max(0,Math.min(1,Number(a)))},setOpacity(a){e.uOpacity.value=Math.max(.05,Math.min(1.5,Number(a)))},tick(a,b={}){const{lemState:u=.5,coherence:p=1,camera:m=null,stepDiffusion:y=!0}=b;if(s+=Math.min(a,.05),f++,!c||y&&f%2===0){const i=g({solid:"icosahedron",lemState:u,coherence:p,dustPulse:.45+.25*Math.sin(s*.9),anisotropy:.48+e.uLens.value*.24});r.step({iterations:c?2:34,Du:i.Du,Dv:i.Dv,feed:i.feed,kill:i.kill,symmetryOrder:5,anisotropy:i.anisotropy,pulse:.45,time:s}),c=!0}e.uDiffTex.value=r.texture,e.uTime.value=s,e.uCoherence.value=p,e.uLemState.value=u,m&&(t.updateMatrixWorld(),n.copy(t.matrixWorld).invert(),e.uCamLocal.value.copy(m.position).applyMatrix4(n))},dispose(){r.dispose(),o.geometry.dispose(),o.material.dispose()}}}export{I as createBowShockNebula};
