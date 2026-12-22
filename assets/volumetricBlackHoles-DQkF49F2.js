import{S as M}from"./volumetricQuality-shLf-tXR.js";import{c as L,a as j}from"./gpuDiffusion-BOOnqkdW.js";import{M as O,e as q,c as F,N,R as V,V as s,G as _,aa as E,B as G,L as I,r as J}from"./three.core-CaEsN4Mu.js";import"./constants-CCnRpzce.js";const U=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,X=`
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
  uniform int uMode;          // 0 OJ287, 1 GW150914, 2 GaiaBH3, 3 M87*, 4 CygX1, 5 TDE, 6 TON618
  uniform vec3 uPosA;         // normalized local pos of primary/moving actor (secondary BH, donor, or star)
  uniform vec3 uPosB;         // normalized local pos of second actor
  uniform float uFlare;       // 0..1 dynamic flare/chirp/burst pulse
  uniform sampler2D uDiffTex;

  varying vec3 vLocalPos;

  vec2 intersectSphere(vec3 ro, vec3 rd, float R) {
    float b = dot(ro, rd);
    float c = dot(ro, ro) - R * R;
    float h = b * b - c;
    if (h < 0.0) return vec2(-1.0);
    h = sqrt(h);
    return vec2(-b - h, -b + h);
  }

  // Distance from point p to line segment a-b
  float sdSeg(vec3 p, vec3 a, vec3 b) {
    vec3 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-5), 0.0, 1.0);
    return length(pa - ba * h);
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

    vec3 accum = vec3(0.0);
    float trans = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (i >= activeSteps) break;
      vec3 p = (ro + rd * t) / uRadius;
      float r = length(p);
      if (r < 0.99 && r > 0.03) {
        float rho = length(p.xz);
        float az = atan(p.z, p.x);
        vec2 uv = vec2(fract(az / (2.0 * PI) + 0.5), clamp(r, 0.02, 0.98));
        vec4 diff = texture2D(uDiffTex, uv);
        float diffV = smoothstep(0.06, 0.52, diff.g);
        float diffR = smoothstep(0.06, 0.45, diff.b);

        float dens = 0.0;
        vec3 col = vec3(0.0);

        if (uMode == 0) {
          // 0. OJ 287: Blazing amber-gold relativistic accretion disk + secondary BH disk-piercing double flare!
          float diskThick = 0.045 + 0.05 * rho;
          float disk = exp(-pow(p.y / diskThick, 2.0)) * smoothstep(0.10, 0.22, rho) * smoothstep(0.86, 0.25, rho);
          float swirl = 0.60 + 0.40 * sin(az * 3.0 - log(max(rho, 0.06)) * 8.0 + uTime * 1.6);
          // Relativistic Doppler beaming across the disk
          vec3 velDir = normalize(vec3(-p.z, 0.0, p.x) + vec3(1e-4));
          float doppler = clamp(1.0 + 0.65 * dot(velDir, -rd), 0.35, 1.95);
          // Secondary BH impact shock flare right where uPosA plunges through the disk!
          float dImp = length(p - uPosA);
          float impactFlare = exp(-dImp * 8.5) * (0.35 + 1.85 * uFlare);
          float shockRing = exp(-pow((dImp - (0.08 + uFlare * 0.28)) * 18.0, 2.0)) * uFlare * exp(-abs(p.y) * 9.0);
          dens = (disk * swirl * (0.45 + 0.55 * diffV) * 0.42 + impactFlare * 0.95 + shockRing * 0.85);
          vec3 diskCol = mix(vec3(0.92, 0.28, 0.06), vec3(1.0, 0.78, 0.28), smoothstep(0.75, 0.16, rho) * doppler * 0.65);
          col = diskCol * doppler + vec3(1.0, 0.96, 0.82) * (impactFlare + shockRing * 1.4);
          // IPT harmonic resonance tint
          col = mix(col, vec3(0.72, 0.38, 1.0) * (0.7 + diffR), uLens * 0.42);
        } else if (uMode == 1) {
          // 1. GW150914: Pure vacuum quadrupole gravitational wave h+/hx spiral (electric cyan & deep sapphire!)
          float eq = exp(-pow(p.y / (0.14 + 0.16 * rho), 2.0));
          float chirpK = 14.0 + 10.0 * uFlare;
          float wave = cos(2.0 * az - rho * chirpK + uTime * (4.5 + 3.5 * uFlare));
          float crest = pow(max(0.0001, 0.5 + 0.5 * wave), 4.0);
          float hCross = pow(max(0.0001, 0.5 + 0.5 * sin(2.0 * az - rho * chirpK + uTime * (4.5 + 3.5 * uFlare))), 5.0);
          float strain = (1.0 / max(rho + 0.22, 0.22)) * smoothstep(0.95, 0.22, r) * smoothstep(0.08, 0.20, rho);
          // Soft gravitational-lensing halo around both spiraling black holes
          float hA = exp(-length(p - uPosA) * 11.0);
          float hB = exp(-length(p - uPosB) * 11.0);
          dens = eq * strain * (crest * 0.32 + hCross * 0.16) * (0.65 + 0.35 * diffV) + (hA + hB) * 0.32;
          col = mix(vec3(0.10, 0.46, 1.0), vec3(0.24, 0.96, 1.0), crest) * (0.9 + 0.5 * uFlare);
          col += vec3(0.68, 0.38, 1.0) * (hCross * 0.55 + (hA + hB) * 0.8);
          col = mix(col, vec3(0.50, 0.95, 0.92) * (0.6 + diffR), uLens * 0.38);
        } else if (uMode == 2) {
          // 2. Gaia BH3: Silent "Ghost" Black Hole — dark lensed starlight at 0% IPT, emerald-amethyst hidden field on IPT!
          float dBH = length(p - uPosA);
          float einsteinRing = exp(-pow((dBH - 0.14) * 26.0, 2.0));
          float ghostShell = exp(-pow((dBH - 0.28) * 10.0, 2.0)) * (0.4 + 0.6 * diffV);
          float caustics = pow(max(0.0001, 0.5 + 0.5 * cos(6.0 * az - dBH * 18.0 + uTime * 1.2)), 5.0) * smoothstep(0.72, 0.10, dBH);
          // At 0% IPT lens, almost invisible except a razor-subtle silver Einstein lensing ring!
          dens = einsteinRing * (0.14 + 0.55 * uLens) + (ghostShell * 0.36 + caustics * 0.28) * uLens;
          vec3 empCol = vec3(0.76, 0.88, 1.0);
          vec3 iptCol = mix(vec3(0.18, 0.88, 0.68), vec3(0.70, 0.36, 1.0), 0.5 + 0.5 * sin(dBH * 12.0 - uTime));
          col = mix(empCol, iptCol, uLens * 0.92);
        } else if (uMode == 3) {
          // 3. M87* (Powehi): Molten-orange EHT Doppler crescent + blazing 5,000-ly electric-sapphire BZ jet + HST-1 knot!
          vec3 jetAxis = normalize(vec3(0.88, 0.42, -0.22));
          float zJ = dot(p, jetAxis);
          vec3 eqP = p - zJ * jetAxis;
          float eqR = length(eqP);
          // Iconic EHT 1.3mm molten-orange asymmetric Doppler-beamed crescent ring
          float ehtDisk = exp(-pow(zJ / 0.048, 2.0)) * exp(-pow((eqR - 0.22) * 9.5, 2.0));
          vec3 orbDir = normalize(cross(jetAxis, eqP) + vec3(1e-4));
          float beam = clamp(1.0 + 0.90 * dot(orbDir, -rd), 0.16, 2.35);
          // Razor-collimated Blandford-Znajek relativistic plasma jet (approaching jet blazes electric-sapphire!)
          float jetRad = 0.028 + 0.068 * pow(abs(zJ), 0.72);
          float jetCore = exp(-pow(eqR / max(jetRad, 0.022), 2.0)) * smoothstep(0.05, 0.14, abs(zJ)) * smoothstep(0.99, 0.45, abs(zJ));
          float jetSheath = exp(-pow(eqR / max(jetRad * 2.4, 0.05), 2.0)) * smoothstep(0.08, 0.20, abs(zJ)) * smoothstep(0.99, 0.30, abs(zJ)) * 0.42;
          float helix = 0.68 + 0.32 * sin(atan(eqP.y, eqP.x) * 2.0 - zJ * 26.0 + uTime * 3.8);
          float jetSide = zJ > 0.0 ? 2.45 : 0.45;
          // Blazing HST-1 superluminal knot racing outward along +jetAxis
          float knotZ = 0.26 + fract(uTime * 0.16) * 0.58;
          float hst1 = exp(-length(p - jetAxis * knotZ) * 14.0) * 2.2;
          dens = ehtDisk * beam * (0.65 + 0.35 * diffV) * 1.15 + (jetCore * helix + jetSheath) * jetSide * 1.15 + hst1 * 1.25;
          vec3 ehtCol = mix(vec3(0.92, 0.22, 0.02), vec3(1.0, 0.78, 0.24), clamp(beam * 0.55, 0.0, 1.0));
          vec3 jetCol = mix(vec3(0.18, 0.56, 1.0), vec3(0.84, 0.97, 1.0), clamp(hst1 * 0.8 + jetCore * 0.7, 0.0, 1.0));
          col = ehtCol * (ehtDisk * beam * 1.9) + jetCol * ((jetCore + jetSheath) * jetSide * 1.45 + hst1 * 2.1);
          col = mix(col, vec3(0.85, 0.45, 1.0) * (0.6 + diffR), uLens * 0.32);
        } else if (uMode == 4) {
          // 4. Cygnus X-1: High-spin X-ray UV Kerr disk around uPosA + cerulean-gold focused wind bridge from uPosB!
          vec3 pBH = p - uPosA;
          float rBH = length(pBH);
          float rhoBH = length(pBH.xz);
          float kerrDisk = exp(-pow(pBH.y / 0.042, 2.0)) * smoothstep(0.05, 0.11, rhoBH) * smoothstep(0.38, 0.12, rhoBH);
          float spinSwirl = 0.60 + 0.40 * sin(atan(pBH.z, pBH.x) * 4.0 - log(max(rhoBH, 0.04)) * 12.0 + uTime * 5.2);
          // Focused Bondi-Hoyle stellar wind bridge arcing from O-Supergiant uPosB -> BH uPosA
          vec3 mid = 0.5 * (uPosA + uPosB) + vec3(0.0, 0.04, 0.0) + normalize(cross(uPosA - uPosB, vec3(0.0, 1.0, 0.0)) + vec3(1e-4)) * 0.09;
          float dBridge = min(sdSeg(p, uPosB, mid), sdSeg(p, mid, uPosA));
          float bridge = exp(-pow(dBridge / 0.058, 2.0)) * (0.62 + 0.38 * diffV);
          // Subtle X-ray corona around Kerr BH
          float corona = exp(-rBH * 8.5) * 0.45;
          dens = kerrDisk * spinSwirl * 0.78 + bridge * 0.55 + corona * 0.45;
          vec3 kerrCol = mix(vec3(0.18, 0.66, 1.0), vec3(0.88, 0.96, 1.0), smoothstep(0.32, 0.07, rhoBH));
          vec3 bridgeCol = mix(vec3(0.95, 0.72, 0.32), vec3(0.36, 0.84, 1.0), smoothstep(0.65, 0.12, rBH));
          col = kerrCol * (kerrDisk + corona) * 1.35 + bridgeCol * bridge * 1.15;
          col = mix(col, vec3(0.55, 0.88, 1.0) * (0.6 + diffR), uLens * 0.35);
        } else if (uMode == 5) {
          // 5. TDE ASASSN-14li ("Spaghettification"): Crimson -> molten orange -> UV-cyan tidal ribbon & shock!
          // Elliptical/parabolic shredded stellar stream wrapping around the BH and self-intersecting!
          float sAngle = atan(p.z, p.x);
          float streamR = 0.24 / max(0.30, 1.0 + 0.62 * cos(sAngle - uTime * 0.22));
          float onRibbon = exp(-pow((rho - streamR) / 0.048, 2.0)) * exp(-pow(p.y / 0.052, 2.0)) * smoothstep(0.92, 0.14, r);
          // Returning inner accretion shock disk (hot UV-cyan + rose-violet self-intersection flare)
          float innerAcc = exp(-pow(p.y / 0.042, 2.0)) * smoothstep(0.08, 0.18, rho) * smoothstep(0.42, 0.16, rho);
          float shockPt = exp(-length(p - vec3(-0.24, 0.0, 0.10)) * 9.5);
          // Unbound ejected half of the shredded star tail streaming outward
          float tailD = sdSeg(p, uPosA, normalize(uPosA + vec3(0.2, 0.0, 0.1)) * 0.94);
          float tail = exp(-pow(tailD / 0.055, 2.0)) * 0.55;
          dens = (onRibbon * (0.60 + 0.40 * diffV) * 0.72 + innerAcc * 0.48 + shockPt * 0.85 + tail * 0.42);
          // Dramatic thermal color gradient: crimson tail -> fiery orange stream -> blinding UV-cyan inner shock!
          vec3 ribCol = mix(vec3(0.92, 0.16, 0.12), vec3(1.0, 0.58, 0.14), smoothstep(0.75, 0.28, rho));
          ribCol = mix(ribCol, vec3(0.32, 0.92, 1.0), smoothstep(0.32, 0.12, rho));
          col = ribCol * (onRibbon + innerAcc + tail) * 1.25 + vec3(1.0, 0.45, 0.92) * shockPt * 1.45;
          col = mix(col, vec3(0.95, 0.42, 0.78) * (0.6 + diffR), uLens * 0.35);
        } else {
          // 6. TON 618: Blinding royal-blue / UV-white hyperluminous quasar + emerald/rose Lyman-alpha nebula!
          float qDisk = exp(-pow(p.y / (0.048 + 0.04 * rho), 2.0)) * smoothstep(0.14, 0.24, rho) * smoothstep(0.72, 0.24, rho);
          float qSwirl = 0.65 + 0.35 * sin(az * 5.0 - log(max(rho, 0.08)) * 9.0 + uTime * 1.4);
          // Vast surrounding Lyman-alpha emerald-cyan & rose-magenta quasar halo
          float lyShell = smoothstep(0.96, 0.30, r) * smoothstep(0.24, 0.48, r) * (0.35 + 0.65 * diffV);
          float lyFil = pow(max(0.0001, diffR), 1.4) * smoothstep(0.95, 0.25, r);
          dens = qDisk * qSwirl * 0.62 + lyShell * 0.22 + lyFil * 0.24;
          vec3 qCol = mix(vec3(0.18, 0.52, 1.0), vec3(0.92, 0.97, 1.0), smoothstep(0.65, 0.20, rho));
          vec3 lyCol = mix(vec3(0.14, 0.86, 0.72), vec3(0.92, 0.28, 0.64), 0.5 + 0.5 * sin(az * 2.0 + r * 6.0));
          col = qCol * qDisk * 1.45 + lyCol * (lyShell + lyFil * 1.3);
          col = mix(col, vec3(0.42, 0.96, 0.92) * (0.65 + diffR), uLens * 0.35);
        }

        float dtNorm = dt / max(uRadius, 1.0);
        float dStep = dens * dtNorm * 3.1 * uOpacity;
        if (dStep > 0.001) {
          accum += trans * col * dStep;
          trans *= exp(-dStep * 0.85);
          if (trans < 0.04) break;
        }
      }
      t += dt;
    }

    float alpha = clamp((1.0 - trans) * uOpacity, 0.0, 0.90);
    if (alpha < 0.005) discard;
    vec3 mapped = accum / (vec3(1.0) + accum * 0.72);
    gl_FragColor = vec4(pow(clamp(mapped, 0.0, 1.0), vec3(2.2)) * 1.18, alpha);
  }
`;function r(o,e,k,P={}){const{radius:m=68,initialLens:R=.25,opacity:C=.92,diffusionSize:z=256,symmetryOrder:x=6,seed:A=1+e*1.73,showSolarScaleRing:T=!1}=P,d=L(o,{size:z,symmetryOrder:x,seed:A}),t={uCamLocal:{value:new s(0,0,120)},uQuality:M,uRadius:{value:m},uTime:{value:0},uLens:{value:R},uOpacity:{value:C},uCoherence:{value:1},uLemState:{value:.5},uMode:{value:e},uPosA:{value:new s(.25,0,0)},uPosB:{value:new s(-.25,0,0)},uFlare:{value:.25},uDiffTex:{value:d.texture}},n=new O(new q(m,48,32),new F({uniforms:t,vertexShader:U,fragmentShader:X,transparent:!0,depthWrite:!1,side:V,blending:N}));n.frustumCulled=!1,n.renderOrder=3;const a=new _;if(a.name=k,a.add(n),T){const v=[];for(let l=0;l<=96;l++){const p=l/96*Math.PI*2;v.push(new s(Math.cos(p)*.85,.08,-Math.sin(p)*.85))}const c=new E(new G().setFromPoints(v),new I({color:5439435,transparent:!0,opacity:.95,depthTest:!1}));c.renderOrder=11,a.add(c)}const f=new J,y=new s,b=new s;let h=0,g=!1,S=0;return{object3D:a,uniforms:t,get visible(){return a.visible},set visible(i){a.visible=!!i},setLens(i){t.uLens.value=Math.max(0,Math.min(1,Number(i)))},setOpacity(i){t.uOpacity.value=Math.max(.05,Math.min(1.5,Number(i)))},tick(i,v={}){const{lemState:c=.5,coherence:l=1,posA:p=null,posB:w=null,flare:D=.2,camera:B=null,stepDiffusion:H=!0}=v;if(h+=Math.min(i,.05),S++,!g||H&&S%2===0){const u=j({solid:"dodeca",lemState:c,coherence:l,dustPulse:.45+.35*Math.sin(h*.9),anisotropy:.48+t.uLens.value*.25});d.step({iterations:g?2:32,Du:u.Du,Dv:u.Dv,feed:u.feed,kill:u.kill,symmetryOrder:x,anisotropy:u.anisotropy,pulse:.5,time:h}),g=!0}t.uDiffTex.value=d.texture,t.uTime.value=h,t.uCoherence.value=l,t.uLemState.value=c,t.uFlare.value=Math.max(0,Math.min(1.5,Number(D))),B&&(a.updateMatrixWorld(),f.copy(a.matrixWorld).invert(),t.uCamLocal.value.copy(B.position).applyMatrix4(f),p&&(y.copy(p).applyMatrix4(f).divideScalar(m),t.uPosA.value.copy(y)),w&&(b.copy(w).applyMatrix4(f).divideScalar(m),t.uPosB.value.copy(b)))},dispose(){d.dispose(),n.geometry.dispose(),n.material.dispose()}}}function Y(o,e={}){return r(o,0,"oj287-binary-bh",{radius:68,symmetryOrder:5,...e})}function $(o,e={}){return r(o,1,"gw150914-merger",{radius:70,symmetryOrder:4,...e})}function ee(o,e={}){return r(o,2,"gaiabh3-ghost-bh",{radius:62,symmetryOrder:6,...e})}function oe(o,e={}){return r(o,3,"m87-powehi-jet",{radius:74,symmetryOrder:6,...e})}function te(o,e={}){return r(o,4,"cygx1-kerr-wind",{radius:64,symmetryOrder:5,...e})}function ae(o,e={}){return r(o,5,"tde-spaghettification",{radius:66,symmetryOrder:5,...e})}function ie(o,e={}){return r(o,6,"ton618-ultramassive",{radius:76,symmetryOrder:8,showSolarScaleRing:!0,...e})}export{te as createCygX1Nebula,$ as createGW150914Nebula,ee as createGaiaBH3Nebula,oe as createM87Nebula,Y as createOJ287Nebula,ae as createTDENebula,ie as createTON618Nebula};
