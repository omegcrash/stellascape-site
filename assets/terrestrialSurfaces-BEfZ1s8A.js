import{C as d,e as _,f as I,c as h,F as G,d as M,V as c,u as Z,j as A,G as $,k as V,B as ee,n as Y,y as oe,a2 as te,a7 as ae}from"./three.module-ClO8l6ZV.js";const N={earth:{dayColor:4106495,sunsetColor:16743226,haloColor:5093631,scale:1.078,rimIntensity:1.18,haloIntensity:.72,rimPower:3.1,haloPower:3.4,clouds:{color:16251903,opacity:.42,speed:.018,density:.52,swirl:1.1}},venus:{dayColor:16770208,sunsetColor:15108136,haloColor:16765562,scale:1.115,rimIntensity:1.12,haloIntensity:.82,rimPower:2.35,haloPower:2.8,clouds:{color:16773318,opacity:.36,speed:.048,density:.66,swirl:.65}},mars:{dayColor:15111270,sunsetColor:7252696,haloColor:14254164,scale:1.052,rimIntensity:.56,haloIntensity:.34,rimPower:3.8,haloPower:4.2},jupiter:{dayColor:10930416,sunsetColor:14460008,haloColor:9418982,scale:1.072,rimIntensity:.72,haloIntensity:.46,rimPower:3.3,haloPower:3.6},saturn:{dayColor:15521692,sunsetColor:13211214,haloColor:14862208,scale:1.076,rimIntensity:.74,haloIntensity:.48,rimPower:3.2,haloPower:3.5},uranus:{dayColor:8121074,sunsetColor:4895960,haloColor:7003376,scale:1.084,rimIntensity:.92,haloIntensity:.58,rimPower:2.9,haloPower:3.3},neptune:{dayColor:3899647,sunsetColor:5425407,haloColor:2911999,scale:1.092,rimIntensity:1.08,haloIntensity:.68,rimPower:2.75,haloPower:3.1,clouds:{color:14216447,opacity:.24,speed:.036,density:.36,swirl:.45}},Titan:{dayColor:15771194,sunsetColor:7125247,haloColor:15242802,scale:1.135,rimIntensity:1.18,haloIntensity:.85,rimPower:2.25,haloPower:2.65},pluto:{dayColor:6601983,sunsetColor:9484543,haloColor:5811967,scale:1.105,rimIntensity:.82,haloIntensity:.58,rimPower:3.4,haloPower:3.5},Triton:{dayColor:9488618,sunsetColor:12114160,haloColor:8173792,scale:1.058,rimIntensity:.45,haloIntensity:.28,rimPower:3.8,haloPower:4.1},t1d:{dayColor:7914730,sunsetColor:16737844,haloColor:6468832,scale:1.072,rimIntensity:.85,haloIntensity:.52,rimPower:3.1,haloPower:3.4},t1f:{dayColor:9099e3,sunsetColor:16739900,haloColor:7653104,scale:1.08,rimIntensity:.94,haloIntensity:.58,rimPower:3,haloPower:3.3,clouds:{color:15595263,opacity:.34,speed:.02,density:.5,swirl:.9}},t1g:{dayColor:6598884,sunsetColor:16736820,haloColor:5546200,scale:1.085,rimIntensity:.9,haloIntensity:.56,rimPower:2.9,haloPower:3.2},"Proxima b":{dayColor:5552368,sunsetColor:16735792,haloColor:4761828,scale:1.08,rimIntensity:.96,haloIntensity:.58,rimPower:3,haloPower:3.3,clouds:{color:15792383,opacity:.32,speed:.022,density:.46,swirl:.95}},hotjup:{dayColor:16739370,sunsetColor:14234136,haloColor:16733216,scale:1.145,rimIntensity:1.24,haloIntensity:.88,rimPower:2.2,haloPower:2.5},hycean:{dayColor:3070186,sunsetColor:6615256,haloColor:2410208,scale:1.11,rimIntensity:1.1,haloIntensity:.76,rimPower:2.55,haloPower:2.9,clouds:{color:15137791,opacity:.34,speed:.024,density:.48,swirl:.8}},rogue:{dayColor:7364776,sunsetColor:4735096,haloColor:6049428,scale:1.075,rimIntensity:.52,haloIntensity:.34,rimPower:3.2,haloPower:3.5},exo_j1407b:{dayColor:16766606,sunsetColor:15241794,haloColor:16042104,scale:1.125,rimIntensity:1.24,haloIntensity:.86,rimPower:2.35,haloPower:2.65},exo_kepler16b:{dayColor:14205594,sunsetColor:16746052,haloColor:10273004,scale:1.092,rimIntensity:1.08,haloIntensity:.68,rimPower:2.8,haloPower:3.1},exo_55cnce:{dayColor:16738852,sunsetColor:16758860,haloColor:15221268,scale:1.086,rimIntensity:1.05,haloIntensity:.72,rimPower:2.5,haloPower:2.8},exo_hd189733b:{dayColor:1733375,sunsetColor:6481663,haloColor:1595647,scale:1.128,rimIntensity:1.32,haloIntensity:.92,rimPower:2.25,haloPower:2.65,clouds:{color:12251903,opacity:.48,speed:.095,density:.56,swirl:.32}},exo_wasp12b:{dayColor:16728598,sunsetColor:16751150,haloColor:16721936,scale:1.165,rimIntensity:1.38,haloIntensity:.96,rimPower:2.05,haloPower:2.4},exo_gj436b:{dayColor:6849279,sunsetColor:5696767,haloColor:7756031,scale:1.145,rimIntensity:1.18,haloIntensity:.84,rimPower:2.3,haloPower:2.65},exo_hd110067_inner:{dayColor:16041096,sunsetColor:15237704,haloColor:15381622,scale:1.095,rimIntensity:.92,haloIntensity:.62,rimPower:2.75,haloPower:3.1},exo_hd110067_outer:{dayColor:7135474,sunsetColor:5023462,haloColor:5819632,scale:1.102,rimIntensity:.98,haloIntensity:.66,rimPower:2.7,haloPower:3.05},exo_hr8799:{dayColor:16743992,sunsetColor:16761960,haloColor:15751204,scale:1.132,rimIntensity:1.16,haloIntensity:.8,rimPower:2.35,haloPower:2.7},exo_51pegb:{dayColor:16749108,sunsetColor:15222808,haloColor:16741926,scale:1.138,rimIntensity:1.22,haloIntensity:.84,rimPower:2.25,haloPower:2.55},exo_k218b:{dayColor:2808042,sunsetColor:6617304,haloColor:2015964,scale:1.115,rimIntensity:1.14,haloIntensity:.8,rimPower:2.5,haloPower:2.85,clouds:{color:15269119,opacity:.38,speed:.028,density:.52,swirl:.82}},exo_kepler186f:{dayColor:5941480,sunsetColor:16738356,haloColor:6862052,scale:1.084,rimIntensity:.98,haloIntensity:.62,rimPower:2.9,haloPower:3.25,clouds:{color:16051428,opacity:.34,speed:.02,density:.48,swirl:.92}},yama:{dayColor:8176860,sunsetColor:14455392,haloColor:6862032,scale:1.078,rimIntensity:.9,haloIntensity:.56,rimPower:3,haloPower:3.3,clouds:{color:15791871,opacity:.28,speed:.016,density:.44,swirl:.85}},dr_mars:{dayColor:15242340,sunsetColor:7647964,haloColor:14189140,scale:1.06,rimIntensity:.62,haloIntensity:.38,rimPower:3.5,haloPower:3.8},dionysus:{dayColor:9335512,sunsetColor:14710952,haloColor:8019656,scale:1.095,rimIntensity:.85,haloIntensity:.56,rimPower:2.8,haloPower:3.1}};N.exo_hotjup=N.hotjup;N.exo_hycean=N.hycean;N.exo_lava=N.lavaworld;const k=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vLocalDir;
  void main() {
    vLocalDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,le=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunPos;
  uniform float uSunLit;
  uniform vec3 uDayCol;
  uniform vec3 uSunsetCol;
  uniform float uIntensity;
  uniform float uPower;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;

  void main() {
    #include <logdepthbuf_fragment>
    vec3 N = normalize(vWorldNorm);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunPos - vWorldPos);

    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = pow(1.0 - ndv, uPower);

    // Sun-lit hemisphere weighting (when Sunlight toggle is OFF, smoothly illuminates full limb)
    float ndl = dot(N, L);
    float dayMask = mix(0.82, smoothstep(-0.28, 0.38, ndl), uSunLit);
    // Warm Rayleigh/Mie sunset band hugging the day-night terminator
    float sunsetBand = exp(-pow((ndl + 0.02) / 0.24, 2.0)) * uSunLit;
    // Slight subtle night-side airglow so limb silhouette stays faintly legible in eclipse
    float nightGlow = 0.07 * (1.0 - dayMask) * uSunLit;

    vec3 col = mix(uDayCol, uSunsetCol, clamp(sunsetBand * 0.72, 0.0, 0.82));
    float strength = fres * (dayMask + sunsetBand * 0.42 + nightGlow) * uIntensity;
    if (strength < 0.004) discard;
    gl_FragColor = vec4(col * strength, clamp(strength, 0.0, 1.0));
  }
