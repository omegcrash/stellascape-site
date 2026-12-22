import{S as w}from"./volumetricQuality-BxkhZy23.js";import{c as C,a as y}from"./gpuDiffusion-Gt2Z-wue.js";import{e as R,c as S,N as L,R as z,V as m,M as F,G as M,r as B}from"./three.core-850zSwc6.js";import"./constants-CCnRpzce.js";const D=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,E=`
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
      p = p * 2.04 + vec3(2.3, -1.6, 2.7);
      a *= 0.5;
    }
    return v;
  }

  float ridged(vec3 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) {
      float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
      v += a * n * n;
      p = p * 2.16 + vec3(1.9, 2.7, -2.1);
      a *= 0.48;
    }
    return v;
  }

  // Smooth minimum for organic sculpted 3D dust silhouettes
  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  // 3D capsule SDF from point a to b with radius r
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
  vec4 samplePillarNebula(vec3 p, float diffVal, float t) {
    float r = length(p);
    if (r > 0.99) return vec4(0.0);
    vec3 emit = vec3(0.0);
    float absorb = 0.0;
    float sphereFade = smoothstep(0.98, 0.72, r);

    // ------------------------------------------------------------------
    // MODE 0: HORSEHEAD NEBULA (Barnard 33 / IC 434 & NGC 2023)
    // Blazing crimson-magenta IC 434 curtain + dark 3D horsehead pillar + blue NGC 2023
    // ------------------------------------------------------------------
    if (uMode == 0) {
      float turb = fbm(p * 4.4 + vec3(0.0, t * 0.02, 0.0));
      float stria = ridged(vec3(p.x * 3.8 + p.y * 1.6, p.y * 7.2, p.z * 3.0));

      // Diagonal molecular ridge border sloping downward from left to right with billowing turbulent dust edge
      float ridgeWisp = 0.095 * (turb - 0.5) + 0.045 * (ridged(p * 8.5) - 0.5);
      float yRidge = 0.10 - 0.50 * p.x + ridgeWisp;

      // Blazing magenta-crimson IC 434 curtain positioned BEHIND the Horsehead (z ~ -0.18)
      float curtainZ = exp(-pow((p.z + 0.18) / 0.30, 2.0));
      float aboveRidge = smoothstep(yRidge - 0.09, yRidge + 0.14, p.y);
      float curtain = aboveRidge * curtainZ * (0.68 + 0.85 * stria) * sphereFade;
      float ridgeRim = exp(-pow((p.y - yRidge) / 0.058, 2.0)) * exp(-pow((p.z + 0.04) / 0.25, 2.0)) * sphereFade;

      // Dark lower Orion B molecular shelf below the ridge
      float lowerCloud = smoothstep(yRidge + 0.05, yRidge - 0.15, p.y) * exp(-pow((p.z - 0.10) / 0.30, 2.0)) * sphereFade;

      // Sculpted 3D Barnard 33 Horsehead dark dust pillar in FOREGROUND (z = +0.16)
      vec3 hp = p - vec3(0.18, -0.02, 0.16);
      float dBase = sdCapsule(hp, vec3(0.05, -0.36, 0.0), vec3(0.02, -0.02, 0.0), 0.13);
      float dNeck = sdCapsule(hp, vec3(0.02, -0.04, 0.0), vec3(-0.01, 0.18, 0.0), 0.088);
      float dCrown = length(hp - vec3(-0.01, 0.22, 0.0)) - 0.084;
      float dSnout = sdCapsule(hp, vec3(-0.03, 0.21, 0.0), vec3(-0.155, 0.14, 0.0), 0.046);
      float dEar = sdCapsule(hp, vec3(0.03, 0.25, 0.0), vec3(0.058, 0.31, 0.0), 0.025);
      float dHorse = smin(smin(dBase, dNeck, 0.05), smin(smin(dCrown, dSnout, 0.035), dEar, 0.02), 0.04);
      dHorse += 0.036 * (fbm(hp * 13.0) - 0.5) + 0.016 * (ridged(hp * 20.0) - 0.5);

      float horseBody = smoothstep(0.034, -0.026, dHorse);
      float horseRim = exp(-pow(dHorse / 0.028, 2.0)) * smoothstep(-0.06, 0.16, hp.y);

      // Luminous sapphire-blue reflection nebula NGC 2023 nestled lower-left
      vec3 np = p - vec3(-0.34, -0.24, 0.14);
      float nr = length(np);
      float ngc2023 = exp(-nr * nr * 30.0) * (0.65 + 0.95 * fbm(np * 9.0)) + exp(-nr * nr * 130.0) * 1.45;
      float ngc2023Dust = smoothstep(0.56, 0.82, fbm(np * 12.0)) * exp(-nr * nr * 38.0);

      vec3 colIC434 = vec3(1.00, 0.06, 0.32);
      vec3 colRim = vec3(1.00, 0.44, 0.54);
      vec3 colShelf = vec3(0.28, 0.06, 0.10);
      vec3 colBlue = vec3(0.30, 0.70, 1.00);
      vec3 colBlueCore = vec3(0.86, 0.96, 1.00);

      emit += colIC434 * curtain * 1.75;
      emit += colRim * (ridgeRim * (0.75 + 0.65 * turb) + horseRim * 1.35);
      emit += colShelf * lowerCloud * (0.45 + 0.55 * turb) * 0.65;
      emit += mix(colBlue, colBlueCore, exp(-nr * nr * 90.0)) * ngc2023 * 1.95;

      absorb = horseBody * 24.0 + lowerCloud * (1.2 + 1.0 * turb) + ngc2023Dust * 2.2;
    }

    // ------------------------------------------------------------------
    // MODE 1: TRIFID NEBULA (M20 · NGC 6514)
    // 3-lobed crimson H II globe trisected by Barnard 85 dust lanes + blue reflection nebula
    // ------------------------------------------------------------------
    else if (uMode == 1) {
      float turb = fbm(p * 4.4 + vec3(t * 0.02, 0.0, 0.0));
      float wisps = ridged(p * 7.0 - vec3(1.2, 2.0, 0.5));

      // Crimson emission nebula centered lower-right (z ~ -0.06)
      vec3 ep = p - vec3(0.10, -0.10, -0.06);
      float er = length(ep);
      float emCloud = exp(-er * er * 6.2) * (0.50 + 0.98 * turb) * sphereFade;
      float emCore = exp(-er * er * 24.0) * (0.65 + 0.65 * wisps);

      // Iconic 3-way converging Barnard 85 dark dust lanes with gnarled organic cloud wisps!
      vec2 warp2 = 0.095 * vec2(fbm(p * 7.2) - 0.5, fbm(p * 7.2 + 4.2) - 0.5)
                 + 0.032 * vec2(ridged(p * 14.0) - 0.5, ridged(p * 14.0 + 2.7) - 0.5);
      vec2 e2 = (p.xy - vec2(0.10, -0.10)) + warp2;
      float wLane = 0.022 + 0.016 * turb;
      float lane1 = exp(-pow(abs(dot(e2, normalize(vec2(0.86, 0.50)))) / wLane, 2.0)) * smoothstep(-0.04, 0.06, dot(e2, normalize(vec2(-0.50, 0.86))));
      float lane2 = exp(-pow(abs(dot(e2, normalize(vec2(-0.88, 0.47)))) / wLane, 2.0)) * smoothstep(-0.04, 0.06, dot(e2, normalize(vec2(-0.47, -0.88))));
      float lane3 = exp(-pow(abs(dot(e2, normalize(vec2(0.12, -0.99)))) / wLane, 2.0)) * smoothstep(-0.04, 0.06, dot(e2, normalize(vec2(0.99, 0.12))));
      float hub = exp(-length(e2) * length(e2) * 210.0);
      float lanes = clamp((lane1 + lane2 + lane3 + hub * 0.85) * (0.55 + 0.85 * fbm(p * 11.0)), 0.0, 1.0)
                  * exp(-pow((p.z - 0.16) / 0.18, 2.0))
                  * smoothstep(0.56, 0.22, length(e2));

      // Powder-blue reflection nebula lobe perched at upper-left (NGC 6514-R)
      vec3 rp = p - vec3(-0.24, 0.28, -0.02);
      float rr = length(rp * vec3(0.95, 1.12, 1.05));
      float refCloud = exp(-rr * rr * 6.5) * (0.58 + 1.15 * wisps) * sphereFade;
      float refCore = exp(-rr * rr * 26.0) * (0.65 + 0.65 * turb);

      vec3 colCrimson = vec3(1.00, 0.10, 0.34);
      vec3 colPinkCore = vec3(1.00, 0.60, 0.72);
      vec3 colRefBlue = vec3(0.28, 0.56, 1.00);
      vec3 colRefLight = vec3(0.80, 0.90, 1.00);

      emit += mix(colCrimson, colPinkCore, emCore * 0.58) * (emCloud * 1.85 + emCore * 1.15);
      emit += mix(colRefBlue, colRefLight, refCore * 0.58) * (refCloud * 1.75 + refCore * 1.05);

      absorb = lanes * 19.0 + smoothstep(0.66, 0.90, turb) * 0.75;
    }

    // ------------------------------------------------------------------
    // MODE 2: CONE & FOX FUR NEBULA (NGC 2264)
    // Sharp silhouetted Cone dust pillar + glowing red Hα sea + blue Fox Fur haze
    // ------------------------------------------------------------------
    else if (uMode == 2) {
      float turb = fbm(p * 4.2 + vec3(0.0, t * 0.02, 0.0));
      float wisps = ridged(p * 6.8 + vec3(1.5, -1.2, 0.8));

      float diag = exp(-pow((p.x * 0.52 + p.y * 0.34) / 0.54, 2.0)) * exp(-pow((p.z + 0.10) / 0.38, 2.0));
      float haSea = diag * (0.48 + 1.08 * turb) * sphereFade;

      // Razor-sharp dark Cone Nebula pillar in FOREGROUND (z = +0.16) pointing up-left from bottom-right!
      vec3 tip = vec3(0.14, -0.10, 0.16);
      vec3 axis = normalize(vec3(0.38, -0.92, 0.0));
      float s = dot(p - tip, axis);
      vec3 perp = (p - tip) - s * axis;
      float dPerp = length(perp);
      float coneRad = 0.016 + 0.22 * clamp(s, 0.0, 0.85) + 0.048 * (fbm(p * 9.5) - 0.5) + 0.022 * (ridged(p * 17.0) - 0.5);
      float inCone = smoothstep(coneRad + 0.032, coneRad - 0.024, dPerp) * smoothstep(-0.03, 0.03, s) * smoothstep(0.86, 0.52, s);
      float coneRim = exp(-pow((dPerp - coneRad) / 0.030, 2.0)) * smoothstep(-0.04, 0.02, s) * smoothstep(0.60, 0.04, s)
                    + exp(-pow(length(p - tip) / 0.056, 2.0)) * 1.45;

      float dustRift = exp(-pow((p.x - 0.36 + 0.25 * p.y + 0.11 * (turb - 0.5)) / 0.11, 2.0))
                     * smoothstep(-0.2, 0.55, p.y) * exp(-pow((p.z - 0.12) / 0.22, 2.0)) * sphereFade;

      vec3 fp = p - vec3(-0.26, 0.36, 0.04);
      float fr = length(fp);
      float foxFur = exp(-fr * fr * 10.0) * (0.58 + 1.15 * wisps) * sphereFade;

      vec3 colRed = vec3(0.98, 0.09, 0.16);
      vec3 colScarlet = vec3(1.00, 0.36, 0.34);
      vec3 colFox = vec3(0.52, 0.66, 1.00);
      vec3 colFoxCore = vec3(0.90, 0.94, 1.00);

      emit += mix(colRed, colScarlet, wisps * 0.48) * haSea * 1.72;
      emit += vec3(1.00, 0.58, 0.52) * coneRim * 1.65;
      emit += mix(colFox, colFoxCore, exp(-fr * fr * 26.0)) * foxFur * 1.78;

      absorb = inCone * 21.0 + dustRift * 5.2;
    }

    // ------------------------------------------------------------------
    // MODE 3: GABRIELA MISTRAL NEBULA / COSMIC CLIFFS (NGC 3324 · CARINA)
    // Golden-orange curving ionization wall (human profile) + blue [O III] cavern + Bok globules
    // ------------------------------------------------------------------
    else {
      float turb = fbm(p * 4.2 + vec3(0.0, t * 0.02, 0.0));
      float detail = fbm(p * 8.6 - vec3(1.1, 2.3, 0.4));
      float wisps = ridged(p * 6.2);

      float y = p.y;
      float xWall = -0.16
                  + 0.36 * smoothstep(0.16, 0.68, y)
                  - 0.14 * exp(-pow((y - 0.18) / 0.14, 2.0))
                  + 0.10 * exp(-pow((y - 0.02) / 0.11, 2.0))
                  - 0.14 * smoothstep(-0.15, -0.68, y)
                  + 0.17 * (turb - 0.5)
                  + 0.085 * (detail - 0.5)
                  + 0.045 * (wisps - 0.5);

      float dx = p.x - xWall;
      float depthEnv = exp(-pow(p.z / 0.42, 2.0)) * sphereFade;

      // Luminous sky-blue [O III] ionized cavern on the right (dx > 0)
      float blueCav = smoothstep(-0.04, 0.16, dx) * exp(-pow((dx - 0.28) / 0.38, 2.0))
                    * exp(-pow((y - 0.02) / 0.56, 2.0)) * (0.55 + 0.92 * turb) * depthEnv;
      // Blazing golden-orange S II / Hα billowing ionization cliff-wall hugging dx ~ 0!
      float cliffFront = exp(-pow((dx + 0.02) / (0.068 + 0.045 * detail), 2.0)) * exp(-pow(y / 0.66, 2.0)) * (0.62 + 1.25 * wisps) * depthEnv;
      float dustSlope = smoothstep(0.03, -0.16, dx) * exp(-pow((dx + 0.24) / 0.30, 2.0))
                      * exp(-pow(y / 0.70, 2.0)) * (0.48 + 0.98 * turb) * depthEnv;

      // Crisp dark silhouetted Bok globules with wispy edges in foreground of the blue cavern!
      float gw = 0.028 * (detail - 0.5);
      float glob1 = exp(-pow((length(p - vec3(0.06, -0.02, 0.14)) + gw) / 0.052, 2.0));
      float glob2 = exp(-pow((length(p - vec3(0.18, 0.22, 0.14)) + gw) / 0.038, 2.0));
      float glob3 = exp(-pow((length(p - vec3(-0.02, -0.22, 0.14)) + gw) / 0.048, 2.0));
      float globules = clamp((glob1 + glob2 + glob3) * (0.65 + 0.75 * detail), 0.0, 1.0);

      float darkLeft = smoothstep(-0.06, -0.32, dx) * depthEnv * (0.55 + 0.85 * turb);

      vec3 colO3 = vec3(0.12, 0.68, 1.00);
      vec3 colO3Bright = vec3(0.68, 0.92, 1.00);
      vec3 colGold = vec3(1.00, 0.50, 0.05);
      vec3 colAmber = vec3(0.82, 0.26, 0.05);

      emit += mix(colO3, colO3Bright, exp(-dx * dx * 8.0) * 0.52) * blueCav * 1.62;
      emit += colGold * cliffFront * 2.05;
      emit += colAmber * dustSlope * 1.05;

      absorb = globules * 15.0 + darkLeft * 4.2;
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
        vec4 s = samplePillarNebula(p, diffVal, uTime);
        // True Multi-Wavelength physics: JWST IR (-1) turns dark pillars see-through & warms PAH dust!
        float irW = exp(-pow((uWavelength + 1.0) / 0.75, 2.0));
        float xW = clamp(uWavelength - 1.0, 0.0, 1.0);
        float origAbsorb = s.a;
        s.a *= max(0.08, 1.0 - 0.88 * irW - 0.65 * xW);
        s.rgb += vec3(1.00, 0.62, 0.22) * origAbsorb * 0.14 * irW;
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
`;function P(v,a={}){const s=a.radius??68,c=a.mode??0,h=a.diffusionSize??256,l=C(v,{size:h,seed:503+c*41}),n=new R(s,48,32),e=new S({vertexShader:D,fragmentShader:E,uniforms:{uCamLocal:{value:new m},uQuality:w,uRadius:{value:s},uTime:{value:0},uLens:{value:a.initialLens??0},uOpacity:{value:a.opacity??.94},uCoherence:{value:.72},uLemState:{value:.5},uWavelength:{value:0},uMode:{value:c},uDiffTex:{value:l.texture}},transparent:!0,depthWrite:!1,side:z,blending:L}),p=new F(n,e);p.renderOrder=1,p.frustumCulled=!1;const t=new M;t.name="PillarNebula_Mode"+c,t.add(p);const f=new B,u=new m;let r=!0;return{object3D:t,get visible(){return r},set visible(o){r=!!o,t.visible=r},setLens(o){e.uniforms.uLens.value=Math.max(0,Math.min(1,o))},setOpacity(o){e.uniforms.uOpacity.value=Math.max(0,Math.min(1,o))},tick(o,i={}){if(!r)return;const b=Math.min(.05,Math.max(.001,o||.016));e.uniforms.uTime.value+=b;const d=i.coherence??.72,g=i.lemState??.5;e.uniforms.uCoherence.value=d,e.uniforms.uLemState.value=g;const x=y(d);l.step(1,x),e.uniforms.uDiffTex.value=l.texture,i.camera&&(t.updateWorldMatrix(!0,!1),f.copy(t.matrixWorld).invert(),u.copy(i.camera.position).applyMatrix4(f),e.uniforms.uCamLocal.value.copy(u))},dispose(){n.dispose(),e.dispose(),l.dispose()}}}export{P as createPillarNebula};
