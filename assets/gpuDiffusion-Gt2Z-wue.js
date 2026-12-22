import{h as F}from"./constants-CCnRpzce.js";import{W as M,a7 as E,U as H,aA as V,y as b,aj as W,K,f as j,c as G,s as N,M as k,S as q}from"./three.core-850zSwc6.js";function I(e){switch(e){case"tetrahedron":return 3;case"cube":case"octahedron":return 4;case"dodecahedron":case"icosahedron":return 5;case"hexagon":return 6;default:return 5}}function Q({solid:e="dodecahedron",lemState:r=.5,coherence:n=1,dustPulse:s=0,anisotropy:h=.35}={}){const x=I(e),c=Math.max(0,Math.min(1,r)),f=Math.max(.1,Math.min(2,n)),t=Math.max(0,Math.min(1,s)),u=c*.65+(f-.1)/1.9*.35,p=.029+u*.021+t*.008,m=.057+u*.0055-t*.0018,a=.21,l=a/(2+(F-1.5)*.35);return{symmetryOrder:x,feed:p,kill:m,Du:a,Dv:l,anisotropy:Math.max(0,Math.min(.65,h+t*.15)),pulse:t,goldenPhase:c*Math.PI*2*F}}const A=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,O=`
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
`,X=`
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
`;function Z(e,{size:r=256,symmetryOrder:n=5,seed:s=1.618}={}){const c=e.capabilities&&e.capabilities.isWebGL2||!!e.extensions.get("OES_texture_half_float")?E:H,f={wrapS:W,wrapT:W,minFilter:b,magFilter:b,format:V,type:c,depthBuffer:!1,stencilBuffer:!1};let t=new M(r,r,f),u=new M(r,r,f);const p=new K(-1,1,1,-1,0,1),m=new j(2,2),a=new G({vertexShader:A,fragmentShader:O,uniforms:{uSymmetry:{value:n},uSeed:{value:s}},depthTest:!1,depthWrite:!1}),l=new G({vertexShader:A,fragmentShader:X,uniforms:{uPrev:{value:t.texture},uTexel:{value:new N(1/r,1/r)},uDu:{value:.21},uDv:{value:.102},uFeed:{value:.037},uKill:{value:.06},uSymmetry:{value:n},uAnisotropy:{value:.35},uPulse:{value:0},uTime:{value:0}},depthTest:!1,depthWrite:!1}),D=new k(m,a),S=new q;S.add(D);function g(i,v){const d=e.getRenderTarget(),y=e.autoClear;e.autoClear=!1,D.material=i,e.setRenderTarget(v),e.render(S,p),e.setRenderTarget(d),e.autoClear=y}function P(i=n,v=s){a.uniforms.uSymmetry.value=i,a.uniforms.uSeed.value=v,l.uniforms.uSymmetry.value=i,g(a,t),g(a,u),w({iterations:64})}function w({iterations:i=4,Du:v=.21,Dv:d=.102,feed:y=.037,kill:C=.06,symmetryOrder:U=null,anisotropy:R=.35,pulse:B=0,time:_=0}={}){const o=l.uniforms;o.uDu.value=v,o.uDv.value=d,o.uFeed.value=y,o.uKill.value=C,U!==null&&(o.uSymmetry.value=U),o.uAnisotropy.value=R,o.uPulse.value=B,o.uTime.value=_;for(let T=0;T<i;T++){o.uPrev.value=t.texture,g(l,u);const L=t;t=u,u=L}}return P(n,s),{get texture(){return t.texture},step:w,reset:P,dispose(){t.dispose(),u.dispose(),m.dispose(),a.dispose(),l.dispose()}}}export{Q as a,Z as c};
