import{e as te,f as ae,r as ce,g as fe,P as me,h as de,S as ve,j as he}from"./terrestrialSurfaces-DtcByE0W.js";import{S as le}from"./volumetricQuality-shLf-tXR.js";import{V as S,C as L,r as pe,c as I,F as ne,az as xe,M as A,e as H,aA as ye,aB as ge,U as we,y as Q,aj as G,_ as Ce,Q as Se,h as N,d as F,G as Pe,i as Y,B as Me,l as $}from"./three.core-CaEsN4Mu.js";const X=14,Ve=10;function re(){try{return typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function B(e,t,l){const o=Math.hypot(e,t,l);return!Number.isFinite(o)||o<1e-9?null:{x:e/o,y:t/o,z:l/o}}function Z(e,t){if(!e||!t)return 0;const l=Math.max(-1,Math.min(1,e.x*t.x+e.y*t.y+e.z*t.z));return Math.acos(l)*(180/Math.PI)}function ke({fromPos:e,toPos:t,fromLook:l,toLook:o,requestedSeconds:i=3,maxDegPerSec:n=X,maxDurationSec:d=18,reducedMotion:s=re()}={}){if(s)return{durationSec:.001,swingDeg:0,effectiveDegPerSec:0,instantCut:!0};const r=Math.max(.4,Number(i)||3),a=Math.max(1,Number(n)||X),u=e&&l?B(l.x-e.x,l.y-e.y,l.z-e.z):null,c=t&&o?B(o.x-t.x,o.y-t.y,o.z-t.z):null,m=Z(u,c),f=e&&o?B(e.x-o.x,e.y-o.y,e.z-o.z):null,y=t&&o?B(t.x-o.x,t.y-o.y,t.z-o.z):null,v=Z(f,y),x=Math.max(m,v),P=x/a,p=Math.min(d,Math.max(r,P)),g=p>0?x/p:0;return{durationSec:p,swingDeg:x,effectiveDegPerSec:g,instantCut:!1}}const E=[];let V=null;function R(e,t,l,o,i){const n=(e%o+o)%o,d=(t%o+o)%o,s=(l%o+o)%o;let r=n*374761393+d*668265263+s*2147483647+i*1274126177|0;return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967296}function k(e,t,l,o,i){const n=e*o,d=t*o,s=l*o,r=Math.floor(n),a=Math.floor(d),u=Math.floor(s);let c=n-r,m=d-a,f=s-u;c=c*c*(3-2*c),m=m*m*(3-2*m),f=f*f*(3-2*f);const y=R(r,a,u,o,i),v=R(r+1,a,u,o,i),x=R(r,a+1,u,o,i),P=R(r+1,a+1,u,o,i),p=R(r,a,u+1,o,i),g=R(r+1,a,u+1,o,i),C=R(r,a+1,u+1,o,i),_=R(r+1,a+1,u+1,o,i),h=y+(v-y)*c,D=x+(P-x)*c,w=p+(g-p)*c,T=C+(_-C)*c,M=h+(D-h)*m,b=w+(T-w)*m;return M+(b-M)*f}function j(e,t,l,o,i){const n=e*o,d=t*o,s=l*o,r=Math.floor(n),a=Math.floor(d),u=Math.floor(s);let c=9;for(let m=-1;m<=1;m++)for(let f=-1;f<=1;f++)for(let y=-1;y<=1;y++){const v=r+y,x=a+f,P=u+m,p=v+R(v,x,P,o,i+11),g=x+R(v,x,P,o,i+23),C=P+R(v,x,P,o,i+37),_=p-n,h=g-d,D=C-s,w=_*_+h*h+D*D;w<c&&(c=w)}return Math.max(0,1-Math.min(1,Math.sqrt(c)))}function be(e=48){if(V)return V;const t=Math.max(32,Math.min(64,e|0)),l=new Uint8Array(t*t*t*4),o=1/t;let i=0;for(let d=0;d<t;d++){const s=(d+.5)*o;for(let r=0;r<t;r++){const a=(r+.5)*o;for(let u=0;u<t;u++){const c=(u+.5)*o,m=k(c,a,s,4,1),f=k(c,a,s,8,2),y=k(c,a,s,16,3),v=m*.56+f*.3+y*.14,x=j(c,a,s,4,7),P=j(c,a,s,8,13),p=j(c,a,s,14,19),g=Math.max(0,Math.min(1,v*.42+x*.42+P*.16)),C=Math.max(0,Math.min(1,P*.62+p*.38)),_=Math.max(0,Math.min(1,f*.55+y*.45)),h=Math.max(0,Math.min(1,.35+.65*(x*.5+f*.5)));l[i++]=g*255+.5|0,l[i++]=C*255+.5|0,l[i++]=_*255+.5|0,l[i++]=h*255+.5|0}}}const n=new ye(l,t,t,t);return n.format=ge,n.type=we,n.minFilter=Q,n.magFilter=Q,n.wrapS=G,n.wrapT=G,n.wrapR=G,n.colorSpace=Ce,n.unpackAlignment=1,n.needsUpdate=!0,V=n,n}const Te=`
#include <common>
out vec3 vLocalPos;
#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  out float vFragDepth;
  out float vIsPerspective;
#endif

void main() {
  vLocalPos = position;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * viewMatrix * wp;
  #if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
    vFragDepth = 1.0 + gl_Position.w;
    vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
  #endif
}
`,_e=`
precision highp float;
precision highp sampler3D;

#include <common>

#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
  uniform float logDepthBufFC;
  in float vFragDepth;
  in float vIsPerspective;
#endif

uniform sampler2D uCloudMap;
uniform float uHasCloudMap;
uniform sampler3D uNoise3D;
uniform sampler2D uTransmittanceLUT;
uniform float uHasTransmittance;
uniform float uAtmoRt;

uniform mat4 uInvModelMatrix;
uniform vec3 uSunPos;
uniform float uSunLit;
uniform float uPlanetR;
uniform float uRin;
uniform float uRout;
uniform float uTime;
uniform float uDensity;
uniform float uOpacity;
uniform float uVolBlend;
uniform vec2 uQuality; // x = activeSteps (40 perf / 68 high / 96 cinema), y = jitterScale
uniform vec3 uCloudCol;
uniform vec3 uSunsetCol;

in vec3 vLocalPos;
out vec4 fragColor;

vec2 vRaySphere(vec3 ro, vec3 rd, float r) {
  float b = dot(ro, rd);
  float c = dot(ro, ro) - r * r;
  float disc = b * b - c;
  if (disc < 0.0) return vec2(-1.0);
  float s = sqrt(max(0.0, disc));
  return vec2(-b - s, -b + s);
}

// Dual-lobe Henyey-Greenstein phase function (crisp silver lining + soft backward diffuse glow!)
float cloudPhase(float cosTheta) {
  float g1 = 0.72;
  float g2 = -0.22;
  float d1 = max(1e-4, 1.0 + g1 * g1 - 2.0 * g1 * cosTheta);
  float d2 = max(1e-4, 1.0 + g2 * g2 - 2.0 * g2 * cosTheta);
  float p1 = (1.0 - g1 * g1) / (4.0 * 3.14159265 * pow(d1, 1.5));
  float p2 = (1.0 - g2 * g2) / (4.0 * 3.14159265 * pow(d2, 1.5));
  return clamp(mix(p2, p1, 0.58) * 3.6, 0.25, 4.2);
}

vec3 sampleHillaireSun(float muS) {
  if (uHasTransmittance < 0.5) {
    float slant = smoothstep(0.32, -0.04, muS) * smoothstep(-0.14, 0.04, muS);
    return mix(vec3(1.0), mix(vec3(1.0), uSunsetCol * 1.35, 0.76), slant * 0.72);
  }
  float Rb = 1.0;
  float Rt = max(1.02, uAtmoRt);
  float H = sqrt(max(0.0, Rt * Rt - Rb * Rb));
  float r = 1.006;
  float rho = sqrt(max(0.0, r * r - Rb * Rb));
  float mu = clamp(max(-0.08, muS), -1.0, 1.0);
  float disc = max(0.0, r * r * (mu * mu - 1.0) + Rt * Rt);
  float d = max(0.0, -r * mu + sqrt(disc));
  float dMin = Rt - r;
  float dMax = rho + H;
  float xMu = clamp((d - dMin) / max(1e-4, dMax - dMin), 0.0, 1.0);
  float xR = clamp(rho / max(1e-4, H), 0.0, 1.0);
  vec3 tSun = texture(uTransmittanceLUT, vec2(xMu, xR)).rgb;
  // Normalize against zenith transmittance
  float dz = max(0.0, -r * 0.92 + sqrt(max(0.0, r * r * (0.92 * 0.92 - 1.0) + Rt * Rt)));
  float xz = clamp((dz - dMin) / max(1e-4, dMax - dMin), 0.0, 1.0);
  vec3 tZen = max(vec3(0.08), texture(uTransmittanceLUT, vec2(xz, xR)).rgb);
  return clamp(tSun / tZen, vec3(0.08), vec3(1.25));
}

// Convert unit local direction d to exact Three.js SphereGeometry equirectangular UV
// Three.js SphereGeometry: x = -r cos(phi) sin(theta), y = r cos(theta), z = r sin(phi) sin(theta)
// phi = u * 2*PI => atan(z, -x) maps phi in [-PI, PI] -> u in [0, 1] matching texture2D(uCloudMap, vUv) 1:1!
vec2 sphereDirToUv(vec3 d) {
  float phi = atan(d.z, -d.x);
  float u = phi / 6.28318530718;
  if (u < 0.0) u += 1.0;
  float v = 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.14159265359;
  return vec2(u, clamp(v, 0.002, 0.998));
}

float evalCloudDensity(vec3 p, float hNorm) {
  // Smooth vertical cumulus profile: crisp flat cloud base, rounded billowing tops
  float hProf = smoothstep(0.0, 0.20, hNorm) * smoothstep(1.0, 0.42, hNorm);
  if (hProf < 0.005) return 0.0;

  vec3 dir = p / max(length(p), 1e-4);
  vec2 uv = sphereDirToUv(dir);
  vec2 cUv = vec2(uv.x - uTime * 0.012, uv.y);

  float baseCov = 0.0;
  if (uHasCloudMap > 0.5) {
    baseCov = smoothstep(0.08, 0.84, texture(uCloudMap, cUv).r);
  } else {
    // Seamless 3D macro coverage for habitable exoplanets without NASA satellite clouds
    vec3 q = dir * 1.45 + vec3(uTime * 0.025, 0.0, -uTime * 0.018);
    vec4 nMacro = texture(uNoise3D, q * 0.55);
    float itcz = 0.08 * exp(-pow(dir.y / 0.24, 2.0));
    baseCov = smoothstep(1.0 - uDensity - 0.14, 1.0 - uDensity + 0.34, nMacro.r + itcz);
  }
  if (baseCov < 0.015) return 0.0;

  // Hardware-trilinear 3D Perlin-Worley cumulus sculpting & edge erosion!
  vec3 uvw = dir * 3.6 + vec3(uTime * 0.018, hNorm * 0.45, -uTime * 0.014);
  vec4 n1 = texture(uNoise3D, uvw);
  vec4 n2 = texture(uNoise3D, uvw * 2.35 + vec3(0.31, -0.17, 0.43));

  // Taper taller anvil tops cleanly with altitude (cumulonimbus puffs!)
  float topMask = smoothstep(0.20 + n1.a * 0.65, 0.05, hNorm * 0.85);
  float shape = baseCov * mix(0.62, 1.24, n1.r) * (0.45 + 0.55 * topMask);
  float erode = mix(0.18, 0.42, 1.0 - baseCov) * (1.0 - n2.g);
  float d = max(0.0, shape - erode) * hProf;
  return clamp(d * 2.15, 0.0, 1.65);
}

void main() {
  #if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
    gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
  #endif

  if (uVolBlend < 0.01) discard;

  float invR = 1.0 / max(uPlanetR, 1e-4);
  vec3 ro = (uInvModelMatrix * vec4(cameraPosition, 1.0)).xyz * invR;
  vec3 pFrag = vLocalPos * invR;
  vec3 delta = pFrag - ro;
  if (length(delta) < 1e-5) discard;
  vec3 rd = normalize(delta);

  vec2 hitOut = vRaySphere(ro, rd, uRout);
  if (hitOut.y <= 0.0) discard;
  vec2 hitIn = vRaySphere(ro, rd, uRin);

  float tStart = max(0.0, hitOut.x);
  float tEnd = (hitIn.x > 0.0) ? hitIn.x : hitOut.y;
  if (tEnd <= tStart + 1e-5) discard;

  vec3 sunLocal = (uInvModelMatrix * vec4(uSunPos, 1.0)).xyz * invR;
  vec3 L = length(sunLocal) > 1e-4 ? normalize(sunLocal) : normalize(vec3(1.0, 0.2, 0.5));
  vec3 fillL = normalize(-ro + vec3(0.35, 0.25, 0.2));
  vec3 sunDir = normalize(mix(fillL, L, uSunLit));

  // Quality-tiered step count: 22 steps on High, 44 on Cinema 4K (0 jitter in Cinema!)
  int steps = (uQuality.x > 76.0) ? 44 : 22;
  float segLen = tEnd - tStart;
  float dt = segLen / float(steps);
  float shellH = max(1e-4, uRout - uRin);

  // Interleaved gradient noise dither (disabled automatically when uQuality.y == 0 in Cinema 4K!)
  float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
  float jitter = (ign - 0.5) * uQuality.y;

  float cosTheta = dot(rd, sunDir);
  float phase = cloudPhase(cosTheta);

  vec3 accum = vec3(0.0);
  float transmittance = 1.0;

  for (int i = 0; i < 44; i++) {
    if (i >= steps || transmittance < 0.025) break;
    float t = tStart + (float(i) + 0.5 + jitter) * dt;
    vec3 p = ro + rd * t;
    float rp = length(p);
    float hNorm = clamp((rp - uRin) / shellH, 0.0, 1.0);

    float dens = evalCloudDensity(p, hNorm);
    if (dens < 0.006) continue;

    vec3 up = p / max(rp, 1e-4);
    float muS = dot(up, sunDir);

    // 3-step Beer-Lambert sunward self-shadowing + powder effect (billowy sunlit tops vs cool undersides!)
    float sunTau = 0.0;
    float sunStep = shellH * 0.42;
    for (int s = 1; s <= 3; s++) {
      vec3 sp = p + sunDir * (float(s) * sunStep);
      float sr = length(sp);
      if (sr > uRout) break;
      float sh = clamp((sr - uRin) / shellH, 0.0, 1.0);
      sunTau += evalCloudDensity(sp, sh) * sunStep;
    }
    float beer = exp(-sunTau * 32.0);
    float powder = 1.0 - exp(-sunTau * 64.0) * 0.55;
    float lightEnergy = max(beer * (0.48 + 0.52 * powder), 0.24 * exp(-sunTau * 9.0));

    float dayLit = smoothstep(-0.14, 0.28, muS);
    vec3 sunCol = sampleHillaireSun(muS);
    // Warm golden-rose sunset kiss along terminator clouds + subtle Rayleigh sky ambient on shadowed cloud bases
    vec3 skyAmb = vec3(0.20, 0.28, 0.44) * smoothstep(-0.08, 0.35, muS) * (0.35 + 0.65 * hNorm);
    vec3 directScatter = uCloudCol * sunCol * lightEnergy * mix(0.82, phase, 0.46) * 1.18 * dayLit;
    vec3 nightFloor = vec3(0.0022, 0.0028, 0.0040) * (1.0 - dayLit);
    vec3 sampleCol = mix(uCloudCol * 0.88, directScatter + skyAmb * 0.35 + nightFloor, uSunLit);

    // Physically stable energy-conserving step integration
    float sigmaT = dens * 54.0;
    float stepTrans = exp(-sigmaT * dt);
    float stepAlpha = 1.0 - stepTrans;
    accum += transmittance * sampleCol * stepAlpha;
    transmittance *= stepTrans;
  }

  float rawAlpha = (1.0 - transmittance) * uOpacity * uVolBlend;
  // Fade smoothly on unlit deep night side so city lights shine through dark clouds cleanly!
  vec3 fragDir = normalize(pFrag);
  float nightFade = smoothstep(-0.24, 0.14, mix(1.0, dot(fragDir, sunDir), uSunLit));
  float alpha = clamp(rawAlpha * (0.04 + 0.96 * nightFade), 0.0, 0.94);
  if (alpha < 0.008) discard;

  vec3 outCol = clamp(accum / max(1.0 - transmittance, 1e-4), vec3(0.0), vec3(6.0));
  fragColor = vec4(outCol, alpha);
}
`;function Le(e,t,l,o=48){if(!e||!e.ball||!t||!t.clouds)return null;const i=e.ball.userData?.terrestrialUniforms,n=e.ball.userData?.sharedCloudTime||{value:1.45},d=1.0035,s=1.0185,r=Math.max(24,Math.round(o*.68)),a=be(48),u={uCloudMap:{value:e.ball.userData?.cloudUniforms?.uCloudMap?.value||null},uHasCloudMap:{value:e.ball.userData?.cloudUniforms?.uHasCloudMap?.value||0},uNoise3D:{value:a},uTransmittanceLUT:{value:i?.uTransmittanceLUT?.value||null},uHasTransmittance:{value:i?.uHasTransmittance?.value||0},uAtmoRt:{value:i?.uAtmoRt?.value||1.095},uInvModelMatrix:{value:new pe},uSunPos:{value:new S(0,0,0)},uSunLit:{value:1},uPlanetR:{value:l},uRin:{value:d},uRout:{value:s},uTime:n,uDensity:{value:t.clouds.density??.5},uOpacity:{value:Math.min(.94,(t.clouds.opacity??.68)*1.28)},uVolBlend:{value:0},uQuality:le,uCloudCol:{value:new L(t.clouds.color??16317439)},uSunsetCol:{value:new L(t.sunsetColor??16740400)}},c=new I({glslVersion:xe,vertexShader:Te,fragmentShader:_e,uniforms:u,transparent:!0,depthWrite:!1,depthTest:!0,side:ne}),m=new A(new H(l*s,o,r),c);m.renderOrder=3,m.visible=!1,e.ball.add(m);const f=te(t.clouds.speed??.0055,!1),y={mesh:m,mat:c,uniforms:u,ball:e.ball,radius:l,speed:f};return e.ball.userData.volumetricCloudUniforms=u,e.ball.userData.volumetricCloudMesh=m,E.push(y),c.addEventListener("dispose",()=>{const v=E.indexOf(y);v>=0&&E.splice(v,1)}),{mesh:m,mat:c,uniforms:u}}const J=new S,K=new S;function Re(e,t,l=!0){const o=l?1:0,i=le.value.x<=44,n=!!(e&&typeof e.getWorldPosition=="function");n&&e.getWorldPosition(J);for(let d=0;d<E.length;d++){const s=E[d],r=s.uniforms,a=s.ball;if(!a)continue;const u=a.userData?.cloudUniforms,c=a.userData?.terrestrialUniforms;u&&u.uHasCloudMap&&u.uHasCloudMap.value>.5&&r.uHasCloudMap.value<.5&&(r.uCloudMap.value=u.uCloudMap.value,r.uHasCloudMap.value=1),c&&c.uHasTransmittance&&c.uHasTransmittance.value>.5&&r.uHasTransmittance.value<.5&&(r.uTransmittanceLUT.value=c.uTransmittanceLUT.value,r.uHasTransmittance.value=1,r.uAtmoRt.value=c.uAtmoRt.value);let m=0;if(!i&&n&&a.visible){s.mesh.updateWorldMatrix(!0,!1),s.mesh.getWorldPosition(K);const y=J.distanceTo(K)/Math.max(s.radius,.05),v=Math.max(0,Math.min(1,(4.7-y)/(4.7-3.4)));m=v*v*(3-2*v)}r.uVolBlend.value=m,s.mesh.visible=m>.01,u&&u.uFade2D&&(u.uFade2D.value=1-m),s.mesh.visible&&(t&&r.uSunPos.value.copy(t),r.uSunLit.value=o,r.uInvModelMatrix.value.copy(s.mesh.matrixWorld).invert())}}const ee=new Se,Ie=new S(0,1,0),W={earth:{dayColor:4040447,sunsetColor:16740400,haloColor:5159167,scale:1.095,rimIntensity:.96,haloIntensity:.92,rimPower:3.3,haloPower:3.6,mieG:.76,clouds:{color:16317439,opacity:.68,speed:.0055,density:.5,swirl:1.15}},venus:{dayColor:16770208,sunsetColor:15108136,haloColor:16765562,scale:1.095,rimIntensity:.84,haloIntensity:.76,rimPower:2.85,haloPower:3.3,mieG:.74},mars:{dayColor:15111270,sunsetColor:7252696,haloColor:14254164,scale:1.068,rimIntensity:.48,haloIntensity:.56,rimPower:3.8,haloPower:4.4,mieG:.74},jupiter:{dayColor:10930416,sunsetColor:14460008,haloColor:9418982,scale:1.072,rimIntensity:.72,haloIntensity:.46,rimPower:3.3,haloPower:3.6},saturn:{dayColor:15521692,sunsetColor:13211214,haloColor:14862208,scale:1.076,rimIntensity:.74,haloIntensity:.48,rimPower:3.2,haloPower:3.5},uranus:{dayColor:8121074,sunsetColor:4895960,haloColor:7003376,scale:1.084,rimIntensity:.92,haloIntensity:.58,rimPower:2.9,haloPower:3.3},neptune:{dayColor:3899647,sunsetColor:5425407,haloColor:2911999,scale:1.092,rimIntensity:1.04,haloIntensity:.72,rimPower:2.85,haloPower:3.2},Titan:{dayColor:15771194,sunsetColor:7125247,haloColor:15242802,scale:1.135,rimIntensity:1.18,haloIntensity:.85,rimPower:2.25,haloPower:2.65},pluto:{dayColor:6601983,sunsetColor:9484543,haloColor:5811967,scale:1.105,rimIntensity:.82,haloIntensity:.58,rimPower:3.4,haloPower:3.5},Triton:{dayColor:9488618,sunsetColor:12114160,haloColor:8173792,scale:1.058,rimIntensity:.45,haloIntensity:.28,rimPower:3.8,haloPower:4.1},t1d:{dayColor:7914730,sunsetColor:16737844,haloColor:6468832,scale:1.072,rimIntensity:.85,haloIntensity:.52,rimPower:3.1,haloPower:3.4},t1f:{dayColor:9099e3,sunsetColor:16739900,haloColor:7653104,scale:1.08,rimIntensity:.94,haloIntensity:.58,rimPower:3,haloPower:3.3,clouds:{color:15595263,opacity:.34,speed:.02,density:.5,swirl:.9}},t1g:{dayColor:6598884,sunsetColor:16736820,haloColor:5546200,scale:1.085,rimIntensity:.9,haloIntensity:.56,rimPower:2.9,haloPower:3.2},"Proxima b":{dayColor:5552368,sunsetColor:16735792,haloColor:4761828,scale:1.08,rimIntensity:.96,haloIntensity:.58,rimPower:3,haloPower:3.3,clouds:{color:15792383,opacity:.32,speed:.022,density:.46,swirl:.95}},hotjup:{dayColor:16739370,sunsetColor:14234136,haloColor:16733216,scale:1.145,rimIntensity:1.24,haloIntensity:.88,rimPower:2.2,haloPower:2.5},hycean:{dayColor:3070186,sunsetColor:6615256,haloColor:2410208,scale:1.11,rimIntensity:1.1,haloIntensity:.76,rimPower:2.55,haloPower:2.9,clouds:{color:15137791,opacity:.34,speed:.024,density:.48,swirl:.8}},rogue:{dayColor:7364776,sunsetColor:4735096,haloColor:6049428,scale:1.075,rimIntensity:.52,haloIntensity:.34,rimPower:3.2,haloPower:3.5},exo_j1407b:{dayColor:16766606,sunsetColor:15241794,haloColor:16042104,scale:1.125,rimIntensity:1.24,haloIntensity:.86,rimPower:2.35,haloPower:2.65},exo_kepler16b:{dayColor:14205594,sunsetColor:16746052,haloColor:10273004,scale:1.092,rimIntensity:1.08,haloIntensity:.68,rimPower:2.8,haloPower:3.1},exo_55cnce:{dayColor:16738852,sunsetColor:16758860,haloColor:15221268,scale:1.086,rimIntensity:1.05,haloIntensity:.72,rimPower:2.5,haloPower:2.8},exo_hd189733b:{dayColor:1733375,sunsetColor:6481663,haloColor:1595647,scale:1.128,rimIntensity:1.32,haloIntensity:.92,rimPower:2.25,haloPower:2.65},exo_wasp12b:{dayColor:16728598,sunsetColor:16751150,haloColor:16721936,scale:1.165,rimIntensity:1.38,haloIntensity:.96,rimPower:2.05,haloPower:2.4},exo_gj436b:{dayColor:6849279,sunsetColor:5696767,haloColor:7756031,scale:1.145,rimIntensity:1.18,haloIntensity:.84,rimPower:2.3,haloPower:2.65},exo_hd110067_inner:{dayColor:16041096,sunsetColor:15237704,haloColor:15381622,scale:1.095,rimIntensity:.92,haloIntensity:.62,rimPower:2.75,haloPower:3.1},exo_hd110067_outer:{dayColor:7135474,sunsetColor:5023462,haloColor:5819632,scale:1.102,rimIntensity:.98,haloIntensity:.66,rimPower:2.7,haloPower:3.05},exo_hr8799:{dayColor:16743992,sunsetColor:16761960,haloColor:15751204,scale:1.132,rimIntensity:1.16,haloIntensity:.8,rimPower:2.35,haloPower:2.7},exo_51pegb:{dayColor:16749108,sunsetColor:15222808,haloColor:16741926,scale:1.138,rimIntensity:1.22,haloIntensity:.84,rimPower:2.25,haloPower:2.55},exo_k218b:{dayColor:2808042,sunsetColor:6617304,haloColor:2015964,scale:1.115,rimIntensity:1.14,haloIntensity:.8,rimPower:2.5,haloPower:2.85,clouds:{color:15269119,opacity:.38,speed:.028,density:.52,swirl:.82}},exo_kepler186f:{dayColor:5941480,sunsetColor:16738356,haloColor:6862052,scale:1.084,rimIntensity:.98,haloIntensity:.62,rimPower:2.9,haloPower:3.25,clouds:{color:16051428,opacity:.34,speed:.02,density:.48,swirl:.92}},yama:{dayColor:8176860,sunsetColor:14455392,haloColor:6862032,scale:1.078,rimIntensity:.9,haloIntensity:.56,rimPower:3,haloPower:3.3,clouds:{color:15791871,opacity:.28,speed:.016,density:.44,swirl:.85}},dr_mars:{dayColor:15242340,sunsetColor:7647964,haloColor:14189140,scale:1.06,rimIntensity:.62,haloIntensity:.38,rimPower:3.5,haloPower:3.8},dionysus:{dayColor:9335512,sunsetColor:14710952,haloColor:8019656,scale:1.095,rimIntensity:.85,haloIntensity:.56,rimPower:2.8,haloPower:3.1}};W.exo_hotjup=W.hotjup;W.exo_hycean=W.hycean;W.exo_lava=W.lavaworld;const ie=`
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
`,De=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vWorldTan;
  varying vec3 vWorldBitan;
  varying vec3 vLocalDir;
  varying vec3 vLocalTan;
  varying vec3 vLocalBitan;
  void main() {
    vUv = uv;
    vLocalDir = normalize(position);
    vec3 nL = normalize(normal);
    vec3 tL = vec3(nL.z, 0.0, -nL.x);
    if (length(tL) < 0.001) tL = vec3(1.0, 0.0, 0.0);
    tL = normalize(tL);
    vec3 bL = normalize(cross(nL, tL));
    vLocalTan = tL;
    vLocalBitan = bL;

    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    vWorldNorm = normalize(mat3(modelMatrix) * nL);
    vWorldTan = normalize(mat3(modelMatrix) * tL);
    vWorldBitan = normalize(mat3(modelMatrix) * bL);
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,se=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform sampler2D uCloudMap;
  uniform float uHasCloudMap;
  uniform vec3 uSunPos;
  uniform float uSunLit;
  uniform vec3 uStarColor;
  uniform vec3 uCloudCol;
  uniform vec3 uSunsetCol;
  uniform float uOpacity;
  uniform float uFade2D;
  uniform float uTime;
  uniform float uDensity;
  uniform float uSwirl;

  varying vec2 vUv;
  varying vec3 vWorldPos;
  varying vec3 vWorldNorm;
  varying vec3 vWorldTan;
  varying vec3 vWorldBitan;
  varying vec3 vLocalDir;
  varying vec3 vLocalTan;
  varying vec3 vLocalBitan;

  ${me}
  ${de}

  void main() {
    #include <logdepthbuf_fragment>
    if (uFade2D < 0.01) discard;
    vec3 d = length(vLocalDir) > 1e-4 ? normalize(vLocalDir) : vec3(0.0, 1.0, 0.0);
    vec3 N = length(vWorldNorm) > 1e-4 ? normalize(vWorldNorm) : vec3(0.0, 1.0, 0.0);
    vec3 T = length(vWorldTan) > 1e-4 ? normalize(vWorldTan) : vec3(1.0, 0.0, 0.0);
    vec3 B = length(vWorldBitan) > 1e-4 ? normalize(vWorldBitan) : vec3(0.0, 0.0, 1.0);
    vec3 L = normalize(uSunPos - vWorldPos);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float ndl = dot(N, L);

    float cloud = 0.0;
    float selfRelief = 1.0;
    if (uHasCloudMap > 0.5) {
      // Real 4K NASA global satellite cloud mosaic (hardware RepeatWrapping avoids dFdx meridian seam!)
      vec2 cUv = vec2(vUv.x - uTime * 0.012, vUv.y);
      cloud = smoothstep(0.06, 0.84, texture2D(uCloudMap, cUv).r);
      if (cloud < 0.015) discard;
      // Subtle sunlit cloud-top relief sampling slightly sunward along the real satellite cloud deck
      float cosLat = max(0.28, sqrt(max(0.0, 1.0 - d.y * d.y)));
      vec2 off = vec2(dot(L, T) / (6.2831853 * cosLat), dot(L, B) / 3.14159265) * 0.0032;
      float sunward = texture2D(uCloudMap, vec2(cUv.x + off.x, clamp(cUv.y + off.y, 0.002, 0.998))).r;
      selfRelief = clamp(1.0 + (cloud - sunward) * 0.58, 0.76, 1.22);
    } else {
      cloud = evalPlanetCloud(d, uTime, uDensity, uSwirl);
      if (cloud < 0.015) discard;
      vec3 lT = length(vLocalTan) > 1e-4 ? normalize(vLocalTan) : vec3(1.0, 0.0, 0.0);
      vec3 lB = length(vLocalBitan) > 1e-4 ? normalize(vLocalBitan) : vec3(0.0, 0.0, 1.0);
      vec3 sunTanLocal = lT * dot(L, T) + lB * dot(L, B);
      float sunwardCloud = evalPlanetCloud(normalize(d + sunTanLocal * 0.0055), uTime, uDensity, uSwirl);
      selfRelief = clamp(1.0 + (cloud - sunwardCloud) * 0.52, 0.72, 1.24);
    }

    float dayLit = smoothstep(-0.14, 0.34, ndl);
    // Physically honest Linear cloud illumination: passive clouds go dark on the night hemisphere!
    float lit = mix(0.82, 0.0025 + 0.99 * dayLit * selfRelief, uSunLit);
    // Warm golden-rose sunset illumination kissing high cloud tops along the terminator!
    float sunsetWarm = exp(-pow((ndl - 0.01) / 0.135, 2.0)) * uSunLit;
    vec3 col = mix(uCloudCol, mix(uCloudCol, uSunsetCol * 1.25, 0.70), sunsetWarm * 0.78) * lit * uStarColor;

    float limbThick = 0.90 + 0.22 * pow(max(0.0001, 1.0 - max(dot(N, V), 0.0)), 1.8);
    float nightFade = smoothstep(-0.22, 0.14, mix(1.0, ndl, uSunLit));
    float effOpacity = uHasCloudMap > 0.5 ? 0.92 : uOpacity;
    float alpha = clamp(cloud * effOpacity * uFade2D * limbThick * (0.02 + 0.98 * nightFade), 0.0, 0.92);
    if (alpha < 0.012) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,O=[];function z(e,t){O.push(e),t&&typeof t.addEventListener=="function"&&t.addEventListener("dispose",()=>{const l=O.indexOf(e);l>=0&&O.splice(l,1)})}function ze(e){return e&&W[e]||null}function je(e,t,l,o=36,i=null){if(i?.hillaireOverrides?.noAtmosphere)return null;const n=ze(t);if(!e||!e.tilt||!e.ball||!n)return null;const d=e.ball.scale,s=Math.max(20,Math.round(o*.65)),r=Array.isArray(i?.starColor)?i.starColor:null,a=ce(t,n,i?.hillaireOverrides||null),u=fe(a,l,d,Math.max(40,o),r);e.tilt.add(u.mesh);const c=ae(null,a),m=e.ball?.userData?.terrestrialUniforms;c&&c.baked&&m&&m.uTransmittanceLUT&&(m.uTransmittanceLUT.value=c.transmittanceTex,m.uHasTransmittance.value=1,m.uAtmoRt.value=1+a.atmoHeight),z({uniforms:u.uniforms,speed:0,trackMesh:u.mesh,hillaireProfile:a,hillaireBall:e.ball,lutsBound:!!(c&&c.baked)},u.mat);let f=null;if(n.clouds){const v=e.ball.userData?.terrestrialUniforms,x=e.ball.userData?.sharedCloudTime||{value:1.45};v&&(v.uCloudDensity&&(v.uCloudDensity.value=n.clouds.density),v.uCloudSwirl&&(v.uCloudSwirl.value=n.clouds.swirl));const P=te(n.clouds.speed,!1),p={uCloudMap:{value:null},uHasCloudMap:{value:0},uSunPos:{value:new S(0,0,0)},uSunLit:{value:1},uStarColor:{value:r?new S(r[0],r[1],r[2]):new S(1,1,1)},uCloudCol:{value:new L(n.clouds.color)},uSunsetCol:{value:new L(n.sunsetColor)},uOpacity:{value:n.clouds.opacity},uFade2D:{value:1},uTime:x,uDensity:{value:n.clouds.density},uSwirl:{value:n.clouds.swirl}},g=new I({vertexShader:De,fragmentShader:se,uniforms:p,transparent:!0,depthWrite:!1,side:ne});f=new A(new H(l*1.0085,o,s),g),f.renderOrder=3,e.ball.add(f),e.ball.userData.cloudUniforms=p,z({uniforms:p,speed:P,isCloudDrift:!0},g),(t==="earth"||t==="exo_kepler186f"||t==="exo_k218b"||t==="hycean"||t==="Proxima b"||t==="t1f"||t==="yama")&&Le(e,n,l,Math.max(40,o))}e.atmo={hillaireMesh:u.mesh,limbMesh:u.mesh,haloMesh:u.mesh,cloudMesh:f};const y=e.ball.userData?.terrestrialUniforms?.uHasAux?.value>.5;return t==="earth"&&!y&&We(e,l,o),e.atmo}const Ue=`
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
`,Ae=`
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
`;function We(e,t,l=44){if(!e||!e.ball||!e.ball.material||!e.ball.material.map)return null;const o={uEarthMap:{value:e.ball.material.map},uSunPos:{value:new S(0,0,0)},uSunLit:{value:1}},i=new I({vertexShader:Ue,fragmentShader:Ae,uniforms:o,transparent:!0,depthWrite:!1,blending:F}),n=new A(new H(t*1.003,l,Math.max(16,Math.round(l*.6))),i);return n.scale.copy(e.ball.scale),n.renderOrder=2,e.ball.add(n),z({uniforms:o,speed:0},i),n}const ue=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  varying float vAngle;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vAngle = atan(position.y, position.x);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
    #include <logdepthbuf_vertex>
  }
`,Ne=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uSunPos;
  uniform vec3 uPlanetPos;
  uniform vec3 uRingNormal;
  uniform float uPlanetR;
  uniform float uOblateY;
  uniform float uSunLit;
  uniform float uSunlight;

  varying vec2 vUv;
  varying float vAngle;
  varying vec3 vWorldPos;

  ${ve}
  ${he}

  float ringHash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  void main() {
    #include <logdepthbuf_fragment>
    float u = vUv.x;
    vec4 prof = evalSaturnRingProfile(u, vAngle);
    if (prof.a < 0.008) discard;

    vec3 col = prof.rgb;
    float alpha = prof.a;

    // Silky continuous ice-ringlet sheen (zero blocky pixel/stairstep hash aliasing at any zoom!)
    float smoothSheen = 0.97 + 0.03 * sin(u * 210.0) * cos(vAngle * 24.0 + u * 40.0);
    col *= smoothSheen;

    // Analytic oblate planet-on-ring eclipse shadow with soft solar penumbra!
    float litFlag = min(uSunLit, uSunlight);
    vec3 toSun = normalize(uSunPos - vWorldPos);
    vec3 rel = vWorldPos - uPlanetPos;
    float along = dot(rel, toSun); // negative => behind Saturn relative to the Sun
    float shadow = 1.0;
    if (litFlag > 0.5 && along < 0.0) {
      vec3 perp = rel - toSun * along;
      vec3 rN = normalize(uRingNormal);
      float pAxis = dot(perp, rN);
      vec3 pEq = perp - rN * pAxis;
      float dEllip = length(pEq + rN * (pAxis / max(0.72, uOblateY)));
      shadow = mix(0.055, 1.0, smoothstep(uPlanetR * 0.965, uPlanetR * 1.038, dEllip));
    }

    // Physically grounded phase lighting:
    //  - Opposition surge (Seeliger effect) when front-lit
    //  - Backlit Mie forward-scattering ice shimmer when looking back toward the Sun!
    vec3 V = normalize(cameraPosition - vWorldPos);
    float cosBack = dot(V, -toSun);
    float cosFront = dot(V, toSun);
    float mieForward = clamp(hgPhase(cosBack, 0.58) * 0.52, 0.0, 0.95) * (1.0 - alpha * 0.45);
    float opposition = pow(max(0.0, cosFront), 5.0) * 0.18;
    // Slight darkening on unlit side of ring plane (optical transmission)
    vec3 rN = normalize(uRingNormal);
    float sameSide = sign(dot(V, rN)) * sign(dot(toSun, rN));
    float sideFactor = sameSide >= 0.0 ? 1.04 : (0.76 + 0.38 * mieForward);

    vec3 litCol = col * (sideFactor + opposition) + vec3(1.0, 0.96, 0.88) * (mieForward * 0.34);
    litCol *= mix(1.0, shadow, litFlag);

    gl_FragColor = vec4(litCol, clamp(alpha * 0.96, 0.0, 0.96));
  }
`,U=[];function qe(e,t,l,o={}){const i={uMap:{value:e||null},uSunPos:{value:new S(0,0,0)},uPlanetPos:{value:new S(0,0,0)},uRingNormal:{value:new S(0,1,0)},uPlanetR:{value:t},uOblateY:{value:o.oblateY??.902},uSunLit:{value:1},uSunlight:{value:1}},n=new I({vertexShader:ue,fragmentShader:Ne,uniforms:i,transparent:!0,side:N,depthWrite:!1}),d={uniforms:i,mesh:l||null,tilt:o.tiltRef||null,mat:n};return U.push(d),n.addEventListener("dispose",()=>{const s=U.indexOf(d);s>=0&&U.splice(s,1)}),n}function Qe({colorHex:e=14476012,opacity:t=.56,planetRadius:l=.2,planetMeshRef:o=null}={}){const i={uColor:{value:new L(e)},uOpacity:{value:t},uSunPos:{value:new S(0,0,0)},uPlanetPos:{value:new S(0,0,0)},uPlanetR:{value:l},uSunLit:{value:1},uSunlight:{value:1}},n=new I({vertexShader:ue,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform vec3 uSunPos;
      uniform vec3 uPlanetPos;
      uniform float uPlanetR;
      uniform float uSunLit;
      uniform float uSunlight;
      varying vec2 vUv;
      varying float vAngle;
      varying vec3 vWorldPos;
      void main() {
        #include <logdepthbuf_fragment>
        float u = vUv.x;
        float env = smoothstep(0.0, 0.12, u) * smoothstep(1.0, 0.88, u);
        float bands = 0.72 + 0.28 * sin(u * 48.0 + 0.5) * cos(u * 19.0);
        float grain = 0.92 + 0.14 * sin(vAngle * 72.0 + u * 140.0);
        float litFlag = min(uSunLit, uSunlight);
        vec3 toSun = normalize(uSunPos - vWorldPos);
        vec3 rel = vWorldPos - uPlanetPos;
        float along = dot(rel, toSun);
        float shadow = 1.0;
        if (litFlag > 0.5 && along < 0.0) {
          float dPerp = length(rel - toSun * along);
          shadow = mix(0.08, 1.0, smoothstep(uPlanetR * 0.94, uPlanetR * 1.05, dPerp));
        }
        vec3 V = normalize(cameraPosition - vWorldPos);
        float mie = 1.0 + 0.35 * pow(max(0.0, dot(V, -toSun)), 3.0);
        float a = env * bands * uOpacity;
        if (a < 0.008) discard;
        gl_FragColor = vec4(uColor * grain * mie * shadow, clamp(a, 0.0, 0.92));
      }
    `,uniforms:i,transparent:!0,side:N,depthWrite:!1}),d={uniforms:i,mesh:o||null,tilt:null,mat:n};return U.push(d),n.addEventListener("dispose",()=>{const s=U.indexOf(d);s>=0&&U.splice(s,1)}),n}const q=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,oe=`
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
    float env = smoothstep(0.0, 0.14, u) * pow(max(1e-4, 1.0 - clamp(u, 0.0, 1.0)), 1.65);
    float a = env * streaks * pulse * uIntensity;
    if (a < 0.005) discard;
    vec3 col = mix(uColor, uTipColor, u);
    gl_FragColor = vec4(col * a * 1.4, clamp(a, 0.0, 0.88));
  }
`;function Ye(e,t,l){if(!e||!e.ball)return null;if(t==="Enceladus"){const o=new Pe,i={uColor:{value:new L(13168895)},uTipColor:{value:new L(6207743)},uTime:{value:0},uIntensity:{value:.72}},n=new I({vertexShader:q,fragmentShader:oe,uniforms:i,transparent:!0,depthWrite:!1,blending:F,side:N}),d=[[0,0,0,1],[.22,.18,.16,.82],[-.2,.14,-.18,.78]];for(const[s,r,a,u]of d){const c=l*.95*u,m=new Y(l*.28*u,l*.05,c,16,1,!0);m.translate(0,-c*.5,0);const f=new A(m,n);f.position.set(a*l*.4,-l*.94,-a*l*.3),f.rotation.set(s,0,r),f.renderOrder=3,o.add(f)}return e.ball.add(o),z({uniforms:i,speed:1},n),o}if(t==="Io"){const o={uColor:{value:new L(16750640)},uTipColor:{value:new L(8964351)},uTime:{value:0},uIntensity:{value:.62}},i=new I({vertexShader:q,fragmentShader:oe,uniforms:o,transparent:!0,depthWrite:!1,blending:F,side:N}),n=l*.55,d=new Y(l*.34,l*.04,n,16,1,!0);d.translate(0,n*.5,0);const s=new A(d,i);return s.position.set(l*.88,l*.38,0),s.rotation.z=-1.12,s.renderOrder=3,e.ball.add(s),z({uniforms:o,speed:1.2},i),s}return null}function $e(e,t){if(!e||!e.ball)return null;const l={uSunPos:{value:new S(0,0,0)},uSunLit:{value:0},uCloudCol:{value:new L(16739116)},uOpacity:{value:.44},uTime:{value:0},uDensity:{value:.58},uSwirl:{value:1.45}},o=new I({vertexShader:ie,fragmentShader:se,uniforms:l,transparent:!0,depthWrite:!1,blending:F}),i=new A(new H(t*1.012,36,22),o);return i.renderOrder=3,e.ball.add(i),z({uniforms:l,speed:.085},o),i}const Fe=`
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
`,Ee=`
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
    float fres = pow(max(1e-4, 1.0 - clamp(ndv, 0.0, 1.0)), 2.5);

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
`,Oe=`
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
`;function Xe(){const e={uTime:{value:0}},t=new I({vertexShader:Fe,fragmentShader:Ee,uniforms:e,side:N});z({uniforms:e,speed:1},t);const l=32,o=(l+1)*2,i=new Float32Array(o*2*3),n=new Float32Array(o*2*2),d=[];for(let p=0;p<2;p++){const g=p*o;for(let C=0;C<=l;C++){const _=C/l,h=g+C*2;n[h*2]=_,n[h*2+1]=0,n[(h+1)*2]=_,n[(h+1)*2+1]=1,C<l&&d.push(h,h+1,h+2,h+1,h+3,h+2)}}const s=new Me;s.setAttribute("position",new $(i,3)),s.setAttribute("uv",new $(n,2)),s.setIndex(d);const r={uTime:{value:0}},a=new I({vertexShader:q,fragmentShader:Oe,uniforms:r,transparent:!0,depthWrite:!1,blending:F,side:N});z({uniforms:r,speed:1},a);const u=new A(s,a);u.frustumCulled=!1,u.renderOrder=4;const c={uColor:{value:new L(10282239)},uTipColor:{value:new L(16777215)},uTime:{value:0},uIntensity:{value:1.05}},m=new A(new H(.45,16,12),new I({vertexShader:ie,fragmentShader:`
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
      `,uniforms:c,transparent:!0,depthWrite:!1,blending:F}));m.renderOrder=5,z({uniforms:c,speed:1},m.material);const f=new S,y=new S,v=new S,x=new S,P=new S(0,1,0);return{rocheMat:t,bridgeMesh:u,hotSpotMesh:m,updateBridge(p,g,C,_=.24){const h=s.attributes.position.array;for(let D=0;D<=l;D++){const w=D/l,T=1-w;f.set(T*T*p.x+2*T*w*g.x+w*w*C.x,T*T*p.y+2*T*w*g.y+w*w*C.y,T*T*p.z+2*T*w*g.z+w*w*C.z),y.set(2*T*(g.x-p.x)+2*w*(C.x-g.x),2*T*(g.y-p.y)+2*w*(C.y-g.y),2*T*(g.z-p.z)+2*w*(C.z-g.z)).normalize(),v.crossVectors(y,P).normalize(),x.crossVectors(y,v).normalize();const M=_*(.52+.72*Math.sin(w*Math.PI)+.45*w*w);let b=D*2*3;h[b]=f.x-v.x*M,h[b+1]=f.y-v.y*M,h[b+2]=f.z-v.z*M,h[b+3]=f.x+v.x*M,h[b+4]=f.y+v.y*M,h[b+5]=f.z+v.z*M,b=(o+D*2)*3,h[b]=f.x-x.x*M,h[b+1]=f.y-x.y*M,h[b+2]=f.z-x.z*M,h[b+3]=f.x+x.x*M,h[b+4]=f.y+x.y*M,h[b+5]=f.z+x.z*M}s.attributes.position.needsUpdate=!0,s.computeBoundingSphere(),m.position.copy(C),m.scale.setScalar(Math.max(.6,_*2.2))}}}function Ze(e,t,l=!0,o=null,i=null){const n=Math.min(.05,e||.016),d=l?1:0,s=re();for(let r=0;r<O.length;r++){const a=O[r];if(a.hillaireProfile&&!a.lutsBound&&o){const u=ae(o,a.hillaireProfile);if(u&&u.baked){a.uniforms.uTransmittanceLUT.value=u.transmittanceTex,a.uniforms.uMultiScatterLUT.value=u.multiScatterTex;const c=a.hillaireBall?.userData?.terrestrialUniforms;c&&c.uTransmittanceLUT&&(c.uTransmittanceLUT.value=u.transmittanceTex,c.uHasTransmittance.value=1,c.uAtmoRt.value=1+a.hillaireProfile.atmoHeight),a.lutsBound=!0}}t&&a.uniforms.uSunPos&&a.uniforms.uSunPos.value.copy(t),a.uniforms.uSunLit&&(a.uniforms.uSunLit.value=d),a.trackMesh&&(a.uniforms.uInvModelMatrix&&(a.trackMesh.updateWorldMatrix(!0,!1),a.uniforms.uInvModelMatrix.value.copy(a.trackMesh.matrixWorld).invert()),a.uniforms.uPlanetPos&&a.trackMesh.getWorldPosition(a.uniforms.uPlanetPos.value)),a.speed&&a.uniforms.uTime&&(!a.isCloudDrift||!s)&&(a.uniforms.uTime.value+=n*a.speed)}for(let r=0;r<U.length;r++){const a=U[r];if(t&&a.uniforms.uSunPos.value.copy(t),a.uniforms.uSunLit.value=d,a.uniforms.uSunlight&&(a.uniforms.uSunlight.value=d),a.mesh&&a.mesh.getWorldPosition(a.uniforms.uPlanetPos.value),a.uniforms.uRingNormal){const u=a.tilt||a.mesh;u&&(u.getWorldQuaternion(ee),a.uniforms.uRingNormal.value.copy(Ie).applyQuaternion(ee).normalize())}}Re(i,t,l)}export{X as R,ke as a,$e as b,Qe as c,je as d,Ye as e,Xe as f,qe as g,Ve as h,re as p,Ze as u};
