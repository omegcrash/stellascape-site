import{M as po,G,v as oo,V as C,B as mo,s as lo,C as k,c as Z,d as Y,o as ho,a2 as eo,a7 as vo,e as Q,f as go,u as uo,_ as xo,$ as wo,j as yo,ad as So,a1 as Co,y as bo,z as Mo,k as Ro,i as Ao,T as To}from"./three.module-9m266HQl.js";const V=[];let U=!1;const K=new C,io=new C,W=new C,_o=new C(0,1,0),E=new C,so=new C,co=new po,Po=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute float aAlong;
varying float vAlong;
void main() {
  vAlong = aAlong;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #include <logdepthbuf_vertex>
}
`,Do=`
#include <common>
#include <logdepthbuf_pars_fragment>
uniform vec3 uColor;
uniform vec3 uPulseColor;
uniform float uTime;
uniform float uSpeed;
uniform float uOpacity;
uniform float uFreq;
varying float vAlong;
void main() {
  #include <logdepthbuf_fragment>
  float wave = 0.5 + 0.5 * sin(vAlong * uFreq - uTime * uSpeed);
  float pulse = pow(wave, 4.0);
  // Subtle fade right at far open ends (vAlong -> 1.0) when uFreq < 12.0
  float endFade = smoothstep(1.0, 0.86, vAlong) * smoothstep(0.0, 0.06, vAlong);
  float a = uOpacity * (0.48 + 0.72 * pulse) * mix(1.0, endFade, 0.35);
  if (a < 0.01) discard;
  vec3 col = mix(uColor, uPulseColor, pulse * 0.78);
  gl_FragColor = vec4(col * (1.0 + pulse * 0.65), clamp(a, 0.0, 0.96));
}
`;function q(e,{color:o=5691647,pulseColor:r=16777215,opacity:n=.58,speed:a=2.6,freq:b=16}={}){const f=[],t=[];for(let w=0;w<e.length;w++){const x=e[w],l=x.length;if(!(l<2))for(let m=0;m<l-1;m++){const i=x[m],s=x[m+1];f.push(i.x,i.y,i.z,s.x,s.y,s.z),t.push(m/(l-1),(m+1)/(l-1))}}const v=new mo;v.setAttribute("position",new lo(f,3)),v.setAttribute("aAlong",new lo(t,1));const P={uColor:{value:new k(o)},uPulseColor:{value:new k(r)},uTime:{value:0},uSpeed:{value:a},uOpacity:{value:n},uFreq:{value:b}},D=new Z({vertexShader:Po,fragmentShader:Do,uniforms:P,transparent:!0,blending:Y,depthWrite:!1}),_=new ho(v,D);return _.frustumCulled=!1,_.renderOrder=8,{lines:_,uniforms:P}}const fo={mercury:{kind:"dipole",tiltDeg:.8,offsetY:.2,offsetXZ:0,scaleR:2.35,tailLen:5.2,col:8185599,tailCol:16758872,bowCol:16764784},venus:{kind:"induced",tiltDeg:0,offsetY:0,offsetXZ:0,scaleR:1.75,tailLen:4.8,col:16762980,tailCol:16747068,bowCol:16770206},earth:{kind:"dipole",tiltDeg:11.5,offsetY:0,offsetXZ:.04,scaleR:3.6,tailLen:9.5,col:4770047,tailCol:6061823,bowCol:7533823},mars:{kind:"crustal",tiltDeg:0,offsetY:-.3,offsetXZ:0,scaleR:1.85,tailLen:4.4,col:16742482,tailCol:15096890,bowCol:16754808},jupiter:{kind:"dipole",tiltDeg:9.6,offsetY:0,offsetXZ:.06,scaleR:4.8,tailLen:12.5,col:10255615,tailCol:5691647,bowCol:14199039,ioTorus:!0},saturn:{kind:"dipole",tiltDeg:.1,offsetY:.04,offsetXZ:0,scaleR:4.2,tailLen:10.5,col:7397608,tailCol:16769170,bowCol:10810623},uranus:{kind:"dipole",tiltDeg:58.6,offsetY:-.15,offsetXZ:.28,scaleR:3.9,tailLen:9.5,col:5439458,tailCol:4106495,bowCol:8847344},neptune:{kind:"dipole",tiltDeg:46.9,offsetY:-.22,offsetXZ:.5,scaleR:3.85,tailLen:9.2,col:4364543,tailCol:9199359,bowCol:7915775},Ganymede:{kind:"dipole",tiltDeg:10,offsetY:0,offsetXZ:0,scaleR:2.6,tailLen:5.5,col:6485208,tailCol:4892927,bowCol:10289132}};function Oo(e,o="solar"){return fo[e]?e==="earth"&&!["solar","dualrealms","planets","kepler186","k218","hd189733","peg51","wasp12","gj436","j1407b","kepler16","hr8799","hd110067"].includes(o)?null:fo[e]:["hd189733","j1407b","hr8799","peg51","wasp12","gj436","k218","kepler16","kepler186","hycean","subneptune","t1e","t1f","Proxima b"].includes(e)?{kind:"dipole",tiltDeg:14,offsetY:0,offsetXZ:.05,scaleR:3.4,tailLen:8.5,col:6080767,tailCol:10120959,bowCol:9236223}:null}function Fo(e,o,r={},{isCentralStar:n=!1}={}){if(!e||!e.tilt)return null;const a=new G,b=new G;b.rotation.z=oo.degToRad(9.5),a.add(b);const f=[],t=r.arch==="obstar"||r.arch==="whitedwarf"?7530239:5822719,v=r.arch==="mdwarf"||r.arch==="redgiant"?16742472:16763746,P=[],D=[2.25,3.35],_=10;for(const s of D)for(let g=0;g<_;g++){const h=g/_*Math.PI*2+(s>2.8?Math.PI/_:0),u=Math.cos(h),y=Math.sin(h),M=[],R=Math.acos(Math.sqrt(1/s)),A=44;for(let c=0;c<=A;c++){const p=-R+2*R*c/A,d=o*s*Math.cos(p)*Math.cos(p),S=d*Math.cos(p);M.push(new C(S*u,d*Math.sin(p),S*y))}P.push(M)}const w=q(P,{color:t,pulseColor:16777215,opacity:.56,speed:2.8,freq:18});b.add(w.lines),f.push(w.uniforms);const x=[];for(const s of[1,-1])for(let g=0;g<12;g++){const h=g/12*Math.PI*2,u=Math.cos(h),y=Math.sin(h),M=[];for(let R=0;R<=24;R++){const A=R/24,c=o*(1.02+A*2.95),p=.22+A*.48,d=c*Math.sin(p);M.push(new C(d*u,s*c*Math.cos(p),d*y))}x.push(M)}const l=q(x,{color:v,pulseColor:16774352,opacity:.52,speed:3.4,freq:14});b.add(l.lines),f.push(l.uniforms);let m=null;if(n){m=new G;const s=[],g=8;for(let u=0;u<g;u++){const y=u/g*Math.PI*2,M=[],R=72;for(let A=0;A<=R;A++){const c=A/R,p=o*(1.6+c*16.5),d=y-c*Math.PI*2.35,S=Math.sin(d*2+y)*o*(.25+c*2.65);M.push(new C(p*Math.cos(d),S,p*Math.sin(d)))}s.push(M)}const h=q(s,{color:16758866,pulseColor:7926015,opacity:.36,speed:4.2,freq:22});m.add(h.lines),f.push(h.uniforms),a.add(m)}a.visible=U,e.tilt.add(a);const i={type:"star",root:a,dipolePivot:b,parkerGroup:m,hostMesh:e.tilt,uniformsList:f,phase:Math.random()*6.28};return V.push(i),i}function Io(e,o,r,n="solar"){if(!e)return null;const a=Oo(r,n);if(!a)return null;const b=new G,f=new G;b.add(f);const t=[],v=o*a.scaleR,P=o*a.tailLen;if(a.kind==="dipole"){const l=new G;l.position.set(o*a.offsetXZ,o*a.offsetY,0),l.rotation.z=oo.degToRad(a.tiltDeg),f.add(l);const m=[],i=[2.05,3.15],s=10;for(const c of i){const p=Math.max(1.5,c*(a.scaleR/3.4));for(let d=0;d<s;d++){const S=d/s*Math.PI*2+(c>2.5?Math.PI/s:0),F=Math.cos(S),T=Math.sin(S),L=[],B=Math.acos(Math.sqrt(1/p)),O=40;for(let z=0;z<=O;z++){const N=-B+2*B*z/O,I=o*p*Math.cos(N)*Math.cos(N),H=I*Math.cos(N);let X=H*F;const $=I*Math.sin(N);let j=H*T;j<0?j*=.66:j*=1+.55*(j/Math.max(v,.01)),L.push(new C(X,$,j))}m.push(L)}}const g=q(m,{color:a.col,pulseColor:16777215,opacity:.62,speed:3.1,freq:16});l.add(g.lines),t.push(g.uniforms);const h=[];for(const c of[1,-1])for(let p=0;p<6;p++){const d=(p/5-.5)*1.45,S=[];for(let F=0;F<=28;F++){const T=F/28,L=c*o*(.98+Math.sin(T*Math.PI*.65)*a.scaleR*.72+T*.35),B=d*o*(.35+T*a.scaleR*.68),O=-o*.22*(1-T)+Math.pow(T,1.15)*P;S.push(new C(B,L,O))}h.push(S)}const u=q(h,{color:a.tailCol,pulseColor:14219007,opacity:.48,speed:4,freq:14});f.add(u.lines),t.push(u.uniforms);const y=[],M=v*.92;for(let c=0;c<3;c++){const p=c/3*Math.PI,d=[];for(let S=-16;S<=16;S++){const T=S/16*M*1.45,L=-M+T*T/(M*1.35);d.push(new C(T*Math.cos(p),T*Math.sin(p),L))}y.push(d)}const R=q(y,{color:a.bowCol,pulseColor:16777215,opacity:.38,speed:2.2,freq:12});if(f.add(R.lines),t.push(R.uniforms),a.ioTorus){const c=[],p=o*2.55;for(let S=0;S<=64;S++){const F=S/64*Math.PI*2;c.push(new C(Math.cos(F)*p,0,Math.sin(F)*p))}const d=q([c],{color:13924607,pulseColor:7536639,opacity:.68,speed:4.5,freq:24});l.add(d.lines),t.push(d.uniforms)}b.visible=U,e.add(b);const A={type:"planet",kind:"dipole",key:r,root:b,windFrame:f,dipoleGroup:l,hostMesh:e,uniformsList:t,tiltRad:oo.degToRad(a.tiltDeg),wobbleSpeed:r==="uranus"||r==="neptune"?.55:.28,phase:Math.random()*6.28};return V.push(A),A}const D=[],_=o*1.42;for(let l=0;l<10;l++){const m=l/10*Math.PI*2,i=Math.cos(m),s=Math.sin(m),g=[];for(let h=0;h<=28;h++){const u=h/28,y=o*(.2+Math.sin(u*Math.PI*.52)*1.28+u*.45),M=-_*(1-u)+Math.pow(u,1.3)*P;g.push(new C(y*i,y*s,M))}D.push(g)}const w=q(D,{color:a.col,pulseColor:a.bowCol,opacity:.46,speed:3.6,freq:14});if(f.add(w.lines),t.push(w.uniforms),a.kind==="crustal"){const l=[],m=[{lat:-.65,lon:.4,span:.36,lift:.42},{lat:-.82,lon:1.9,span:.32,lift:.38},{lat:-.58,lon:3.3,span:.4,lift:.46},{lat:-.74,lon:4.8,span:.34,lift:.4}];for(const s of m){const g=new C(Math.cos(s.lat)*Math.cos(s.lon),Math.sin(s.lat),Math.cos(s.lat)*Math.sin(s.lon)).normalize(),h=new C(-g.z,0,g.x).normalize(),u=[];for(let y=0;y<=18;y++){const M=y/18,R=Math.sin(M*Math.PI),A=(M-.5)*s.span,c=g.clone().multiplyScalar(o*(1+s.lift*R)).addScaledVector(h,o*A);u.push(c)}l.push(u)}const i=q(l,{color:16736840,pulseColor:16769192,opacity:.72,speed:2.5,freq:12});f.add(i.lines),t.push(i.uniforms)}b.visible=U,e.add(b);const x={type:"planet",kind:a.kind,key:r,root:b,windFrame:f,dipoleGroup:null,hostMesh:e,uniformsList:t,tiltRad:0,wobbleSpeed:0,phase:Math.random()*6.28};return V.push(x),x}function zo(e){U=!!e;for(let o=0;o<V.length;o++)V[o].root.visible=U;return U}function jo(e,o=null){if(U){o?K.copy(o):K.set(0,0,0);for(let r=0;r<V.length;r++){const n=V[r];if(n.root.visible=U&&!!n.hostMesh.visible,!!n.root.visible){for(let a=0;a<n.uniformsList.length;a++)n.uniformsList[a].uTime.value=e;if(n.type==="star"){const a=.165+.04*Math.sin(e*.45+n.phase);n.dipolePivot.rotation.z=a,n.dipolePivot.rotation.y=e*.14,n.parkerGroup&&(n.parkerGroup.rotation.y=e*.18)}else if(n.type==="planet"&&(n.hostMesh.getWorldPosition(io),W.copy(io).sub(K),W.lengthSq()>1e-6&&(W.normalize(),E.crossVectors(_o,W),E.lengthSq()<1e-5?E.set(1,0,0):E.normalize(),so.crossVectors(W,E).normalize(),co.makeBasis(E,so,W),n.windFrame.quaternion.setFromRotationMatrix(co)),n.dipoleGroup)){n.dipoleGroup.rotation.y=e*n.wobbleSpeed+n.phase;const a=1+.045*Math.sin(e*1.15+n.phase);n.dipoleGroup.scale.setScalar(a)}}}}}const to=[],ao=[],ro=[],no=[];let J=!0;function qo(e=5778,o=""){return o==="octa"||e<2400?"browndwarf":o==="rhombicDodeca"?"whitedwarf":o==="cubocta"?"pulsar":o==="proplyd"?"protostar":o==="dodeca"&&e<4500?"redgiant":e<3900?"mdwarf":e<5350?"kdwarf":e<6400?"solar":e<9500?"afstar":"obstar"}function Lo(e=5778,o=""){const r=qo(e,o);switch(r){case"browndwarf":return{arch:r,col:12067860,core:16740408,chromo:13907988,spotCol:1836291,strength:.52,granScale:7.5,spotAmt:.25,spiculeAmp:0,coronaRatio:1.24,coronaOpacity:.36,helmetStrength:.2,plumeStrength:.15,promCount:0,promHeight:0};case"redgiant":return{arch:r,col:15088148,core:16757352,chromo:16731160,spotCol:3869444,strength:1.05,granScale:4.2,spotAmt:.42,spiculeAmp:.65,coronaRatio:1.95,coronaOpacity:.72,helmetStrength:.55,plumeStrength:.45,promCount:4,promHeight:.28};case"mdwarf":return{arch:r,col:15215634,core:16752222,chromo:16726824,spotCol:2491650,strength:1.02,granScale:10.5,spotAmt:.82,spiculeAmp:.85,coronaRatio:2.05,coronaOpacity:.76,helmetStrength:.82,plumeStrength:.75,promCount:6,promHeight:.38};case"kdwarf":return{arch:r,col:16743454,core:16767124,chromo:16731672,spotCol:3674628,strength:1,granScale:12.5,spotAmt:.58,spiculeAmp:.78,coronaRatio:2.12,coronaOpacity:.78,helmetStrength:.9,plumeStrength:.82,promCount:5,promHeight:.26};case"solar":return{arch:r,col:16757806,core:16774862,chromo:16731676,spotCol:4331526,strength:1.06,granScale:14.5,spotAmt:.52,spiculeAmp:.82,coronaRatio:2.28,coronaOpacity:.84,helmetStrength:1,plumeStrength:.92,promCount:6,promHeight:.25};case"afstar":return{arch:r,col:14413567,core:16777215,chromo:9226495,spotCol:4743812,strength:1.08,granScale:16,spotAmt:.14,spiculeAmp:.55,coronaRatio:2.05,coronaOpacity:.76,helmetStrength:.72,plumeStrength:.78,promCount:3,promHeight:.18};case"obstar":return{arch:r,col:4892927,core:14480639,chromo:5424383,spotCol:1456232,strength:1.18,granScale:17.5,spotAmt:.08,spiculeAmp:.62,coronaRatio:2.35,coronaOpacity:.88,helmetStrength:.65,plumeStrength:.95,promCount:4,promHeight:.22};case"whitedwarf":return{arch:r,col:9103615,core:16055551,chromo:6478079,spotCol:2511984,strength:1.12,granScale:18,spotAmt:.06,spiculeAmp:.4,coronaRatio:1.65,coronaOpacity:.74,helmetStrength:.4,plumeStrength:.85,promCount:0,promHeight:0};case"pulsar":return{arch:r,col:2673919,core:14875647,chromo:5565695,spotCol:665668,strength:1.16,granScale:16,spotAmt:.12,spiculeAmp:.45,coronaRatio:1.7,coronaOpacity:.78,helmetStrength:.45,plumeStrength:1,promCount:0,promHeight:0};default:return{arch:r,col:16738860,core:16766616,chromo:16728598,spotCol:3542020,strength:.88,granScale:8.5,spotAmt:.64,spiculeAmp:.7,coronaRatio:1.85,coronaOpacity:.68,helmetStrength:.7,plumeStrength:.65,promCount:4,promHeight:.3}}}const ko=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec2 vUv;
varying vec3 vNorm;
varying vec3 vView;
varying vec3 vLocal;

void main() {
  vUv = uv;
  vLocal = normalize(position);
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNorm = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
  #include <logdepthbuf_vertex>
}
`,Go=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform sampler2D uMap;
uniform float uTime;
uniform vec3 uGlowCol;
uniform vec3 uCoreCol;
uniform vec3 uChromoCol;
uniform vec3 uSpotCol;
uniform float uStrength;
uniform float uFlowAmt;
uniform float uGranScale;
uniform float uSpotAmt;
uniform float uSpiculeAmp;
uniform float uIsBrownDwarf;

