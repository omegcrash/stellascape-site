import{G as he,B as xe,n as Ne,L as Ge,d as Le,o as Mt,C as Ze,c as lt,x as ra,K as tt,z as $t,i as wt,j as Ut,e as Je,h as Vt,V as ae,M as Rt,_ as rt,$ as it,k as fa,u as ia,p as pa,a2 as ha,a7 as ga,w as Xe,N as sa,U as va,X as ya,Y as Xt,a8 as ba,q as Zt,O as Tt,a9 as jt,E as Sa,aa as bt,Q as wa,f as Et,R as xa,y as Ma,ab as Da}from"./three.module-ClO8l6ZV.js";import{r as dt,e as Yt,s as Qt,d as za,S as Ca,h as ka,l as St,i as At,k as la,p as Ta,n as st,q as ea,u as Nt,b as Aa,O as Pa,v as Lt,w as Pt,x as Fa,y as _a}from"./nightSky-BlvlL_ju.js";import{T as Ea}from"./texturesManifest-DCFk3to2.js";import{d as Ra,e as Oa,i as Ia,j as ta,r as Na}from"./starStories-BqdaLVQO.js";import{H as aa,l as La}from"./caveCatalog-DWyqUvs0.js";import{createFallingStarCondenser as Ga,caveStoryToStarStory as Ba}from"./starPuppetEngine-CzhSkRIV.js";import{p as Ha,d as Wa}from"./shadowTheaterEngine-CHHBzKIA.js";import{a as ca}from"./familiarDesignKey-BcJsrQm0.js";import{c as qa}from"./solarBodies-BkLDsldQ.js";import{b as $a}from"./starfield-DtVEOOeE.js";import{S as ua,F as nt}from"./operatorRegistry-EHtIT6ur.js";import{l as Ka,t as Ua,o as Va,a as Ja,f as Xa}from"./nasaCatalog-B4P-ZVlv.js";import"./astronomy-KVQKUJky.js";import"./storageStore-tj9ad9F-.js";import"./operatorElements-D-cbcDnF.js";const vt=Math.PI/180,mt=8,qe=28,da=qe-1,Za=mt*da*2,xt=22,Ft=mt*xt;function ja(t){const e=Math.max(0,Math.min(1,t));return e*e*e*(e*(e*6-15)+10)}function Ya(t,e=qe){if(!Array.isArray(t)||t.length===0)return Array.from({length:e},()=>[0,0]);if(t.length===1)return Array.from({length:e},()=>[t[0][0],t[0][1]]);const a=[0];for(let u=1;u<t.length;u++){const d=t[u][0]-t[u-1][0],f=t[u][1]-t[u-1][1];a.push(a[u-1]+Math.hypot(d,f))}const l=a[a.length-1];if(l<1e-6)return Array.from({length:e},()=>[t[0][0],t[0][1]]);const c=new Array(e);let o=0;for(let u=0;u<e;u++){const d=u/(e-1)*l;for(;o<a.length-2&&a[o+1]<d;)o++;const f=Math.max(1e-6,a[o+1]-a[o]),p=Math.max(0,Math.min(1,(d-a[o])/f));c[u]=[t[o][0]+(t[o+1][0]-t[o][0])*p,t[o][1]+(t[o+1][1]-t[o][1])*p]}return c}function Qa(t,e,a,l,c=1){const o=a*vt,u=l*vt,d=dt(a,l),f=-Math.sin(o),p=Math.cos(o),n=0,m=-Math.sin(u)*Math.cos(o),y=-Math.sin(u)*Math.sin(o),b=Math.cos(u),K=t*vt,z=e*vt,S=d.x+f*K+m*z,x=d.y+p*K+y*z,E=d.z+n*K+b*z,C=c/(Math.hypot(S,x,E)||1);return{x:S*C,y:x*C,z:E*C}}function eo(t,e=236){const a=t.beats.map(c=>{const o=Array.isArray(c.strokes)?c.strokes:[],u=new Float32Array(mt*qe*3),d=new Float32Array(mt);for(let f=0;f<mt;f++){const p=o[f]||o[o.length-1]||[[0,0]];d[f]=f<o.length?1:0;const n=Ya(p,qe);for(let m=0;m<qe;m++){const y=Qa(n[m][0],n[m][1],t.centerRa,t.centerDec,e),b=(f*qe+m)*3;u[b]=y.x,u[b+1]=y.y,u[b+2]=y.z}}return{points:u,activeMask:d,color:new Ze(c.color??t.themeColor??16765562)}}),l=(t.anchorStars||[]).map(c=>{const o=dt(c.ra,c.dec);return{name:c.name,pos:new ae(o.x*(e+.6),o.y*(e+.6),o.z*(e+.6))}});return{beats3D:a,anchors3D:l}}function to(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),a=e.createRadialGradient(64,64,0,64,64,60);return a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.18,"rgba(255,248,220,0.92)"),a.addColorStop(.45,"rgba(255,215,130,0.34)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,128,128),e.strokeStyle="rgba(255,250,235,0.85)",e.lineWidth=2.2,e.beginPath(),e.moveTo(64,10),e.lineTo(64,118),e.moveTo(10,64),e.lineTo(118,64),e.stroke(),new tt(t)}function ao(t){const e=document.createElement("canvas");e.width=384,e.height=64;const a=e.getContext("2d");a.font="600 22px Georgia, serif",a.textAlign="center",a.textBaseline="middle",a.lineWidth=5,a.strokeStyle="rgba(4,7,14,0.92)",a.strokeText(t,192,32),a.fillStyle="#fff0cc",a.fillText(t,192,32);const l=new rt(new it({map:new tt(e),transparent:!0,depthWrite:!1,opacity:.9}));return l.scale.set(14.5,14.5*(64/384),1),l}function oo({radius:t=236,onStateChange:e=null}={}){const a=new he;a.name="starStoriesShell",a.visible=!1;const l=new Float32Array(Za*3),c=new xe;c.setAttribute("position",new Ne(l,3));const o=new Ge({color:16765562,transparent:!0,opacity:.96,depthWrite:!1,blending:Le}),u=new Mt(c,o);u.renderOrder=4,u.frustumCulled=!1;const d=new Ge({color:16762472,transparent:!0,opacity:.42,depthWrite:!1,blending:Le}),f=new Mt(c,d);f.scale.setScalar(.996),f.renderOrder=3,f.frustumCulled=!1;const p=new Mt(c,d);p.scale.setScalar(1.004),p.renderOrder=3,p.frustumCulled=!1;const n=new Float32Array(Ft*3),m=new Float32Array(Ft),y=new Float32Array(Ft);for(let D=0;D<Ft;D++)m[D]=4.2+D*37%10*.55,y[D]=D%xt/xt;const b=new xe;b.setAttribute("position",new Ne(n,3)),b.setAttribute("aSize",new Ne(m,1));const K={uColor:{value:new Ze(16770728)},uOpacity:{value:.88},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)}},z=new lt({uniforms:K,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute float aSize;
      uniform float uDpr;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(aSize * uDpr, 2.5, 12.0);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform vec3 uColor;
      uniform float uOpacity;
      void main() {
        #include <logdepthbuf_fragment>
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float core = exp(-d * d * 8.0);
        float glow = exp(-d * d * 2.2) * 0.55;
        gl_FragColor = vec4(mix(uColor, vec3(1.0), core * 0.72), (core + glow) * uOpacity);
      }
    `,transparent:!0,depthWrite:!1,blending:Le}),S=new ra(b,z);S.renderOrder=5,S.frustumCulled=!1;const x=new he,E=to(),C=[],Q=Ga({maxMeteors:32,tailPoints:10}),W=typeof document<"u"?document.createElement("canvas"):null;W&&(W.width=1024,W.height=1024);const M=W?new tt(W):null;M&&$t&&(M.encoding=$t);const J=new wt({map:M,transparent:!0,opacity:.98,depthWrite:!1,blending:Le,side:Ut}),L=new Je(new Vt(118,118),J);L.visible=!1,L.renderOrder=5,L.frustumCulled=!1,a.add(f,p,u,S,x,Q.group,L);let R=null,te=null,ue=-1,H=null,P=0,ke=0,we=0,ee=1,be=!1,I=!0,_=0,F=0,G=null;const se=new Ze;function X(){try{typeof window<"u"&&window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}if(G)try{G.pause(),G.currentTime=0}catch{}}function Me(D){if(X(),!(!I||!D)){if(D.audioUrl&&typeof Audio<"u")try{G=new Audio(D.audioUrl),G.play().catch(()=>{});return}catch{}try{if(typeof window<"u"&&window.speechSynthesis&&typeof SpeechSynthesisUtterance<"u"){const w=new SpeechSynthesisUtterance(D.narration);w.rate=.94,w.pitch=.98,w.volume=.92,window.speechSynthesis.speak(w)}}catch{}}}function Y(D){for(;x.children.length;){const w=x.children[0];x.remove(w),w.material&&w.material.map&&w.material.map!==E&&w.material.map.dispose(),w.material&&w.material.dispose()}C.length=0,D.forEach(w=>{const N=new rt(new it({map:E,color:16773316,transparent:!0,opacity:.94,depthWrite:!1,blending:Le}));N.position.copy(w.pos),N.scale.set(9.5,9.5,1),N.renderOrder=5,x.add(N),C.push(N);const k=ao(w.name);k.position.copy(w.pos).multiplyScalar(.985),k.position.z+=3.8,k.renderOrder=6,x.add(k)})}function fe(){typeof e=="function"&&e($e())}function me(D,w,N,k){if(!H)return;const A=H.beats3D[D]||H.beats3D[0],Z=H.beats3D[w]||H.beats3D[0],q=ja(N),le=1-q;se.copy(A.color).lerp(Z.color,q),o.color.copy(se),d.color.copy(se),K.uColor.value.copy(se);let U=0,He=0;const Re=.24;for(let Se=0;Se<mt;Se++){const ze=Se*qe*3;for(let ve=0;ve<da;ve++){const Oe=ze+ve*3,Te=ze+(ve+1)*3,Fe=1+Math.sin(k*1.8+Se*.9+ve*.22)*(Re/t),B=1+Math.sin(k*1.8+Se*.9+(ve+1)*.22)*(Re/t);l[U++]=(A.points[Oe]*le+Z.points[Oe]*q)*Fe,l[U++]=(A.points[Oe+1]*le+Z.points[Oe+1]*q)*Fe,l[U++]=(A.points[Oe+2]*le+Z.points[Oe+2]*q)*Fe,l[U++]=(A.points[Te]*le+Z.points[Te]*q)*B,l[U++]=(A.points[Te+1]*le+Z.points[Te+1]*q)*B,l[U++]=(A.points[Te+2]*le+Z.points[Te+2]*q)*B}for(let ve=0;ve<xt;ve++){const Te=(y[Se*xt+ve]+k*.055)%1*(qe-1),Fe=Math.floor(Te),B=Math.min(qe-1,Fe+1),ce=Te-Fe,$=ze+Fe*3,i=ze+B*3,r=A.points[$]*le+Z.points[$]*q,h=A.points[$+1]*le+Z.points[$+1]*q,s=A.points[$+2]*le+Z.points[$+2]*q,g=A.points[i]*le+Z.points[i]*q,v=A.points[i+1]*le+Z.points[i+1]*q,O=A.points[i+2]*le+Z.points[i+2]*q;n[He++]=r+(g-r)*ce,n[He++]=h+(v-h)*ce,n[He++]=s+(O-s)*ce}}c.attributes.position.needsUpdate=!0,b.attributes.position.needsUpdate=!0}function ge(D){if(!H||!H.beats3D[D])return;const w=H.beats3D[D],N=[];for(let A=0;A<mt;A++){if(w.activeMask[A]<.5)continue;const Z=A*qe*3;for(const q of[0,9,18,qe-1]){const le=Z+q*3;N.push(new ae(w.points[le],w.points[le+1],w.points[le+2]))}}if(!N.length)return;const k=N[0].clone().normalize().multiplyScalar(28);Q.trigger(N.slice(0,32),{color:w.color.getHex(),originOffset:k,duration:1.9,staggerMax:.65})}function Pe(D){if(typeof D!="string")return D;if(D.startsWith("cave_")){const w=D.slice(5),N=aa(w);if(N)return Ba(N,La())}return Oa(D)}function ct(D,{autoplay:w=!0,speak:N=!0,beat:k=0}={}){const A=Pe(D);if(!A)return null;R=A,te=A.isCaveStory&&A.caveStoryId?aa(A.caveStoryId):null,H=eo(A,t),Y(H.anchors3D);const Z=!!te&&!!W;if(L.visible=Z,u.visible=!Z,f.visible=!Z,p.visible=!Z,S.visible=!Z,Z){Ha();const q=A.centerRa*vt,le=A.centerDec*vt,U=dt(A.centerRa,A.centerDec),He=t*.94;L.position.set(U.x*He,U.y*He,U.z*He);const Re=new ae(Math.sin(q),-Math.cos(q),0).normalize(),Se=new ae(-Math.sin(le)*Math.cos(q),-Math.sin(le)*Math.sin(q),Math.cos(le)).normalize(),ze=new ae(-U.x,-U.y,-U.z).normalize(),ve=new Rt().makeBasis(Re,Se,ze);L.quaternion.setFromRotationMatrix(ve),ue=-1}return P=Math.max(0,Math.min(A.beats.length-1,k)),ke=P,we=0,ee=1,be=!!w,_=1,a.visible=!0,me(ke,P,1,F),ge(P),N&&Me(A.beats[P]),fe(),A}function Be(){X(),R=null,te=null,H=null,be=!1,_=0,L.visible=!1,a.visible=!1,fe()}function at(D,{speak:w=!0,instant:N=!1}={}){if(!R)return null;const k=Math.max(0,Math.min(R.beats.length-1,D));return ke=N?k:P,P=k,we=0,ee=N?1:0,me(ke,P,ee,F),N||ge(P),w&&Me(R.beats[P]),fe(),R.beats[P]}function ut(D,w,N){!R||!H||(ke=Math.max(0,Math.min(R.beats.length-1,D)),P=Math.max(0,Math.min(R.beats.length-1,w)),ee=Math.max(0,Math.min(1,N)),me(ke,P,ee,F),fe())}function De(D){if(!R||!H||!a.visible)return;const w=Math.min(D||.016,.05);if(F+=w,ee<1&&(ee=Math.min(1,ee+w/2.2)),be){we+=w;const k=R.beats[P]?.durationSec||8.5;we>=k&&(P<R.beats.length-1?at(P+1,{speak:!0,instant:!1}):(be=!1,fe()))}for(let N=0;N<C.length;N++){const k=8.8+Math.sin(F*2.4+N*1.1)*1.4;C[N].scale.set(k,k,1)}if(o.opacity=.96*_,d.opacity=.42*_,K.uOpacity.value=.88*_,Q.update(w),L.visible&&te&&W&&M){if(F-ue>=.033||ue<0){ue=F;const N=R.beats[P]?.durationSec||8,k=Math.min(1,we/N),A="#"+new Ze(R.themeColor??16765562).getHexString();Wa(W,{story:te,beatIndex:P,beatProgress:Math.max(.25,k),medium:"stars",time:F,accentHex:A}),M.needsUpdate=!0}}else me(ke,P,ee,F)}function $e(){if(!R)return{active:!1,stories:Ra};const D=R.beats[P];return{active:!0,storyId:R.id,story:R,beatIndex:P,beatCount:R.beats.length,beat:D,beatElapsed:we,beatDuration:D?.durationSec||8.5,morphT:ee,playing:be,voiceEnabled:I}}return{group:a,startStory:ct,stopStory:Be,setBeat:at,setMorphProgress:ut,nextBeat:()=>R&&at(Math.min(R.beats.length-1,P+1)),prevBeat:()=>R&&at(Math.max(0,P-1)),togglePlay:()=>R?(be=!be,be&&P===R.beats.length-1&&we>=(R.beats[P]?.durationSec||8.5)&&at(0,{speak:!0,instant:!1}),fe(),be):!1,setVoiceEnabled:D=>(I=!!D,I||X(),fe(),I),getState:$e,update:De}}const Qe={volcanic_observatory:{id:"volcanic_observatory",label:"Volcanic Observatory Summit",skyTint:[.06,.08,.14],farCol:"rgba(18, 24, 42, 0.88)",midCol:"rgba(11, 15, 28, 0.95)",nearCol:"rgba(5, 7, 14, 1.0)"},conifer_alpine:{id:"conifer_alpine",label:"Alpine & Evergreen Forest",skyTint:[.05,.09,.13],farCol:"rgba(16, 26, 40, 0.88)",midCol:"rgba(9, 16, 26, 0.96)",nearCol:"rgba(4, 8, 13, 1.0)"},desert_dunes:{id:"desert_dunes",label:"Desert Dunes & Mesas",skyTint:[.11,.08,.1],farCol:"rgba(34, 24, 30, 0.86)",midCol:"rgba(20, 14, 20, 0.95)",nearCol:"rgba(8, 6, 11, 1.0)"},coastal_ocean:{id:"coastal_ocean",label:"Coastal Ocean Horizon",skyTint:[.05,.09,.16],farCol:"rgba(14, 24, 42, 0.86)",midCol:"rgba(8, 15, 28, 0.94)",nearCol:"rgba(4, 8, 16, 1.0)"},polar_fjord:{id:"polar_fjord",label:"Polar Fjord & Glacial Ice",skyTint:[.05,.12,.15],farCol:"rgba(16, 32, 44, 0.86)",midCol:"rgba(9, 20, 32, 0.95)",nearCol:"rgba(4, 10, 18, 1.0)"},city_skyline:{id:"city_skyline",label:"Metropolitan Skyline",skyTint:[.12,.1,.14],farCol:"rgba(26, 24, 38, 0.88)",midCol:"rgba(14, 15, 26, 0.96)",nearCol:"rgba(6, 7, 14, 1.0)"},rolling_hills:{id:"rolling_hills",label:"Pastoral Hills & Groves",skyTint:[.06,.08,.12],farCol:"rgba(18, 24, 36, 0.86)",midCol:"rgba(10, 14, 24, 0.95)",nearCol:"rgba(5, 7, 13, 1.0)"}};function Gt({lat:t=0,lon:e=0,name:a="",bortle:l=4}={}){const c=String(a||"").toLowerCase(),o=Math.abs(Number(t)||0),u=Number(e)||0,d=Number(t)||0,f=Number(l)||4;return/(mauna kea|paranal|atacama|alma|la palma|roque|kitt peak|palomar|mount wilson|observatory|sutherland|siding spring|cerro|summit|andes|himalaya|tibet|lhasa|la paz|quito)/i.test(c)?Qe.volcanic_observatory:o>=61.5||/(reykjavik|troms|fairbanks|anchorage|mcmurdo|svalbard|nuuk|yellowknife|murmansk|antarct|arctic)/i.test(c)?Qe.polar_fjord:/(cairo|dubai|riyadh|phoenix|tucson|las vegas|albuquerque|sedona|marrakech|luxor|giza|namib|sahara|gobi|uluru|alice springs|doha|abu dhabi|amman|jerusalem|tehran|baghdad|karachi|el paso)/i.test(c)||d>=14&&d<=33&&u>=-16&&u<=62&&f<=6||d>=-30&&d<=-18&&u>=115&&u<=142&&f<=5?Qe.desert_dunes:/(seattle|portland|vancouver|olympic|rainier|denver|boulder|banff|zurich|geneva|innsbruck|oslo|stockholm|helsinki|bergen|edmonton|calgary|juneau|tacoma|spokane|boise|salt lake|lake tahoe)/i.test(c)||o>=44&&o<61.5&&f<=7&&(u<=-110||u>=5&&u<=32)?Qe.conifer_alpine:f>=8||/(tokyo|new york|manhattan|chicago|los angeles|shanghai|beijing|seoul|hong kong|singapore|london|paris|mumbai|delhi|mexico city|sao paulo|istanbul|bangkok|jakarta|lagos|toronto)/i.test(c)?Qe.city_skyline:/(honolulu|hawaii|sydney|auckland|miami|san francisco|san diego|lisbon|rio|cape town|tahiti|fiji|maldives|key west|galapagos|canary|azores|dublin|perth|melbourne|halifax|boston|naples|athens|barcelona)/i.test(c)?Qe.coastal_ocean:Qe.rolling_hills}function Ye(t,e=1){const a=Math.sin(t*127.1+e*311.7)*43758.5453;return a-Math.floor(a)}function no(t,e){let a=0;for(const[l,c,o]of e)a+=Math.sin(t*Math.PI*2*l+o)*c;return a}function Bt(t,e,a,l,c){t.beginPath(),t.moveTo(e,a-l);const o=4;for(let u=0;u<o;u++){const d=u/o,f=(u+1)/o,p=a-l*(1-d*.85),n=a-l*(1-f*.92),m=c*(.28+f*.72);t.lineTo(e+m,n),t.lineTo(e+m*.42,n-(n-p)*.14)}t.lineTo(e+c*.12,a+6),t.lineTo(e-c*.12,a+6);for(let u=o-1;u>=0;u--){const d=u/o,f=(u+1)/o,p=a-l*(1-d*.85),n=a-l*(1-f*.92),m=c*(.28+f*.72);t.lineTo(e-m*.42,n-(n-p)*.14),t.lineTo(e-m,n)}t.closePath(),t.fill()}function ro(t,e,a,l){t.beginPath(),t.rect(e-l*1.15,a-l*.72,l*2.3,l*.95),t.arc(e,a-l*.72,l*.96,Math.PI,0),t.fill(),t.save(),t.strokeStyle="rgba(130, 178, 232, 0.28)",t.lineWidth=1.4,t.beginPath(),t.moveTo(e+l*.16,a-l*1.62),t.lineTo(e+l*.28,a-l*.85),t.stroke(),t.restore()}const Ht=new Map;function oa(t="volcanic_observatory"){if(Ht.has(t))return Ht.get(t);if(typeof document>"u")return null;const e=Qe[t]||Qe.volcanic_observatory,a=2048,l=512,c=document.createElement("canvas");c.width=a,c.height=l;const o=c.getContext("2d");o.clearRect(0,0,a,l);const u=l*.7,d=(n,m,y,b=1,K=null)=>{o.fillStyle=n,o.beginPath(),o.moveTo(0,l);const z=512;for(let S=0;S<=z;S++){const x=S/z,E=x*a;let C=.5+.5*no(x,y);C=Math.max(0,Math.min(1,C)),b!==1&&(C=Math.pow(C,b)),K!==null&&C>K&&(C=K+(C-K)*.14);const Q=u-m-C*86;o.lineTo(E,Q)}o.lineTo(a,l),o.closePath(),o.fill()};if(t==="volcanic_observatory"){d(e.farCol,16,[[2,.45,.4],[5,.25,1.9],[9,.12,.7]],1.25),d(e.midCol,4,[[3,.42,2.1],[7,.22,.3],[13,.08,1.4]],1.35),o.fillStyle=e.midCol;for(const[n,m]of[[.14,15],[.165,13],[.48,17],[.76,14]]){const y=n*a,b=u-26;ro(o,y,b,m)}d(e.nearCol,-14,[[2,.34,4.1],[6,.18,2.4],[11,.08,.2]],1.4)}else if(t==="conifer_alpine"){d(e.farCol,22,[[3,.46,.9],[7,.28,2.4],[14,.14,.6]],1.55),d(e.midCol,6,[[4,.38,1.7],[9,.2,3.1]],1.25),o.fillStyle=e.nearCol,o.fillRect(0,u-2,a,l-u+4);const n=156;for(let m=0;m<n;m++){const y=(m+Ye(m,3)*.65)/n,b=y*a,K=.55+.45*Math.sin(y*Math.PI*4+.8),z=(24+Ye(m,7)*56)*K,S=9+Ye(m,11)*14;Bt(o,b,u+4,z,S),b<30&&Bt(o,b+a,u+4,z,S),b>a-30&&Bt(o,b-a,u+4,z,S)}}else if(t==="desert_dunes")d(e.farCol,14,[[3,.48,.5],[6,.26,2.1]],.9,.52),d(e.midCol,2,[[2,.44,1.9],[5,.24,.6]],1.15),d(e.nearCol,-12,[[3,.36,3.5],[7,.16,1.2]],1.2);else if(t==="coastal_ocean"){d(e.farCol,-6,[[1,.55,.6],[3,.22,2]],2.2),o.fillStyle=e.nearCol,o.fillRect(0,u-4,a,l-u+6),o.beginPath(),o.moveTo(a*.18,u),o.quadraticCurveTo(a*.24,u-34,a*.34,u),o.closePath(),o.fill();const n=o.createLinearGradient(0,u-2,0,u+26);n.addColorStop(0,"rgba(130, 182, 240, 0.22)"),n.addColorStop(1,"rgba(8, 14, 28, 0.0)"),o.fillStyle=n,o.fillRect(0,u-1,a,28)}else if(t==="polar_fjord"){const n=o.createLinearGradient(0,u-135,0,u);n.addColorStop(0,"rgba(72, 232, 186, 0.0)"),n.addColorStop(.65,"rgba(64, 214, 178, 0.10)"),n.addColorStop(1,"rgba(54, 178, 224, 0.18)"),o.fillStyle=n,o.fillRect(0,u-135,a,135),d(e.farCol,18,[[4,.44,.3],[9,.26,2.2],[17,.14,1.1]],1.75),d(e.midCol,2,[[3,.38,1.9],[8,.22,.8]],1.6),d(e.nearCol,-14,[[2,.28,3.1],[6,.14,.4]],1.4)}else if(t==="city_skyline"){d(e.farCol,4,[[2,.34,.8],[5,.18,2.5]],1.1),o.fillStyle=e.nearCol,o.fillRect(0,u-2,a,l-u+4);const n=112;for(let m=0;m<n;m++){const y=m/n,b=y*a,K=a/n*(.68+Ye(m,2)*.48),z=.25+.75*Math.pow(.5+.5*Math.sin(y*Math.PI*4-.6),2.2),S=(12+Ye(m,5)*66)*z;if(o.fillStyle=m%3===0?e.midCol:e.nearCol,o.fillRect(b,u-S,K,S+8),S>46&&Ye(m,9)>.65&&o.fillRect(b+K*.48,u-S-16,1.8,16),S>20){o.fillStyle="rgba(255, 206, 132, 0.24)";for(let x=u-S+6;x<u-6;x+=7)for(let E=b+3;E<b+K-4;E+=5)Ye(E*.13+x,m)>.76&&o.fillRect(E,x,2,2.2)}}}else{d(e.farCol,12,[[2,.44,.6],[5,.24,1.8],[8,.1,.3]],1.05),d(e.midCol,2,[[3,.38,2.4],[7,.18,.9]],1.1),d(e.nearCol,-12,[[2,.28,3.8],[6,.14,1.5]],1.15),o.fillStyle=e.nearCol;for(let n=0;n<42;n++){const m=Ye(n,19)*a,y=7+Ye(n,23)*14;o.beginPath(),o.arc(m,u-2,y,Math.PI,0),o.fill()}}const f=o.createLinearGradient(0,u-2,0,l);f.addColorStop(0,"rgba(4, 6, 13, 0.0)"),f.addColorStop(.18,"rgba(4, 6, 13, 0.96)"),f.addColorStop(.35,"rgba(3, 5, 11, 1.0)"),f.addColorStop(1,"rgba(3, 5, 11, 1.0)"),o.fillStyle=f,o.fillRect(0,u-2,a,l-u+2);const p=new tt(c);return p.wrapS=ha,p.wrapT=ga,p.anisotropy=4,p.encoding=$t,Ht.set(t,p),p}function io(t=250,e="volcanic_observatory"){const a=t*.56,l=new fa(t,t,a,96,1,!0),o={uMap:{value:oa(e)},uDayFade:{value:0},uRedMode:{value:0},uOpacity:{value:1},uTint:{value:new Ze(791332)}},u=new lt({uniforms:o,side:ia,transparent:!0,depthWrite:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D uMap;
      uniform float uDayFade;
      uniform float uRedMode;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        #include <logdepthbuf_fragment>
        if (uOpacity < 0.02) discard;
        vec4 s = texture2D(uMap, vec2(1.0 - vUv.x, vUv.y));
        if (s.a < 0.02) discard;
        // Subtle twilight atmospheric lift on distant layers; deep shadow silhouette at night
        vec3 col = s.rgb + vec3(0.05, 0.06, 0.11) * uDayFade;
        if (uRedMode > 0.5) {
          float lum = dot(col, vec3(0.299, 0.587, 0.114));
          col = vec3(lum * 1.45 + 0.02, lum * 0.12, lum * 0.08);
        }
        gl_FragColor = vec4(col, s.a * uOpacity);
      }
    `}),d=new Je(l,u);return d.position.y=a*.14,d.renderOrder=2,{mesh:d,uniforms:o,setBiome(f){const p=oa(f);p&&(o.uMap.value=p)}}}function so(t=250){const e=new pa(t*1.01,128);e.rotateX(-Math.PI/2);const a={uTime:{value:0},uAudioEnergy:{value:0},uM2Enabled:{value:1},uRedMode:{value:0},uDayFade:{value:0},uOpacity:{value:1},uBezelColor:{value:new Ze(14463068)},uHeartColor:{value:new Ze(16769692)}},l=new lt({uniforms:a,side:Ut,transparent:!0,depthWrite:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vNormXZ;
      varying float vRadNorm;
      void main() {
        vNormXZ = position.xz / ${(t*1.01).toFixed(1)};
        vRadNorm = length(vNormXZ);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime;
      uniform float uAudioEnergy;
      uniform float uM2Enabled;
      uniform float uRedMode;
      uniform float uDayFade;
      uniform float uOpacity;
      uniform vec3 uBezelColor;
      uniform vec3 uHeartColor;
      varying vec2 vNormXZ;
      varying float vRadNorm;

      void main() {
        #include <logdepthbuf_fragment>
        if (uOpacity < 0.02) discard;
        float r = clamp(vRadNorm, 0.0, 1.0);

        // Polished deep obsidian observatory stone base
        vec3 obsidian = mix(vec3(0.020, 0.026, 0.046), vec3(0.008, 0.011, 0.022), smoothstep(0.0, 0.92, r));
        obsidian += vec3(0.014, 0.019, 0.030) * uDayFade * (1.0 - r * 0.5);
        vec3 col = obsidian;

        // Engraved concentric observatory terrace rings + razor-sharp N-E-S-W compass meridians (keyed to Familiar Bezel + Heart!)
        vec3 brassInlay = uBezelColor;
        float dR1 = (r - 0.10) / 0.0030;
        float dR2 = (r - 0.24) / 0.0030;
        float dR3 = (r - 0.45) / 0.0034;
        float dR4 = (r - 0.72) / 0.0038;
        float dR5 = (r - 0.94) / 0.0042;
        float rings = exp(-(dR1 * dR1)) + exp(-(dR2 * dR2)) + exp(-(dR3 * dR3)) + exp(-(dR4 * dR4)) + exp(-(dR5 * dR5)) * 0.85;

        float dCard = min(abs(vNormXZ.x), abs(vNormXZ.y));
        float dDiag = min(abs(vNormXZ.x - vNormXZ.y), abs(vNormXZ.x + vNormXZ.y)) * 0.70710678;
        float cD = dCard / 0.0022;
        float gD = dDiag / 0.0017;
        float card4 = exp(-(cD * cD));
        float diag8 = exp(-(gD * gD)) * 0.44;
        float compassRays = max(card4, diag8) * smoothstep(0.055, 0.085, r) * smoothstep(0.95, 0.78, r);

        float crD = (r - 0.055) / 0.0026;
        float chD = r / 0.036;
        float centerRing = exp(-(crD * crD)) * 0.65;
        float centerHub = exp(-(chD * chD)) * 0.42;

        float inlayGain = uM2Enabled > 0.5 ? 0.36 : 0.24;
        col += brassInlay * (rings * inlayGain + compassRays * (inlayGain + 0.06) + centerRing * 0.48) * (0.88 + uAudioEnergy * 0.22);
        col += uHeartColor * centerHub;

        // Seamless dark blend right at the outer horizon rim where biome silhouettes rise
        col *= mix(1.0, 0.55, smoothstep(0.86, 1.0, r));

        if (uRedMode > 0.5) {
          float lum = dot(col, vec3(0.299, 0.587, 0.114));
          col = vec3(lum * 1.55 + 0.012, lum * 0.10, lum * 0.07);
        }

        gl_FragColor = vec4(col, uOpacity);
      }
    `}),c=new Je(e,l);return c.position.y=-t*.14,c.renderOrder=2,{mesh:c,uniforms:a}}const Kt=Math.PI/180,_t=23.4393*Kt,Dt={maxHeroDeepSky:6,gpuStarSigils:360,maxAspectArcs:12},lo={tetrahedron:16754786,cube:7071136,octahedron:9236223,icosahedron:10011391,dodecahedron:16765562},ma={tetrahedron:0,cube:1,octahedron:2,icosahedron:3,dodecahedron:4};function Wt(t){return lo[t]||16765562}const co=qa();function uo(t){const e=co[t];return e&&Array.isArray(e.nestedPlatonics)&&e.nestedPlatonics.length?e.nestedPlatonics.slice(0,5):["dodecahedron","icosahedron","octahedron","cube","tetrahedron"]}const na={icosa:["icosahedron","dodecahedron","octahedron"],octa:["tetrahedron","tetrahedron","octahedron"],rhombicDodeca:["cube","octahedron","dodecahedron"],cubocta:["octahedron","cube","icosahedron"],icosidodeca:["dodecahedron","icosahedron","tetrahedron"],dodeca:["dodecahedron","icosahedron","cube"],rhombicTriaconta:["dodecahedron","icosahedron","octahedron"]};function mo(t=.65,e=2){const a=Number.isFinite(t)?t:.65,l=Number.isFinite(e)?e:2,c=$a(a);return a>=1.15&&l<1.2?{kind:"dodeca_crown",shape:3,solidId:4,band:0,rgb:c}:a>=.92?{kind:"stella_octangula",shape:0,solidId:0,band:0,rgb:c}:a>=.5?{kind:"icosa_star",shape:2,solidId:3,band:1,rgb:c}:a>=.05?{kind:"octa_dual",shape:1,solidId:2,band:2,rgb:c}:{kind:"cubocta",shape:1,solidId:1,band:3,rgb:c}}const fo=[{name:"Conjunction",deg:0,orb:7,hex:16769674,weight:1},{name:"Sextile",deg:60,orb:5.5,hex:5173448,weight:.78},{name:"Square",deg:90,orb:5.5,hex:16747610,weight:.82},{name:"Trine",deg:120,orb:6,hex:16765562,weight:.92},{name:"Opposition",deg:180,orb:7,hex:10783999,weight:.9}];function po(t=[]){const e=[];for(let a=0;a<t.length;a++){const l=t[a];if(l?.unit)for(let c=a+1;c<t.length;c++){const o=t[c];if(!o?.unit)continue;const u=Math.max(-1,Math.min(1,l.unit.x*o.unit.x+l.unit.y*o.unit.y+l.unit.z*o.unit.z)),d=Math.acos(u)*(180/Math.PI);for(const f of fo){const p=Math.abs(d-f.deg);if(p<=f.orb){const n=1-p/f.orb;e.push({a:l,b:o,aspect:f,sepDeg:d,exactness:n,strength:f.weight*(.45+.55*n)});break}}}}return e.sort((a,l)=>l.strength-a.strength),e.slice(0,Dt.maxAspectArcs)}const zt=[[1,.45,.18],[.2,.9,.56],[.2,.84,1],[.34,.56,1],[1,.78,.22]];function qt(t,e=1.25){const a=.299*t[0]+.587*t[1]+.114*t[2];return[Math.max(0,Math.min(1,a+(t[0]-a)*e)),Math.max(0,Math.min(1,a+(t[1]-a)*e)),Math.max(0,Math.min(1,a+(t[2]-a)*e))]}function ho(t){const e=zt.map(d=>[...d]),a=zt.map(d=>[...d]);if(!t||!Array.isArray(t.shells)||!t.shells.length)return{outer:e,inner:a};const l=qt(t.palette?.heart?.unit||[1,.88,.55],1.15),c=qt(t.palette?.edge?.unit||[1,.84,.68],1.15),u=new Set(t.shells.map(d=>d.skinId)).size>1;for(const d of t.shells){const f=ma[d.solidName];if(f===void 0)continue;const p=zt[f];if(d.useElementColors)e[f]=p,a[f]=[p[0]*.45+l[0]*.55,p[1]*.45+l[1]*.55,p[2]*.45+l[2]*.55];else{const n=[d.facetBase[0]/255,d.facetBase[1]/255,d.facetBase[2]/255],m=[d.edgeColor[0]/255,d.edgeColor[1]/255,d.edgeColor[2]/255],y=.299*n[0]+.587*n[1]+.114*n[2],b=qt(y<.3?[n[0]*.35+m[0]*.65,n[1]*.35+m[1]*.65,n[2]*.35+m[2]*.65]:[n[0]*.82+m[0]*.18,n[1]*.82+m[1]*.18,n[2]*.82+m[2]*.18],1.28);u?(e[f]=b,a[f]=[m[0]*.42+l[0]*.58,m[1]*.42+l[1]*.58,m[2]*.42+l[2]*.58]):(e[f]=[b[0]*.78+p[0]*.22,b[1]*.78+p[1]*.22,b[2]*.78+p[2]*.22],a[f]=[l[0]*.76+c[0]*.24,l[1]*.76+c[1]*.24,l[2]*.76+c[2]*.24])}}return{outer:e,inner:a}}function go(){const t=(a,l=1,c=null)=>{const o=a.clone();c&&o.rotateX(c[0]).rotateY(c[1]).rotateZ(c[2]);const u=new Sa(o),d=u.attributes.position.array,f=new Float32Array(d.length);for(let p=0;p<d.length;p++)f[p]=d[p]*l;return o.dispose(),u.dispose(),f},e=(a,l)=>{const c=[...a,...l].reduce((n,m)=>n+m.length,0),o=c/3,u=new Float32Array(c),d=new Float32Array(o);let f=0,p=0;for(const n of a){u.set(n,f);const m=n.length/3;d.fill(0,p,p+m),f+=n.length,p+=m}for(const n of l){u.set(n,f);const m=n.length/3;d.fill(1,p,p+m),f+=n.length,p+=m}return{pos:u,layer:d}};return{stella_octangula:e([t(new jt(1),1)],[t(new jt(1),1,[Math.PI,Math.PI*.5,0])]),icosa_star:e([t(new Xt(.96),1)],[t(new Tt(.58),1)]),octa_dual:e([t(new Tt(1),1)],[t(new Zt(.92,.92,.92),1)]),cubocta:e([t(new Tt(1.02),1),t(new Tt(.96),1,[0,Math.PI*.25,Math.PI*.25])],[t(new Zt(.76,.76,.76),1)]),dodeca_crown:e([t(new ba(1),1)],[t(new Xt(.66),1)])}}function vo(t,e,a){const l=t*Kt,c=e*Kt,o=Math.cos(c)*Math.cos(l),u=Math.cos(c)*Math.sin(l),d=Math.sin(c),f=o,p=u*Math.cos(_t)+d*Math.sin(_t),n=-u*Math.sin(_t)+d*Math.cos(_t);return[f*a,n*a,-p*a]}function yo({starCatalog:t=null,starRadius:e=2900,maxStars:a=Dt.gpuStarSigils}={}){const l=go(),c=[];if(t&&t.length>=4){const x=[];for(let C=0;C<t.length;C+=4){const Q=t[C],W=t[C+1],M=t[C+2],J=t[C+3];!Number.isFinite(Q)||!Number.isFinite(W)||!Number.isFinite(M)||M<=4.15&&x.push({ra:Q,dec:W,mag:M,bv:J})}x.sort((C,Q)=>C.mag-Q.mag);const E=Math.min(a,x.length);for(let C=0;C<E;C++)c.push(x[C])}else{const x=Math.PI*(3-Math.sqrt(5));for(let E=0;E<Math.min(180,a);E++){const C=1-2*((E+.5)/180),Q=Math.asin(Math.max(-1,Math.min(1,C)))*(180/Math.PI),W=E*x*180/Math.PI%360;c.push({ra:W,dec:Q,mag:.5+E/180*3.1,bv:-.2+E*.618%1*1.7})}}let o=0;const u=c.map((x,E)=>{const C=mo(x.bv,x.mag),Q=l[C.kind]||l.icosa_star,W=Q.pos,M=Q.layer,J=W.length/3;o+=J;const L=vo(x.ra,x.dec,e),R=Math.max(0,Math.min(1,(4.1-x.mag)/5.4)),te=e*(.0085+Math.pow(R,1.55)*.024),ue=.56+Math.pow(R,1.05)*.44;return{st:x,cls:C,edges:W,layers:M,vCount:J,center:L,polyRadius:te,bright:ue,phase:E*1.6180339%(Math.PI*2)}}),d=new Float32Array(o*3),f=new Float32Array(o*3),p=new Float32Array(o*3),n=new Float32Array(o*4),m=new Float32Array(o*2);let y=0;for(const x of u){const{cls:E,edges:C,layers:Q,vCount:W,center:M,polyRadius:J,bright:L,phase:R}=x;for(let te=0;te<W;te++){const ue=y*3,H=y*4,P=y*2;d[ue]=M[0],d[ue+1]=M[1],d[ue+2]=M[2],f[ue]=C[te*3],f[ue+1]=C[te*3+1],f[ue+2]=C[te*3+2],p[ue]=E.rgb[0],p[ue+1]=E.rgb[1],p[ue+2]=E.rgb[2],n[H]=J,n[H+1]=L,n[H+2]=E.band,n[H+3]=R,m[P]=E.solidId,m[P+1]=Q[te],y++}}const b=new xe;b.setAttribute("position",new Ne(d,3)),b.setAttribute("aLocal",new Ne(f,3)),b.setAttribute("aColor",new Ne(p,3)),b.setAttribute("aMeta",new Ne(n,4)),b.setAttribute("aSolidInfo",new Ne(m,2));const K={uTime:{value:0},uIntensity:{value:0},uBands:{value:new ya(0,0,0,0)},uRedMode:{value:0},uFamSolidId:{value:-1},uFamHeart:{value:new Ze(1237136)},uJuliaC:{value:new va(-.1,-.72)},uSolidOuter:{value:zt.map(x=>new Ze(x[0],x[1],x[2]))},uSolidInner:{value:zt.map(x=>new Ze(x[0],x[1],x[2]))},uClipHorizon:{value:1},uHeatmapMix:{value:.42},uWaveDrive:{value:1},uFreqNorm:{value:.45},uFloorGlow:{value:.62}},z=new lt({uniforms:K,transparent:!0,depthWrite:!1,blending:sa,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec3 aLocal;
      attribute vec3 aColor;
      attribute vec4 aMeta;      // x=radius, y=bright, z=band(0..3), w=phase
      attribute vec2 aSolidInfo; // x=solidId(0..4), y=layer(0=outer, 1=inner)
      uniform float uTime;
      uniform float uIntensity;
      uniform vec4 uBands;
      uniform float uFamSolidId;
      uniform vec2 uJuliaC;
      uniform vec3 uSolidOuter[5];
      uniform vec3 uSolidInner[5];
      uniform float uClipHorizon;
      uniform float uHeatmapMix;
      uniform float uWaveDrive;
      uniform float uFreqNorm;
      uniform float uFloorGlow;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vResonant;
      varying float vLayer;

      vec3 pickSolidColor(float id, float isInner) {
        int k = int(clamp(floor(id + 0.5), 0.0, 4.0));
        if (isInner > 0.5) {
          if (k == 0) return uSolidInner[0];
          if (k == 1) return uSolidInner[1];
          if (k == 2) return uSolidInner[2];
          if (k == 3) return uSolidInner[3];
          return uSolidInner[4];
        } else {
          if (k == 0) return uSolidOuter[0];
          if (k == 1) return uSolidOuter[1];
          if (k == 2) return uSolidOuter[2];
          if (k == 3) return uSolidOuter[3];
          return uSolidOuter[4];
        }
      }

      vec3 rotXYZ(vec3 p, float rx, float ry, float rz) {
        float cx = cos(rx), sx = sin(rx);
        vec3 p1 = vec3(p.x, p.y * cx - p.z * sx, p.y * sx + p.z * cx);
        float cy = cos(ry), sy = sin(ry);
        vec3 p2 = vec3(p1.x * cy + p1.z * sy, p1.y, -p1.x * sy + p1.z * cy);
        float cz = cos(rz), sz = sin(rz);
        return vec3(p2.x * cz - p2.y * sz, p2.x * sz + p2.y * cz, p2.z);
      }

      // Exact same 32-iteration smooth Julia potential & electric heatmap ramp as M² Julia Wire Mesh!
      float sampleStarJulia(vec2 z0, vec2 c) {
        float zx = z0.x, zy = z0.y;
        float iter = 0.0;
        const float maxIter = 32.0;
        for (int i = 0; i < 32; i++) {
          float r2 = zx * zx + zy * zy;
          if (r2 >= 4.0) {
            float modZ = max(2.0001, sqrt(r2));
            return clamp((iter + 1.0 - log2(max(1.0001, log2(modZ)))) / maxIter, 0.0, 0.96);
          }
          float tmp = zx * zx - zy * zy + c.x;
          zy = 2.0 * zx * zy + c.y;
          zx = tmp;
          iter += 1.0;
        }
        return 0.98;
      }

      vec3 juliaHeatmap(float t) {
        if (t >= 0.97) {
          return vec3(0.55, 0.14, 0.92); // Vibrant electric amethyst core (visible against dark sky!)
        } else if (t < 0.15) {
          float s = t / 0.15;
          return vec3(0.46 + s * 0.18, 0.14 + s * 0.28, 0.78 + s * 0.22);
        } else if (t < 0.30) {
          float s = (t - 0.15) / 0.15;
          return vec3(0.64 - s * 0.44, 0.42 + s * 0.38, 1.0);
        } else if (t < 0.50) {
          float s = (t - 0.30) / 0.20;
          return vec3(0.20 - s * 0.20, 0.80 + s * 0.20, 1.0 - s * 0.70);
        } else if (t < 0.65) {
          float s = (t - 0.50) / 0.15;
          return vec3(0.0 + s * 0.92, 1.0, 0.30 - s * 0.30);
        } else if (t < 0.80) {
          float s = (t - 0.65) / 0.15;
          return vec3(0.92 + s * 0.08, 1.0 - s * 0.48, 0.0);
        } else {
          float s = (t - 0.80) / 0.20;
          return vec3(1.0, 0.52 - s * 0.30, s * 0.78);
        }
      }

      void main() {
        float bIdx = aMeta.z;
        float bEnergy = bIdx < 0.5 ? uBands.x : (bIdx < 1.5 ? uBands.y : (bIdx < 2.5 ? uBands.z : uBands.w));
        float layer = aSolidInfo.y;
        float resonant = (uFamSolidId >= -0.5 && abs(aSolidInfo.x - uFamSolidId) < 0.25) ? 1.0 : 0.0;
        vResonant = resonant;
        vLayer = layer;

        // Calm Rule-#7 1 : PHI : 1/PHI 3D polyhedral clockwork spin right on each real star!
        float sp = uTime * (layer > 0.5 ? -0.18 : 0.14) + aMeta.w;
        vec3 spun = rotXYZ(aLocal, sp * 0.618, sp, sp * 0.382);
        float scale = aMeta.x * (0.45 + 0.55 * uIntensity) * (1.0 + bEnergy * 0.38 + resonant * 0.18);

        vec3 localFinal = position + spun * scale;
        vec4 worldPos = modelMatrix * vec4(localFinal, 1.0);
        vec3 starDir = normalize((modelMatrix * vec4(position, 1.0)).xyz);
        float worldElev = starDir.y;
        float horizVis = mix(1.0, smoothstep(-0.04, 0.06, worldElev), uClipHorizon);

        // Project each real star directly onto the M² Floor's live MBTI-Λ Filled Julia Set K_c + M²t wave field!
        vec2 zStar = starDir.xz * 1.42;
        float tJulia = sampleStarJulia(zStar, uJuliaC);
        float m2Wave = uWaveDrive * (0.5 + 0.5 * sin(length(zStar) * 6.0 - uTime * (1.2 + uFreqNorm * 1.8) + aMeta.w));
        float tHeat = clamp(tJulia + bEnergy * 0.18 + m2Wave * 0.08 + (layer > 0.5 ? 0.14 : 0.0), 0.0, 0.99);
        vec3 jCol = juliaHeatmap(tHeat);
        vec3 jDual = layer > 0.5 ? mix(jCol, juliaHeatmap(fract(tHeat + 0.22)), 0.45) : jCol;

        // Familiar Design Key 5-solid palette (saved Looks 1..5 / live Try-On) with subtle real B-V spectral warmth
        vec3 famBase = pickSolidColor(aSolidInfo.x, layer);
        vec3 famCol = mix(famBase, aColor, 0.14);
        // Live M² Julia boundary resonance flares stars crossing K_c even in Key: Familiar mode!
        float boundaryFlare = (tJulia > 0.25 && tJulia < 0.94) ? 1.0 : 0.0;
        vec3 famWithJulia = mix(famCol, jDual, clamp(0.16 + boundaryFlare * 0.28 + bEnergy * 0.16, 0.0, 0.65));

        // Seamless M² Floor coupling:
        //   - Key: Spectral or Julia Wire Mesh -> 100% live Julia K_c heatmap matching the floor 1-to-1
        //   - Key: Familiar + Familiar tilings -> Familiar's saved 5-solid palette modulated by live Julia K_c & M²t waves!
        vColor = mix(famWithJulia, jDual, clamp(uHeatmapMix, 0.0, 1.0));
        float glowGain = 0.62 + 0.38 * clamp(uFloorGlow, 0.18, 1.0);
        float waveBoost = uWaveDrive * m2Wave * 0.12;
        vAlpha = aMeta.y * (0.78 + bEnergy * 0.20 + boundaryFlare * 0.16 + waveBoost + resonant * 0.12) * glowGain * uIntensity * horizVis;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uRedMode;
      uniform vec3 uFamHeart;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vResonant;
      varying float vLayer;
      void main() {
        #include <logdepthbuf_fragment>
        if (vAlpha < 0.02) discard;
        // Pure live Julia Set K_c heatmap color on every star; Familiar-resonant inner cores kiss with Star Heart!
        vec3 col = mix(vColor, mix(vColor, uFamHeart, 0.38), vResonant * vLayer);
        if (uRedMode > 0.5) {
          float lum = dot(col, vec3(0.299, 0.587, 0.114));
          col = vec3(lum * 1.45, lum * 0.14, lum * 0.08);
        }
        gl_FragColor = vec4(col, clamp(vAlpha, 0.0, 0.98));
      }
    `}),S=new Mt(b,z);return S.name="iptRealStar3DPolyField",S.frustumCulled=!1,S.renderOrder=4,S.visible=!1,{lines:S,uniforms:K,starCount:u.length}}function bo({domeRadius:t=260,floorY:e=-34.2,skyGroup:a=null,starCatalog:l=null}={}){const c=new he;c.name="iptPlanetariumShowGroup",c.visible=!1;const o=yo({starCatalog:l,starRadius:a?2900:t*.91,maxStars:Dt.gpuStarSigils});a?a.add(o.lines):c.add(o.lines);const u=Ia({domeRadius:t,floorY:e});c.add(u.root);const d=new he,f=new Map;["sun","moon","mercury","venus","mars","jupiter","saturn","uranus","neptune"].forEach(I=>{const _=uo(I),F=new he,se=Yt(_,I==="sun"?11.8:I==="moon"||I==="jupiter"||I==="saturn"?8.6:6.6,Wt);se.renderOrder=5,F.add(se);const X=new xe().setFromPoints([new ae(0,0,0),new ae(0,-1,0)]),Me=new Ge({color:Wt(_[0]),transparent:!0,opacity:.34,blending:Le,depthWrite:!1}),Y=new Xe(X,Me);Y.renderOrder=4,F.visible=!1,Y.visible=!1,d.add(F,Y),f.set(I,{holder:F,stack:se,beam:Y,beamMat:Me,nesting:_})}),c.add(d);const n=28,m=[];for(let I=0;I<Dt.maxAspectArcs;I++){const _=new Float32Array((n+1)*3),F=new xe;F.setAttribute("position",new Ne(_,3));const G=new Ge({color:16765562,transparent:!0,opacity:0,blending:Le,depthWrite:!1}),se=new Xe(F,G);se.visible=!1,se.frustumCulled=!1,se.renderOrder=4,c.add(se),m.push({line:se,geo:F,mat:G})}const y=new Map,b=new he;c.add(b);function K(I){const _=ua[I]||"solis",F=nt[_]?.kit||"icosa",G=`${I}:${F}`;if(y.has(G))return y.get(G);const se=na[F]||na.icosa,X=nt[_]?.accentHex,Me=Yt(se,8,(Y,fe)=>fe===0&&X?X:Wt(Y));return Me.visible=!1,Me.renderOrder=5,b.add(Me),y.set(G,Me),Me}const z=new he;z.position.set(0,e+21,-44),c.add(z);let S=null,x="",E="";function C(I){if(!I||I.sigKey===E)return;E=I.sigKey;const _=ho(I);for(let F=0;F<5;F++)o.uniforms.uSolidOuter.value[F].setRGB(_.outer[F][0],_.outer[F][1],_.outer[F][2]),o.uniforms.uSolidInner.value[F].setRGB(_.inner[F][0],_.inner[F][1],_.inner[F][2])}function Q(I=null){const _=I||ca();return C(_),S&&_.sigKey===x||(S&&(S.userData?.skinnedFamiliar?.dispose?.(),z.remove(S)),x=_.sigKey,S=za(_,8.2),S.renderOrder=6,z.add(S)),_}let W=!1,M=0,J=!1,L=0,R=0,te=[];function ue(I){return W=!!I,W&&(Q(),c.visible=!0,o.lines.visible=!0),W}function H(I){return J=!!I,J?(c.visible=!0,L=1):W||(L=0),J}function P(){return W=!1,M=0,J=!1,L=0,c.visible=!1,o.lines.visible=!1,z&&(z.visible=!1),!0}const ke=new ae,we=new ae,ee=new ae;function be(I,{solarNodes:_=[],deepNodes:F=[],audio:G=0,bass:se=0,mid:X=0,treble:Me=0,redMode:Y=!1,clipHorizon:fe=1,juliaC:me=null,m2Floor:ge=null,camera:Pe=null,skyCalendarAnchor:ct=null}={}){const Be=Math.min(.05,I||.016);if(M+=((W?1:0)-M)*Math.min(1,Be*2.8),L+=((W||J?1:0)-L)*Math.min(1,Be*2.8),!W&&M<.008&&!J&&L<.008)return M=0,L=0,c.visible=!1,o.lines.visible=!1,M;!W&&M<.008&&(M=0),c.visible=!0,o.lines.visible=M>.008,R+=Be;const De=Math.max(0,Math.min(1.4,Number(G)||0)),$e=Math.max(0,Math.min(1.4,Number(se)||0)),D=Math.max(0,Math.min(1.4,Number(X)||De)),w=Math.max(0,Math.min(1.4,Number(Me)||0)),N=Y?1:0,k=Q(),A=ma[k.innerSolid]??-1,Z=ge?.paletteMode==="spectral"?"spectral":"familiar",q=ge?.tilingId||"auto",U=Z==="spectral"||q==="wire"?1:q==="stellation"||q==="stelldual"?.55:.22,He=ge&&ge.m2tOn===!1?0:1,Re=Number.isFinite(ge?.freqNorm)?Math.max(0,Math.min(1,ge.freqNorm)):.45,Se=Number.isFinite(ge?.glow)?Math.max(.18,Math.min(1,ge.glow)):.62;o.uniforms.uTime.value=R,o.uniforms.uIntensity.value=M,o.uniforms.uBands.value.set($e,D,(D+w)*.5,w),o.uniforms.uRedMode.value=N,o.uniforms.uFamSolidId.value=k.isMinted?A:-1,o.uniforms.uFamHeart.value.set(k.palette.heart.hex),o.uniforms.uHeatmapMix.value=U,o.uniforms.uWaveDrive.value=He,o.uniforms.uFreqNorm.value=Re,o.uniforms.uFloorGlow.value=Se,me&&Number.isFinite(me.re)&&Number.isFinite(me.im)?o.uniforms.uJuliaC.value.set(me.re,me.im):k.mbtiJulia&&o.uniforms.uJuliaC.value.set(k.mbtiJulia.re,k.mbtiJulia.im),o.uniforms.uClipHorizon.value=Math.max(0,Math.min(1,Number(fe))),u.update(Be,{showFade:L,audio:De,bass:$e,mid:D,treble:w,redMode:!!Y,designKey:k,m2Floor:ge,solarNodes:_,camera:Pe,skyCalendarAnchor:ct});const ze=16*(1+De*.55),ve=[];for(let B=0;B<_.length;B++){const ce=_[B],$=f.get(ce.spec?.key);if(!$)continue;const i=M>.02&&ce.group.visible&&(ce.altDeg>1||fe<.25);if($.holder.visible=i,$.beam.visible=i&&fe>.25,i){const r=ce.group.position;$.holder.position.copy(r);const h=(.78+.22*M)*(1+$e*.22);if($.holder.scale.setScalar(h),$.stack.children.forEach(g=>Qt(g,Be,ze)),$.beam.visible){const g=$.beam.geometry.attributes.position;g.setXYZ(0,r.x,r.y,r.z),g.setXYZ(1,r.x*.96,e+.5,r.z*.96),g.needsUpdate=!0,$.beamMat.opacity=(.16+De*.24)*M*fe}const s=r.length()||1;ve.push({key:ce.spec.key,name:ce.spec.name,pos:r,unit:{x:r.x/s,y:r.y/s,z:r.z/s}})}}const Oe=po(ve);te=Oe.map(B=>`${B.a.name}–${B.b.name} ${B.aspect.name} (${Math.round(B.sepDeg)}°)`);const Te=t*.9;for(let B=0;B<m.length;B++){const ce=m[B],$=Oe[B];if($&&M>.04){ce.line.visible=!0,ke.set($.a.unit.x,$.a.unit.y,$.a.unit.z).normalize(),we.set($.b.unit.x,$.b.unit.y,$.b.unit.z).normalize();const i=ce.geo.attributes.position;for(let r=0;r<=n;r++){const h=r/n;ee.copy(ke).lerp(we,h),ee.lengthSq()<1e-4&&ee.set(0,1,0),ee.normalize().multiplyScalar(Te),i.setXYZ(r,ee.x,ee.y,ee.z)}i.needsUpdate=!0,ce.mat.color.setHex(Y?16729139:$.aspect.hex),ce.mat.opacity=(.2+$.strength*.28+De*.16)*M}else ce.line.visible=!1}y.forEach(B=>{B.visible=!1});const Fe=F.filter(B=>B.group.visible&&(B.altDeg>6||fe<.25)).sort((B,ce)=>ce.altDeg-B.altDeg).slice(0,Dt.maxHeroDeepSky);for(let B=0;B<Fe.length;B++){const ce=Fe[B];if(M>.02){const $=K(ce.spec?.id);$.visible=!0,$.position.copy(ce.group.position),$.scale.setScalar((.85+.15*M)*(1+w*.2)),$.children.forEach(i=>Qt(i,Be,ze*.85))}}if(S){z.visible=M>.02,z.position.y=e+21+Math.sin(R*.85)*1.4;const B=(.76+.24*M)*(1+$e*.2);S.scale.setScalar(B),S.userData?.skinnedFamiliar&&S.userData.skinnedFamiliar.step(Be,R,{speedScale:ze*.85,fade:M,bass:$e})}return M}return{group:c,setEnabled:ue,isEnabled:()=>W,setFxOnly:H,isFxOnly:()=>J,snapOff:P,getFade:()=>M,getRealStarCount:()=>o.starCount,getActiveAspects:()=>[...te],ensureConductorFamiliar:Q,showFX:u,update:be}}const et=Math.PI/180,Ee=260;function So(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),a=e.createRadialGradient(32,32,0,32,32,32);return a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.24,"rgba(255,252,240,0.92)"),a.addColorStop(.6,"rgba(180,220,255,0.28)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,64,64),new tt(t)}function wo(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),a=e.createRadialGradient(128,128,12,128,128,118);a.addColorStop(0,"rgba(255,238,198,0.88)"),a.addColorStop(.32,"rgba(255,218,158,0.34)"),a.addColorStop(.68,"rgba(220,185,130,0.08)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,256,256),e.save(),e.translate(128,128),e.rotate(-.34),[[-96,1.8],[-64,2.3],[58,2.5],[104,2]].forEach(([o,u])=>{const d=e.createRadialGradient(o,0,0,o,0,u*3.4);d.addColorStop(0,"rgba(255,250,235,0.96)"),d.addColorStop(.45,"rgba(255,228,176,0.42)"),d.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=d,e.beginPath(),e.arc(o,0,u*3.4,0,Math.PI*2),e.fill()}),e.beginPath(),e.ellipse(0,0,34,31.5,0,0,Math.PI*2),e.clip();const l=e.createLinearGradient(0,-32,0,32);l.addColorStop(0,"#c8a882"),l.addColorStop(.18,"#f5e4c4"),l.addColorStop(.34,"#c77e4e"),l.addColorStop(.5,"#fff1d4"),l.addColorStop(.66,"#b86c42"),l.addColorStop(.82,"#ecd9b8"),l.addColorStop(1,"#a68c6e"),e.fillStyle=l,e.fillRect(-36,-34,72,68);const c=e.createRadialGradient(-7,-6,6,0,0,35);return c.addColorStop(0,"rgba(255,255,255,0.16)"),c.addColorStop(.75,"rgba(0,0,0,0.0)"),c.addColorStop(1,"rgba(18,12,8,0.52)"),e.fillStyle=c,e.fillRect(-36,-34,72,68),e.restore(),new tt(t)}function xo(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d"),a=e.createRadialGradient(128,128,10,128,128,114);a.addColorStop(0,"rgba(250,224,166,0.78)"),a.addColorStop(.34,"rgba(240,204,132,0.28)"),a.addColorStop(.7,"rgba(200,170,115,0.07)"),a.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=a,e.fillRect(0,0,256,256),e.save(),e.translate(128,128),e.rotate(-.42),e.strokeStyle="rgba(246,222,166,0.88)",e.lineWidth=10,e.beginPath(),e.ellipse(0,0,62,19,0,Math.PI,Math.PI*2),e.stroke(),e.strokeStyle="rgba(22,18,16,0.72)",e.lineWidth=2,e.beginPath(),e.ellipse(0,0,65,20,0,Math.PI,Math.PI*2),e.stroke(),e.strokeStyle="rgba(232,204,146,0.72)",e.lineWidth=4.5,e.beginPath(),e.ellipse(0,0,71,22,0,Math.PI,Math.PI*2),e.stroke(),e.save(),e.beginPath(),e.ellipse(0,0,26,23.5,0,0,Math.PI*2),e.clip();const l=e.createLinearGradient(0,-24,0,24);return l.addColorStop(0,"#c9ae7a"),l.addColorStop(.35,"#f6e1ad"),l.addColorStop(.6,"#dec28a"),l.addColorStop(1,"#a88f62"),e.fillStyle=l,e.fillRect(-28,-26,56,52),e.restore(),e.strokeStyle="rgba(255,234,182,0.95)",e.lineWidth=10,e.beginPath(),e.ellipse(0,0,62,19,0,0,Math.PI),e.stroke(),e.strokeStyle="rgba(22,18,16,0.76)",e.lineWidth=2,e.beginPath(),e.ellipse(0,0,65,20,0,0,Math.PI),e.stroke(),e.strokeStyle="rgba(238,212,158,0.80)",e.lineWidth=4.5,e.beginPath(),e.ellipse(0,0,71,22,0,0,Math.PI),e.stroke(),e.restore(),new tt(t)}function Mo(t){const e=document.createElement("canvas");e.width=e.height=64;const a=e.getContext("2d");return a.strokeStyle=t,a.lineWidth=3.2,a.beginPath(),a.moveTo(32,10),a.lineTo(54,32),a.lineTo(32,54),a.lineTo(10,32),a.closePath(),a.stroke(),a.fillStyle=t,a.beginPath(),a.arc(32,32,4.5,0,Math.PI*2),a.fill(),new tt(e)}function ft(t,e="#e6f2ff",a=24){const l=document.createElement("canvas");l.width=512,l.height=84;const c=l.getContext("2d");c.font="600 28px system-ui, -apple-system, Segoe UI, sans-serif",c.textAlign="center",c.textBaseline="middle",c.lineWidth=6,c.strokeStyle="rgba(4,7,14,0.92)",c.strokeText(t,256,42),c.fillStyle=e,c.fillText(t,256,42);const o=new rt(new it({map:new tt(l),transparent:!0,depthWrite:!1,opacity:.92}));return o.scale.set(a,a*(84/512),1),o}function Do(t,e,a=2451545){const l=Pa*et,c=Math.cos(l),o=Math.sin(l),u=new bt().set(1,0,0,0,-o,c,0,-c,-o),{colX:d,colY:f,colZ:p}=la(t,e),n=new bt().set(d[0],f[0],p[0],d[1],f[1],p[1],d[2],f[2],p[2]);let m=n;if(typeof a=="number"&&Math.abs(a-2451545)>36.5){const z=Ta(a),S=new bt().set(z[0][0],z[0][1],z[0][2],z[1][0],z[1][1],z[1][2],z[2][0],z[2][1],z[2][2]);m=new bt().multiplyMatrices(n,S)}const y=u.clone().transpose(),b=new bt().multiplyMatrices(m,y),K=new Rt().setFromMatrix3(b);return new wa().setFromRotationMatrix(K)}function zo(t=11.5){const a=new Ma().load(Ea.moon),l={uMap:{value:a},uHasMap:{value:a?1:0},uPhaseRad:{value:Math.PI},uDayFade:{value:1},uEclipseTotality:{value:0}},c=new lt({uniforms:l,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform sampler2D uMap;
      uniform float uHasMap;
      uniform float uPhaseRad;
      uniform float uDayFade;
      uniform float uEclipseTotality;
      varying vec2 vUv;
      void main() {
        #include <logdepthbuf_fragment>
        vec2 p = vUv * 2.0 - 1.0;
        float r2 = dot(p, p);
        if (r2 > 1.0) discard;
        float r = sqrt(r2);
        float z = sqrt(max(0.0, 1.0 - r2));
        vec3 N = normalize(vec3(p.x, p.y, z));

        // Sun direction in disk space: phase 0=New (Sun behind -Z), PI/2=First Quarter (+X right lit), PI=Full (+Z), 3PI/2=Last Quarter (-X left lit)
        vec3 sunDir = normalize(vec3(sin(uPhaseRad), 0.10 * sin(uPhaseRad), -cos(uPhaseRad)));
        float ndl = dot(N, sunDir);
        // Lommel-Seeliger lunar regolith shading (bright right up to the limb, crisp terminator!)
        float lit = smoothstep(-0.04, 0.08, ndl) * (0.42 + 0.58 * pow(max(0.0, ndl), 0.52));

        // Spherical equirectangular UV for near-side lunar maria
        float u = 0.5 + atan(N.x, N.z) / (2.0 * 3.14159265);
        float v = 0.5 + asin(clamp(N.y, -1.0, 1.0)) / 3.14159265;
        vec3 albedo = uHasMap > 0.5 ? texture2D(uMap, vec2(u, v)).rgb : vec3(0.84, 0.85, 0.88);
        albedo = mix(vec3(0.82, 0.84, 0.88), albedo * 1.18, 0.82);

        // Subtle cool blue-grey Earthshine on the unlit lunar crescent
        vec3 earthshine = albedo * vec3(0.09, 0.12, 0.18) * uDayFade;
        vec3 col = albedo * vec3(1.0, 0.98, 0.92) * lit + earthshine * (1.0 - lit * 0.85);
        float edgeAA = 1.0 - smoothstep(0.955, 1.0, r);
        float baseAlpha = edgeAA * (0.94 * max(lit, 0.28 * uDayFade));

        // During Total Solar Eclipse totality: velvety opaque jet-black lunar occulter disc
        // with ultra-subtle earthshine & a razor-thin rose-crimson chromosphere / prominence rim!
        if (uEclipseTotality > 0.01) {
          float ang = atan(p.y, p.x);
          float rimChrom = smoothstep(0.915, 0.972, r) * (1.0 - smoothstep(0.982, 1.0, r));
          float prom = pow(max(0.0, sin(ang * 3.0 + 1.1) * cos(ang * 2.0 - 0.4)), 4.0) * smoothstep(0.90, 0.97, r);
          vec3 eclDisk = albedo * vec3(0.016, 0.020, 0.032) + vec3(1.0, 0.32, 0.46) * (rimChrom * 0.65 + prom * 0.95) + vec3(0.96, 0.98, 1.0) * smoothstep(0.955, 0.985, r) * 0.45;
          col = mix(col, eclDisk, uEclipseTotality);
          baseAlpha = mix(baseAlpha, edgeAA, uEclipseTotality);
        }
        gl_FragColor = vec4(col, baseAlpha);
      }
    `,transparent:!0,depthWrite:!1}),o=new Je(new Vt(t,t),c);return o.renderOrder=3,{mesh:o,uniforms:l}}function Co(t=92){const e={uTotality:{value:0},uTime:{value:0}},a=new lt({uniforms:e,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTotality;
      uniform float uTime;
      varying vec2 vUv;
      void main() {
        #include <logdepthbuf_fragment>
        if (uTotality < 0.01) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        if (r > 1.0) discard;
        // Lunar disc radius inside this 92-unit billboard matches Moon size 12.2 -> r0 = 12.2 / 92 = 0.1326
        float r0 = 0.130;
        float dr = max(0.0, r - r0);
        float maskOut = smoothstep(r0 - 0.008, r0 + 0.008, r);
        float edgeFade = 1.0 - smoothstep(0.76, 1.0, r);
        float ang = atan(p.y, p.x);

        // Tilted solar magnetic equator (~-14 deg for classic May 1919 Eddington streamers)
        float eqAng = ang + 0.24;
        float eqCos = abs(cos(eqAng));
        float polSin = abs(sin(eqAng));

        // 1. Blazing pearlescent white inner K-corona tight around the blackened lunar limb
        float innerK = exp(-dr / 0.042) * 1.65;
        // 2. Asymmetric sweeping equatorial helmet streamers (iconic Eddington 1919 profile!)
        float streamerWing = pow(eqCos, 2.8) * (0.78 + 0.22 * sin(ang * 2.0 + 0.5));
        float fineRays = 0.72 + 0.28 * sin(ang * 13.0 + 0.6 + uTime * 0.08) * cos(ang * 7.0 - 0.3);
        float helmet = exp(-dr / (0.14 + 0.30 * streamerWing)) * (0.36 + 0.92 * streamerWing) * fineRays;
        // 3. Delicate polar magnetic brush plumes (N & S poles)
        float polarPlumes = pow(polSin, 4.5) * (0.55 + 0.45 * sin(ang * 24.0 + 0.4)) * exp(-dr / 0.16) * 0.48;
        // 4. Rose-crimson solar prominence & chromosphere halo hugging the lunar limb
        float chromGlow = exp(-dr / 0.016) * (0.55 + 0.45 * sin(ang * 3.0 + 1.1));
        // 5. Subtle Diamond-Ring glint at upper-left limb
        vec2 beadPos = vec2(-cos(0.65) * r0, sin(0.65) * r0);
        float dBead = length(p - beadPos);
        float diamondGlint = exp(-dBead / 0.026) * 0.62;

        vec3 col = vec3(0.98, 0.99, 1.00) * (innerK + diamondGlint)
                 + vec3(0.76, 0.87, 1.00) * (helmet + polarPlumes)
                 + vec3(1.00, 0.34, 0.48) * chromGlow * 0.68;
        float a = clamp((innerK * 0.75 + helmet * 0.72 + polarPlumes + diamondGlint * 0.65), 0.0, 1.0) * maskOut * edgeFade * uTotality;
        gl_FragColor = vec4(col * uTotality, a);
      }
    `,transparent:!0,depthWrite:!1,blending:Le}),l=new Je(new Vt(t,t),a);return l.renderOrder=5,l.visible=!1,{mesh:l,uniforms:e}}function ko(){const t=Ee*.985,e=new he,a=new Ge({color:6464767,transparent:!0,opacity:.22,depthWrite:!1}),l=new Ge({color:8570111,transparent:!0,opacity:.44,depthWrite:!1});for(const n of[-60,-30,0,30,60]){const m=[];for(let y=0;y<=120;y++){const b=dt(y/120*360,n);m.push(new ae(b.x*t,b.y*t,b.z*t))}e.add(new Xe(new xe().setFromPoints(m),n===0?l:a))}for(let n=0;n<360;n+=30){const m=[];for(let y=-12;y<=12;y++){const b=dt(n,y*7.5);m.push(new ae(b.x*t,b.y*t,b.z*t))}e.add(new Xe(new xe().setFromPoints(m),a))}const c=ft("✦ NCP (Polaris)","#9ad2ff",18);c.position.set(0,0,t*.98);const o=ft("✦ SCP","#9ad2ff",15);o.position.set(0,0,-t*.98),e.add(c,o),e.visible=!1;const u=new he,d=[];for(let n=0;n<=144;n++){const m=_a(n/144*360,0),y=dt(m.raDeg,m.decDeg);d.push(new ae(y.x*t,y.y*t,y.z*t))}u.add(new Xe(new xe().setFromPoints(d),new Ge({color:16762968,transparent:!0,opacity:.44,depthWrite:!1}))),u.visible=!0;const f=[];for(let n=0;n<=90;n++){const m=n/90*180,y=m<=90?m:180-m,b=m<=90?0:180,K=st(y,b,t);f.push(new ae(K.x,K.y,K.z))}const p=new Xe(new xe().setFromPoints(f),new Ge({color:5433032,transparent:!0,opacity:.34,depthWrite:!1}));return p.visible=!1,{eqGrid:e,eclipticGrp:u,meridianLine:p}}function To(){const t={uSunDir:{value:new ae(0,-.5,.86)},uBortle:{value:1},uEclipse:{value:0}},e=new lt({uniforms:t,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      #include <common>
      #include <logdepthbuf_fragment>
      uniform vec3 uSunDir;
      uniform float uBortle;
      uniform float uEclipse;
      varying vec3 vDir;

      void main() {
        #include <logdepthbuf_fragment>
        vec3 d = normalize(vDir);
        float alt = d.y; // sin(altitude), 0 at horizon, 1 at zenith
        if (alt < -0.02) discard;

        float sunAlt = uSunDir.y;
        float horiz = pow(1.0 - clamp(alt, 0.0, 1.0), 3.2);
        vec3 sunN = normalize(uSunDir);
        float sunCos = max(0.0, dot(d, sunN));

        // 1. Daylight factor (sunAlt > -2 deg -> full crisp azure Rayleigh dome; darkened during Total Solar Eclipse!)
        float dayRaw = smoothstep(-0.04, 0.16, sunAlt);
        float dayF = dayRaw * (1.0 - uEclipse * 0.96);
        vec3 dayZenith = vec3(0.09, 0.28, 0.68);
        vec3 dayHoriz  = vec3(0.46, 0.68, 0.92);
        vec3 dayCol = mix(dayZenith, dayHoriz, horiz) + vec3(1.0, 0.94, 0.80) * pow(sunCos, 24.0) * 0.55;

        // 2. Civil & Nautical Twilight glow (sunAlt in [-18 deg .. +6 deg])
        float twiF = smoothstep(-0.31, -0.02, sunAlt) * (1.0 - smoothstep(0.04, 0.22, sunAlt));
        float antiSun = clamp(dot(normalize(vec2(d.x, d.z) + 1e-5), normalize(vec2(uSunDir.x, uSunDir.z) + 1e-5)), -1.0, 1.0);
        float sunsetArc = smoothstep(-0.25, 1.0, antiSun) * pow(1.0 - clamp(alt, 0.0, 1.0), 3.4);
        vec3 twiZenith = vec3(0.03, 0.07, 0.22);
        vec3 twiAmber  = vec3(1.0, 0.44, 0.14);
        vec3 twiRose   = vec3(0.72, 0.24, 0.34);
        vec3 twiCol = mix(twiZenith, vec3(0.22, 0.18, 0.34), horiz)
          + mix(twiRose, twiAmber, smoothstep(0.2, 0.95, antiSun)) * sunsetArc * 1.15;

        // 2b. Physical Total Solar Eclipse Totality: 360° amber horizon sunset + pearlescent coronal streamers!
        vec3 eclCol = vec3(0.0);
        float eclAlpha = 0.0;
        if (uEclipse > 0.01) {
          float ang = acos(clamp(dot(d, sunN), -1.0, 1.0));
          // Equatorial coronal streamer modulation around the blackened solar limb
          vec3 refUp = abs(sunN.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
          vec3 sRight = normalize(cross(refUp, sunN));
          vec3 sUp = normalize(cross(sunN, sRight));
          vec3 rel = d - sunN * dot(d, sunN);
          float phiE = atan(dot(rel, sUp), dot(rel, sRight));
          float streamers = 0.72 + 0.38 * pow(abs(cos(phiE)), 2.2) + 0.18 * sin(phiE * 5.0 + 0.7);
          float innerRing = exp(-pow(max(0.0, ang - 0.011) / 0.014, 1.65)) * smoothstep(0.005, 0.011, ang);
          float outerCorona = exp(-max(0.0, ang - 0.011) / (0.068 * streamers)) * smoothstep(0.006, 0.013, ang) * 0.62;
          vec3 coronaRgb = vec3(0.96, 0.97, 1.00) * innerRing * 1.65 + vec3(0.78, 0.88, 1.00) * outerCorona;
          vec3 totSky = mix(vec3(0.018, 0.026, 0.065), vec3(0.55, 0.26, 0.12), horiz * 0.92);
          eclCol = (totSky + coronaRgb) * uEclipse;
          eclAlpha = clamp((0.52 + 0.36 * horiz + (innerRing + outerCorona) * 0.85) * uEclipse, 0.0, 0.96);
        }

        // 3. Bortle 1–9 Urban Skyglow (warm sodium/LED horizon dome washing out faint Milky Way)
        float bNorm = clamp((uBortle - 1.0) / 8.0, 0.0, 1.0);
        vec3 cityGlow = mix(vec3(0.07, 0.08, 0.15), vec3(0.58, 0.32, 0.14), horiz) * (bNorm * bNorm * 0.92);
        float airglow = 0.028 * horiz * (1.0 - dayF);

        vec3 col = dayCol * dayF + twiCol * twiF + eclCol + (cityGlow + vec3(0.04, 0.08, 0.14) * airglow) * (1.0 - dayF * 0.8) * (1.0 - uEclipse * 0.7);
        float alpha = clamp(dayF * 0.94 + twiF * 0.78 + eclAlpha + bNorm * bNorm * (0.34 + 0.48 * horiz) + airglow, 0.0, 0.96);
        // Smooth horizon feather
        alpha *= smoothstep(-0.02, 0.015, alt);
        gl_FragColor = vec4(col, alpha);
      }
    `,side:ia,transparent:!0,depthWrite:!1}),a=new Je(new Et(Ee*1.45,48,32),e);return a.renderOrder=-2,a.frustumCulled=!1,{mesh:a,uniforms:t}}function Ao(t="volcanic_observatory"){const e=new he,a=Ee*.96,l=io(a,t);e.add(l.mesh);const c=so(a);e.add(c.mesh);const o=new he,u=[];for(let p=0;p<=144;p++){const n=p/144*Math.PI*2;u.push(new ae(Math.sin(n)*a*.985,.4,-Math.cos(n)*a*.985))}o.add(new Xe(new xe().setFromPoints(u),new Ge({color:14266975,transparent:!0,opacity:.62,depthWrite:!1})));const d=[];for(let p=0;p<360;p+=15){const n=p*et,y=p%45===0?5.5:2.6;d.push(new ae(Math.sin(n)*a*.98,.5,-Math.cos(n)*a*.98),new ae(Math.sin(n)*a*.98,.5+y,-Math.cos(n)*a*.98))}return o.add(new Mt(new xe().setFromPoints(d),new Ge({color:15123572,transparent:!0,opacity:.68,depthWrite:!1}))),[[0,"N","#ff7c6e"],[45,"NE","#e8d094"],[90,"E","#ffd670"],[135,"SE","#e8d094"],[180,"S","#7ef2ff"],[225,"SW","#e8d094"],[270,"W","#ffd670"],[315,"NW","#e8d094"]].forEach(([p,n,m])=>{const y=p*et,b=ft(n,m,p%90===0?22:15);b.position.set(Math.sin(y)*a*.96,8.8,-Math.cos(y)*a*.96),b.renderOrder=4,o.add(b)}),{groundGroup:e,compassGroup:o,biomeWrap:l,m2Floor:c}}function Po(){const t=new he,e=Ee*.99,a=new Ge({color:5163238,transparent:!0,opacity:.22,depthWrite:!1});for(const c of[15,30,45,60,75]){const o=[];for(let u=0;u<=120;u++){const d=st(c,u/120*360,e);o.push(new ae(d.x,d.y,d.z))}t.add(new Xe(new xe().setFromPoints(o),a))}for(let c=0;c<360;c+=30){const o=[];for(let u=0;u<=30;u++){const d=st(u/30*90,c,e);o.push(new ae(d.x,d.y,d.z))}t.add(new Xe(new xe().setFromPoints(o),a))}const l=ft("✦ ZENITH (90°)","#7eeeff",20);return l.position.set(0,e*.98,0),t.add(l),t}function Uo({skyGroup:t,milkyWay:e,constLines:a,constNames:l,calculateAllPositions:c,starCatalog:o=null,services:u=null}={}){const d=new he;d.name="nightSkyDomeRoot";const f=So(),p=To();let n={...Ca[0]},m=Gt(n),y="auto";const{groundGroup:b,compassGroup:K,biomeWrap:z,m2Floor:S}=Ao(m.id),x=Po(),{eqGrid:E,eclipticGrp:C,meridianLine:Q}=ko(),W=oo({radius:Ee*.91,onStateChange:()=>{u?.call?.("syncStoryCaption")}}),M=bo({domeRadius:Ee,floorY:-Ee*.96*.14,skyGroup:t,starCatalog:o});x.visible=!0,d.add(p.mesh,b,K,x,E,C,Q,W.group,M.group);let J=n.bortle,L=!0,R=0,te=null,ue="",H=null,P="m2",ke=0,we=!0,ee=!1,be=!0,I=!1,_=!0,F=!0,G=24610245e-1,se=-30,X=null;const Me=[{key:"sun",name:"The Sun",targetSys:"solar",color:16773280,size:17,info:"Our G2V main-sequence star — drives twilight, daylight & sky brightness across your horizon."},{key:"moon",name:"The Moon",targetSys:"orbital&planet=earth",color:15133944,size:12.2,info:"Earth’s natural satellite with real topocentric phase — press Fly There to open Earth’s Moon’s-Eye Satellite Theater!"},{key:"mercury",name:"Mercury",targetSys:"solar",color:13156532,size:4,info:"Swift innermost planet visible near dusk or dawn twilight."},{key:"venus",name:"Venus",targetSys:"solar",color:16773832,size:5.8,info:"Dazzling Morning/Evening Star (−4.4 mag) shrouded in reflective sulfuric clouds."},{key:"mars",name:"Mars",targetSys:"orbital&planet=mars",color:16743508,size:5,info:"The Red Planet — press Fly There to open Mars’s Phobos, Deimos & MRO Orbital Theater!"},{key:"jupiter",name:"Jupiter",targetSys:"orbital&planet=jupiter",color:16768678,size:5.6,info:"King of Planets — press Fly There to open Jupiter’s Galilean 1:2:4 & Juno Theater!"},{key:"saturn",name:"Saturn",targetSys:"orbital&planet=saturn",color:15782544,size:5.2,info:"Ringed gas giant — press Fly There to open Saturn’s Cassini Ring & Titan Theater!"},{key:"uranus",name:"Uranus",targetSys:"orbital&planet=uranus",color:8318709,size:3.8,info:"97.77° sideways ice giant — press Fly There to open Uranus’s Orbital Theater!"},{key:"neptune",name:"Neptune",targetSys:"orbital&planet=neptune",color:6067967,size:3.8,info:"Deep azure outermost planet — press Fly There to open Neptune & Retrograde Triton!"}],Y=[],fe=[];let me=null,ge=null,Pe=null,ct=0;const Be=wo(),at=xo();Me.forEach(i=>{const r=new he;let h;i.key==="moon"?(me=zo(i.size),h=me.mesh,ge=new rt(new it({map:f,color:14214399,transparent:!0,opacity:.24,depthWrite:!1,blending:Le})),ge.scale.set(i.size*1.9,i.size*1.9,1),r.add(ge)):i.key==="jupiter"||i.key==="saturn"?(h=new rt(new it({map:i.key==="saturn"?at:Be,color:16777215,transparent:!0,depthWrite:!1,blending:sa})),h.scale.set(i.size*1.45,i.size*1.45,1),h.renderOrder=4):(h=new rt(new it({map:f,color:i.color,transparent:!0,depthWrite:!1,blending:Le})),h.scale.set(i.size,i.size,1),i.key==="sun"&&(Pe=Co(92),r.add(Pe.mesh)));const s="#"+i.color.toString(16).padStart(6,"0"),g=ft(i.name,s,19);g.position.set(0,i.size*.72+4.5,0);const v=new Je(new Et(9.5,8,8),new wt({visible:!1}));v.userData.skyPickKind="solar",v.userData.skyPickId=i.key,r.add(h,g,v),d.add(r),fe.push(v),Y.push({spec:i,group:r,sprite:h,label:g,baseLabelScaleX:19,altDeg:0,azDeg:0,raDeg:0,decDeg:0,mag:null,phaseFraction:1,phaseDeg:180,phaseName:""})});const ut=new he;d.add(ut);const De=new Map;function $e(i){if(De.has(i.id))return De.get(i.id);const r=new he,h="#"+(i.color||8319743).toString(16).padStart(6,"0"),s=new rt(new it({map:f,color:i.color||8319743,transparent:!0,depthWrite:!1,blending:Le}));s.scale.set(9.5,9.5,1);const g=ft(`${i.shortName||i.name} (LIVE)`,h,19);g.position.set(0,8.2,0);const v=new Je(new Et(9,8,8),new wt({visible:!1}));v.userData.skyPickKind="sat",v.userData.skyPickId=i.id,r.add(s,g,v);const O=new Xe(new xe,new Ge({color:i.color||8319743,transparent:!0,opacity:.65,depthWrite:!1}));ut.add(r,O),fe.push(v);const oe={spec:i,group:r,sprite:s,label:g,arcLine:O,altDeg:-90,azDeg:0,rangeKm:0,sunlit:!1,altKm:0,velKmS:0};return De.set(i.id,oe),oe}const D=new he;d.add(D);const w=[],N=new Map;ka.forEach(i=>{const r="#"+i.color.toString(16).padStart(6,"0");N.has(r)||N.set(r,Mo(r));const h=new he,s=new rt(new it({map:N.get(r),transparent:!0,depthWrite:!1,opacity:.88}));s.scale.set(8.2,8.2,1);const g=ft(i.name,r,18);g.position.set(0,7.6,0);const v=new Je(new Et(8.8,8,8),new wt({visible:!1}));v.userData.skyPickKind="deep",v.userData.skyPickId=i.id,h.add(s,g,v),D.add(h),fe.push(v),w.push({spec:i,group:h,sprite:s,label:g,altDeg:0,azDeg:0})});let k=null,A=null,Z=null,q=null;function le(i){if(k)return;k=new he,k.visible=ee;const r=i.systems||[],h=new Float32Array(r.length*3),s=new Float32Array(r.length*3),g=new Float32Array(r.length),v=Ee*.95;for(let ne=0;ne<r.length;ne++){const de=r[ne],ot=dt(de.ra||0,de.dec||0);h[ne*3]=ot.x*v,h[ne*3+1]=ot.y*v,h[ne*3+2]=ot.z*v;const Ce=Xa(de.teff);s[ne*3]=Math.min(1,Ce[0]*.65+.35),s[ne*3+1]=Math.min(1,Ce[1]*.85+.25),s[ne*3+2]=Math.min(1,Ce[2]*.85+.25),g[ne]=de.planetCount>=3?5.6:3.8}const O=new xe;O.setAttribute("position",new Ne(h,3)),O.setAttribute("color",new Ne(s,3)),O.setAttribute("aSize",new Ne(g,1));const oe=new lt({uniforms:{uOpacity:{value:.86},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        attribute float aSize;
        varying vec3 vColor;
        uniform float uDpr;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * uDpr, 2.5, 9.0);
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }
      `,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying vec3 vColor;
        uniform float uOpacity;
        void main() {
          #include <logdepthbuf_fragment>
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          float g = exp(-d * d * 5.0);
          gl_FragColor = vec4(vColor, g * uOpacity);
        }
      `,transparent:!0,depthWrite:!1,vertexColors:!0,blending:Le});q=new ra(O,oe),q.frustumCulled=!1,k.add(q),A=h,Z=r,d.add(k),Se(G)}const U=new Je(new xa(5.5,6.8,36),new wt({color:16768875,transparent:!0,opacity:.94,side:Ut,depthWrite:!1}));U.visible=!1,d.add(U);function He(i){return ee=!!i,k?k.visible=ee:ee&&Ka().then(r=>le(r)).catch(()=>{}),ee}const Re=new Rt;function Se(i){G=i;const r=St(i,n.lon),h=Do(n.lat,r,i);t&&t.quaternion.copy(h);const{colX:s,colY:g,colZ:v}=la(n.lat,r);Re.set(s[0],g[0],v[0],0,s[1],g[1],v[1],0,s[2],g[2],v[2],0,0,0,0,1),E.quaternion.setFromRotationMatrix(Re),C.quaternion.setFromRotationMatrix(Re),W.group.quaternion.setFromRotationMatrix(Re),k&&k.quaternion.setFromRotationMatrix(Re);let O=-30,oe=new ae(0,-.5,.86),ne=null;for(let re=0;re<Y.length;re++){const T=Y[re],_e=Aa(T.spec.key,i,n.lat,n.lon);if(!_e){T.group.visible=!1;continue}const{altDeg:Ae,azDeg:Ke,raDeg:Ct,decDeg:Ot,mag:ht,phaseFraction:Ue,phaseDeg:je,phaseName:kt}=_e,Ie=st(Ae,Ke,Ee*.92);T.group.position.set(Ie.x,Ie.y,Ie.z),T.altDeg=Ae,T.azDeg=Ke,T.raDeg=Ct,T.decDeg=Ot,T.mag=ht,T.phaseFraction=Ue,T.phaseDeg=je,T.phaseName=kt,T.group.visible=!L||Ae>-2.5,T.spec.key==="sun"&&(O=Ae,oe.set(Ie.x,Ie.y,Ie.z).normalize()),T.spec.key==="moon"&&(ne=new ae(Ie.x,Ie.y,Ie.z).normalize(),me&&(me.uniforms.uPhaseRad.value=je*et))}let de=0;if(O>-2&&ne){const re=Math.acos(Math.max(-1,Math.min(1,oe.dot(ne))))*(180/Math.PI);if(re<1.35){const T=Math.max(0,Math.min(1,(1.35-re)/1.05));de=T*T*(3-2*T)}}se=O,ct=de,p.uniforms.uSunDir.value.copy(oe),p.uniforms.uBortle.value=J,p.uniforms.uEclipse.value=de;const ot=Math.max(1-Math.max(0,Math.min(1,(O+14)/16)),de*.76),Ce=Math.max(1-Math.max(0,Math.min(1,(O+6)/9)),de*.92),pt=Math.max(.05,1-(J-1)/8*.9),We=ea(J);me&&(me.mesh.renderOrder=de>.15?6:3,me.uniforms.uEclipseTotality.value=de,me.uniforms.uDayFade.value=de>.15?Math.max(.04,(1-de)*.4):.25+.75*Ce),ge?.material&&(ge.material.opacity=.24*Math.max(0,1-de*1.4)),Pe&&(Pe.mesh.visible=de>.02,Pe.uniforms.uTotality.value=de);for(let re=0;re<Y.length;re++){const T=Y[re];if(T.sprite?.material){if(T.spec.key==="sun")T.sprite.material.opacity=Math.max(0,1-de*1),T.sprite.renderOrder=2;else if(T.spec.key!=="moon"){const _e=T.spec.key==="venus"?Math.max(.08,Ce):Ce;T.sprite.material.opacity=.96*_e,T.label?.material&&(T.label.material.opacity=.92*_e)}}}if(e&&e.material&&e.material.uniforms&&e.material.uniforms.uOpacity&&(e.material.uniforms.uOpacity.value=.88*ot*pt),t)for(let re=0;re<t.children.length;re++){const T=t.children[re];if(T&&T.isPoints&&T.material&&typeof T.userData.starMagMax=="number"){const _e=T.userData.starMagMax,Ae=_e===1/0?5.35:_e-.75,Ke=Math.max(0,Math.min(1,(We-Ae+.45)/1.45));T.material.opacity=.95*Ce*Ke}}a&&a.material&&(a.material.opacity=.3*(.15+.85*Ce)),q&&q.material&&q.material.uniforms&&q.material.uniforms.uOpacity&&(q.material.uniforms.uOpacity.value=.86*Ce),D.visible=we&&Ce>.12;for(let re=0;re<w.length;re++){const T=w[re],_e=Nt(T.spec.ra,T.spec.dec,i),Ae=At(_e.raDeg,_e.decDeg,n.lat,r,!0);T.altDeg=Ae.altDeg,T.azDeg=Ae.azDeg;const Ke=st(Ae.altDeg,Ae.azDeg,Ee*.93);T.group.position.set(Ke.x,Ke.y,Ke.z),T.group.visible=!L||Ae.altDeg>1.5}return{lstDeg:r,sunAltDeg:O,darkFactor:ot,nelm:We}}function ze(i,r){if(!r)return null;const h=n.tzOffset??Math.round((n.lon||0)/15);if(i==="solar"){const s=r.spec,g=nt.wm_icosa,v="#"+s.color.toString(16).padStart(6,"0"),O=Lt(s.key,G,n.lat,n.lon,h),oe=s.key==="moon"?` · ${r.phaseName} (${Math.round((r.phaseFraction||0)*100)}% lit)`:typeof r.mag=="number"?` · Mag ${r.mag>=0?"+":""}${r.mag.toFixed(1)}`:"";return{id:s.targetSys,isNightSkyTarget:!0,name:s.name,altDeg:r.altDeg,azDeg:r.azDeg,raDeg:r.raDeg,decDeg:r.decDeg,arm:`${n.name} · Solar System (±1′ VSOP87)`,telemetry:`ALT ${r.altDeg>=0?"+":""}${r.altDeg.toFixed(1)}° · AZ ${r.azDeg.toFixed(1)}° (${Pt(r.azDeg)})${oe} · Rise ${O.riseStr} · Transit ${O.transitStr} · Set ${O.setStr}`,summary:s.info,style:{label:"Solar System",color:s.color,hex:v,operator:g},group:{position:r.group.position.clone()}}}if(i==="deep"){const s=r.spec,g=nt[ua[s.id]||"solis"]||nt.solis,v="#"+s.color.toString(16).padStart(6,"0"),O=Lt({ra:s.ra,dec:s.dec},G,n.lat,n.lon,h);return{id:s.id,isNightSkyTarget:!0,name:s.name,arm:`${n.name} · Flyable 3D Destination`,telemetry:`ALT ${r.altDeg>=0?"+":""}${r.altDeg.toFixed(1)}° · AZ ${r.azDeg.toFixed(1)}° (${Pt(r.azDeg)}) · ${Fa(s.ra,s.dec)} · Rise ${O.riseStr} · Transit ${O.transitStr} · Set ${O.setStr}`,summary:`${s.info} Click Fly There → to leave Earth and enter its full 3D simulation!`,style:{label:s.cat,color:s.color,hex:v,operator:g},group:{position:r.group.position.clone()}}}if(i==="sat"){const s=r.spec,g=nt.wm_icosa,v="#"+(s.color||8319743).toString(16).padStart(6,"0");return{id:"orbital&planet=earth",isNightSkyTarget:!0,name:`${s.name} (LIVE SGP4 Pass)`,arm:`${n.name} · Live Overhead Satellite`,telemetry:`ALT +${r.altDeg.toFixed(1)}° · AZ ${r.azDeg.toFixed(1)}° (${Pt(r.azDeg)}) · RANGE ${Math.round(r.rangeKm).toLocaleString()} km · HGT ${Math.round(r.altKm)} km · ${r.sunlit?"SUNLIT VISIBLE":"IN EARTH SHADOW"}`,summary:`Real-time NORAD SGP4 overhead pass computed from live CelesTrak orbital elements! Press Fly There → to inspect ${s.shortName||s.name} in Earth's 3D Satellite Theater.`,style:{label:"Live Satellite",color:s.color||8319743,hex:v,operator:g},group:{position:r.group.position.clone()}}}if(i==="nasa"){const s=r.sys,g=Ua(s.teff),v=nt[Va(s.teff)]||nt.solis,O=Ja(s.teff,s.spec),oe=Lt({ra:s.ra||0,dec:s.dec||0},G,n.lat,n.lon,h);return{id:s.curatedId||`nasa:${s.slug}`,isNightSkyTarget:!0,name:`${s.host} (${s.planetCount} Exoplanet${s.planetCount>1?"s":""})`,arm:`${n.name} · NASA Archive Host Star`,telemetry:`ALT +${r.altDeg.toFixed(1)}° · AZ ${r.azDeg.toFixed(1)}° (${Pt(r.azDeg)}) · ${O} · ${s.distLy?Math.round(s.distLy)+" ly":"Milky Way"} · Transit ${oe.transitStr}`,summary:`Confirmed exoplanet host (${s.planets.map(ne=>ne.letter).join(", ")}) discovered via ${s.primaryMethod||"Archive"} (${s.primaryFacility||"NASA"}). Click Fly There → to visit this star in 3D!`,style:{label:"NASA Exoplanet Host",color:parseInt(g.slice(1),16),hex:g,operator:v},group:{position:r.worldPos}}}return null}function ve(i){if(!i)return X=null,U.visible=!1,null;const r=Y.find(s=>s.spec.key===i);if(r)return X={kind:"solar",ref:r},U.visible=!0,U.position.copy(r.group.position),ze("solar",r);const h=w.find(s=>s.spec.id===i);if(h)return X={kind:"deep",ref:h},U.visible=!0,U.position.copy(h.group.position),ze("deep",h);if(De.has(i)){const s=De.get(i);return X={kind:"sat",ref:s},U.visible=!0,U.position.copy(s.group.position),ze("sat",s)}return null}function Oe(i,r=10){const h=String(i||"").trim().toLowerCase(),s=[];for(const g of Y){const v=g.spec.name.toLowerCase();(!h||v.includes(h)||g.spec.key.includes(h))&&s.push({id:g.spec.key,name:g.spec.name,cat:"Solar System",altDeg:g.altDeg,azDeg:g.azDeg,score:v.startsWith(h)?100:60})}for(const g of w){const v=g.spec.name.toLowerCase();(!h||v.includes(h)||g.spec.id.includes(h)||g.spec.cat.includes(h))&&s.push({id:g.spec.id,name:g.spec.name,cat:g.spec.cat,altDeg:g.altDeg,azDeg:g.azDeg,score:v.startsWith(h)?90:50})}return De.forEach(g=>{const v=g.spec.name.toLowerCase();(!h||v.includes(h)||g.spec.id.includes(h))&&s.push({id:g.spec.id,name:`${g.spec.name} (LIVE)`,cat:"Satellite",altDeg:g.altDeg,azDeg:g.azDeg,score:v.startsWith(h)?95:55})}),s.sort((g,v)=>(v.altDeg>0?1:0)-(g.altDeg>0?1:0)||v.score-g.score||g.name.localeCompare(v.name)),s.slice(0,r)}const Te=new Rt,Fe=new Da,B=new ae;function ce(i){const r=fe.filter(s=>s.parent&&s.parent.visible&&s.parent.parent&&s.parent.parent.visible),h=i.intersectObjects(r,!1);if(h.length){const{skyPickId:s}=h[0].object.userData;return ve(s)}if(ee&&k&&A&&Z){k.updateMatrixWorld(!0),Te.copy(k.matrixWorld).invert(),Fe.copy(i.ray).applyMatrix4(Te);let s=-1,g=28;for(let v=0;v<Z.length;v++){B.set(A[v*3],A[v*3+1],A[v*3+2]);const O=Fe.distanceSqToPoint(B);if(O<g){const oe=B.clone().applyMatrix4(k.matrixWorld);(!L||oe.y>4)&&(g=O,s=v)}}if(s>=0){const v=Z[s],O=St(G,n.lon),oe=At(v.ra||0,v.dec||0,n.lat,O,!0),ne=st(oe.altDeg,oe.azDeg,Ee*.94),de=new ae(ne.x,ne.y,ne.z);return X={kind:"nasa",ref:{sys:v,altDeg:oe.altDeg,azDeg:oe.azDeg,worldPos:de}},U.visible=!0,U.position.copy(de),ze("nasa",X.ref)}}return X=null,U.visible=!1,null}function $(i,r={}){const h=r.jd||G,s=r.showLabels!==!1,g=Se(h),v=Math.max(2,Math.min(85,Number(r.camera?.fov)||62)),O=Math.max(.08,Math.min(1,v/56));if(e?.material?.uniforms?.uOpacity&&v<18){const j=Math.max(0,Math.min(1,(v-6)/12));e.material.uniforms.uOpacity.value*=j}const oe=Y.find(j=>j.spec.key==="jupiter"),ne=Y.find(j=>j.spec.key==="saturn"),ot=(oe&&ne?Math.hypot(oe.altDeg-ne.altDeg,(oe.azDeg-ne.azDeg)*Math.cos(oe.altDeg*et)):99)<1.2;for(let j=0;j<Y.length;j++){const V=Y[j],ye=V.spec.key,pe=ye==="moon"&&ct>.45;if(V.label.visible=s&&!pe,ye==="jupiter"||ye==="saturn"){const ie=v<24?ye==="saturn"?2.55:2.3:1.45,Ve=V.spec.size*ie*Math.max(.11,Math.min(1,v/48));V.sprite.scale.set(Ve,Ve,1);const gt=V.baseLabelScaleX*Math.max(.15,O);V.label.scale.set(gt,gt*(84/512),1);const yt=Ve*.58+1.8*Math.max(.14,O);ot?V.label.position.set(0,ye==="jupiter"?yt*1.15:-yt*1.15,0):V.label.position.set(0,yt,0)}else if(ye!=="sun"&&ye!=="moon"){const ie=V.spec.size*Math.max(.18,O);V.sprite.scale.set(ie,ie,1);const Ve=V.baseLabelScaleX*Math.max(.14,O);V.label.scale.set(Ve,Ve*(84/512),1),V.label.position.set(0,ie*.72+4.5*Math.max(.14,O),0)}else if(ye==="sun"){const ie=V.baseLabelScaleX*Math.max(.45,O);V.label.scale.set(ie,ie*(84/512),1),V.label.position.set(0,ct>.45?24:V.spec.size*.72+4.5,0)}}for(let j=0;j<w.length;j++)w[j].label.visible=s&&v>14;if(me&&r.camera&&me.mesh.lookAt(r.camera.position),Pe&&Pe.mesh.visible&&(Pe.uniforms.uTime.value=ke,r.camera&&Pe.mesh.lookAt(r.camera.position)),ut.visible=F,F&&typeof r.skySatResolver=="function"){const j=r.skySatResolver(n.lat,n.lon,h)||[],V=new Set;for(let ye=0;ye<j.length;ye++){const pe=j[ye],ie=$e(pe);V.add(pe.id),ie.altDeg=pe.altDeg,ie.azDeg=pe.azDeg,ie.rangeKm=pe.rangeKm,ie.sunlit=pe.sunlit,ie.altKm=pe.altKm,ie.velKmS=pe.velKmS;const Ve=pe.altDeg>1;if(ie.group.visible=Ve,ie.label.visible=Ve&&s,Ve){const gt=st(pe.altDeg,pe.azDeg,Ee*.9);if(ie.group.position.set(gt.x,gt.y,gt.z),ie.sprite.material.opacity=pe.sunlit?.98:.45,Array.isArray(pe.arcPoints)&&pe.arcPoints.length>2){const yt=pe.arcPoints.map(Jt=>{const It=st(Jt.altDeg,Jt.azDeg,Ee*.905);return new ae(It.x,It.y,It.z)});ie.arcLine.geometry.dispose(),ie.arcLine.geometry=new xe().setFromPoints(yt),ie.arcLine.visible=!0}else ie.arcLine.visible=!1}else ie.arcLine.visible=!1}De.forEach((ye,pe)=>{V.has(pe)||(ye.group.visible=!1,ye.arcLine.visible=!1)})}W.update(i);const Ce=typeof document<"u"&&document.body.classList.contains("night-vision")?1:0,pt=u?.getMusicFeed?.(),We=pt&&pt.active&&pt.visualizerOn?pt:null,re=Math.max(0,Math.min(1.4,Math.max(Number(r.audioEnergy)||0,We&&Number(We.amp)||0))),T=Math.max(0,Math.min(1.4,Math.max(Number(r.bassEnergy)||re,We&&Number(We.bass)||0))),_e=Math.max(0,Math.min(1.4,Math.max(Number(r.midEnergy)||re,We&&Number(We.mid)||0))),Ae=Math.max(0,Math.min(1.4,Math.max(Number(r.trebleEnergy)||re,We&&Number(We.treble)||0))),Ke=L?Math.max(0,1-R*1.35):0,Ct=`${Math.floor(G*4)}:${te?.id||""}`;(Ct!==ue||!H)&&(ue=Ct,H=ta(G));const Ot=St(G,n.lon),ht=(j,V)=>{const ye=Nt(j,V,G);return At(ye.raDeg,ye.decDeg,n.lat,Ot,!0)},Ue={activeShower:H.primaryShower,radiantAltAz:null,cometAltAz:null,cometArchetype:null,supernovaAltAz:null,supernovaColor:null};H.primaryShower&&(Ue.radiantAltAz=ht(H.primaryShower.raDeg,H.primaryShower.decDeg));const je=te||H.nearbyEvent;if(je){const j=Na(je,G);if(je.cometId&&j){const V=ht(j.raDeg,j.decDeg);Ue.cometAltAz=te&&V.altDeg<14?{altDeg:22,azDeg:V.azDeg}:V,Ue.cometArchetype=je.cometArchetype||"great"}if(je.supernova&&j){const V=ht(j.raDeg,j.decDeg);Ue.supernovaAltAz=te&&V.altDeg<12?{altDeg:24,azDeg:V.azDeg}:V,Ue.supernovaColor=je.supernova.colorHex||"#fff4d4"}}else if(H.primaryComet){Ue.cometAltAz=ht(H.primaryComet.raDeg,H.primaryComet.decDeg);const j=H.primaryComet.comet?.id;Ue.cometArchetype=j==="ztf2022"||j==="tsuchinshan"?"emerald":H.primaryComet.comet?.sungrazer||H.primaryComet.comet?.striatedFan?"sungrazer":"great"}M.update(i,{solarNodes:Y,deepNodes:w,audio:re,bass:T,mid:_e,treble:Ae,redMode:Ce>.5,clipHorizon:Ke,juliaC:r.juliaC||null,m2Floor:r.m2Floor||null,camera:r.camera||null,skyCalendarAnchor:Ue}),ke+=Math.min(.05,i||.016);const kt=Math.max(0,Math.min(1,(se+14)/24)),Ie=ca();return S.uniforms.uTime.value=ke,S.uniforms.uAudioEnergy.value=re,S.uniforms.uDayFade.value=kt,S.uniforms.uRedMode.value=Ce,S.uniforms.uBezelColor&&S.uniforms.uBezelColor.value.set(Ie.palette.bezel.hex),S.uniforms.uHeartColor&&S.uniforms.uHeartColor.value.set(Ie.palette.heart.hex),z.uniforms.uDayFade.value=kt,z.uniforms.uRedMode.value=Ce,X&&U.visible&&((X.kind==="solar"||X.kind==="deep"||X.kind==="sat")&&U.position.copy(X.ref.group.position),r.camera&&U.lookAt(r.camera.position)),{...g,observer:n,bortle:J,nelm:ea(J)}}return{root:d,getObserver:()=>({...n}),setObserver:i=>(i&&(n={id:i.id||"custom",name:i.name||`${i.lat.toFixed(2)}°, ${i.lon.toFixed(2)}°`,lat:Math.max(-89.99,Math.min(89.99,Number(i.lat)||0)),lon:((Number(i.lon)||0)+540)%360-180,bortle:i.bortle??J,tzOffset:i.tzOffset??Math.round((Number(i.lon)||0)/15)},i.bortle!==void 0&&(J=i.bortle),m=Gt({...n,bortle:J}),z.setBiome(y!=="auto"?y:m.id),Se(G)),n),getBiome:()=>m,setBiomeOverride:i=>(y=i||"auto",z.setBiome(y!=="auto"?y:m.id),y),setBortle:i=>(J=Math.max(1,Math.min(9,Number(i)||1)),m=Gt({...n,bortle:J}),z.setBiome(y!=="auto"?y:m.id),Se(G),J),getBortle:()=>J,setAltAzGrid:i=>(be=!!i,x.visible=be,be),getAltAzGrid:()=>be,setEqGrid:i=>(I=!!i,E.visible=I,I),getEqGrid:()=>I,setEcliptic:i=>(_=!!i,C.visible=_,Q.visible=_,_),getEcliptic:()=>_,setSatPasses:i=>(F=!!i,ut.visible=F,F),getSatPasses:()=>F,setDeepTargets:i=>(we=!!i,D.visible=we,we),getDeepTargets:()=>we,setFloorMode:i=>(P=["m2","biome","off"].includes(i)?i:"m2",L=P!=="off",b.visible=L,S.uniforms.uM2Enabled.value=P==="m2"?1:0,Se(G),P),getFloorMode:()=>P,setEnclosureFactor:(i=0)=>{const r=Math.max(0,Math.min(1,Number(i)||0));R=r;const h=Math.max(0,Math.min(1,1-r*1.45)),s=Math.max(0,Math.min(1,1-Math.max(0,r-.25)*1.55));S.uniforms.uOpacity&&(S.uniforms.uOpacity.value=h),S.mesh?.material&&(S.mesh.material.depthWrite=h>.92),S.mesh&&(S.mesh.visible=L&&h>.02),z.uniforms.uOpacity&&(z.uniforms.uOpacity.value=s),z.mesh?.material&&(z.mesh.material.depthWrite=s>.92),z.mesh&&(z.mesh.visible=L&&s>.02),b.visible=L&&(h>.02||s>.02)},setIptShow:i=>{const r=!!i,h=M.isEnabled();return M.setEnabled(r),r&&!h?(x.visible=!1,E.visible=!1,C.visible=!1,Q.visible=!1):!r&&h&&(x.visible=be,E.visible=I,C.visible=_,Q.visible=_),r},getIptShow:()=>M.isEnabled(),setHistoricalFxOnly:i=>typeof M.setFxOnly=="function"?M.setFxOnly(!!i):!1,snapIptAndFxOff:()=>typeof M.snapOff=="function"?M.snapOff():!1,showFX:M.showFX,setHistoricalEvent:i=>(te=i||null,ue="",te),getActiveSkyCalendar:()=>({...H||ta(G),activeHistoricalEvent:te}),setGround:i=>(P=i?P==="off"?"m2":P:"off",L=P!=="off",b.visible=L,S.uniforms.uM2Enabled.value=P==="m2"?1:0,Se(G),L),getGround:()=>L,setNasaHosts:He,getNasaHosts:()=>ee,setConstellations:i=>(a&&(a.visible=!!i),l&&(l.visible=!!i),!!i),getSunAltDeg:()=>se,getLiveSkyHarmonics:()=>{const i=St(G,n.lon),r=Y.map(s=>({key:s.spec.key,name:s.spec.name,altDeg:Number.isFinite(s.altDeg)?s.altDeg:-45,azDeg:Number.isFinite(s.azDeg)?s.azDeg:0,visible:(s.altDeg||-45)>-2.5,mag:s.mag,phaseFraction:s.phaseFraction}));let h=null;if(X&&X.ref){const s=X.ref;X.kind==="solar"?h={kind:"solar",id:s.spec.key,name:s.spec.name,altDeg:s.altDeg||0,azDeg:s.azDeg||0}:X.kind==="deep"?h={kind:"deep",id:s.spec.id,name:s.spec.name,altDeg:s.altDeg||0,azDeg:s.azDeg||0,cat:s.spec.cat||""}:X.kind==="nasa"&&(h={kind:"nasa",id:s.sys.slug,name:s.sys.host,altDeg:s.altDeg||0,azDeg:s.azDeg||0})}return{lstDeg:i,lat:n.lat,lon:n.lon,observerName:n.name,sunAltDeg:se,bodies:r,selected:h}},getEquatorialCamAngles:(i,r)=>{const h=St(G,n.lon),s=Nt(i,r,G),g=At(s.raDeg,s.decDeg,n.lat,h,!0);return{theta:g.azDeg*et,phi:Math.max(.1,Math.min(1.48,Math.PI*.5-g.altDeg*et)),altDeg:g.altDeg,azDeg:g.azDeg}},getSolarBodyCamAngles:i=>{const r=Y.find(h=>h.spec.key===i);return!r||!Number.isFinite(r.altDeg)||!Number.isFinite(r.azDeg)?null:{theta:r.azDeg*et,phi:Math.max(.1,Math.min(1.48,Math.PI*.5-r.altDeg*et)),altDeg:r.altDeg,azDeg:r.azDeg}},starStories:W,searchTargets:Oe,selectTarget:ve,pick:ce,update:$}}export{Do as computeSkyGroupQuaternion,Uo as createNightSkyDome};