`,ne=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunPos;
  uniform float uSunLit;
  uniform vec3 uHaloCol;
  uniform vec3 uSunsetCol;
  uniform float uIntensity;
  uniform float uPower;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;

  void main() {
    #include <logdepthbuf_fragment>
    // BackSide normal points outward; invert dot so rim peaks right near the planet edge and feathers to 0 at silhouette
    vec3 N = normalize(vWorldNorm);
    vec3 V = normalize(cameraPosition - vWorldPos);
    vec3 L = normalize(uSunPos - vWorldPos);

    float ndv = clamp(dot(-N, V), 0.0, 1.0);
    // Feather gently from 0 at the outer silhouette edge, peaking right along the planet's horizon limb!
    float rim = pow(ndv, max(1.6, uPower * 0.62)) * smoothstep(0.0, 0.34, ndv) * 1.65;

    float ndl = dot(N, L);
    float dayMask = mix(0.80, smoothstep(-0.32, 0.35, ndl), uSunLit);
    float sunsetBand = exp(-pow((ndl + 0.04) / 0.26, 2.0)) * uSunLit;
    float backLit = pow(max(0.0, dot(-V, L)), 3.0) * 0.45 * uSunLit; // forward-scattering backlit ring (Pluto/Titan!)

    vec3 col = mix(uHaloCol, uSunsetCol, clamp(sunsetBand * 0.52, 0.0, 0.65));
    float strength = rim * (dayMask + sunsetBand * 0.35 + backLit + 0.05) * uIntensity;
    if (strength < 0.004) discard;
    gl_FragColor = vec4(col * strength, clamp(strength, 0.0, 1.0));
  }
`,K=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunPos;
  uniform float uSunLit;
  uniform vec3 uCloudCol;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uDensity;
  uniform float uSwirl;

  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vLocalDir;

  float hash3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float n000 = hash3(i + vec3(0,0,0)), n100 = hash3(i + vec3(1,0,0));
    float n010 = hash3(i + vec3(0,1,0)), n110 = hash3(i + vec3(1,1,0));
    float n001 = hash3(i + vec3(0,0,1)), n101 = hash3(i + vec3(1,0,1));
    float n011 = hash3(i + vec3(0,1,1)), n111 = hash3(i + vec3(1,1,1));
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
      p = p * 2.12 + vec3(1.7, -2.3, 1.9);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    #include <logdepthbuf_fragment>
    vec3 d = normalize(vLocalDir);
    // Gentle zonal trade-wind drift + synoptic weather curl
    float ang = uTime;
    float ca = cos(ang), sa = sin(ang);
    vec3 p = vec3(d.x * ca - d.z * sa, d.y * 1.45, d.x * sa + d.z * ca);
    float w = fbm(p * 3.2);
    float bands = fbm(p * 4.8 + vec3(w * uSwirl, -w * 0.55 * uSwirl, w * 0.7 * uSwirl));
    float cloud = smoothstep(1.0 - uDensity, 1.0 - uDensity + 0.34, bands);

    vec3 N = normalize(vWorldNorm);
    vec3 L = normalize(uSunPos - vWorldPos);
    float ndl = dot(N, L);
    float lit = mix(0.86, 0.06 + 0.94 * smoothstep(-0.18, 0.36, ndl), uSunLit);
    float sunsetWarm = exp(-pow((ndl + 0.03) / 0.22, 2.0)) * 0.28 * uSunLit;
    vec3 col = mix(uCloudCol, vec3(1.0, 0.74, 0.52), sunsetWarm) * lit;

    float alpha = cloud * uOpacity * smoothstep(-0.32, 0.15, mix(1.0, ndl, uSunLit));
    if (alpha < 0.01) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,P=[];function re(e){return e&&N[e]||null}function be(e,a,o,r=36){const l=re(a);if(!e||!e.tilt||!e.ball||!l)return null;const n=e.ball.scale,t=Math.max(16,Math.round(r*.6)),i={uSunPos:{value:new c(0,0,0)},uSunLit:{value:1},uDayCol:{value:new d(l.dayColor)},uSunsetCol:{value:new d(l.sunsetColor)},uIntensity:{value:l.rimIntensity},uPower:{value:l.rimPower}},x=new _(new I(o*1.016,r,t),new h({vertexShader:k,fragmentShader:le,uniforms:i,transparent:!0,depthWrite:!1,blending:M,side:G}));x.scale.copy(n),x.renderOrder=3,e.tilt.add(x),P.push({uniforms:i,speed:0});const w={uSunPos:{value:new c(0,0,0)},uSunLit:{value:1},uHaloCol:{value:new d(l.haloColor)},uSunsetCol:{value:new d(l.sunsetColor)},uIntensity:{value:l.haloIntensity},uPower:{value:l.haloPower}},m=new _(new I(o*l.scale,r,t),new h({vertexShader:k,fragmentShader:ne,uniforms:w,transparent:!0,depthWrite:!1,blending:M,side:Z}));m.scale.copy(n),m.renderOrder=2,e.tilt.add(m),P.push({uniforms:w,speed:0});let v=null;if(l.clouds){const y={uSunPos:{value:new c(0,0,0)},uSunLit:{value:1},uCloudCol:{value:new d(l.clouds.color)},uOpacity:{value:l.clouds.opacity},uTime:{value:Math.random()*10},uDensity:{value:l.clouds.density},uSwirl:{value:l.clouds.swirl}};v=new _(new I(o*1.008,r,t),new h({vertexShader:k,fragmentShader:K,uniforms:y,transparent:!0,depthWrite:!1,side:G})),v.scale.copy(n),v.renderOrder=2,e.tilt.add(v),P.push({uniforms:y,speed:l.clouds.speed})}return e.atmo={limbMesh:x,haloMesh:m,cloudMesh:v},a==="earth"&&ue(e,o,r),e.atmo}const ie=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vLocalDir;
  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,se=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform sampler2D uEarthMap;
  uniform vec3 uSunPos;
  uniform float uSunLit;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vLocalDir;

  float h3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float n3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(h3(i + vec3(0,0,0)), h3(i + vec3(1,0,0)), f.x),
          mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x),
          mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  void main() {
    #include <logdepthbuf_fragment>
    if (uSunLit < 0.1) discard;
    vec3 N = normalize(vWorldNorm);
    vec3 L = normalize(uSunPos - vWorldPos);
    float ndl = dot(N, L);
    float nightMask = smoothstep(0.06, -0.24, ndl);
    if (nightMask < 0.01) discard;

    // Sample Earth's actual equirectangular texture to restrict cities strictly to habitable continents!
    vec3 tex = texture2D(uEarthMap, vUv).rgb;
    float oceanScore = tex.b - max(tex.r, tex.g) * 0.92;
    float isLand = smoothstep(0.06, -0.05, oceanScore);
    float notIce = smoothstep(0.74, 0.56, abs(vLocalDir.y)) * smoothstep(0.78, 0.55, min(tex.r, min(tex.g, tex.b)));
    float habitable = isLand * notIce;
    if (habitable < 0.05) discard;

    // Multi-scale metropolitan clusters & delicate golden highway web
    vec3 p = vLocalDir;
    float macro = n3(p * 18.0 + vec3(2.1, -1.4, 3.2));
    float hubs = smoothstep(0.60, 0.84, n3(p * 46.0 + vec3(macro * 2.5)));
    float webs = smoothstep(0.72, 0.90, 1.0 - abs(n3(p * 78.0) * 2.0 - 1.0)) * smoothstep(0.42, 0.72, macro);
    float spark = pow(n3(p * 150.0), 3.0) * smoothstep(0.48, 0.75, macro);
    float lights = (hubs * 1.15 + webs * 0.45 + spark * 1.55) * habitable * nightMask;
    if (lights < 0.015) discard;

    vec3 col = mix(vec3(1.00, 0.64, 0.22), vec3(1.00, 0.92, 0.68), clamp(hubs * 0.7 + spark * 0.5, 0.0, 1.0));
    gl_FragColor = vec4(col * lights * 1.25, clamp(lights, 0.0, 0.95));
  }
