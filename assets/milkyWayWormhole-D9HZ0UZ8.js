import{r as he,G as k,a9 as re,V as R,B as ve,q as le,C as q,c as J,d as I,m as ge,aj as ne,ak as xe,R as me,M as te,e as we,al as ie,am as se,ag as Se,t as de,h as ye,aw as Ce,ao as be,ad as Me,i as Re,g as Ae,T as Te}from"./three.core-CaEsN4Mu.js";const V=[];let U=!1;const ae=new R,ce=new R,E=new R,_e=new R(0,1,0),W=new R,fe=new R,ue=new he,Pe=`
#include <common>
#include <logdepthbuf_pars_vertex>
attribute float aAlong;
varying float vAlong;
void main() {
  vAlong = aAlong;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #include <logdepthbuf_vertex>
}
`,De=`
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
`;function L(o,{color:e=5691647,pulseColor:n=16777215,opacity:i=.58,speed:a=2.6,freq:C=16}={}){const h=[],t=[];for(let y=0;y<o.length;y++){const w=o[y],f=w.length;if(!(f<2))for(let v=0;v<f-1;v++){const u=w[v],s=w[v+1];h.push(u.x,u.y,u.z,s.x,s.y,s.z),t.push(v/(f-1),(v+1)/(f-1))}}const x=new ve;x.setAttribute("position",new le(h,3)),x.setAttribute("aAlong",new le(t,1));const P={uColor:{value:new q(e)},uPulseColor:{value:new q(n)},uTime:{value:0},uSpeed:{value:a},uOpacity:{value:i},uFreq:{value:C}},D=new J({vertexShader:Pe,fragmentShader:De,uniforms:P,transparent:!0,blending:I,depthWrite:!1}),_=new ge(x,D);return _.frustumCulled=!1,_.renderOrder=8,{lines:_,uniforms:P}}const pe={mercury:{kind:"dipole",tiltDeg:.8,offsetY:.2,offsetXZ:0,scaleR:2.35,tailLen:5.2,col:8185599,tailCol:16758872,bowCol:16764784},venus:{kind:"induced",tiltDeg:0,offsetY:0,offsetXZ:0,scaleR:1.75,tailLen:4.8,col:16762980,tailCol:16747068,bowCol:16770206},earth:{kind:"dipole",tiltDeg:11.5,offsetY:0,offsetXZ:.04,scaleR:3.6,tailLen:9.5,col:4770047,tailCol:6061823,bowCol:7533823},mars:{kind:"crustal",tiltDeg:0,offsetY:-.3,offsetXZ:0,scaleR:1.85,tailLen:4.4,col:16742482,tailCol:15096890,bowCol:16754808},jupiter:{kind:"dipole",tiltDeg:9.6,offsetY:0,offsetXZ:.06,scaleR:4.8,tailLen:12.5,col:10255615,tailCol:5691647,bowCol:14199039,ioTorus:!0},saturn:{kind:"dipole",tiltDeg:.1,offsetY:.04,offsetXZ:0,scaleR:4.2,tailLen:10.5,col:7397608,tailCol:16769170,bowCol:10810623},uranus:{kind:"dipole",tiltDeg:58.6,offsetY:-.15,offsetXZ:.28,scaleR:3.9,tailLen:9.5,col:5439458,tailCol:4106495,bowCol:8847344},neptune:{kind:"dipole",tiltDeg:46.9,offsetY:-.22,offsetXZ:.5,scaleR:3.85,tailLen:9.2,col:4364543,tailCol:9199359,bowCol:7915775},Ganymede:{kind:"dipole",tiltDeg:10,offsetY:0,offsetXZ:0,scaleR:2.6,tailLen:5.5,col:6485208,tailCol:4892927,bowCol:10289132}};function Oe(o,e="solar"){return pe[o]?o==="earth"&&!["solar","dualrealms","planets","kepler186","k218","hd189733","peg51","wasp12","gj436","j1407b","kepler16","hr8799","hd110067"].includes(e)?null:pe[o]:["hd189733","j1407b","hr8799","peg51","wasp12","gj436","k218","kepler16","kepler186","hycean","subneptune","t1e","t1f","Proxima b"].includes(o)?{kind:"dipole",tiltDeg:14,offsetY:0,offsetXZ:.05,scaleR:3.4,tailLen:8.5,col:6080767,tailCol:10120959,bowCol:9236223}:null}function Fe(o,e,n={},{isCentralStar:i=!1}={}){if(!o||!o.tilt)return null;const a=new k,C=new k;C.rotation.z=re.degToRad(9.5),a.add(C);const h=[],t=n.arch==="obstar"||n.arch==="whitedwarf"?7530239:5822719,x=n.arch==="mdwarf"||n.arch==="redgiant"?16742472:16763746,P=[],D=[2.25,3.35],_=10;for(const s of D)for(let r=0;r<_;r++){const l=r/_*Math.PI*2+(s>2.8?Math.PI/_:0),p=Math.cos(l),g=Math.sin(l),S=[],b=Math.acos(Math.sqrt(1/s)),A=44;for(let c=0;c<=A;c++){const m=-b+2*b*c/A,d=e*s*Math.cos(m)*Math.cos(m),M=d*Math.cos(m);S.push(new R(M*p,d*Math.sin(m),M*g))}P.push(S)}const y=L(P,{color:t,pulseColor:16777215,opacity:.56,speed:2.8,freq:18});C.add(y.lines),h.push(y.uniforms);const w=[];for(const s of[1,-1])for(let r=0;r<12;r++){const l=r/12*Math.PI*2,p=Math.cos(l),g=Math.sin(l),S=[];for(let b=0;b<=24;b++){const A=b/24,c=e*(1.02+A*2.95),m=.22+A*.48,d=c*Math.sin(m);S.push(new R(d*p,s*c*Math.cos(m),d*g))}w.push(S)}const f=L(w,{color:x,pulseColor:16774352,opacity:.52,speed:3.4,freq:14});C.add(f.lines),h.push(f.uniforms);let v=null;if(i){v=new k;const s=[],r=8;for(let p=0;p<r;p++){const g=p/r*Math.PI*2,S=[],b=72;for(let A=0;A<=b;A++){const c=A/b,m=e*(1.6+c*16.5),d=g-c*Math.PI*2.35,M=Math.sin(d*2+g)*e*(.25+c*2.65);S.push(new R(m*Math.cos(d),M,m*Math.sin(d)))}s.push(S)}const l=L(s,{color:16758866,pulseColor:7926015,opacity:.36,speed:4.2,freq:22});v.add(l.lines),h.push(l.uniforms),a.add(v)}a.visible=U,o.tilt.add(a);const u={type:"star",root:a,dipolePivot:C,parkerGroup:v,hostMesh:o.tilt,uniformsList:h,phase:Math.random()*6.28};return V.push(u),u}function Ie(o,e,n,i="solar"){if(!o)return null;const a=Oe(n,i);if(!a)return null;const C=new k,h=new k;C.add(h);const t=[],x=e*a.scaleR,P=e*a.tailLen;if(a.kind==="dipole"){const f=new k;f.position.set(e*a.offsetXZ,e*a.offsetY,0),f.rotation.z=re.degToRad(a.tiltDeg),h.add(f);const v=[],u=[2.05,3.15],s=10;for(const c of u){const m=Math.max(1.5,c*(a.scaleR/3.4));for(let d=0;d<s;d++){const M=d/s*Math.PI*2+(c>2.5?Math.PI/s:0),F=Math.cos(M),T=Math.sin(M),G=[],B=Math.acos(Math.sqrt(1/m)),O=40;for(let z=0;z<=O;z++){const N=-B+2*B*z/O,j=e*m*Math.cos(N)*Math.cos(N),Q=j*Math.cos(N);let K=Q*F;const ee=j*Math.sin(N);let Z=Q*T;Z<0?Z*=.66:Z*=1+.55*(Z/Math.max(x,.01)),G.push(new R(K,ee,Z))}v.push(G)}}const r=L(v,{color:a.col,pulseColor:16777215,opacity:.62,speed:3.1,freq:16});f.add(r.lines),t.push(r.uniforms);const l=[];for(const c of[1,-1])for(let m=0;m<6;m++){const d=(m/5-.5)*1.45,M=[];for(let F=0;F<=28;F++){const T=F/28,G=c*e*(.98+Math.sin(T*Math.PI*.65)*a.scaleR*.72+T*.35),B=d*e*(.35+T*a.scaleR*.68),O=-e*.22*(1-T)+Math.pow(T,1.15)*P;M.push(new R(B,G,O))}l.push(M)}const p=L(l,{color:a.tailCol,pulseColor:14219007,opacity:.48,speed:4,freq:14});h.add(p.lines),t.push(p.uniforms);const g=[],S=x*.92;for(let c=0;c<3;c++){const m=c/3*Math.PI,d=[];for(let M=-16;M<=16;M++){const T=M/16*S*1.45,G=-S+T*T/(S*1.35);d.push(new R(T*Math.cos(m),T*Math.sin(m),G))}g.push(d)}const b=L(g,{color:a.bowCol,pulseColor:16777215,opacity:.38,speed:2.2,freq:12});if(h.add(b.lines),t.push(b.uniforms),a.ioTorus){const c=[],m=e*2.55;for(let M=0;M<=64;M++){const F=M/64*Math.PI*2;c.push(new R(Math.cos(F)*m,0,Math.sin(F)*m))}const d=L([c],{color:13924607,pulseColor:7536639,opacity:.68,speed:4.5,freq:24});f.add(d.lines),t.push(d.uniforms)}C.visible=U,o.add(C);const A={type:"planet",kind:"dipole",key:n,root:C,windFrame:h,dipoleGroup:f,hostMesh:o,uniformsList:t,tiltRad:re.degToRad(a.tiltDeg),wobbleSpeed:n==="uranus"||n==="neptune"?.55:.28,phase:Math.random()*6.28};return V.push(A),A}const D=[],_=e*1.42;for(let f=0;f<10;f++){const v=f/10*Math.PI*2,u=Math.cos(v),s=Math.sin(v),r=[];for(let l=0;l<=28;l++){const p=l/28,g=e*(.2+Math.sin(p*Math.PI*.52)*1.28+p*.45),S=-_*(1-p)+Math.pow(p,1.3)*P;r.push(new R(g*u,g*s,S))}D.push(r)}const y=L(D,{color:a.col,pulseColor:a.bowCol,opacity:.46,speed:3.6,freq:14});if(h.add(y.lines),t.push(y.uniforms),a.kind==="crustal"){const f=[],v=[{lat:-.65,lon:.4,span:.36,lift:.42},{lat:-.82,lon:1.9,span:.32,lift:.38},{lat:-.58,lon:3.3,span:.4,lift:.46},{lat:-.74,lon:4.8,span:.34,lift:.4}];for(const s of v){const r=new R(Math.cos(s.lat)*Math.cos(s.lon),Math.sin(s.lat),Math.cos(s.lat)*Math.sin(s.lon)).normalize(),l=new R(-r.z,0,r.x).normalize(),p=[];for(let g=0;g<=18;g++){const S=g/18,b=Math.sin(S*Math.PI),A=(S-.5)*s.span,c=r.clone().multiplyScalar(e*(1+s.lift*b)).addScaledVector(l,e*A);p.push(c)}f.push(p)}const u=L(f,{color:16736840,pulseColor:16769192,opacity:.72,speed:2.5,freq:12});h.add(u.lines),t.push(u.uniforms)}C.visible=U,o.add(C);const w={type:"planet",kind:a.kind,key:n,root:C,windFrame:h,dipoleGroup:null,hostMesh:o,uniformsList:t,tiltRad:0,wobbleSpeed:0,phase:Math.random()*6.28};return V.push(w),w}function ze(o){U=!!o;for(let e=0;e<V.length;e++)V[e].root.visible=U;return U}function je(o,e=null){if(U){e?ae.copy(e):ae.set(0,0,0);for(let n=0;n<V.length;n++){const i=V[n];if(i.root.visible=U&&!!i.hostMesh.visible,!!i.root.visible){for(let a=0;a<i.uniformsList.length;a++)i.uniformsList[a].uTime.value=o;if(i.type==="star"){const a=.165+.04*Math.sin(o*.45+i.phase);i.dipolePivot.rotation.z=a,i.dipolePivot.rotation.y=o*.14,i.parkerGroup&&(i.parkerGroup.rotation.y=o*.18)}else if(i.type==="planet"&&(i.hostMesh.getWorldPosition(ce),E.copy(ce).sub(ae),E.lengthSq()>1e-6&&(E.normalize(),W.crossVectors(_e,E),W.lengthSq()<1e-5?W.set(1,0,0):W.normalize(),fe.crossVectors(E,W).normalize(),ue.makeBasis(W,fe,E),i.windFrame.quaternion.setFromRotationMatrix(ue)),i.dipoleGroup)){i.dipoleGroup.rotation.y=o*i.wobbleSpeed+i.phase;const a=1+.045*Math.sin(o*1.15+i.phase);i.dipoleGroup.scale.setScalar(a)}}}}}const H=[],Y=[],X=[],$=[];let oe=!0;function Le(o=5778,e=""){return e==="octa"||o<2400?"browndwarf":e==="rhombicDodeca"?"whitedwarf":e==="cubocta"?"pulsar":e==="proplyd"?"protostar":e==="dodeca"&&o<4500?"redgiant":o<3900?"mdwarf":o<5350?"kdwarf":o<6400?"solar":o<9500?"afstar":"obstar"}function Ge(o=5778,e=""){const n=Le(o,e);switch(n){case"browndwarf":return{arch:n,col:12067860,core:16740408,chromo:13907988,spotCol:1836291,strength:.52,granScale:7.5,spotAmt:.25,spiculeAmp:0,coronaRatio:1.24,coronaOpacity:.36,helmetStrength:.2,plumeStrength:.15,promCount:0,promHeight:0};case"redgiant":return{arch:n,col:15088148,core:16757352,chromo:16731160,spotCol:3869444,strength:1.05,granScale:4.2,spotAmt:.42,spiculeAmp:.65,coronaRatio:1.95,coronaOpacity:.72,helmetStrength:.55,plumeStrength:.45,promCount:4,promHeight:.28};case"mdwarf":return{arch:n,col:15215634,core:16752222,chromo:16726824,spotCol:2491650,strength:1.02,granScale:10.5,spotAmt:.82,spiculeAmp:.85,coronaRatio:2.05,coronaOpacity:.76,helmetStrength:.82,plumeStrength:.75,promCount:6,promHeight:.38};case"kdwarf":return{arch:n,col:16743454,core:16767124,chromo:16731672,spotCol:3674628,strength:1,granScale:12.5,spotAmt:.58,spiculeAmp:.78,coronaRatio:2.12,coronaOpacity:.78,helmetStrength:.9,plumeStrength:.82,promCount:5,promHeight:.26};case"solar":return{arch:n,col:16757806,core:16774862,chromo:16731676,spotCol:4331526,strength:1.06,granScale:14.5,spotAmt:.52,spiculeAmp:.82,coronaRatio:2.28,coronaOpacity:.84,helmetStrength:1,plumeStrength:.92,promCount:6,promHeight:.25};case"afstar":return{arch:n,col:14413567,core:16777215,chromo:9226495,spotCol:4743812,strength:1.08,granScale:16,spotAmt:.14,spiculeAmp:.55,coronaRatio:2.05,coronaOpacity:.76,helmetStrength:.72,plumeStrength:.78,promCount:3,promHeight:.18};case"obstar":return{arch:n,col:4892927,core:14480639,chromo:5424383,spotCol:1456232,strength:1.18,granScale:17.5,spotAmt:.08,spiculeAmp:.62,coronaRatio:2.35,coronaOpacity:.88,helmetStrength:.65,plumeStrength:.95,promCount:4,promHeight:.22};case"whitedwarf":return{arch:n,col:9103615,core:16055551,chromo:6478079,spotCol:2511984,strength:1.12,granScale:18,spotAmt:.06,spiculeAmp:.4,coronaRatio:1.65,coronaOpacity:.74,helmetStrength:.4,plumeStrength:.85,promCount:0,promHeight:0};case"pulsar":return{arch:n,col:2673919,core:14875647,chromo:5565695,spotCol:665668,strength:1.16,granScale:16,spotAmt:.12,spiculeAmp:.45,coronaRatio:1.7,coronaOpacity:.78,helmetStrength:.45,plumeStrength:1,promCount:0,promHeight:0};default:return{arch:n,col:16738860,core:16766616,chromo:16728598,spotCol:3542020,strength:.88,granScale:8.5,spotAmt:.64,spiculeAmp:.7,coronaRatio:1.85,coronaOpacity:.68,helmetStrength:.7,plumeStrength:.65,promCount:4,promHeight:.3}}}const qe=`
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
`,ke=`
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

  // Rigid photospheric rotation + bounded periodic differential shear:
  // NEVER multiply unbounded uTime by lat*lat (after ~15 min of uptime that winds 3D granules
  // and +/-22 deg sunspots into razor-thin horizontal barber-pole stripes!).
  float lat = abs(vLocal.y);
  float diffPhase = uTime * 0.036 + 0.10 * sin(uTime * 0.07) * (1.0 - 0.35 * lat * lat);
  float cR = cos(diffPhase), sR = sin(diffPhase);
  vec3 qRot = vec3(vLocal.x * cR - vLocal.z * sR, vLocal.y, vLocal.x * sR + vLocal.z * cR);

  // Subtle multi-wave convective advection of the 2K spectral photosphere texture
  // (hardware GL_REPEAT wraps seamlessly without fract() dFdx meridian mipmap seams!)
  float w1 = sin(qRot.x * 15.0 + qRot.y * 12.0 + uTime * 0.95) * cos(qRot.z * 14.0 - uTime * 0.72);
  float w2 = cos(qRot.y * 21.0 - qRot.z * 17.0 + uTime * 1.35) * sin(qRot.x * 18.0 + uTime * 0.88);
  vec2 uvA = vec2(vUv.x + w1 * uFlowAmt, clamp(vUv.y + w2 * uFlowAmt * 0.55, 0.002, 0.998));
  vec2 uvB = vec2(vUv.x - w2 * uFlowAmt * 0.65, clamp(vUv.y + w1 * uFlowAmt * 0.42, 0.002, 0.998));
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

  // Linear HDR elevation with deepened convective contrast so solar granules & sunspots stay fiery
  // golden-amber up close while faculae & chromospheric spicules bloom optically under AgX!
  float hdrGain = mix(1.42, 0.84, uIsBrownDwarf);
  vec3 diskCol = pow(max(col * limbDark, vec3(0.0)), vec3(1.18)) * hdrGain;
  col = diskCol + base * flare * (1.15 * uStrength * hdrGain);
  col += uGlowCol * fres * (0.92 * uStrength * hdrGain);
  col += uChromoCol * chromoRim * spiculeNoise * (1.45 * uSpiculeAmp * uStrength);
  col += uCoreCol * pow(oneMinusNdv, 5.8) * (0.68 * uStrength * hdrGain);

  gl_FragColor = vec4(col, 1.0);
}
`,Ue=`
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
`,Ve=`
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
  // Linear HDR chromospheric inner edge + soft sub-threshold outer corona wisps
  vec3 col = coronaCol * (1.28 * structEnv) + uChromoCol * chromoBand * 1.95;

  gl_FragColor = vec4(col, totalAlpha);
}
`,Be=`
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
`,Ne=`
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
  gl_FragColor = vec4(col * (1.65 + foot * 1.15 + surgeFlash * 1.05), clamp(alpha, 0.0, 0.94));
}
`;function Ee(o,e,n){if(!n.promCount||n.promCount<=0)return null;const i=new k,a=[{lat:.26,lon:.35,span:.36,lift:1,tilt:.34,phase:.2,speed:.82},{lat:-.32,lon:1.55,span:.42,lift:1.25,tilt:-.28,phase:1.9,speed:1.18},{lat:.19,lon:2.75,span:.3,lift:.92,tilt:.52,phase:3.4,speed:.95},{lat:-.24,lon:3.95,span:.38,lift:1.15,tilt:-.44,phase:4.8,speed:1.34},{lat:.38,lon:5.05,span:.34,lift:.98,tilt:.2,phase:6.1,speed:.74},{lat:-.18,lon:5.85,span:.46,lift:1.42,tilt:-.18,phase:7.7,speed:1.08}],C=Math.min(n.promCount,a.length);for(let h=0;h<C;h++){const t=a[h],x=new R(Math.cos(t.lat)*Math.cos(t.lon),Math.sin(t.lat),Math.cos(t.lat)*Math.sin(t.lon)).normalize(),P=Math.abs(x.y)<.9?new R(0,1,0):new R(1,0,0),D=new R().crossVectors(x,P).normalize(),_=new R().crossVectors(x,D).normalize(),y=D.clone().multiplyScalar(Math.cos(t.tilt)).addScaledVector(_,Math.sin(t.tilt)),w=new R().crossVectors(x,y).normalize(),f=n.promHeight*t.lift,v=[{dOrtho:0,dLift:1,rMult:.0115,pOff:0,sMult:1},{dOrtho:.055,dLift:.88,rMult:.0075,pOff:.42,sMult:1.06},{dOrtho:-.055,dLift:1.12,rMult:.0075,pOff:-.35,sMult:.94}];for(const u of v){const s={uColorA:{value:new q(n.chromo)},uColorB:{value:new q(n.core)},uTime:{value:0},uPhase:{value:t.phase+u.pOff},uSpeed:{value:t.speed*u.sMult},uRadius:{value:e},uDir:{value:x.clone()},uOrtho:{value:w.clone()}};X.push(s);const r=new J({vertexShader:Be,fragmentShader:Ne,uniforms:s,transparent:!0,depthWrite:!1,blending:I,side:ye});r.addEventListener("dispose",()=>{const m=X.indexOf(s);m>=0&&X.splice(m,1);const d=$.indexOf(i);d>=0&&$.splice(d,1)});const l=x.clone().multiplyScalar(e*.975).addScaledVector(y,-e*t.span*.5).addScaledVector(w,e*u.dOrtho*.45),p=x.clone().multiplyScalar(e*.975).addScaledVector(y,e*t.span*.5).addScaledVector(w,-e*u.dOrtho*.45),g=x.clone().multiplyScalar(e*(1+f*u.dLift)).addScaledVector(y,-e*t.span*.2).addScaledVector(w,e*u.dOrtho),S=x.clone().multiplyScalar(e*(1+f*u.dLift)).addScaledVector(y,e*t.span*.2).addScaledVector(w,-e*u.dOrtho),b=new Ce(l,g,S,p),A=new be(b,32,e*u.rMult,7,!1),c=new te(A,r);c.renderOrder=6,i.add(c)}}return i.visible=oe,o.ball.add(i),$.push(i),i}function Ze(o,e,n,i,a=null,{isCentralStar:C=!1}={}){if(!o||!o.ball||!o.ball.material)return;const h=o.ball.material.map;h&&(h.wrapS=ne,h.wrapT=xe);const t=Ge(n,i),x=new q(t.col),P=new q(t.core),D=new q(t.chromo),_=new q(t.spotCol),y=t.arch==="browndwarf",w={uMap:{value:h},uTime:{value:0},uGlowCol:{value:x},uCoreCol:{value:P},uChromoCol:{value:D},uSpotCol:{value:_},uStrength:{value:t.strength},uFlowAmt:{value:y?.002:.0036},uGranScale:{value:t.granScale},uSpotAmt:{value:t.spotAmt},uSpiculeAmp:{value:t.spiculeAmp},uIsBrownDwarf:{value:y?1:0}};H.push(w);const f=new J({uniforms:w,vertexShader:qe,fragmentShader:ke});f.addEventListener("dispose",()=>{const r=H.indexOf(w);r>=0&&H.splice(r,1)}),o.ball.material=f;const v={uTime:{value:0},uGlowCol:{value:x},uCoreCol:{value:P},uChromoCol:{value:D},uStrength:{value:t.strength},uRatio:{value:t.coronaRatio},uStarRadius:{value:e},uCoronaOpacity:{value:t.coronaOpacity},uHelmetStrength:{value:t.helmetStrength},uPlumeStrength:{value:t.plumeStrength}};Y.push(v);const u=new J({uniforms:v,vertexShader:Ue,fragmentShader:Ve,transparent:!0,side:me,depthWrite:!1,blending:I});u.addEventListener("dispose",()=>{const r=Y.indexOf(v);r>=0&&Y.splice(r,1)});const s=new te(new we(e*t.coronaRatio,72,48),u);if(s.renderOrder=6,o.tilt.add(s),Ee(o,e,t),Fe(o,e,t,{isCentralStar:C}),a){const r=new ie(new se({map:a,color:t.col,transparent:!0,opacity:y?.22:.46,depthWrite:!1,blending:I}));r.scale.setScalar(e*(y?3.2:5.2)),r.renderOrder=4,o.tilt.add(r)}if(C&&!y&&typeof document<"u"){const r=document.createElement("canvas");r.width=r.height=256;const l=r.getContext("2d");if(l){l.clearRect(0,0,256,256);const p=l.createRadialGradient(128,128,0,128,128,118);p.addColorStop(0,"rgba(255,255,255,0.65)"),p.addColorStop(.16,"rgba(255,255,255,0.22)"),p.addColorStop(.55,"rgba(255,255,255,0.03)"),p.addColorStop(1,"rgba(255,255,255,0.0)"),l.fillStyle=p,l.fillRect(0,0,256,256);const g=A=>{l.save(),l.translate(128,128),l.rotate(A);const c=l.createLinearGradient(-124,0,124,0);c.addColorStop(0,"rgba(255,255,255,0)"),c.addColorStop(.32,"rgba(255,255,255,0.08)"),c.addColorStop(.5,"rgba(255,255,255,0.46)"),c.addColorStop(.68,"rgba(255,255,255,0.08)"),c.addColorStop(1,"rgba(255,255,255,0)"),l.fillStyle=c,l.fillRect(-124,-1.6,248,3.2),l.restore()};g(0),g(Math.PI*.5);const S=new Se(r);S.colorSpace=de;const b=new ie(new se({map:S,color:t.core,transparent:!0,opacity:.34,depthWrite:!1,blending:I}));b.scale.setScalar(e*7.8),b.renderOrder=5,o.tilt.add(b)}}}function He(o){return ze(o)}function Ye(o){oe=!!o;for(let e=0;e<$.length;e++)$[e].visible=oe;return oe}function Xe(o){if(Number.isFinite(o)){for(let e=0;e<H.length;e++)H[e].uTime.value=o;for(let e=0;e<Y.length;e++)Y[e].uTime.value=o;for(let e=0;e<X.length;e++)X[e].uTime.value=o}}function $e(o,{textureUrl:e="./textures/milky_way.jpg",radialSegs:n=64,lenSegs:i=48,tunnelLen:a=40,throatRadius:C=7.4,flare:h=.96,centerY:t=5.8,centerZ:x=-68,exitRingZ:P=-87.5,exitRingRadius:D=11,initialOpacity:_=1,flowSpeed:y=.032,useLogDepth:w=!0}={}){const f=new k;f.name="milkyWayWormholeGroup";const u=(o||new Me).load(e);u.wrapS=ne,u.wrapT=ne,u.colorSpace=de;const s=a*.5,r=x-s,l=new Re(1,1,a,n,i,!0);l.rotateX(Math.PI/2);const p=l.attributes.position;for(let O=0;O<p.count;O++){const z=p.getX(O),N=p.getY(O),j=p.getZ(O),Q=j/s,K=C*Math.cosh(Q*h),ee=Math.atan2(N,z);p.setXYZ(O,Math.cos(ee)*K,Math.sin(ee)*K+t,j+x)}l.computeVertexNormals();const g={uMilkyWay:{value:u},uTime:{value:0},uOpacity:{value:_},uFlowSpeed:{value:y},uMinZ:{value:r},uTunnelLen:{value:a}},S=w?"#include <logdepthbuf_pars_vertex>":"",b=w?"#include <logdepthbuf_vertex>":"",A=w?"#include <logdepthbuf_pars_fragment>":"",c=w?"#include <logdepthbuf_fragment>":"",m=new J({uniforms:g,side:me,transparent:!0,depthWrite:!1,vertexShader:`
      #include <common>
      ${S}
      uniform float uMinZ;
      uniform float uTunnelLen;
      varying vec2 vUv;
      varying float vZNorm;
      void main() {
        vUv = uv;
        vZNorm = clamp((position.z - uMinZ) / max(0.001, uTunnelLen), 0.0, 1.0); // 0 = far exit mouth, 1 = near entry
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        ${b}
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
    `}),d=new te(l,m);d.renderOrder=1,d.frustumCulled=!1,f.add(d);const M=new Ae({color:10935551,transparent:!0,opacity:.72*_,blending:I,depthWrite:!1}),F=new Te(D,.14,16,96),T=new te(F,M);T.position.set(0,t,P),T.frustumCulled=!1,f.add(T);function G(O){const z=Math.max(0,Math.min(1,Number(O)||0));g.uOpacity.value=z,M.opacity=.72*z,f.visible=z>.004}function B(){l.dispose(),m.dispose(),F.dispose(),M.dispose(),u.dispose()}return{group:f,uniforms:g,portalRing:T,setOpacity:G,dispose:B}}export{Ye as a,Ie as b,Ze as c,je as d,$e as e,He as s,Xe as u};