varying vec2 vUv;
varying vec3 vNorm;
varying vec3 vView;
varying vec3 vLocal;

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

// Fast 3D cellular granulation (bright rising plasma centers + dark intergranular lanes!)
float cellularGranules(vec3 p) {
  float a = n3(p);
  float b = n3(p * 2.08 + vec3(3.1, -2.4, 1.7));
  float c = n3(p * 4.25 - vec3(1.8, 2.9, -3.3));
  // Sharp ridged valleys mimic convective dark intergranular lanes!
  float ridges = 1.0 - abs(a * 2.0 - 1.0);
  float fine = 1.0 - abs(b * 2.0 - 1.0);
  return clamp(ridges * 0.52 + fine * 0.34 + c * 0.22, 0.0, 1.0);
}

void main() {
  #include <logdepthbuf_fragment>

  // Differential solar rotation: equator rotates ~30% faster than poles!
  float lat = abs(vLocal.y);
  float diffPhase = uTime * (0.045 * (1.0 - 0.32 * lat * lat));
  float cR = cos(diffPhase), sR = sin(diffPhase);
  vec3 qRot = vec3(vLocal.x * cR - vLocal.z * sR, vLocal.y, vLocal.x * sR + vLocal.z * cR);

  // Subtle multi-wave convective advection of the 2K spectral photosphere texture
  float w1 = sin(qRot.x * 15.0 + qRot.y * 12.0 + uTime * 0.95) * cos(qRot.z * 14.0 - uTime * 0.72);
  float w2 = cos(qRot.y * 21.0 - qRot.z * 17.0 + uTime * 1.35) * sin(qRot.x * 18.0 + uTime * 0.88);
  vec2 uvA = vec2(fract(vUv.x + w1 * uFlowAmt), clamp(vUv.y + w2 * uFlowAmt * 0.55, 0.002, 0.998));
  vec2 uvB = vec2(fract(vUv.x - w2 * uFlowAmt * 0.65), clamp(vUv.y + w1 * uFlowAmt * 0.42, 0.002, 0.998));
  vec3 base = mix(texture2D(uMap, uvA).rgb, texture2D(uMap, uvB).rgb, 0.35);

  // Boiling 3D convective granulation (pole-free!)
  vec3 gPos = qRot * uGranScale + vec3(uTime * 0.16, -uTime * 0.10, uTime * 0.12);
  float gran = cellularGranules(gPos);
  float superGran = n3(qRot * (uGranScale * 0.36) - vec3(uTime * 0.05, 0.0, uTime * 0.04));

  // Blend boiling granulation crisply over the 2K texture
  float granBoost = mix(0.78, 1.24, gran) * mix(0.92, 1.09, superGran);
  vec3 col = base * granBoost;

  // Magnetic Active Regions (Sunspot Butterfly Belts at +/- 12..34 deg latitude!)
  if (uSpotAmt > 0.02 && uIsBrownDwarf < 0.5) {
    float beltD = (lat - 0.34) / 0.22;
    float belt = exp(-(beltD * beltD));
    float magField = n3(qRot * 5.4 + vec3(1.3, 0.4, -2.1)) * 0.68
                   + n3(qRot * 11.8 - vec3(0.7, 1.9, 1.1)) * 0.32;
    float activeMask = magField * belt;
    // Dark umbra + fibrous penumbra core
    float penumbra = smoothstep(0.56, 0.72, activeMask) * uSpotAmt;
    float umbra = smoothstep(0.68, 0.80, activeMask) * uSpotAmt;
    // Bright incandescent faculae / magnetic plage surrounding the active region!
    float plageD = (activeMask - 0.54) / 0.09;
    float plage = exp(-(plageD * plageD)) * belt * uSpotAmt;

    col = mix(col, mix(uSpotCol, col * 0.38, 0.35), penumbra * 0.72);
    col = mix(col, uSpotCol, umbra * 0.88);
    col += uCoreCol * plage * 0.42;
  }

  // Astrophysical Eddington limb darkening + blazing SDO chromospheric spicule rim!
  float ndv = clamp(abs(dot(normalize(vNorm), normalize(vView))), 0.0001, 1.0);
  float limbDark = mix(0.56 + 0.50 * pow(ndv, 0.52), 0.74 + 0.30 * pow(ndv, 0.6), uIsBrownDwarf);
  float oneMinusNdv = max(0.0001, 1.0 - ndv);
  float fres = pow(oneMinusNdv, 2.25);
  float chromoRim = pow(oneMinusNdv, 4.6);

  // Bristling chromospheric spicule shimmer right at the limb!
  float spiculeNoise = 0.65 + 0.35 * sin(qRot.x * 46.0 + qRot.y * 42.0 - uTime * 3.2)
                             * cos(qRot.z * 44.0 - qRot.y * 38.0 + uTime * 2.5);
  float luma = dot(base, vec3(0.299, 0.587, 0.114));
  float flare = smoothstep(0.60, 0.98, luma) * (0.14 + 0.14 * gran);

  col = col * limbDark + base * flare * (0.85 * uStrength);
  col += uGlowCol * fres * (0.82 * uStrength);
  col += uChromoCol * chromoRim * spiculeNoise * (1.15 * uSpiculeAmp * uStrength);
  col += uCoreCol * pow(oneMinusNdv, 6.2) * (0.42 * uStrength);

  gl_FragColor = vec4(col, 1.0);
}
`,Uo=`
#include <common>
#include <logdepthbuf_pars_vertex>
varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vCenterWorld;