`;function ue(e,a,o=44){if(!e||!e.ball||!e.ball.material||!e.ball.material.map)return null;const r={uEarthMap:{value:e.ball.material.map},uSunPos:{value:new c(0,0,0)},uSunLit:{value:1}},l=new _(new I(a*1.003,o,Math.max(16,Math.round(o*.6))),new h({vertexShader:ie,fragmentShader:se,uniforms:r,transparent:!0,depthWrite:!1,blending:M}));return l.scale.copy(e.ball.scale),l.renderOrder=2,e.ball.add(l),P.push({uniforms:r,speed:0}),l}const ce=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,fe=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform sampler2D uMap;
  uniform vec3 uSunPos;
  uniform vec3 uPlanetPos;
  uniform float uPlanetR;
  uniform float uSunLit;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    #include <logdepthbuf_fragment>
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.01) discard;

    // Analytic sphere-cylinder shadow cast by Saturn onto its own ring plane!
    vec3 toSun = normalize(uSunPos - vWorldPos);
    vec3 rel = vWorldPos - uPlanetPos;
    float along = dot(rel, toSun); // negative => behind Saturn relative to the Sun
    float shadow = 1.0;
    if (uSunLit > 0.5 && along < 0.0) {
      vec3 perp = rel - toSun * along;
      float dPerp = length(perp);
      shadow = mix(0.08, 1.0, smoothstep(uPlanetR * 0.94, uPlanetR * 1.05, dPerp));
    }

    float edgeFade = smoothstep(0.0, 0.025, vUv.x) * smoothstep(1.0, 0.96, vUv.x);
    gl_FragColor = vec4(tex.rgb * shadow, tex.a * 0.93 * edgeFade);
  }
`,F=[];function Pe(e,a,o){const r={uMap:{value:e},uSunPos:{value:new c(0,0,0)},uPlanetPos:{value:new c(0,0,0)},uPlanetR:{value:a},uSunLit:{value:1}},l=new h({vertexShader:ce,fragmentShader:fe,uniforms:r,transparent:!0,side:A,depthWrite:!1});return F.push({uniforms:r,mesh:o}),l}const E=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,J=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uColor;
  uniform vec3 uTipColor;
  uniform float uTime;
  uniform float uIntensity;
  varying vec2 vUv;

  void main() {
    #include <logdepthbuf_fragment>
    // vUv.y: 0 at vent -> 1 at tip; vUv.x: wrap around cone
    float u = vUv.y;
    float streaks = 0.55 + 0.45 * sin(vUv.x * 25.1327 + u * 6.0 - uTime * 3.2);
    float pulse = 0.78 + 0.22 * sin(u * 14.0 - uTime * 4.5);
    float env = smoothstep(0.0, 0.14, u) * pow(1.0 - u, 1.65);
    float a = env * streaks * pulse * uIntensity;
    if (a < 0.005) discard;
    vec3 col = mix(uColor, uTipColor, u);
    gl_FragColor = vec4(col * a * 1.4, clamp(a, 0.0, 0.88));
  }
