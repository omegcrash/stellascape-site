import{S as C}from"./volumetricQuality-shLf-tXR.js";import{c as L,a as T}from"./gpuDiffusion-BOOnqkdW.js";import{N as w}from"./spectralEngine-ChH0Mb_3.js";import{c as M,d as P,R as D,V as _,M as R,e as k,G as I,r as z}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const O=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  void main() {
    vLocalPos = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,W=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform sampler2D uDiffTex;
  uniform vec3 uCamLocal;
  uniform vec2 uQuality;
  uniform float uRadius;
  uniform float uTime;
  uniform float uLens;
  uniform float uCoherence;
  uniform float uOpacity;
  uniform float uWavelength;

  varying vec3 vLocalPos;
  varying vec3 vWorldPos;

  ${w}

  vec2 raySphere(vec3 ro, vec3 rd, float r) {
    float b = dot(ro, rd);
    float c = dot(ro, ro) - r * r;
    float h = b * b - c;
    if (h < 0.0) return vec2(1.0, -1.0);
    h = sqrt(h);
    return vec2(-b - h, -b + h);
  }

  // Smooth 3D value noise for molecular dust pillars
  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash3(i + vec3(0,0,0)), hash3(i + vec3(1,0,0)), f.x),
          mix(hash3(i + vec3(0,1,0)), hash3(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash3(i + vec3(0,0,1)), hash3(i + vec3(1,0,1)), f.x),
          mix(hash3(i + vec3(0,1,1)), hash3(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      s += a * noise3(p);
      p = p * 2.03 + vec3(1.7, -1.3, 0.9);
      a *= 0.5;
    }
    return s;
  }

  vec3 iptStainedGlass(float phase, float ridge, float radial) {
    vec3 a = vec3(0.40, 0.38, 0.56);
    vec3 b = vec3(0.38, 0.36, 0.36);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.08, 0.36, 0.64);
    vec3 col = a + b * cos(6.28318 * (c * (phase + radial * 0.42) + d));
    col = mix(col, vec3(0.28, 0.95, 0.88), 0.32 * ridge);
    col += vec3(0.42, 0.30, 0.08) * pow(ridge, 2.0);
    return col;
  }

  void main() {
    #include <logdepthbuf_fragment>

    vec3 ro = uCamLocal;
    vec3 rd = normalize(vLocalPos - ro);
    vec2 hit = raySphere(ro, rd, uRadius);
    if (hit.y < 0.0) discard;

    float tStart = max(0.0, hit.x);
    float tEnd = hit.y;
    float marchLen = tEnd - tStart;
    if (marchLen <= 0.001) discard;

    const int MAX_STEPS = 96;
    int activeSteps = int(clamp(uQuality.x, 28.0, 96.0));
    float dt = marchLen / float(activeSteps);
    float jitter = fract(sin(dot(floor(gl_FragCoord.xy), vec2(127.1, 311.7))) * 43758.5453);

    vec3 accumColor = vec3(0.0);
    float transmittance = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (i >= activeSteps) break;
      float t = tStart + (float(i) + 0.5 + (jitter - 0.5) * uQuality.y) * dt;
      vec3 p = ro + rd * t;
      vec3 q = p / uRadius;
      float r = length(q);
      if (r >= 0.995) continue;

      // Sculpt an open central ionized cradle (keeps all 7 crystal stars razor-sharp on deep black space!)
      // framed by crisp billowing H II ionization fronts & dark molecular lanes
      float cavity = smoothstep(0.26, 0.54, r);
      float outerFade = 1.0 - smoothstep(0.68, 0.96, r);
      float diskBias = exp(-abs(q.y) * 2.8) * 0.80 + 0.20;

      // Sample live GPU anisotropic diffusion field in cylindrical-spherical coordinates
      float phi = atan(q.z, q.x);
      vec2 uv = vec2(
        0.5 + 0.45 * cos(phi + uTime * 0.03) * r,
        0.5 + 0.45 * sin(phi + uTime * 0.03) * r
      );
      vec4 diff = texture2D(uDiffTex, uv);
      float morph = smoothstep(0.12, 0.55, diff.g);
      float ridge = smoothstep(0.08, 0.48, diff.b);

      // 3D molecular dust pillars & crisp ionization front (high contrast against black space)
      float cloud = fbm(q * 3.8 + vec3(uTime * 0.018, -uTime * 0.01, 0.0));
      float front = exp(-pow((r - (0.56 + 0.14 * (cloud - 0.5))) * 9.0, 2.0)) * diskBias;
      float wisps = smoothstep(0.50, 0.84, cloud) * cavity * outerFade * diskBias;

      // Crisp resonant harmonic rings in Hybrid / IPT lens
      float ringWave = pow(max(0.0, cos(r * 24.0 - uTime * 0.45 + 0.4 * sin(phi * 5.0))), 8.0);
      float geoRing = ringWave * cavity * outerFade * exp(-abs(q.y) * 5.0);

      float density = (wisps * (0.25 + 0.75 * morph) + front * (0.35 + 0.85 * ridge)) * (0.55 + 0.45 * uCoherence);
      density += geoRing * (0.10 + 0.72 * uLens);

      if (density > 0.006) {
        // Empirical Hubble/JWST H II palette:
        // Inner [O III] electric cyan-teal -> Mid H-alpha crimson-rose -> Outer golden-amber dust
        vec3 oiii = vec3(0.08, 0.76, 0.92);
        vec3 halpha = vec3(0.92, 0.18, 0.42);
        vec3 dustGold = vec3(0.98, 0.62, 0.18);
        vec3 empCol = mix(oiii, halpha, smoothstep(0.36, 0.68, r + 0.12 * cloud));
        empCol = mix(empCol, dustGold, smoothstep(0.60, 0.88, r) * (0.4 + 0.6 * ridge));
        empCol *= (0.45 + 0.85 * front + 0.65 * ridge);

        float phase = fract(phi / (2.0 * PI) + 0.25 * morph + 0.06 * uTime);
        vec3 iptCol = iptStainedGlass(phase, max(ridge, geoRing), r);
        vec3 emit = mix(empCol, iptCol, uLens);

        vec4 spec = applySixBandNebulaPhysics(
          vec4(emit, wisps * 10.0 + front * 5.0),
          uWavelength,
          clamp(front * 0.85 + ridge * 0.45, 0.0, 1.0)
        );
        emit = spec.rgb;

        float stepAlpha = 1.0 - exp(-density * 1.45 * (dt / uRadius));
        accumColor += transmittance * emit * stepAlpha * 1.35;
        transmittance *= (1.0 - stepAlpha * 0.72);
        if (transmittance < 0.05) break;
      }
    }

    float alpha = clamp((1.0 - transmittance) * uOpacity, 0.0, 0.82);
    if (alpha < 0.005) discard;
    vec3 mapped = accumColor / (vec3(1.0) + accumColor * 0.75);
    gl_FragColor = vec4(pow(clamp(mapped, 0.0, 1.0), vec3(2.2)) * 1.18, alpha);
  }
