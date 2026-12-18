import{h as R}from"./constants-CCnRpzce.js";import{U as G,ag as b,ah as V,ai as I,aj as k,a4 as C,a2 as M,ak as K,h as N,c as A,e as Q,S as O}from"./three.module-9m266HQl.js";function Y(t){switch(t){case"tetrahedron":return 3;case"cube":case"octahedron":return 4;case"dodecahedron":case"icosahedron":return 5;case"hexagon":return 6;default:return 5}}function ee({solid:t="dodecahedron",lemState:e=.5,coherence:r=1,dustPulse:s=0,anisotropy:x=.35}={}){const S=Y(t),v=Math.max(0,Math.min(1,e)),f=Math.max(.1,Math.min(2,r)),a=Math.max(0,Math.min(1,s)),i=v*.65+(f-.1)/1.9*.35,g=.029+i*.021+a*.008,m=.057+i*.0055-a*.0018,o=.21,n=o/(2+(R-1.5)*.35);return{symmetryOrder:S,feed:g,kill:m,Du:o,Dv:n,anisotropy:Math.max(0,Math.min(.65,x+a*.15)),pulse:a,goldenPhase:v*Math.PI*2*R}}const p={performance:{id:"performance",label:"Performance",steps:40,jitter:.35,pixelRatioCap:1.5},high:{id:"high",label:"High",steps:68,jitter:.1,pixelRatioCap:2},cinema:{id:"cinema",label:"Cinema 4K",steps:96,jitter:0,pixelRatioCap:2}};let L="high";const q={value:new G(p.high.steps,p.high.jitter)};function X(t){const e=String(t||"").trim().toLowerCase();return e==="perf"||e==="performance"||e==="low"||e==="fast"?"performance":e==="cinema"||e==="cinema4k"||e==="ultra"||e==="4k"||e==="master"?"cinema":"high"}function te(t){const e=X(t),r=p[e];return L=e,q.value.set(r.steps,r.jitter),r}function ae(){return p[L]}const _=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,J=`
  precision highp float;
  varying vec2 vUv;
  uniform float uSymmetry;
  uniform float uSeed;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float a = atan(p.y, p.x);

    // N-fold crystallographic ring + golden harmonic perturbation seeds
    float symWave = cos(a * uSymmetry + uSeed) * 0.5 + 0.5;
    float ring1 = exp(-pow((r - 0.28) / 0.055, 2.0));
    float ring2 = exp(-pow((r - 0.58) / 0.055, 2.0));
    float core  = exp(-pow(r / 0.14, 2.0));
    float dots  = smoothstep(0.55, 0.92, symWave) * (ring1 + ring2 * 0.9) + core * 0.85;

    // Subtle deterministic high-frequency break-symmetry lattice
    float lattice = sin(p.x * 25.13 + uSeed) * cos(p.y * 25.13 - uSeed);
    float v = clamp(dots + max(0.0, lattice) * 0.25 * smoothstep(0.85, 0.1, r), 0.0, 1.0);
    float u = 1.0 - v * 0.5;

    gl_FragColor = vec4(u, v, 0.0, 1.0);
  }
`,Z=`
  precision highp float;
  varying vec2 vUv;
  uniform sampler2D uPrev;
  uniform vec2 uTexel;
  uniform float uDu;
  uniform float uDv;
  uniform float uFeed;
  uniform float uKill;
  uniform float uSymmetry;
  uniform float uAnisotropy;
  uniform float uPulse;
  uniform float uTime;

  void main() {
    vec4 c = texture2D(uPrev, vUv);
    float u = c.r;
    float v = c.g;

    // Compute local azimuthal orientation for N-fold anisotropic diffusion tensor
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    float ang = atan(p.y, p.x);
    float symBias = cos(ang * uSymmetry - uTime * 0.15) * uAnisotropy;

    // 9-point isotropic Laplacian + N-fold directional weighting
    vec2 t = uTexel;
    float wH = 0.20 * (1.0 + symBias * 0.35);
    float wV = 0.20 * (1.0 - symBias * 0.35);
    float wD = 0.05;

    vec2 lap = -c.rg
      + texture2D(uPrev, vUv + vec2( t.x,  0.0)).rg * wH
      + texture2D(uPrev, vUv + vec2(-t.x,  0.0)).rg * wH
      + texture2D(uPrev, vUv + vec2( 0.0,  t.y)).rg * wV
      + texture2D(uPrev, vUv + vec2( 0.0, -t.y)).rg * wV
      + texture2D(uPrev, vUv + vec2( t.x,  t.y)).rg * wD
      + texture2D(uPrev, vUv + vec2(-t.x,  t.y)).rg * wD
      + texture2D(uPrev, vUv + vec2( t.x, -t.y)).rg * wD
      + texture2D(uPrev, vUv + vec2(-t.x, -t.y)).rg * wD;

    float uvv = u * v * v;
    float dt = 1.0;

    // Gentle periastron / core harmonic injection keeps morphogenesis eternally alive
    float coreWave = exp(-pow((r - (0.18 + 0.06 * sin(uTime * 0.7))) / 0.035, 2.0))
                   * (0.5 + 0.5 * cos(ang * uSymmetry + uTime * 0.4));
    float inject = coreWave * (0.004 + uPulse * 0.025);

    float nextU = clamp(u + (uDu * lap.x - uvv + uFeed * (1.0 - u)) * dt, 0.0, 1.0);
    float nextV = clamp(v + (uDv * lap.y + uvv - (uFeed + uKill) * v + inject) * dt, 0.0, 1.0);

    // Store crisp crystallographic ridge & Turing-band gradient in B channel
    float gradX = texture2D(uPrev, vUv + vec2(t.x, 0.0)).g - texture2D(uPrev, vUv - vec2(t.x, 0.0)).g;
    float gradY = texture2D(uPrev, vUv + vec2(0.0, t.y)).g - texture2D(uPrev, vUv - vec2(0.0, t.y)).g;
    float ridge = clamp(length(vec2(gradX, gradY)) * 8.5 + abs(lap.y) * 14.0, 0.0, 1.0);

    gl_FragColor = vec4(nextU, nextV, ridge, 1.0);
  }
`;function re(t,{size:e=256,symmetryOrder:r=5,seed:s=1.618}={}){const v=t.capabilities&&t.capabilities.isWebGL2||!!t.extensions.get("OES_texture_half_float")?V:I,f={wrapS:M,wrapT:M,minFilter:C,magFilter:C,format:k,type:v,depthBuffer:!1,stencilBuffer:!1};let a=new b(e,e,f),i=new b(e,e,f);const g=new K(-1,1,1,-1,0,1),m=new N(2,2),o=new A({vertexShader:_,fragmentShader:J,uniforms:{uSymmetry:{value:r},uSeed:{value:s}},depthTest:!1,depthWrite:!1}),n=new A({vertexShader:_,fragmentShader:Z,uniforms:{uPrev:{value:a.texture},uTexel:{value:new G(1/e,1/e)},uDu:{value:.21},uDv:{value:.102},uFeed:{value:.037},uKill:{value:.06},uSymmetry:{value:r},uAnisotropy:{value:.35},uPulse:{value:0},uTime:{value:0}},depthTest:!1,depthWrite:!1}),D=new Q(m,o),w=new O;w.add(D);function d(l,c){const h=t.getRenderTarget(),y=t.autoClear;t.autoClear=!1,D.material=l,t.setRenderTarget(c),t.render(w,g),t.setRenderTarget(h),t.autoClear=y}function P(l=r,c=s){o.uniforms.uSymmetry.value=l,o.uniforms.uSeed.value=c,n.uniforms.uSymmetry.value=l,d(o,a),d(o,i),T({iterations:64})}function T({iterations:l=4,Du:c=.21,Dv:h=.102,feed:y=.037,kill:W=.06,symmetryOrder:U=null,anisotropy:j=.35,pulse:B=0,time:E=0}={}){const u=n.uniforms;u.uDu.value=c,u.uDv.value=h,u.uFeed.value=y,u.uKill.value=W,U!==null&&(u.uSymmetry.value=U),u.uAnisotropy.value=j,u.uPulse.value=B,u.uTime.value=E;for(let F=0;F<l;F++){u.uPrev.value=a.texture,d(n,i);const H=a;a=i,i=H}}return P(r,s),{get texture(){return a.texture},step:T,reset:P,dispose(){a.dispose(),i.dispose(),m.dispose(),o.dispose(),n.dispose()}}}export{q as S,ee as a,re as c,ae as g,te as s};