`;function Ce(e,a,o){if(!e||!e.ball)return null;if(a==="Enceladus"){const r=new $,l={uColor:{value:new d(13168895)},uTipColor:{value:new d(6207743)},uTime:{value:0},uIntensity:{value:.72}},n=new h({vertexShader:E,fragmentShader:J,uniforms:l,transparent:!0,depthWrite:!1,blending:M,side:A}),t=[[0,0,0,1],[.22,.18,.16,.82],[-.2,.14,-.18,.78]];for(const[i,x,w,m]of t){const v=o*.95*m,y=new V(o*.28*m,o*.05,v,16,1,!0);y.translate(0,-v*.5,0);const u=new _(y,n);u.position.set(w*o*.4,-o*.94,-w*o*.3),u.rotation.set(i,0,x),u.renderOrder=3,r.add(u)}return e.ball.add(r),P.push({uniforms:l,speed:1}),r}if(a==="Io"){const r={uColor:{value:new d(16750640)},uTipColor:{value:new d(8964351)},uTime:{value:0},uIntensity:{value:.62}},l=new h({vertexShader:E,fragmentShader:J,uniforms:r,transparent:!0,depthWrite:!1,blending:M,side:A}),n=o*.55,t=new V(o*.34,o*.04,n,16,1,!0);t.translate(0,n*.5,0);const i=new _(t,l);return i.position.set(o*.88,o*.38,0),i.rotation.z=-1.12,i.renderOrder=3,e.ball.add(i),P.push({uniforms:r,speed:1.2}),i}return null}function _e(e,a){if(!e||!e.ball)return null;const o={uSunPos:{value:new c(0,0,0)},uSunLit:{value:0},uCloudCol:{value:new d(16739116)},uOpacity:{value:.44},uTime:{value:0},uDensity:{value:.58},uSwirl:{value:1.45}},r=new _(new I(a*1.012,36,22),new h({vertexShader:k,fragmentShader:K,uniforms:o,transparent:!0,depthWrite:!1,blending:M}));return r.renderOrder=3,e.ball.add(r),P.push({uniforms:o,speed:.085}),r}const me=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocal;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  void main() {
    vLocal = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,ve=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  varying vec3 vLocal;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;

  float h3(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float n3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(h3(i + vec3(0,0,0)), h3(i + vec3(1,0,0)), f.x),
          mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x),
          mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }
  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) { v += a * n3(p); p = p * 2.1 + vec3(1.7, -2.1, 1.3); a *= 0.5; }
    return v;
  }

  void main() {
    #include <logdepthbuf_fragment>
    // Boiling K0IV orange-amber convective photosphere flowing toward the L1 tidal nozzle (vLocal.x -> 0)!
    vec3 p = vLocal * 6.5 + vec3(uTime * 0.45, uTime * 0.14, -uTime * 0.18);
    float gran = fbm(p);
    float fine = fbm(p * 2.6 - vec3(uTime * 0.7, 0.0, 0.0));
    float cells = clamp(gran * 0.72 + fine * 0.42, 0.0, 1.0);

    vec3 N = normalize(vWorldNorm);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
    float limb = 0.52 + 0.56 * pow(ndv, 0.55);
    float fres = pow(1.0 - ndv, 2.5);

    // Bright incandescent white-gold tidal overflow glow right at the L1 tip (length(vLocal) near 0)
    float tipHeat = exp(-length(vLocal) * 5.2);

    vec3 darkSpot = vec3(0.58, 0.14, 0.03);
    vec3 orangeMid = vec3(1.00, 0.46, 0.10);
    vec3 goldBright = vec3(1.00, 0.84, 0.42);
    vec3 col = mix(darkSpot, orangeMid, smoothstep(0.18, 0.62, cells));
    col = mix(col, goldBright, smoothstep(0.58, 0.92, cells));
    col = col * limb + vec3(1.00, 0.48, 0.12) * fres * 0.92;
    col = mix(col, vec3(1.00, 0.94, 0.78), tipHeat * 0.75);

    gl_FragColor = vec4(col, 1.0);
  }
`,de=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform float uTime;
  varying vec2 vUv;

  void main() {
    #include <logdepthbuf_fragment>
    // vUv.x: 0 at orange subgiant L1 spout -> 1 at blazing blue primary impact shock!
    float u = vUv.x;
    float radial = sin(vUv.y * 3.14159265);
    float core = pow(max(0.0, radial), 1.5);
    float flow1 = 0.55 + 0.45 * sin(u * 26.0 - uTime * 5.2 + vUv.y * 6.2831);
    float flow2 = 0.62 + 0.38 * cos(u * 42.0 - uTime * 7.8 - vUv.y * 12.566);
    float ends = smoothstep(0.0, 0.08, u) * smoothstep(1.0, 0.90, u);
    float shock = exp(-pow((u - 0.92) / 0.10, 2.0)) * 1.45;

    vec3 colOrange = vec3(1.00, 0.54, 0.14);
    vec3 colGold = vec3(1.00, 0.86, 0.54);
    vec3 colBlueHot = vec3(0.66, 0.90, 1.00);
    vec3 col = mix(colOrange, colGold, smoothstep(0.05, 0.55, u));
    col = mix(col, colBlueHot, smoothstep(0.45, 0.94, u));

    float intensity = (core * flow1 * flow2 * ends * 1.25 + shock * core);
    if (intensity < 0.01) discard;
    gl_FragColor = vec4(col * intensity * 1.55, clamp(intensity, 0.0, 0.95));
  }