`;function B(d,v={}){const{radius:l=86,initialLens:h=.25,opacity:y=.88,diffusionSize:x=256}=v,o=L(d,{size:x,symmetryOrder:5,seed:2.718}),e={uDiffTex:{value:o.texture},uCamLocal:{value:new _(0,0,l*2)},uQuality:C,uRadius:{value:l},uTime:{value:0},uLens:{value:h},uCoherence:{value:.72},uOpacity:{value:y},uWavelength:{value:0}},c=new M({uniforms:e,vertexShader:O,fragmentShader:W,transparent:!0,depthWrite:!1,side:D,blending:P}),r=new R(new k(l,36,24),c);r.frustumCulled=!1,r.renderOrder=3;const a=new I;a.name="nursery-hii-nebula",a.add(r);let s=0,n=!1;const u=new z;return{object3D:a,get visible(){return a.visible},set visible(i){a.visible=!!i},setLens(i){e.uLens.value=Math.max(0,Math.min(1,Number(i)))},setOpacity(i){e.uOpacity.value=Math.max(0,Math.min(1.5,Number(i)))},tick(i,g={}){if(!a.visible)return;s+=i;const{lemState:b=.5,coherence:p=.72,camera:f}=g,m=.35+.25*Math.sin(s*.4),t=T({solid:"dodecahedron",lemState:b,coherence:p,dustPulse:m,anisotropy:.32+e.uLens.value*.24}),S=n?2:36;n=!0,o.step({iterations:S,Du:t.Du,Dv:t.Dv,feed:t.feed,kill:t.kill,symmetryOrder:t.symmetryOrder,anisotropy:t.anisotropy,pulse:m,time:s}),e.uDiffTex.value=o.texture,e.uTime.value=s,e.uCoherence.value=p,f&&(a.updateMatrixWorld(),u.copy(a.matrixWorld).invert(),e.uCamLocal.value.copy(f.position).applyMatrix4(u))},dispose(){o.dispose(),r.geometry.dispose(),c.dispose()}}}export{B as createNurseryNebula};
