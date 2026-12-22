import{S as w}from"./volumetricQuality-shLf-tXR.js";import{N as y}from"./spectralEngine-ChH0Mb_3.js";import{c as L,a as C}from"./gpuDiffusion-BOOnqkdW.js";import{e as M,c as S,N as E,R as B,V as d,M as T,G as N,r as k}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const O=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,R=`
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
  ${y}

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

  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.05 + vec3(2.2, -1.5, 2.8);
      a *= 0.5;
    }
    return v;
  }

  float ridged(vec3 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) {
      float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
      v += a * n * n;
      p = p * 2.16 + vec3(1.7, 2.8, -2.2);
      a *= 0.48;
    }
    return v;
  }

  float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
    vec3 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - r;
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

  // Returns vec4(emit.rgb, absorbDensity)
  vec4 sampleComplexNebula(vec3 p, float diffVal, float t) {
    float r = length(p);
    if (r > 0.99) return vec4(0.0);
    vec3 emit = vec3(0.0);
    float absorb = 0.0;
    float sphereFade = smoothstep(0.98, 0.72, r);
    float depthEnv = exp(-pow(p.z / 0.46, 2.0)) * sphereFade;

    // ------------------------------------------------------------------
    // MODE 0: OMEGA / SWAN NEBULA (M17 · NGC 6618)
    // Blazing edge-on white-pink ionization bar + arched rose swan neck + dark bay
    // ------------------------------------------------------------------
    if (uMode == 0) {
      float turb = fbm(p * 4.0 + vec3(0.0, t * 0.02, 0.0));
      float wisps = ridged(p * 6.5 - vec3(1.1, 2.2, 0.6));

      // Blazing edge-on ionization bar ("swan body"): diagonal wedge from (-0.06, 0.02) to (-0.30, 0.42)
      float dBar = sdCapsule(p, vec3(-0.04, 0.04, 0.0), vec3(-0.30, 0.44, 0.0), 0.11);
      float barCore = exp(-pow(max(0.0, dBar + 0.04) / 0.10, 2.0)) * (0.72 + 0.75 * wisps) * depthEnv;

      // Sweeping arched swan neck curving up-left, over the top, and right
      vec3 ap = p - vec3(-0.10, 0.30, 0.0);
      float ar = length(ap * vec3(0.85, 1.05, 1.25));
      float arch = exp(-pow((ar - 0.34 + 0.08 * (turb - 0.5)) / 0.17, 2.0)) * smoothstep(-0.18, 0.18, ap.y) * (0.52 + 1.05 * turb) * depthEnv;

      // Secondary lower-right rose cloud patch separated by the dark foreground bay
      vec3 lp = p - vec3(0.28, -0.34, 0.02);
      float lowerLobe = exp(-dot(lp, lp) * 7.8) * (0.50 + 1.05 * turb) * depthEnv;

      // Dense foreground dark molecular bay (M17SW) strictly in FRONT (z = +0.16)
      vec3 dp = p - vec3(0.14, -0.08, 0.16);
      float darkBay = exp(-dot(dp * vec3(1.2, 1.5, 2.2), dp * vec3(1.2, 1.5, 2.2)) * 9.0) * (0.65 + 0.75 * turb);

      vec3 colRose = vec3(1.00, 0.18, 0.44);
      vec3 colBlush = vec3(1.00, 0.62, 0.78);
      vec3 colHot = vec3(0.96, 0.88, 1.00);

      emit += mix(colRose, colBlush, wisps * 0.50) * (arch * 1.65 + lowerLobe * 1.35);
      emit += mix(colBlush, colHot, exp(-max(0.0, dBar + 0.06) * 14.0)) * barCore * 1.95;
      absorb = darkBay * 9.5 + smoothstep(0.66, 0.90, turb) * 0.75;
    }

    // ------------------------------------------------------------------
    // MODE 1: LAGOON NEBULA (M8 · NGC 6523)
    // Lush magenta-pink basin + brilliant white-violet Hourglass core + diagonal dark lagoon rift
    // ------------------------------------------------------------------
    else if (uMode == 1) {
      float turb = fbm(p * 4.0 + vec3(t * 0.02, 0.0, 0.0));
      float wisps = ridged(p * 6.8 + vec3(0.8, -1.8, 1.4));

      float er = length(p * vec3(1.20, 0.86, 1.25));
      float basin = exp(-er * er * 3.6) * (0.48 + 1.05 * turb) * sphereFade;
      float innerGlow = exp(-er * er * 10.5) * (0.60 + 0.82 * wisps);

      vec3 hp = p - vec3(0.09, 0.11, -0.04);
      float hr = length(hp);
      float hourglass = exp(-hr * hr * 36.0) * (0.80 + 0.65 * wisps) + exp(-hr * hr * 125.0) * 1.1;

      // Iconic diagonal dark dust rift ("the Lagoon") in FOREGROUND (z = +0.16)
      float dLagoon = abs(p.y + 0.06 - 0.34 * p.x + 0.07 * (turb - 0.5));
      float lagoonRift = exp(-pow(dLagoon / 0.062, 2.0)) * exp(-pow((p.x + 0.02) / 0.44, 2.0))
                       * exp(-pow((p.z - 0.16) / 0.18, 2.0));
      float glob = smoothstep(0.75, 0.89, ridged(p * 12.0)) * exp(-er * er * 8.0) * exp(-pow((p.z - 0.14) / 0.22, 2.0));

      vec3 colMagenta = vec3(0.92, 0.14, 0.48);
      vec3 colLavender = vec3(0.96, 0.54, 0.86);
      vec3 colCore = vec3(0.98, 0.90, 1.00);

      emit += mix(colMagenta, colLavender, innerGlow * 0.62) * (basin * 1.38 + innerGlow * 0.96);
      emit += colCore * hourglass * 1.42;
      absorb = lagoonRift * 10.5 + glob * 9.0;
    }

    // ------------------------------------------------------------------
    // MODE 2: NORTH AMERICA (NGC 7000) & PELICAN (IC 5070) NEBULAE
    // Giant pink H II continent + blazing Cygnus Wall + dark LDN 935 Gulf of Mexico bay
    // ------------------------------------------------------------------
    else if (uMode == 2) {
      float turb = fbm(p * 4.0 + vec3(0.0, t * 0.02, 0.0));
      float detail = ridged(p * 7.2 + vec3(1.5, 0.9, -1.2));

      vec3 wp = p + 0.07 * vec3(turb - 0.5, detail - 0.5, 0.0);
      float northMass = exp(-dot((wp - vec3(-0.06, 0.22, -0.06)) * vec3(1.25, 1.15, 1.6), (wp - vec3(-0.06, 0.22, -0.06)) * vec3(1.25, 1.15, 1.6)) * 5.6);
      float mexico = exp(-pow(max(0.0, sdCapsule(wp, vec3(-0.20, 0.06, -0.06), vec3(-0.08, -0.34, -0.06), 0.10)) / 0.10, 2.0));
      float continent = clamp(northMass * 1.25 + mexico * 1.10, 0.0, 1.45) * (0.50 + 0.95 * turb) * depthEnv;

      float cygWall = exp(-pow(abs(sdCapsule(wp, vec3(-0.14, -0.02, -0.04), vec3(-0.05, -0.32, -0.04), 0.07)) / 0.050, 2.0))
                    * (0.65 + 0.90 * detail) * depthEnv;

      vec3 pp = wp - vec3(0.36, -0.10, -0.04);
      float pelican = exp(-dot(pp * vec3(1.5, 1.05, 1.6), pp * vec3(1.5, 1.05, 1.6)) * 8.4) * (0.48 + 1.05 * turb) * depthEnv;

      // Iconic dark foreground LDN 935 ("Gulf of Mexico") dust bay strictly in FRONT (z = +0.16)
      float dGulf = sdCapsule(wp, vec3(0.10, -0.04, 0.16), vec3(0.24, -0.44, 0.16), 0.12);
      float dBay2 = length((wp - vec3(0.06, -0.12, 0.16)) * vec3(1.1, 1.3, 2.0)) - 0.14;
      float gulfDark = smoothstep(0.08, -0.06, min(dGulf, dBay2)) * (0.72 + 0.65 * turb);

      vec3 colPink = vec3(1.00, 0.18, 0.54);
      vec3 colBright = vec3(1.00, 0.66, 0.88);
      vec3 colWall = vec3(1.00, 0.82, 0.94);

      emit += mix(colPink, colBright, smoothstep(0.25, 0.95, northMass + detail * 0.35)) * (continent * 1.40 + pelican * 1.20);
      emit += colWall * cygWall * 1.15;
      absorb = gulfDark * 16.0 + smoothstep(0.72, 0.92, turb) * 0.55;
    }

    // ------------------------------------------------------------------
    // MODE 3: SOUL NEBULA (IC 1848 · WESTERHOUT 5)
    // Twin wind-blown [O III] blue caverns framed & bridged by blazing golden-orange S II/Hα fronts
    // ------------------------------------------------------------------
    else if (uMode == 3) {
      float turb = fbm(p * 4.2 + vec3(0.0, t * 0.02, 0.0));
      float wisps = ridged(p * 6.8 - vec3(1.3, 1.9, 0.7));
      vec3 wp = p + 0.075 * vec3(turb - 0.5, wisps - 0.5, 0.0);

      float rTop = length((wp - vec3(0.14, 0.34, -0.04)) * vec3(1.05, 1.15, 1.35));
      float rBot = length((wp - vec3(-0.10, -0.22, -0.04)) * vec3(0.95, 0.85, 1.30));

      float blueTop = exp(-rTop * rTop * 12.5) * (0.55 + 0.85 * wisps) * depthEnv;
      float blueBot = exp(-rBot * rBot * 6.8) * (0.52 + 0.95 * turb) * depthEnv;

      float rimTop = exp(-pow((rTop - 0.27) / 0.080, 2.0)) * depthEnv;
      float rimBot = exp(-pow((rBot - 0.37) / 0.090, 2.0)) * depthEnv;
      float bridge = exp(-pow(max(0.0, sdCapsule(wp, vec3(-0.34, 0.14, -0.02), vec3(0.32, -0.02, -0.02), 0.075)) / 0.080, 2.0)) * depthEnv;
      float goldFront = (rimTop * 1.05 + rimBot * 1.15 + bridge * 1.45) * (0.58 + 1.05 * wisps);

      // Sweeping dark foreground molecular dust cliff rising from bottom-right with billowing wisps
      float darkSlope = smoothstep(-0.18, 0.24, p.x - 0.78 * p.y - 0.36 + 0.22 * (turb - 0.5) + 0.10 * (wisps - 0.5))
                      * exp(-pow((p.z - 0.16) / 0.24, 2.0)) * sphereFade;

      vec3 colO3 = vec3(0.24, 0.64, 0.98);
      vec3 colO3Core = vec3(0.76, 0.90, 1.00);
      vec3 colGold = vec3(1.00, 0.48, 0.05);
      vec3 colAmber = vec3(0.92, 0.24, 0.05);

      emit += mix(colO3, colO3Core, clamp(blueTop + blueBot, 0.0, 1.0) * 0.52) * (blueTop * 1.65 + blueBot * 1.58);
      emit += mix(colAmber, colGold, wisps * 0.68) * goldFront * 1.88;
      absorb = darkSlope * (6.2 + 5.5 * turb);
    }

    // ------------------------------------------------------------------
    // MODE 4: CALIFORNIA NEBULA (NGC 1499 · ξ PERSEI)
    // Long sweeping diagonal crimson-pink Hα molecular filament ribbon
    // ------------------------------------------------------------------
    else {
      float turb = fbm(p * 4.2 + vec3(t * 0.02, 0.0, 0.0));
      float stria = ridged(vec3(p.x * 5.6 + p.y * 3.4, p.y * 7.8 - p.x * 4.4, p.z * 4.0));

      float ca = 0.84, sa = 0.54;
      vec3 q = vec3(p.x * ca - p.y * sa, p.x * sa + p.y * ca, p.z);
      float xCurve = 0.08 * sin(q.y * 3.6 + 0.6) + 0.065 * (turb - 0.5);
      float ribbonW = 0.13 + 0.06 * smoothstep(-0.6, 0.5, q.y);
      float across = exp(-pow((q.x - xCurve) / ribbonW, 2.0));
      float along = smoothstep(0.84, 0.48, abs(q.y));
      float ribbon = across * along * exp(-pow(q.z / 0.30, 2.0)) * sphereFade;

      float brightEdge = exp(-pow((q.x - xCurve - ribbonW * 0.55) / 0.050, 2.0)) * along * exp(-pow(q.z / 0.28, 2.0)) * sphereFade;

      vec3 colCrimson = vec3(1.00, 0.08, 0.40);
      vec3 colMagenta = vec3(1.00, 0.34, 0.62);
      vec3 colBright = vec3(1.00, 0.68, 0.84);

      emit += mix(colCrimson, colMagenta, stria * 0.62) * ribbon * (0.55 + 1.35 * stria) * 1.50;
      emit += colBright * brightEdge * (0.65 + 0.90 * stria) * 1.10;
      absorb = smoothstep(0.68, 0.90, turb) * ribbon * 0.95;
    }

    // Seamless Empirical <-> IPT Standing-Wave Lens blend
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
        vec4 s = sampleComplexNebula(p, diffVal, uTime);
        float hotMask = clamp(max(s.r, max(s.g, s.b)) * 0.30, 0.0, 1.0);
        s = applySixBandNebulaPhysics(s, uWavelength, hotMask);
        float sigmaT = s.a + 0.16 * max(s.r, max(s.g, s.b));
        acc += trans * s.rgb * ds * 1.15;
        trans *= exp(-sigmaT * ds * 1.45);
        if (trans < 0.015) break;
      }
      t += dt;
    }

    vec3 col = acc / (1.0 + acc * 0.68);
    float alpha = clamp((1.0 - trans) + max(col.r, max(col.g, col.b)) * 0.92, 0.0, 1.0) * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`;function W(m,t={}){const p=t.radius??68,c=t.mode??0,h=t.diffusionSize??256,r=L(m,{size:h,seed:709+c*43}),s=new M(p,48,32),e=new S({vertexShader:O,fragmentShader:R,uniforms:{uCamLocal:{value:new d},uQuality:w,uRadius:{value:p},uTime:{value:0},uLens:{value:t.initialLens??0},uOpacity:{value:t.opacity??.94},uCoherence:{value:.72},uLemState:{value:.5},uWavelength:{value:0},uMode:{value:c},uDiffTex:{value:r.texture}},transparent:!0,depthWrite:!1,side:B,blending:E}),n=new T(s,e);n.renderOrder=1,n.frustumCulled=!1;const o=new N;o.name="ComplexNebula_Mode"+c,o.add(n);const f=new k,u=new d;let i=!0;return{object3D:o,get visible(){return i},set visible(a){i=!!a,o.visible=i},setLens(a){e.uniforms.uLens.value=Math.max(0,Math.min(1,a))},setOpacity(a){e.uniforms.uOpacity.value=Math.max(0,Math.min(1,a))},tick(a,l={}){if(!i)return;const b=Math.min(.05,Math.max(.001,a||.016));e.uniforms.uTime.value+=b;const v=l.coherence??.72,g=l.lemState??.5;e.uniforms.uCoherence.value=v,e.uniforms.uLemState.value=g;const x=C(v);r.step(1,x),e.uniforms.uDiffTex.value=r.texture,l.camera&&(o.updateWorldMatrix(!0,!1),f.copy(o.matrixWorld).invert(),u.copy(l.camera.position).applyMatrix4(f),e.uniforms.uCamLocal.value.copy(u))},dispose(){s.dispose(),e.dispose(),r.dispose()}}}export{W as createComplexNebula};