void main() {
  vLocal = normalize(position);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vCenterWorld = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
  #include <logdepthbuf_vertex>
}
`,Vo=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform float uTime;
uniform vec3 uGlowCol;
uniform vec3 uCoreCol;
uniform vec3 uChromoCol;
uniform float uStrength;
uniform float uRatio;
uniform float uStarRadius;
uniform float uCoronaOpacity;
uniform float uHelmetStrength;
uniform float uPlumeStrength;

varying vec3 vLocal;
varying vec3 vWorldPos;
varying vec3 vCenterWorld;

float ch3(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float cn3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(ch3(i + vec3(0,0,0)), ch3(i + vec3(1,0,0)), f.x),
        mix(ch3(i + vec3(0,1,0)), ch3(i + vec3(1,1,0)), f.x), f.y),
    mix(mix(ch3(i + vec3(0,0,1)), ch3(i + vec3(1,0,1)), f.x),
        mix(ch3(i + vec3(0,1,1)), ch3(i + vec3(1,1,1)), f.x), f.y),
    f.z
  );
}

void main() {
  #include <logdepthbuf_fragment>

  // Exact analytical ray-to-star-center impact parameter (scale-invariant, zero polygon facets, zero back-sky ring!)
  vec3 toCenter = vCenterWorld - cameraPosition;
  vec3 rayDir = normalize(vWorldPos - cameraPosition);
  float proj = dot(toCenter, rayDir);
  if (proj <= 0.0) discard;
  float perpDist = length(toCenter - rayDir * proj);
  float worldStarR = length(vWorldPos - vCenterWorld) / max(uRatio, 0.01);
  float dStar = perpDist / max(worldStarR, 0.0001);
  if (dStar >= uRatio) discard;
  // u = 0 right at photosphere limb (0.94 R), u = 1 at outer corona boundary (uRatio R)
  float u = clamp((dStar - 0.94) / max(uRatio - 0.94, 0.08), 0.0, 1.0);

  vec3 q = normalize(vLocal);
  float absY = abs(q.y);

  // 1) Crisp fiery chromospheric spicule rim hugging 0.97..1.07 R (100% pole-free 3D noise!)
  float spiculeNoise = cn3(q * 28.0 + vec3(uTime * 0.6, -uTime * 0.4, uTime * 0.5));
  float chromoBand = exp(-u * 17.0) * smoothstep(0.86, 0.99, dStar) * (0.65 + 0.70 * spiculeNoise);

  // 2) Organic 3D pole-free solar-wind streamer wisps (ZERO polar umbrella pinch!)
  vec3 windDrift = q * (1.0 - u * 0.22);
  float w1 = cn3(windDrift * 4.2 + vec3(uTime * 0.08, 0.0, -uTime * 0.06));
  float w2 = cn3(windDrift * 8.6 - vec3(uTime * 0.14, uTime * 0.05, uTime * 0.11));
  float w3 = cn3(windDrift * 16.5 + vec3(-uTime * 0.22, uTime * 0.12, -uTime * 0.16));
  float organicStream = clamp(w1 * 0.52 + w2 * 0.32 + w3 * 0.16, 0.0, 1.0);

  // 3) True Magnetic-Dipole Equatorial Helmet Streamers (sweeping smooth cusps near +/-25 deg!)
  float eqD = absY / max(0.08, 0.62 - 0.20 * u);
  float eqFocus = exp(-(eqD * eqD));
  float helmet = eqFocus * (0.35 + 1.05 * pow(max(0.0001, organicStream), 1.15)) * uHelmetStrength;

  // 4) Soft Brushed Polar Coronal Plumes (pole-free transverse 3D tufts fanning out of N/S poles!)
  float polarRegion = smoothstep(0.56, 0.94, absY);
  float polarTufts = cn3(vec3(q.x * 11.0, q.y * 3.0 - sign(q.y) * u * 1.4 + uTime * 0.18, q.z * 11.0));
  float polarFine  = cn3(vec3(q.x * 22.0, q.y * 5.0 - sign(q.y) * u * 2.2 + uTime * 0.28, q.z * 22.0));
  float polarPlumes = polarRegion * (0.28 + 0.92 * (polarTufts * 0.65 + polarFine * 0.35)) * uPlumeStrength;

  float structEnv = 0.42 + helmet * 0.95 + polarPlumes * 0.68;
  float radialDecay = exp(-u * 3.65) * pow(max(0.0001, 1.0 - u), 1.35);
  float innerCut = smoothstep(0.76, 0.99, dStar);

  float coronaAlpha = radialDecay * structEnv * innerCut * uCoronaOpacity * uStrength;
  float totalAlpha = clamp(coronaAlpha + chromoBand * 0.52 * uStrength, 0.0, 0.94);
  if (totalAlpha < 0.004) discard;

  vec3 coronaCol = mix(uCoreCol, uGlowCol, smoothstep(0.02, 0.46, u));
  // Subtle cooler pearl-white K-corona electron scatter in the polar plumes!
  coronaCol = mix(coronaCol, vec3(0.92, 0.96, 1.0), polarRegion * 0.34 * uPlumeStrength);
  vec3 col = coronaCol * (1.06 * structEnv) + uChromoCol * chromoBand * 1.32;

  gl_FragColor = vec4(col, totalAlpha);
}
`,Bo=`
#include <common>
#include <logdepthbuf_pars_vertex>

uniform float uTime;
uniform float uPhase;
uniform float uSpeed;
uniform float uRadius;
uniform vec3 uDir;
uniform vec3 uOrtho;

varying vec2 vUv;
varying float vGrowth;

// 4-octave golden-ratio (phi = 1.618034) non-repeating fractal MHD burst curve!
float fractalBurst(float t) {
  float s = sin(t) * 0.48
          + sin(t * 1.618034 + 1.37) * 0.28
          + sin(t * 2.618034 + 2.91) * 0.15
          + sin(t * 4.236068 + 0.63) * 0.09;
  // Normalize [-1..1] -> smooth eruptive growth [0.06 .. 1.55]
  float u = clamp(s * 0.56 + 0.50, 0.0, 1.0);
  return mix(0.06, 1.58, pow(u, 1.45));
}

void main() {
  vUv = uv;
  float t = uTime * (0.42 * uSpeed) + uPhase;
  float growth = fractalBurst(t);
  vGrowth = growth;

  // Footpoints (uv.x = 0 and 1) remain 100% anchored inside the photosphere;
  // the arch height above the surface scales smoothly by fractal growth!
  float arch = sin(uv.x * 3.14159265);
  float rPos = length(position);
  float baseAlt = max(0.0, rPos - uRadius * 0.975);
  vec3 radialDir = normalize(position);

  // Scale altitude above the photosphere by fractal growth (recedes into chromosphere -> surges high!)
  vec3 displaced = radialDir * (uRadius * 0.975 + baseAlt * growth);

  // Subtle fractal magnetic kink / sway along the loop apex so hoops twist organically in 3D
  float sway = (sin(t * 1.27 + uv.x * 3.14159) * 0.6 + sin(t * 2.055 - uv.x * 6.283) * 0.4)
             * uRadius * 0.045 * arch * clamp(growth, 0.2, 1.4);
  displaced += uOrtho * sway;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  #include <logdepthbuf_vertex>
}
`,No=`
#include <common>
#include <logdepthbuf_pars_fragment>

uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uTime;
uniform float uPhase;

varying vec2 vUv;
varying float vGrowth;

void main() {
  #include <logdepthbuf_fragment>
  // vUv.x runs 0..1 from magnetic footpoint A -> apex -> footpoint B
  float arch = sin(vUv.x * 3.14159265);
  // Bright footpoint reconnection flares + incandescent plasma streaming down both magnetic legs!
  float foot = exp(-pow(vUv.x / 0.14, 2.0)) + exp(-pow((1.0 - vUv.x) / 0.14, 2.0));
  float flowSpeed = 2.0 + vGrowth * 1.4;
  float stream1 = 0.5 + 0.5 * sin(vUv.x * 26.0 - uTime * flowSpeed + uPhase + vUv.y * 12.566);
  float stream2 = 0.5 + 0.5 * cos(vUv.x * 42.0 + uTime * (flowSpeed * 1.28) - uPhase * 1.7 + vUv.y * 6.283);
  float strands = smoothstep(0.16, 0.92, stream1 * 0.62 + stream2 * 0.38);
  float radial = pow(max(0.0, sin(vUv.y * 3.14159265)), 1.55);

  // Loops fade softly as they subside into the chromosphere and brighten dramatically during fractal surges!
  float visEnv = smoothstep(0.08, 0.34, vGrowth);
  float surgeFlash = smoothstep(0.92, 1.48, vGrowth);
  float alpha = (arch * (0.28 + 0.72 * strands) + foot * (0.45 + 0.55 * surgeFlash)) * radial * visEnv * 0.80;
  if (alpha < 0.01) discard;

  vec3 col = mix(uColorA, uColorB, clamp(arch * 0.48 + foot * 0.60 + strands * 0.25 + surgeFlash * 0.45, 0.0, 1.0));
  gl_FragColor = vec4(col * (1.18 + foot * 0.80 + surgeFlash * 0.75), clamp(alpha, 0.0, 0.94));
}
`;function Wo(e,o,r){if(!r.promCount||r.promCount<=0)return null;const n=new G,a=[{lat:.26,lon:.35,span:.36,lift:1,tilt:.34,phase:.2,speed:.82},{lat:-.32,lon:1.55,span:.42,lift:1.25,tilt:-.28,phase:1.9,speed:1.18},{lat:.19,lon:2.75,span:.3,lift:.92,tilt:.52,phase:3.4,speed:.95},{lat:-.24,lon:3.95,span:.38,lift:1.15,tilt:-.44,phase:4.8,speed:1.34},{lat:.38,lon:5.05,span:.34,lift:.98,tilt:.2,phase:6.1,speed:.74},{lat:-.18,lon:5.85,span:.46,lift:1.42,tilt:-.18,phase:7.7,speed:1.08}],b=Math.min(r.promCount,a.length);for(let f=0;f<b;f++){const t=a[f],v=new C(Math.cos(t.lat)*Math.cos(t.lon),Math.sin(t.lat),Math.cos(t.lat)*Math.sin(t.lon)).normalize(),P=Math.abs(v.y)<.9?new C(0,1,0):new C(1,0,0),D=new C().crossVectors(v,P).normalize(),_=new C().crossVectors(v,D).normalize(),w=D.clone().multiplyScalar(Math.cos(t.tilt)).addScaledVector(_,Math.sin(t.tilt)),x=new C().crossVectors(v,w).normalize(),l=r.promHeight*t.lift,m=[{dOrtho:0,dLift:1,rMult:.0115,pOff:0,sMult:1},{dOrtho:.055,dLift:.88,rMult:.0075,pOff:.42,sMult:1.06},{dOrtho:-.055,dLift:1.12,rMult:.0075,pOff:-.35,sMult:.94}];for(const i of m){const s={uColorA:{value:new k(r.chromo)},uColorB:{value:new k(r.core)},uTime:{value:0},uPhase:{value:t.phase+i.pOff},uSpeed:{value:t.speed*i.sMult},uRadius:{value:o},uDir:{value:v.clone()},uOrtho:{value:x.clone()}};ro.push(s);const g=new Z({vertexShader:Bo,fragmentShader:No,uniforms:s,transparent:!0,depthWrite:!1,blending:Y,side:yo}),h=v.clone().multiplyScalar(o*.975).addScaledVector(w,-o*t.span*.5).addScaledVector(x,o*i.dOrtho*.45),u=v.clone().multiplyScalar(o*.975).addScaledVector(w,o*t.span*.5).addScaledVector(x,-o*i.dOrtho*.45),y=v.clone().multiplyScalar(o*(1+l*i.dLift)).addScaledVector(w,-o*t.span*.2).addScaledVector(x,o*i.dOrtho),M=v.clone().multiplyScalar(o*(1+l*i.dLift)).addScaledVector(w,o*t.span*.2).addScaledVector(x,-o*i.dOrtho),R=new So(h,y,M,u),A=new Co(R,32,o*i.rMult,7,!1),c=new Q(A,g);c.renderOrder=6,n.add(c)}}return n.visible=J,e.ball.add(n),no.push(n),n}function Zo(e,o,r,n,a=null,{isCentralStar:b=!1}={}){if(!e||!e.ball||!e.ball.material)return;const f=e.ball.material.map;f&&(f.wrapS=eo,f.wrapT=vo);const t=Lo(r,n),v=new k(t.col),P=new k(t.core),D=new k(t.chromo),_=new k(t.spotCol),w=t.arch==="browndwarf",x={uMap:{value:f},uTime:{value:0},uGlowCol:{value:v},uCoreCol:{value:P},uChromoCol:{value:D},uSpotCol:{value:_},uStrength:{value:t.strength},uFlowAmt:{value:w?.002:.0036},uGranScale:{value:t.granScale},uSpotAmt:{value:t.spotAmt},uSpiculeAmp:{value:t.spiculeAmp},uIsBrownDwarf:{value:w?1:0}};to.push(x),e.ball.material=new Z({uniforms:x,vertexShader:ko,fragmentShader:Go});const l={uTime:{value:0},uGlowCol:{value:v},uCoreCol:{value:P},uChromoCol:{value:D},uStrength:{value:t.strength},uRatio:{value:t.coronaRatio},uStarRadius:{value:o},uCoronaOpacity:{value:t.coronaOpacity},uHelmetStrength:{value:t.helmetStrength},uPlumeStrength:{value:t.plumeStrength}};ao.push(l);const m=new Q(new go(o*t.coronaRatio,72,48),new Z({uniforms:l,vertexShader:Uo,fragmentShader:Vo,transparent:!0,side:uo,depthWrite:!1,blending:Y}));if(m.renderOrder=6,e.tilt.add(m),Wo(e,o,t),Fo(e,o,t,{isCentralStar:b}),a){const i=new xo(new wo({map:a,color:t.col,transparent:!0,opacity:w?.22:.42,depthWrite:!1,blending:Y}));i.scale.setScalar(o*(w?3.2:4.8)),i.renderOrder=4,e.tilt.add(i)}}function Yo(e){return zo(e)}function Ho(e){J=!!e;for(let o=0;o<no.length;o++)no[o].visible=J;return J}function Xo(e){if(Number.isFinite(e)){for(let o=0;o<to.length;o++)to[o].uTime.value=e;for(let o=0;o<ao.length;o++)ao[o].uTime.value=e;for(let o=0;o<ro.length;o++)ro[o].uTime.value=e}}function $o(e,{textureUrl:o="./textures/milky_way.jpg",radialSegs:r=64,lenSegs:n=48,tunnelLen:a=40,throatRadius:b=7.4,flare:f=.96,centerY:t=5.8,centerZ:v=-68,exitRingZ:P=-87.5,exitRingRadius:D=11,initialOpacity:_=1,flowSpeed:w=.032,useLogDepth:x=!0}={}){const l=new G;l.name="milkyWayWormholeGroup";const i=(e||new bo).load(o);i.wrapS=eo,i.wrapT=eo,i.encoding=Mo;const s=a*.5,g=v-s,h=new Ro(1,1,a,r,n,!0);h.rotateX(Math.PI/2);const u=h.attributes.position;for(let O=0;O<u.count;O++){const z=u.getX(O),N=u.getY(O),I=u.getZ(O),H=I/s,X=b*Math.cosh(H*f),$=Math.atan2(N,z);u.setXYZ(O,Math.cos($)*X,Math.sin($)*X+t,I+v)}h.computeVertexNormals();const y={uMilkyWay:{value:i},uTime:{value:0},uOpacity:{value:_},uFlowSpeed:{value:w},uMinZ:{value:g},uTunnelLen:{value:a}},M=x?"#include <logdepthbuf_pars_vertex>":"",R=x?"#include <logdepthbuf_vertex>":"",A=x?"#include <logdepthbuf_pars_fragment>":"",c=x?"#include <logdepthbuf_fragment>":"",p=new Z({uniforms:y,side:uo,transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      ${M}
      uniform float uMinZ;
      uniform float uTunnelLen;
      varying vec2 vUv;
      varying float vZNorm;
      void main() {
        vUv = uv;
        vZNorm = clamp((position.z - uMinZ) / max(0.001, uTunnelLen), 0.0, 1.0); // 0 = far exit mouth, 1 = near entry
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        ${R}
      }
    `,fragmentShader:`
      #include <common>
      ${A}
      uniform sampler2D uMilkyWay;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uFlowSpeed;
      varying vec2 vUv;
      varying float vZNorm;
      void main() {
        ${c}
        if (uOpacity < 0.004) discard;

        // Modified 8K Milky Way wrap: gentle helical swirl flowing calmly down the throat walls (Rule #7 anti-vertigo safe!)
        float swirl = vUv.x * 2.0 + vUv.y * 0.52 + sin(vUv.y * 6.28318 + uTime * 0.22) * 0.055;
        float flowV = fract(vUv.y * 1.15 - uTime * uFlowSpeed);
        vec3 mw1 = texture2D(uMilkyWay, vec2(fract(swirl), flowV)).rgb;
        vec3 mw2 = texture2D(uMilkyWay, vec2(fract(swirl + 0.52 - vUv.y * 0.24), fract(vUv.y * 1.65 - uTime * (uFlowSpeed * 1.62)))).rgb;
        vec3 starBand = mw1 * 1.48 + mw2 * 0.68;

        // Relativistic gravitational blueshift tint (deep cosmic indigo -> luminous sapphire-silver near the exit rim!)
        vec3 shifted = starBand * vec3(0.80, 0.98, 1.56) + vec3(0.03, 0.06, 0.14);

        // Delicate geodesic meridian & latitude rings etched along the curved Einstein–Rosen throat
        float ringWave = pow(max(0.0, cos(vUv.y * 56.548 - uTime * 1.2)), 24.0) * 0.28;
        float meridWave = pow(max(0.0, cos((vUv.x + vUv.y * 0.26) * 75.398)), 28.0) * 0.13;

        // Bright Einstein-ring Circumference rim glow right at the exit mouth (vZNorm -> 0)!
        float exitRim = exp(-pow((vZNorm - 0.08) / 0.085, 2.0)) * 0.85;
        vec3 rimCol = vec3(0.58, 0.84, 1.0) * (exitRim + ringWave) + vec3(0.66, 0.54, 1.0) * meridWave;

        // Fade cleanly at both ends so entry from black void & exit into open sky are seamless!
        float edgeFade = smoothstep(0.0, 0.09, vZNorm) * smoothstep(1.0, 0.82, vZNorm);
        vec3 finalCol = (shifted + rimCol) * edgeFade;
        float alpha = clamp((0.76 + exitRim * 0.45) * edgeFade, 0.0, 0.96) * uOpacity;
        gl_FragColor = vec4(finalCol, alpha);
      }
    `}),d=new Q(h,p);d.renderOrder=1,d.frustumCulled=!1,l.add(d);const S=new Ao({color:10935551,transparent:!0,opacity:.72*_,blending:Y,depthWrite:!1}),F=new To(D,.14,16,96),T=new Q(F,S);T.position.set(0,t,P),T.frustumCulled=!1,l.add(T);function L(O){const z=Math.max(0,Math.min(1,Number(O)||0));y.uOpacity.value=z,S.opacity=.72*z,l.visible=z>.004}function B(){h.dispose(),p.dispose(),F.dispose(),S.dispose(),i.dispose()}return{group:l,uniforms:y,portalRing:T,setOpacity:L,dispose:B}}export{Ho as a,Io as b,Zo as c,jo as d,$o as e,Yo as s,Xo as u};