`;function Le(){const e={uTime:{value:0}},a=new h({vertexShader:me,fragmentShader:ve,uniforms:e,side:A});P.push({uniforms:e,speed:1});const o=32,r=(o+1)*2,l=new Float32Array(r*2*3),n=new Float32Array(r*2*2),t=[];for(let L=0;L<2;L++){const C=L*r;for(let p=0;p<=o;p++){const R=p/o,s=C+p*2;n[s*2]=R,n[s*2+1]=0,n[(s+1)*2]=R,n[(s+1)*2+1]=1,p<o&&t.push(s,s+1,s+2,s+1,s+3,s+2)}}const i=new ee;i.setAttribute("position",new Y(l,3)),i.setAttribute("uv",new Y(n,2)),i.setIndex(t);const x={uTime:{value:0}},w=new h({vertexShader:E,fragmentShader:de,uniforms:x,transparent:!0,depthWrite:!1,blending:M,side:A});P.push({uniforms:x,speed:1});const m=new _(i,w);m.frustumCulled=!1,m.renderOrder=4;const v={uColor:{value:new d(10282239)},uTipColor:{value:new d(16777215)},uTime:{value:0},uIntensity:{value:1.05}},y=new _(new I(.45,16,12),new h({vertexShader:k,fragmentShader:`
        precision highp float;
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uTime;
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;
        void main() {
          #include <logdepthbuf_fragment>
          vec3 N = normalize(vWorldNorm);
          vec3 V = normalize(cameraPosition - vWorldPos);
          float core = pow(clamp(dot(N, V), 0.0, 1.0), 1.4);
          float pulse = 0.82 + 0.18 * sin(uTime * 6.5);
          vec3 col = mix(vec3(0.48, 0.84, 1.0), vec3(1.0, 0.98, 0.92), core);
          gl_FragColor = vec4(col * core * pulse * 1.8, clamp(core * pulse, 0.0, 0.95));
        }
      `,uniforms:v,transparent:!0,depthWrite:!1,blending:M}));y.renderOrder=5,P.push({uniforms:v,speed:1});const u=new c,O=new c,z=new c,T=new c,Q=new c(0,1,0);return{rocheMat:a,bridgeMesh:m,hotSpotMesh:y,updateBridge(L,C,p,R=.24){const s=i.attributes.position.array;for(let U=0;U<=o;U++){const f=U/o,S=1-f;u.set(S*S*L.x+2*S*f*C.x+f*f*p.x,S*S*L.y+2*S*f*C.y+f*f*p.y,S*S*L.z+2*S*f*C.z+f*f*p.z),O.set(2*S*(C.x-L.x)+2*f*(p.x-C.x),2*S*(C.y-L.y)+2*f*(p.y-C.y),2*S*(C.z-L.z)+2*f*(p.z-C.z)).normalize(),z.crossVectors(O,Q).normalize(),T.crossVectors(O,z).normalize();const b=R*(.52+.72*Math.sin(f*Math.PI)+.45*f*f);let g=U*2*3;s[g]=u.x-z.x*b,s[g+1]=u.y-z.y*b,s[g+2]=u.z-z.z*b,s[g+3]=u.x+z.x*b,s[g+4]=u.y+z.y*b,s[g+5]=u.z+z.z*b,g=(r+U*2)*3,s[g]=u.x-T.x*b,s[g+1]=u.y-T.y*b,s[g+2]=u.z-T.z*b,s[g+3]=u.x+T.x*b,s[g+4]=u.y+T.y*b,s[g+5]=u.z+T.z*b}i.attributes.position.needsUpdate=!0,i.computeBoundingSphere(),y.position.copy(p),y.scale.setScalar(Math.max(.6,R*2.2))}}}function Me(e,a,o=!0){const r=Math.min(.05,e||.016),l=o?1:0;for(let n=0;n<P.length;n++){const t=P[n];a&&t.uniforms.uSunPos&&t.uniforms.uSunPos.value.copy(a),t.uniforms.uSunLit&&(t.uniforms.uSunLit.value=l),t.speed&&t.uniforms.uTime&&(t.uniforms.uTime.value+=r*t.speed)}for(let n=0;n<F.length;n++){const t=F[n];a&&t.uniforms.uSunPos.value.copy(a),t.uniforms.uSunLit.value=l,t.mesh&&t.mesh.getWorldPosition(t.uniforms.uPlanetPos.value)}}const H=[],q=[],j=[],D=new c,X=new c,B=new c,he=new c(0,0,1),W={earth:{mode:0,bumpScale:1.55,specPower:46,specStrength:.92,sunsetCol:16742456,sunsetStrength:.36,nightGlowStrength:1.55,cloudShadowStrength:.22},mars:{mode:1,bumpScale:1.85,specPower:32,specStrength:.42,sunsetCol:7121116,sunsetStrength:.3,nightGlowStrength:0,cloudShadowStrength:0},venus:{mode:2,bumpScale:.55,specPower:14,specStrength:.16,sunsetCol:15238696,sunsetStrength:.32,nightGlowStrength:.26,cloudShadowStrength:0},mercury:{mode:3,bumpScale:2.1,specPower:12,specStrength:.08,sunsetCol:0,sunsetStrength:0,nightGlowStrength:0,cloudShadowStrength:0},moon:{mode:3,bumpScale:2.15,specPower:10,specStrength:.06,sunsetCol:0,sunsetStrength:0,nightGlowStrength:0,cloudShadowStrength:0},exo_ocean:{mode:4,bumpScale:1.35,specPower:42,specStrength:.8,sunsetCol:16739896,sunsetStrength:.3,nightGlowStrength:0,cloudShadowStrength:.14},exo_lava:{mode:5,bumpScale:1.5,specPower:18,specStrength:.18,sunsetCol:16731160,sunsetStrength:.28,nightGlowStrength:1.35,cloudShadowStrength:0}};function pe(e,a="solar",o=null){return o&&o.terrestrialProfile&&W[o.terrestrialProfile]?W[o.terrestrialProfile]:e==="mercury"||e==="venus"||e==="mars"||e==="moon"?a==="solar"||a==="planets"||a==="dualrealms"||a==="moons"?W[e]:null:e==="earth"&&(a==="solar"||a==="planets"||a==="dualrealms")?W.earth:e==="kepler186"||e==="hycean"||e==="k218"||e==="t1d"||e==="t1e"||e==="t1f"||e==="t1g"||e==="Proxima b"||e==="earth"&&(a==="lhs1140"||a==="kepler186"||a==="k218")?W.exo_ocean:e==="lavaworld"||e==="earth"&&(a==="cnc55"||a==="toi849b"||a==="wasp76b"||a==="kelt9b"||a==="kepler1520b")?W.exo_lava:null}const ge=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNorm;
varying vec3 vWorldTan;
varying vec3 vWorldBitan;
varying vec3 vLocal;

void main() {
  vUv = uv;
  vLocal = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;

  // Orthonormal world-space tangent frame for seam-free UV relief perturbation
  vec3 nLocal = normalize(normal);
  vec3 tLocal = vec3(-nLocal.z, 0.0, nLocal.x);
  if (length(tLocal) < 0.001) tLocal = vec3(1.0, 0.0, 0.0);
  tLocal = normalize(tLocal);
  vec3 bLocal = normalize(cross(nLocal, tLocal));

  vWorldNorm = normalize(mat3(modelMatrix) * nLocal);
  vWorldTan = normalize(mat3(modelMatrix) * tLocal);
  vWorldBitan = normalize(mat3(modelMatrix) * bLocal);

  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,xe=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform sampler2D uMap;
uniform sampler2D uAux;
uniform float uHasAux;
uniform float uMode;
uniform float uTime;
uniform vec3 uSunPos;
uniform float uSunlight;
uniform float uBumpScale;
uniform float uSpecPower;
uniform float uSpecStrength;
uniform vec3 uSunsetCol;
uniform float uSunsetStrength;
uniform float uNightGlowStrength;
uniform float uCloudShadow;
uniform float uIceLat;
uniform float uUvShift;
uniform vec3 uTint;

varying vec2 vUv;
varying vec3 vWorldPos;
varying vec3 vWorldNorm;
varying vec3 vWorldTan;
varying vec3 vWorldBitan;
varying vec3 vLocal;

float lumaOf(vec3 c) { return dot(c, vec3(0.299, 0.587, 0.114)); }

float heightAt(vec2 uv) {
  if (uHasAux > 0.5) {
    return texture2D(uAux, uv).b;
  }
  return lumaOf(texture2D(uMap, uv).rgb);
}

void main() {
  #include <logdepthbuf_fragment>

  vec3 N = normalize(vWorldNorm);
  vec3 T = normalize(vWorldTan);
  vec3 B = normalize(vWorldBitan);
  vec3 V = normalize(cameraPosition - vWorldPos);
  vec3 L = normalize(uSunPos - vWorldPos);
  if (length(uSunPos - vWorldPos) < 0.001) L = normalize(vec3(1.0, 0.2, 0.5));

  vec2 uvSample = vec2(fract(vUv.x + uUvShift), vUv.y);
  // Venus (mode 2): gentle 4-day super-rotating equatorial Y-wave chevron cloud drift!
  if (abs(uMode - 2.0) < 0.5) {
    float eqWeight = 1.0 - abs(vLocal.y);
    float chevron = 0.018 * eqWeight * sin(vLocal.y * 6.0) * cos((uvSample.x * 6.28318) - uTime * 0.16);
    uvSample.x = fract(uvSample.x - uTime * (0.016 + 0.010 * eqWeight) + chevron);
  }

  vec3 albedo = texture2D(uMap, uvSample).rgb * uTint;
  // Dynamic climate polar ice-cap growth driven by real planetary T_eq (mode 4 exo_ocean / temperate)!
  float iceCapMask = 0.0;
  if (uIceLat < 0.99 && abs(uMode - 4.0) < 0.5) {
    float coastJit = 0.06 * sin(vLocal.x * 11.0 + uUvShift * 19.0) * cos(vLocal.z * 9.0 - uUvShift * 13.0);
    iceCapMask = smoothstep(uIceLat - 0.07, uIceLat + 0.07, abs(vLocal.y) + coastJit);
    albedo = mix(albedo, vec3(0.91, 0.95, 0.99), iceCapMask * 0.92);
  }
  vec3 aux = uHasAux > 0.5 ? texture2D(uAux, vUv).rgb : vec3(0.0);

  // 4-tap UV Sobel relief normal perturbation (crisp 3D mountains, canyons & craters!)
  vec2 texel = vec2(1.0 / 1024.0, 1.0 / 512.0);
  float hL = heightAt(vec2(fract(uvSample.x - texel.x), uvSample.y));
  float hR = heightAt(vec2(fract(uvSample.x + texel.x), uvSample.y));
  float hD = heightAt(vec2(uvSample.x, clamp(uvSample.y - texel.y, 0.002, 0.998)));
  float hU = heightAt(vec2(uvSample.x, clamp(uvSample.y + texel.y, 0.002, 0.998)));

  float oceanMask = 0.0;
  if (abs(uMode - 0.0) < 0.5 && uHasAux > 0.5) {
    oceanMask = aux.r;
  } else if (abs(uMode - 4.0) < 0.5) {
    // Live ocean detection for ocean/Hycean exoplanets (masked cleanly under polar ice!)
    float blueEx = albedo.b - max(albedo.r * 1.04, albedo.g * 0.88);
    oceanMask = smoothstep(0.02, 0.11, blueEx) * (1.0 - iceCapMask * 0.85);
  }

  // Keep oceans mirror-smooth while continents & cratered crusts get full crisp relief
  float effBump = uBumpScale * (1.0 - oceanMask * 0.92);
  vec3 Nb = normalize(N + T * ((hL - hR) * effBump * 3.2) + B * ((hD - hU) * effBump * 3.2));

  float ndlRaw = dot(N, L);
  float ndlBump = dot(Nb, L);
  float ndv = max(dot(N, V), 0.0);

  // Studio flat-lit fallback when Sunlight toggle is OFF
  float dayTerm = mix(0.76 + 0.24 * max(ndlBump, 0.0), max(ndlBump, 0.0), uSunlight);

  // Mode 3 (Mercury & Moon): Lommel-Seeliger lunar/regolith photometric contrast
  if (abs(uMode - 3.0) < 0.5 && uSunlight > 0.5) {
    float mu0 = max(ndlBump, 0.0);
    float mu = max(dot(Nb, V), 0.04);
    float ls = (mu0 / (mu0 + mu + 0.16)) * 1.72;
    dayTerm = mix(mu0, ls, 0.42);
  }

  // Soft grazing horizon shadow so bump relief never creates harsh dark artifacts on the terminator
  float macroShadow = smoothstep(-0.10, 0.14, ndlRaw);
  float lit = mix(dayTerm, dayTerm * macroShadow, uSunlight);

  // Subtle soft drifting cloud-deck ground shadows on sunlit Earth & ocean worlds
  float cloudSh = 1.0;
  if (uCloudShadow > 0.001 && uSunlight > 0.5) {
    vec3 q = vLocal;
    float a = uTime * 0.024;
    float ca = cos(a), sa = sin(a);
    vec3 qr = vec3(q.x * ca - q.z * sa, q.y, q.x * sa + q.z * ca);
    float w = 0.5 + 0.5 * sin(qr.x * 7.5 + qr.y * 5.2) * cos(qr.z * 6.8 - qr.y * 4.6);
    float w2 = 0.5 + 0.5 * cos(qr.x * 13.0 - qr.z * 11.5 + qr.y * 8.0);
    float cDense = smoothstep(0.50, 0.85, w * 0.65 + w2 * 0.35);
    cloudSh = 1.0 - cDense * uCloudShadow * smoothstep(0.0, 0.35, ndlRaw);
  }

  // Ambient night-side floor (subtle starlight bounce so dark hemisphere stays legible)
  float amb = mix(0.24, 0.032, uSunlight);
  vec3 col = albedo * (amb + lit * 1.24 * cloudSh);

  // Specular glint (Earth/Exo oceans or Mars polar ice caps)
  vec3 H = normalize(L + V);
  float specBase = pow(max(dot(Nb, H), 0.0), uSpecPower);
  float specMask = oceanMask;
  if (abs(uMode - 1.0) < 0.5) {
    // Mars: polar CO2/H2O ice cap specular glint
    float polar = smoothstep(0.76, 0.90, abs(vLocal.y)) * smoothstep(0.52, 0.78, lumaOf(albedo));
    specMask = polar;
  } else if (abs(uMode - 2.0) < 0.5) {
    // Venus: soft broad cloud-top Mie sheen + subtle golden chevron contrast
    float yWave = 0.5 + 0.5 * sin(vLocal.y * 5.5 + cos(uvSample.x * 6.28318) * 1.6);
    col *= (0.94 + 0.11 * yWave);
    specMask = 0.35;
  }
  vec3 specTint = mix(vec3(1.0, 0.97, 0.92), uSunsetCol, smoothstep(0.45, 0.0, ndlRaw) * 0.45);
  col += specTint * specBase * specMask * uSpecStrength * macroShadow * cloudSh * uSunlight;

  // Terminator atmospheric scattering band (warm sunset on Earth/Venus, real blue Mie sunset on Mars!)
  if (uSunsetStrength > 0.001 && uSunlight > 0.5) {
    float termD = (ndlRaw - 0.02) / 0.15;
    float termBand = exp(-(termD * termD));
    float fres = pow(max(0.0001, 1.0 - ndv), 1.8);
    col += uSunsetCol * termBand * (0.28 + 0.72 * fres) * uSunsetStrength;
  }

  // Night-side lights / thermal emission (STRICTLY on dark hemisphere!)
  float nightMask = smoothstep(0.07, -0.22, ndlRaw) * uSunlight;
  if (abs(uMode - 0.0) < 0.5 && uHasAux > 0.5) {
    // Earth NASA Black Marble golden-amber metropolitan lights!
    float cities = aux.g;
    vec3 cityCol = mix(vec3(1.0, 0.64, 0.24), vec3(1.0, 0.90, 0.64), smoothstep(0.35, 0.92, cities));
    col += cityCol * cities * uNightGlowStrength * nightMask;
  } else if (abs(uMode - 2.0) < 0.5) {
    // Venus: deep night-side IR thermal glow peeking gently through equatorial sulfuric cloud breaks
    float darkBreak = smoothstep(0.52, 0.28, lumaOf(albedo)) * (1.0 - abs(vLocal.y) * 0.6);
    col += vec3(0.95, 0.32, 0.08) * darkBreak * uNightGlowStrength * nightMask;
  } else if (abs(uMode - 5.0) < 0.5) {
    // Lava exoplanet: pulsing incandescent magma fissures on the night hemisphere!
    float hot = smoothstep(0.45, 0.85, albedo.r - albedo.b * 0.5);
    float pulse = 0.86 + 0.18 * sin(uTime * 1.9 + vLocal.x * 9.0 + vLocal.z * 7.0);
    col += vec3(1.0, 0.36, 0.06) * hot * pulse * uNightGlowStrength * (0.35 + 0.65 * nightMask);
  }

  gl_FragColor = vec4(col, 1.0);
}
`;function we(e,a){const o={uTime:{value:0},uSunPos:{value:new c(0,0,0)},uSunlight:{value:1}};q.push(o);const r=new I(a*1.028,64,36),l=new h({uniforms:o,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vLocal;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        vLocal = normalize(position);
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * normalize(normal));
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime;
      uniform vec3 uSunPos;
      uniform float uSunlight;
      varying vec3 vLocal;
      varying vec3 vWorldPos;
      varying vec3 vWorldNorm;
      void main() {
        #include <logdepthbuf_fragment>
        // Magnetic oval centered around +/- 68 deg latitude (|y| ~ 0.927)
        float absY = abs(vLocal.y);
        float lon = atan(vLocal.z, vLocal.x);
        float ovalCenter = 0.918 + 0.022 * sin(lon * 2.0 + 0.8);
        float bandD = (absY - ovalCenter) / 0.036;
        float band = exp(-(bandD * bandD));
        if (band < 0.02) discard;

        // Shimmering geomagnetic curtain ripples
        float c1 = 0.5 + 0.5 * sin(lon * 9.0 + uTime * 0.95 + sin(lon * 3.0 - uTime * 0.4) * 2.2);
        float c2 = 0.5 + 0.5 * cos(lon * 17.0 - uTime * 1.45 + absY * 22.0);
        float curtain = smoothstep(0.18, 0.92, c1 * 0.65 + c2 * 0.35);

        vec3 N = normalize(vWorldNorm);
        vec3 L = normalize(uSunPos - vWorldPos);
        vec3 V = normalize(cameraPosition - vWorldPos);
        float ndl = dot(N, L);
        float ndv = abs(dot(N, V));
        float nightWeight = mix(0.45, smoothstep(0.24, -0.25, ndl), uSunlight);
        float limbBoost = 0.55 + 0.85 * pow(1.0 - ndv, 1.3);

        // Oxygen-green lower oval (557.7 nm) -> violet-magenta upper crown
        vec3 col = mix(vec3(0.14, 1.0, 0.58), vec3(0.62, 0.30, 1.0), smoothstep(0.90, 0.96, absY));
        float alpha = band * curtain * nightWeight * limbBoost * 0.72;
        if (alpha < 0.008) discard;
        gl_FragColor = vec4(col * 1.35, clamp(alpha, 0.0, 0.88));
      }`,transparent:!0,side:G,depthWrite:!1,blending:M}),n=new _(r,l);n.renderOrder=7,e.tilt.add(n)}function ye(e,a){const o=a*16.5,r=new V(a*2.15,a*.92,o,36,12,!0);r.rotateX(Math.PI/2),r.translate(0,0,o*.5);const l={uTime:{value:0},uLen:{value:o}},n=new h({uniforms:l,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying float vAlong;
      varying vec3 vNorm;
      varying vec3 vView;
      uniform float uLen;
      void main() {
        vAlong = clamp(position.z / max(uLen, 0.001), 0.0, 1.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNorm = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }`,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime;
      varying float vAlong;
      varying vec3 vNorm;
      varying vec3 vView;
      void main() {
        #include <logdepthbuf_fragment>
        float ndv = clamp(abs(dot(normalize(vNorm), normalize(vView))), 0.0, 1.0);
        // Smooth launch right behind Mercury's limb -> soft exponential decay into space
        float launch = smoothstep(0.03, 0.14, vAlong);
        float decay = pow(1.0 - vAlong, 2.25);
        float core = pow(ndv, 1.75);
        float shimmer = 0.88 + 0.12 * sin(vAlong * 14.0 - uTime * 2.2);
        // Sodium D-line 589 nm golden-amber glow!
        vec3 col = mix(vec3(1.0, 0.76, 0.30), vec3(1.0, 0.46, 0.14), vAlong);
        float alpha = launch * decay * core * shimmer * 0.24;
        if (alpha < 0.003) discard;
        gl_FragColor = vec4(col, alpha);
      }`,transparent:!0,side:A,depthWrite:!1,blending:M}),t=new _(r,n);t.renderOrder=5,t.frustumCulled=!1,e.add(t),j.push({hostMesh:e,tailMesh:t,uniforms:l})}function ze(e,a,o,{systemId:r="solar",earthAuxUrl:l=null,hostMesh:n=null,bodyMeta:t=null}={}){if(!e||!e.ball||!e.ball.material)return!1;const i=pe(a,r,t);if(!i)return!1;const x=e.ball.material.map;if(!x&&!e.ball.userData.lazyTex)return!1;let w=null;const m=i.mode===0&&!!l;m&&(w=new oe().load(l),w.wrapS=te,w.wrapT=ae);const v={uMap:{value:x},uAux:{value:w},uHasAux:{value:m?1:0},uMode:{value:i.mode},uTime:{value:0},uSunPos:{value:new c(0,0,0)},uSunlight:{value:1},uBumpScale:{value:i.bumpScale},uSpecPower:{value:i.specPower},uSpecStrength:{value:i.specStrength},uSunsetCol:{value:new d(i.sunsetCol)},uSunsetStrength:{value:i.sunsetStrength},uNightGlowStrength:{value:i.nightGlowStrength},uCloudShadow:{value:i.cloudShadowStrength},uIceLat:{value:t?.surfaceMod?.iceLat??1.05},uUvShift:{value:t?.surfaceMod?.uvShift??0},uTint:{value:new d(t?.surfaceMod?.tintHex??16777215)}};H.push(v);const y=new h({uniforms:v,vertexShader:ge,fragmentShader:xe});return e.ball.material=y,e.ball.userData.terrestrialUniforms=v,m&&we(e,o),a==="mercury"&&n&&r==="solar"&&ye(n,o),!0}function Te(e,a,o=!0,r=!0){a?D.copy(a):D.set(0,0,0);const l=o?1:0;for(let n=0;n<H.length;n++){const t=H[n];t.uTime.value+=e,t.uSunPos.value.copy(D),t.uSunlight.value=l}for(let n=0;n<q.length;n++){const t=q[n];t.uTime.value+=e,t.uSunPos.value.copy(D),t.uSunlight.value=l}for(let n=0;n<j.length;n++){const t=j[n];t.uniforms.uTime.value+=e,t.hostMesh.getWorldPosition(X),B.copy(X).sub(D),B.lengthSq()>1e-6&&(B.normalize(),t.tailMesh.quaternion.setFromUnitVectors(he,B)),t.tailMesh.visible=!!t.hostMesh.visible&&!!r}}export{Te as a,_e as b,ze as c,be as d,Ce as e,Le as f,Pe as g,Me as u};
