import{G as me,B as ye,n as Fe,L as Te,d as _e,o as ut,C as Be,c as at,x as Ut,K as ot,z as _t,i as lt,j as Et,e as Ke,h as Vt,V as ie,M as St,_ as Ye,$ as je,k as ta,u as Jt,p as aa,a2 as oa,a7 as na,w as Le,N as ra,U as ia,X as sa,Y as It,a8 as la,q as Nt,O as ht,a9 as Lt,E as ca,aa as it,Q as ua,f as wt,R as da,y as fa,ab as ma}from"./three.module-ClO8l6ZV.js";import{r as Qe,e as Bt,s as Gt,d as pa,S as ha,h as ga,l as st,i as gt,k as Zt,p as va,n as Ze,q as Ht,u as zt,b as ya,O as ba,v as Ct,w as vt,x as wa,y as Sa}from"./nightSky-Dp12qOg3.js";import{T as xa}from"./texturesManifest-DCFk3to2.js";import{k as Ma,o as Da,u as za,a as Xt,v as Wt,m as Ca}from"./starStories-CCgUKvUI.js";import{H as $t,l as ka}from"./caveCatalog-BDe60iSF.js";import{createFallingStarCondenser as Aa,caveStoryToStarStory as Fa}from"./starPuppetEngine-CzhSkRIV.js";import{p as Ta,d as Pa}from"./shadowTheaterEngine-CHHBzKIA.js";import{c as _a}from"./solarBodies-BkLDsldQ.js";import{b as Ra}from"./starfield-DtVEOOeE.js";import{S as Yt,F as Je}from"./operatorRegistry-EHtIT6ur.js";import{l as Ea,t as Oa,o as Ia,a as Na,f as La}from"./nasaCatalog-B4P-ZVlv.js";import"./astronomy-ClThXhbE.js";import"./storageStore-Bsk_nE_g.js";import"./operatorElements-D-cbcDnF.js";const nt=Math.PI/180,et=8,Re=28,jt=Re-1,Ba=et*jt*2,ct=22,yt=et*ct;function Ga(e){const a=Math.max(0,Math.min(1,e));return a*a*a*(a*(a*6-15)+10)}function Ha(e,a=Re){if(!Array.isArray(e)||e.length===0)return Array.from({length:a},()=>[0,0]);if(e.length===1)return Array.from({length:a},()=>[e[0][0],e[0][1]]);const t=[0];for(let l=1;l<e.length;l++){const u=e[l][0]-e[l-1][0],m=e[l][1]-e[l-1][1];t.push(t[l-1]+Math.hypot(u,m))}const d=t[t.length-1];if(d<1e-6)return Array.from({length:a},()=>[e[0][0],e[0][1]]);const c=new Array(a);let o=0;for(let l=0;l<a;l++){const u=l/(a-1)*d;for(;o<t.length-2&&t[o+1]<u;)o++;const m=Math.max(1e-6,t[o+1]-t[o]),p=Math.max(0,Math.min(1,(u-t[o])/m));c[l]=[e[o][0]+(e[o+1][0]-e[o][0])*p,e[o][1]+(e[o+1][1]-e[o][1])*p]}return c}function Wa(e,a,t,d,c=1){const o=t*nt,l=d*nt,u=Qe(t,d),m=-Math.sin(o),p=Math.cos(o),n=0,f=-Math.sin(l)*Math.cos(o),y=-Math.sin(l)*Math.sin(o),b=Math.cos(l),W=e*nt,z=a*nt,w=u.x+m*W+f*z,x=u.y+p*W+y*z,R=u.z+n*W+b*z,M=c/(Math.hypot(w,x,R)||1);return{x:w*M,y:x*M,z:R*M}}function $a(e,a=236){const t=e.beats.map(c=>{const o=Array.isArray(c.strokes)?c.strokes:[],l=new Float32Array(et*Re*3),u=new Float32Array(et);for(let m=0;m<et;m++){const p=o[m]||o[o.length-1]||[[0,0]];u[m]=m<o.length?1:0;const n=Ha(p,Re);for(let f=0;f<Re;f++){const y=Wa(n[f][0],n[f][1],e.centerRa,e.centerDec,a),b=(m*Re+f)*3;l[b]=y.x,l[b+1]=y.y,l[b+2]=y.z}}return{points:l,activeMask:u,color:new Be(c.color??e.themeColor??16765562)}}),d=(e.anchorStars||[]).map(c=>{const o=Qe(c.ra,c.dec);return{name:c.name,pos:new ie(o.x*(a+.6),o.y*(a+.6),o.z*(a+.6))}});return{beats3D:t,anchors3D:d}}function qa(){const e=document.createElement("canvas");e.width=e.height=128;const a=e.getContext("2d"),t=a.createRadialGradient(64,64,0,64,64,60);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,248,220,0.92)"),t.addColorStop(.45,"rgba(255,215,130,0.34)"),t.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=t,a.fillRect(0,0,128,128),a.strokeStyle="rgba(255,250,235,0.85)",a.lineWidth=2.2,a.beginPath(),a.moveTo(64,10),a.lineTo(64,118),a.moveTo(10,64),a.lineTo(118,64),a.stroke(),new ot(e)}function Ka(e){const a=document.createElement("canvas");a.width=384,a.height=64;const t=a.getContext("2d");t.font="600 22px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.lineWidth=5,t.strokeStyle="rgba(4,7,14,0.92)",t.strokeText(e,192,32),t.fillStyle="#fff0cc",t.fillText(e,192,32);const d=new Ye(new je({map:new ot(a),transparent:!0,depthWrite:!1,opacity:.9}));return d.scale.set(14.5,14.5*(64/384),1),d}function Ua({radius:e=236,onStateChange:a=null}={}){const t=new me;t.name="starStoriesShell",t.visible=!1;const d=new Float32Array(Ba*3),c=new ye;c.setAttribute("position",new Fe(d,3));const o=new Te({color:16765562,transparent:!0,opacity:.96,depthWrite:!1,blending:_e}),l=new ut(c,o);l.renderOrder=4,l.frustumCulled=!1;const u=new Te({color:16762472,transparent:!0,opacity:.42,depthWrite:!1,blending:_e}),m=new ut(c,u);m.scale.setScalar(.996),m.renderOrder=3,m.frustumCulled=!1;const p=new ut(c,u);p.scale.setScalar(1.004),p.renderOrder=3,p.frustumCulled=!1;const n=new Float32Array(yt*3),f=new Float32Array(yt),y=new Float32Array(yt);for(let D=0;D<yt;D++)f[D]=4.2+D*37%10*.55,y[D]=D%ct/ct;const b=new ye;b.setAttribute("position",new Fe(n,3)),b.setAttribute("aSize",new Fe(f,1));const W={uColor:{value:new Be(16770728)},uOpacity:{value:.88},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)}},z=new at({uniforms:W,vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:_e}),w=new Ut(b,z);w.renderOrder=5,w.frustumCulled=!1;const x=new me,R=qa(),M=[],Q=Aa({maxMeteors:32,tailPoints:10}),q=typeof document<"u"?document.createElement("canvas"):null;q&&(q.width=1024,q.height=1024);const k=q?new ot(q):null;k&&_t&&(k.encoding=_t);const ee=new lt({map:k,transparent:!0,opacity:.98,depthWrite:!1,blending:_e,side:Et}),K=new Ke(new Vt(118,118),ee);K.visible=!1,K.renderOrder=5,K.frustumCulled=!1,t.add(m,p,l,w,x,Q.group,K);let N=null,te=null,se=-1,A=null,F=0,L=0,T=0,C=1,ae=!1,oe=!0,ce=0,j=0,O=null;const pe=new Be;function X(){try{typeof window<"u"&&window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}if(O)try{O.pause(),O.currentTime=0}catch{}}function xe(D){if(X(),!(!oe||!D)){if(D.audioUrl&&typeof Audio<"u")try{O=new Audio(D.audioUrl),O.play().catch(()=>{});return}catch{}try{if(typeof window<"u"&&window.speechSynthesis&&typeof SpeechSynthesisUtterance<"u"){const S=new SpeechSynthesisUtterance(D.narration);S.rate=.94,S.pitch=.98,S.volume=.92,window.speechSynthesis.speak(S)}}catch{}}}function ze(D){for(;x.children.length;){const S=x.children[0];x.remove(S),S.material&&S.material.map&&S.material.map!==R&&S.material.map.dispose(),S.material&&S.material.dispose()}M.length=0,D.forEach(S=>{const B=new Ye(new je({map:R,color:16773316,transparent:!0,opacity:.94,depthWrite:!1,blending:_e}));B.position.copy(S.pos),B.scale.set(9.5,9.5,1),B.renderOrder=5,x.add(B),M.push(B);const P=Ka(S.name);P.position.copy(S.pos).multiplyScalar(.985),P.position.z+=3.8,P.renderOrder=6,x.add(P)})}function Me(){typeof a=="function"&&a(Oe())}function ue(D,S,B,P){if(!A)return;const E=A.beats3D[D]||A.beats3D[0],U=A.beats3D[S]||A.beats3D[0],V=Ga(B),Z=1-V;pe.copy(E.color).lerp(U.color,V),o.color.copy(pe),u.color.copy(pe),W.uColor.value.copy(pe);let fe=0,Ae=0;const He=.24;for(let De=0;De<et;De++){const I=De*Re*3;for(let H=0;H<jt;H++){const G=I+H*3,i=I+(H+1)*3,s=1+Math.sin(P*1.8+De*.9+H*.22)*(He/e),g=1+Math.sin(P*1.8+De*.9+(H+1)*.22)*(He/e);d[fe++]=(E.points[G]*Z+U.points[G]*V)*s,d[fe++]=(E.points[G+1]*Z+U.points[G+1]*V)*s,d[fe++]=(E.points[G+2]*Z+U.points[G+2]*V)*s,d[fe++]=(E.points[i]*Z+U.points[i]*V)*g,d[fe++]=(E.points[i+1]*Z+U.points[i+1]*V)*g,d[fe++]=(E.points[i+2]*Z+U.points[i+2]*V)*g}for(let H=0;H<ct;H++){const i=(y[De*ct+H]+P*.055)%1*(Re-1),s=Math.floor(i),g=Math.min(Re-1,s+1),r=i-s,h=I+s*3,v=I+g*3,_=E.points[h]*Z+U.points[h]*V,J=E.points[h+1]*Z+U.points[h+1]*V,Y=E.points[h+2]*Z+U.points[h+2]*V,he=E.points[v]*Z+U.points[v]*V,We=E.points[v+1]*Z+U.points[v+1]*V,Ie=E.points[v+2]*Z+U.points[v+2]*V;n[Ae++]=_+(he-_)*r,n[Ae++]=J+(We-J)*r,n[Ae++]=Y+(Ie-Y)*r}}c.attributes.position.needsUpdate=!0,b.attributes.position.needsUpdate=!0}function Ue(D){if(!A||!A.beats3D[D])return;const S=A.beats3D[D],B=[];for(let E=0;E<et;E++){if(S.activeMask[E]<.5)continue;const U=E*Re*3;for(const V of[0,9,18,Re-1]){const Z=U+V*3;B.push(new ie(S.points[Z],S.points[Z+1],S.points[Z+2]))}}if(!B.length)return;const P=B[0].clone().normalize().multiplyScalar(28);Q.trigger(B.slice(0,32),{color:S.color.getHex(),originOffset:P,duration:1.9,staggerMax:.65})}function be(D){if(typeof D!="string")return D;if(D.startsWith("cave_")){const S=D.slice(5),B=$t(S);if(B)return Fa(B,ka())}return Da(D)}function Ge(D,{autoplay:S=!0,speak:B=!0,beat:P=0}={}){const E=be(D);if(!E)return null;N=E,te=E.isCaveStory&&E.caveStoryId?$t(E.caveStoryId):null,A=$a(E,e),ze(A.anchors3D);const U=!!te&&!!q;if(K.visible=U,l.visible=!U,m.visible=!U,p.visible=!U,w.visible=!U,U){Ta();const V=E.centerRa*nt,Z=E.centerDec*nt,fe=Qe(E.centerRa,E.centerDec),Ae=e*.94;K.position.set(fe.x*Ae,fe.y*Ae,fe.z*Ae);const He=new ie(Math.sin(V),-Math.cos(V),0).normalize(),De=new ie(-Math.sin(Z)*Math.cos(V),-Math.sin(Z)*Math.sin(V),Math.cos(Z)).normalize(),I=new ie(-fe.x,-fe.y,-fe.z).normalize(),H=new St().makeBasis(He,De,I);K.quaternion.setFromRotationMatrix(H),se=-1}return F=Math.max(0,Math.min(E.beats.length-1,P)),L=F,T=0,C=1,ae=!!S,ce=1,t.visible=!0,ue(L,F,1,j),Ue(F),B&&xe(E.beats[F]),Me(),E}function Ee(){X(),N=null,te=null,A=null,ae=!1,ce=0,K.visible=!1,t.visible=!1,Me()}function de(D,{speak:S=!0,instant:B=!1}={}){if(!N)return null;const P=Math.max(0,Math.min(N.beats.length-1,D));return L=B?P:F,F=P,T=0,C=B?1:0,ue(L,F,C,j),B||Ue(F),S&&xe(N.beats[F]),Me(),N.beats[F]}function Xe(D,S,B){!N||!A||(L=Math.max(0,Math.min(N.beats.length-1,D)),F=Math.max(0,Math.min(N.beats.length-1,S)),C=Math.max(0,Math.min(1,B)),ue(L,F,C,j),Me())}function le(D){if(!N||!A||!t.visible)return;const S=Math.min(D||.016,.05);if(j+=S,C<1&&(C=Math.min(1,C+S/2.2)),ae){T+=S;const P=N.beats[F]?.durationSec||8.5;T>=P&&(F<N.beats.length-1?de(F+1,{speak:!0,instant:!1}):(ae=!1,Me()))}for(let B=0;B<M.length;B++){const P=8.8+Math.sin(j*2.4+B*1.1)*1.4;M[B].scale.set(P,P,1)}if(o.opacity=.96*ce,u.opacity=.42*ce,W.uOpacity.value=.88*ce,Q.update(S),K.visible&&te&&q&&k){if(j-se>=.033||se<0){se=j;const B=N.beats[F]?.durationSec||8,P=Math.min(1,T/B),E="#"+new Be(N.themeColor??16765562).getHexString();Pa(q,{story:te,beatIndex:F,beatProgress:Math.max(.25,P),medium:"stars",time:j,accentHex:E}),k.needsUpdate=!0}}else ue(L,F,C,j)}function Oe(){if(!N)return{active:!1,stories:Ma};const D=N.beats[F];return{active:!0,storyId:N.id,story:N,beatIndex:F,beatCount:N.beats.length,beat:D,beatElapsed:T,beatDuration:D?.durationSec||8.5,morphT:C,playing:ae,voiceEnabled:oe}}return{group:t,startStory:Ge,stopStory:Ee,setBeat:de,setMorphProgress:Xe,nextBeat:()=>N&&de(Math.min(N.beats.length-1,F+1)),prevBeat:()=>N&&de(Math.max(0,F-1)),togglePlay:()=>N?(ae=!ae,ae&&F===N.beats.length-1&&T>=(N.beats[F]?.durationSec||8.5)&&de(0,{speak:!0,instant:!1}),Me(),ae):!1,setVoiceEnabled:D=>(oe=!!D,oe||X(),Me(),oe),getState:Oe,update:le}}const qe={volcanic_observatory:{id:"volcanic_observatory",label:"Volcanic Observatory Summit",skyTint:[.06,.08,.14],farCol:"rgba(18, 24, 42, 0.88)",midCol:"rgba(11, 15, 28, 0.95)",nearCol:"rgba(5, 7, 14, 1.0)"},conifer_alpine:{id:"conifer_alpine",label:"Alpine & Evergreen Forest",skyTint:[.05,.09,.13],farCol:"rgba(16, 26, 40, 0.88)",midCol:"rgba(9, 16, 26, 0.96)",nearCol:"rgba(4, 8, 13, 1.0)"},desert_dunes:{id:"desert_dunes",label:"Desert Dunes & Mesas",skyTint:[.11,.08,.1],farCol:"rgba(34, 24, 30, 0.86)",midCol:"rgba(20, 14, 20, 0.95)",nearCol:"rgba(8, 6, 11, 1.0)"},coastal_ocean:{id:"coastal_ocean",label:"Coastal Ocean Horizon",skyTint:[.05,.09,.16],farCol:"rgba(14, 24, 42, 0.86)",midCol:"rgba(8, 15, 28, 0.94)",nearCol:"rgba(4, 8, 16, 1.0)"},polar_fjord:{id:"polar_fjord",label:"Polar Fjord & Glacial Ice",skyTint:[.05,.12,.15],farCol:"rgba(16, 32, 44, 0.86)",midCol:"rgba(9, 20, 32, 0.95)",nearCol:"rgba(4, 10, 18, 1.0)"},city_skyline:{id:"city_skyline",label:"Metropolitan Skyline",skyTint:[.12,.1,.14],farCol:"rgba(26, 24, 38, 0.88)",midCol:"rgba(14, 15, 26, 0.96)",nearCol:"rgba(6, 7, 14, 1.0)"},rolling_hills:{id:"rolling_hills",label:"Pastoral Hills & Groves",skyTint:[.06,.08,.12],farCol:"rgba(18, 24, 36, 0.86)",midCol:"rgba(10, 14, 24, 0.95)",nearCol:"rgba(5, 7, 13, 1.0)"}};function kt({lat:e=0,lon:a=0,name:t="",bortle:d=4}={}){const c=String(t||"").toLowerCase(),o=Math.abs(Number(e)||0),l=Number(a)||0,u=Number(e)||0,m=Number(d)||4;return/(mauna kea|paranal|atacama|alma|la palma|roque|kitt peak|palomar|mount wilson|observatory|sutherland|siding spring|cerro|summit|andes|himalaya|tibet|lhasa|la paz|quito)/i.test(c)?qe.volcanic_observatory:o>=61.5||/(reykjavik|troms|fairbanks|anchorage|mcmurdo|svalbard|nuuk|yellowknife|murmansk|antarct|arctic)/i.test(c)?qe.polar_fjord:/(cairo|dubai|riyadh|phoenix|tucson|las vegas|albuquerque|sedona|marrakech|luxor|giza|namib|sahara|gobi|uluru|alice springs|doha|abu dhabi|amman|jerusalem|tehran|baghdad|karachi|el paso)/i.test(c)||u>=14&&u<=33&&l>=-16&&l<=62&&m<=6||u>=-30&&u<=-18&&l>=115&&l<=142&&m<=5?qe.desert_dunes:/(seattle|portland|vancouver|olympic|rainier|denver|boulder|banff|zurich|geneva|innsbruck|oslo|stockholm|helsinki|bergen|edmonton|calgary|juneau|tacoma|spokane|boise|salt lake|lake tahoe)/i.test(c)||o>=44&&o<61.5&&m<=7&&(l<=-110||l>=5&&l<=32)?qe.conifer_alpine:m>=8||/(tokyo|new york|manhattan|chicago|los angeles|shanghai|beijing|seoul|hong kong|singapore|london|paris|mumbai|delhi|mexico city|sao paulo|istanbul|bangkok|jakarta|lagos|toronto)/i.test(c)?qe.city_skyline:/(honolulu|hawaii|sydney|auckland|miami|san francisco|san diego|lisbon|rio|cape town|tahiti|fiji|maldives|key west|galapagos|canary|azores|dublin|perth|melbourne|halifax|boston|naples|athens|barcelona)/i.test(c)?qe.coastal_ocean:qe.rolling_hills}function $e(e,a=1){const t=Math.sin(e*127.1+a*311.7)*43758.5453;return t-Math.floor(t)}function Va(e,a){let t=0;for(const[d,c,o]of a)t+=Math.sin(e*Math.PI*2*d+o)*c;return t}function At(e,a,t,d,c){e.beginPath(),e.moveTo(a,t-d);const o=4;for(let l=0;l<o;l++){const u=l/o,m=(l+1)/o,p=t-d*(1-u*.85),n=t-d*(1-m*.92),f=c*(.28+m*.72);e.lineTo(a+f,n),e.lineTo(a+f*.42,n-(n-p)*.14)}e.lineTo(a+c*.12,t+6),e.lineTo(a-c*.12,t+6);for(let l=o-1;l>=0;l--){const u=l/o,m=(l+1)/o,p=t-d*(1-u*.85),n=t-d*(1-m*.92),f=c*(.28+m*.72);e.lineTo(a-f*.42,n-(n-p)*.14),e.lineTo(a-f,n)}e.closePath(),e.fill()}function Ja(e,a,t,d){e.beginPath(),e.rect(a-d*1.15,t-d*.72,d*2.3,d*.95),e.arc(a,t-d*.72,d*.96,Math.PI,0),e.fill(),e.save(),e.strokeStyle="rgba(130, 178, 232, 0.28)",e.lineWidth=1.4,e.beginPath(),e.moveTo(a+d*.16,t-d*1.62),e.lineTo(a+d*.28,t-d*.85),e.stroke(),e.restore()}const Ft=new Map;function qt(e="volcanic_observatory"){if(Ft.has(e))return Ft.get(e);if(typeof document>"u")return null;const a=qe[e]||qe.volcanic_observatory,t=2048,d=512,c=document.createElement("canvas");c.width=t,c.height=d;const o=c.getContext("2d");o.clearRect(0,0,t,d);const l=d*.7,u=(n,f,y,b=1,W=null)=>{o.fillStyle=n,o.beginPath(),o.moveTo(0,d);const z=512;for(let w=0;w<=z;w++){const x=w/z,R=x*t;let M=.5+.5*Va(x,y);M=Math.max(0,Math.min(1,M)),b!==1&&(M=Math.pow(M,b)),W!==null&&M>W&&(M=W+(M-W)*.14);const Q=l-f-M*86;o.lineTo(R,Q)}o.lineTo(t,d),o.closePath(),o.fill()};if(e==="volcanic_observatory"){u(a.farCol,16,[[2,.45,.4],[5,.25,1.9],[9,.12,.7]],1.25),u(a.midCol,4,[[3,.42,2.1],[7,.22,.3],[13,.08,1.4]],1.35),o.fillStyle=a.midCol;for(const[n,f]of[[.14,15],[.165,13],[.48,17],[.76,14]]){const y=n*t,b=l-26;Ja(o,y,b,f)}u(a.nearCol,-14,[[2,.34,4.1],[6,.18,2.4],[11,.08,.2]],1.4)}else if(e==="conifer_alpine"){u(a.farCol,22,[[3,.46,.9],[7,.28,2.4],[14,.14,.6]],1.55),u(a.midCol,6,[[4,.38,1.7],[9,.2,3.1]],1.25),o.fillStyle=a.nearCol,o.fillRect(0,l-2,t,d-l+4);const n=156;for(let f=0;f<n;f++){const y=(f+$e(f,3)*.65)/n,b=y*t,W=.55+.45*Math.sin(y*Math.PI*4+.8),z=(24+$e(f,7)*56)*W,w=9+$e(f,11)*14;At(o,b,l+4,z,w),b<30&&At(o,b+t,l+4,z,w),b>t-30&&At(o,b-t,l+4,z,w)}}else if(e==="desert_dunes")u(a.farCol,14,[[3,.48,.5],[6,.26,2.1]],.9,.52),u(a.midCol,2,[[2,.44,1.9],[5,.24,.6]],1.15),u(a.nearCol,-12,[[3,.36,3.5],[7,.16,1.2]],1.2);else if(e==="coastal_ocean"){u(a.farCol,-6,[[1,.55,.6],[3,.22,2]],2.2),o.fillStyle=a.nearCol,o.fillRect(0,l-4,t,d-l+6),o.beginPath(),o.moveTo(t*.18,l),o.quadraticCurveTo(t*.24,l-34,t*.34,l),o.closePath(),o.fill();const n=o.createLinearGradient(0,l-2,0,l+26);n.addColorStop(0,"rgba(130, 182, 240, 0.22)"),n.addColorStop(1,"rgba(8, 14, 28, 0.0)"),o.fillStyle=n,o.fillRect(0,l-1,t,28)}else if(e==="polar_fjord"){const n=o.createLinearGradient(0,l-135,0,l);n.addColorStop(0,"rgba(72, 232, 186, 0.0)"),n.addColorStop(.65,"rgba(64, 214, 178, 0.10)"),n.addColorStop(1,"rgba(54, 178, 224, 0.18)"),o.fillStyle=n,o.fillRect(0,l-135,t,135),u(a.farCol,18,[[4,.44,.3],[9,.26,2.2],[17,.14,1.1]],1.75),u(a.midCol,2,[[3,.38,1.9],[8,.22,.8]],1.6),u(a.nearCol,-14,[[2,.28,3.1],[6,.14,.4]],1.4)}else if(e==="city_skyline"){u(a.farCol,4,[[2,.34,.8],[5,.18,2.5]],1.1),o.fillStyle=a.nearCol,o.fillRect(0,l-2,t,d-l+4);const n=112;for(let f=0;f<n;f++){const y=f/n,b=y*t,W=t/n*(.68+$e(f,2)*.48),z=.25+.75*Math.pow(.5+.5*Math.sin(y*Math.PI*4-.6),2.2),w=(12+$e(f,5)*66)*z;if(o.fillStyle=f%3===0?a.midCol:a.nearCol,o.fillRect(b,l-w,W,w+8),w>46&&$e(f,9)>.65&&o.fillRect(b+W*.48,l-w-16,1.8,16),w>20){o.fillStyle="rgba(255, 206, 132, 0.24)";for(let x=l-w+6;x<l-6;x+=7)for(let R=b+3;R<b+W-4;R+=5)$e(R*.13+x,f)>.76&&o.fillRect(R,x,2,2.2)}}}else{u(a.farCol,12,[[2,.44,.6],[5,.24,1.8],[8,.1,.3]],1.05),u(a.midCol,2,[[3,.38,2.4],[7,.18,.9]],1.1),u(a.nearCol,-12,[[2,.28,3.8],[6,.14,1.5]],1.15),o.fillStyle=a.nearCol;for(let n=0;n<42;n++){const f=$e(n,19)*t,y=7+$e(n,23)*14;o.beginPath(),o.arc(f,l-2,y,Math.PI,0),o.fill()}}const m=o.createLinearGradient(0,l-2,0,d);m.addColorStop(0,"rgba(4, 6, 13, 0.0)"),m.addColorStop(.18,"rgba(4, 6, 13, 0.96)"),m.addColorStop(.35,"rgba(3, 5, 11, 1.0)"),m.addColorStop(1,"rgba(3, 5, 11, 1.0)"),o.fillStyle=m,o.fillRect(0,l-2,t,d-l+2);const p=new ot(c);return p.wrapS=oa,p.wrapT=na,p.anisotropy=4,p.encoding=_t,Ft.set(e,p),p}function Za(e=250,a="volcanic_observatory"){const t=e*.56,d=new ta(e,e,t,96,1,!0),o={uMap:{value:qt(a)},uDayFade:{value:0},uRedMode:{value:0},uOpacity:{value:1},uTint:{value:new Be(791332)}},l=new at({uniforms:o,side:Jt,transparent:!0,depthWrite:!0,vertexShader:`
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
    `}),u=new Ke(d,l);return u.position.y=t*.14,u.renderOrder=2,{mesh:u,uniforms:o,setBiome(m){const p=qt(m);p&&(o.uMap.value=p)}}}function Xa(e=250){const a=new aa(e*1.01,128);a.rotateX(-Math.PI/2);const t={uTime:{value:0},uAudioEnergy:{value:0},uM2Enabled:{value:1},uRedMode:{value:0},uDayFade:{value:0},uOpacity:{value:1},uBezelColor:{value:new Be(14463068)},uHeartColor:{value:new Be(16769692)}},d=new at({uniforms:t,side:Et,transparent:!0,depthWrite:!0,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vNormXZ;
      varying float vRadNorm;
      void main() {
        vNormXZ = position.xz / ${(e*1.01).toFixed(1)};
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
    `}),c=new Ke(a,d);return c.position.y=-e*.14,c.renderOrder=2,{mesh:c,uniforms:t}}const Rt=Math.PI/180,bt=23.4393*Rt,dt={maxHeroDeepSky:6,gpuStarSigils:360,maxAspectArcs:12},Ya={tetrahedron:16754786,cube:7071136,octahedron:9236223,icosahedron:10011391,dodecahedron:16765562},Qt={tetrahedron:0,cube:1,octahedron:2,icosahedron:3,dodecahedron:4};function Tt(e){return Ya[e]||16765562}const ja=_a();function Qa(e){const a=ja[e];return a&&Array.isArray(a.nestedPlatonics)&&a.nestedPlatonics.length?a.nestedPlatonics.slice(0,5):["dodecahedron","icosahedron","octahedron","cube","tetrahedron"]}const Kt={icosa:["icosahedron","dodecahedron","octahedron"],octa:["tetrahedron","tetrahedron","octahedron"],rhombicDodeca:["cube","octahedron","dodecahedron"],cubocta:["octahedron","cube","icosahedron"],icosidodeca:["dodecahedron","icosahedron","tetrahedron"],dodeca:["dodecahedron","icosahedron","cube"],rhombicTriaconta:["dodecahedron","icosahedron","octahedron"]};function eo(e=.65,a=2){const t=Number.isFinite(e)?e:.65,d=Number.isFinite(a)?a:2,c=Ra(t);return t>=1.15&&d<1.2?{kind:"dodeca_crown",shape:3,solidId:4,band:0,rgb:c}:t>=.92?{kind:"stella_octangula",shape:0,solidId:0,band:0,rgb:c}:t>=.5?{kind:"icosa_star",shape:2,solidId:3,band:1,rgb:c}:t>=.05?{kind:"octa_dual",shape:1,solidId:2,band:2,rgb:c}:{kind:"cubocta",shape:1,solidId:1,band:3,rgb:c}}const to=[{name:"Conjunction",deg:0,orb:7,hex:16769674,weight:1},{name:"Sextile",deg:60,orb:5.5,hex:5173448,weight:.78},{name:"Square",deg:90,orb:5.5,hex:16747610,weight:.82},{name:"Trine",deg:120,orb:6,hex:16765562,weight:.92},{name:"Opposition",deg:180,orb:7,hex:10783999,weight:.9}];function ao(e=[]){const a=[];for(let t=0;t<e.length;t++){const d=e[t];if(d?.unit)for(let c=t+1;c<e.length;c++){const o=e[c];if(!o?.unit)continue;const l=Math.max(-1,Math.min(1,d.unit.x*o.unit.x+d.unit.y*o.unit.y+d.unit.z*o.unit.z)),u=Math.acos(l)*(180/Math.PI);for(const m of to){const p=Math.abs(u-m.deg);if(p<=m.orb){const n=1-p/m.orb;a.push({a:d,b:o,aspect:m,sepDeg:u,exactness:n,strength:m.weight*(.45+.55*n)});break}}}}return a.sort((t,d)=>d.strength-t.strength),a.slice(0,dt.maxAspectArcs)}const ft=[[1,.45,.18],[.2,.9,.56],[.2,.84,1],[.34,.56,1],[1,.78,.22]];function Pt(e,a=1.25){const t=.299*e[0]+.587*e[1]+.114*e[2];return[Math.max(0,Math.min(1,t+(e[0]-t)*a)),Math.max(0,Math.min(1,t+(e[1]-t)*a)),Math.max(0,Math.min(1,t+(e[2]-t)*a))]}function oo(e){const a=ft.map(u=>[...u]),t=ft.map(u=>[...u]);if(!e||!Array.isArray(e.shells)||!e.shells.length)return{outer:a,inner:t};const d=Pt(e.palette?.heart?.unit||[1,.88,.55],1.15),c=Pt(e.palette?.edge?.unit||[1,.84,.68],1.15),l=new Set(e.shells.map(u=>u.skinId)).size>1;for(const u of e.shells){const m=Qt[u.solidName];if(m===void 0)continue;const p=ft[m];if(u.useElementColors)a[m]=p,t[m]=[p[0]*.45+d[0]*.55,p[1]*.45+d[1]*.55,p[2]*.45+d[2]*.55];else{const n=[u.facetBase[0]/255,u.facetBase[1]/255,u.facetBase[2]/255],f=[u.edgeColor[0]/255,u.edgeColor[1]/255,u.edgeColor[2]/255],y=.299*n[0]+.587*n[1]+.114*n[2],b=Pt(y<.3?[n[0]*.35+f[0]*.65,n[1]*.35+f[1]*.65,n[2]*.35+f[2]*.65]:[n[0]*.82+f[0]*.18,n[1]*.82+f[1]*.18,n[2]*.82+f[2]*.18],1.28);l?(a[m]=b,t[m]=[f[0]*.42+d[0]*.58,f[1]*.42+d[1]*.58,f[2]*.42+d[2]*.58]):(a[m]=[b[0]*.78+p[0]*.22,b[1]*.78+p[1]*.22,b[2]*.78+p[2]*.22],t[m]=[d[0]*.76+c[0]*.24,d[1]*.76+c[1]*.24,d[2]*.76+c[2]*.24])}}return{outer:a,inner:t}}function no(){const e=(t,d=1,c=null)=>{const o=t.clone();c&&o.rotateX(c[0]).rotateY(c[1]).rotateZ(c[2]);const l=new ca(o),u=l.attributes.position.array,m=new Float32Array(u.length);for(let p=0;p<u.length;p++)m[p]=u[p]*d;return o.dispose(),l.dispose(),m},a=(t,d)=>{const c=[...t,...d].reduce((n,f)=>n+f.length,0),o=c/3,l=new Float32Array(c),u=new Float32Array(o);let m=0,p=0;for(const n of t){l.set(n,m);const f=n.length/3;u.fill(0,p,p+f),m+=n.length,p+=f}for(const n of d){l.set(n,m);const f=n.length/3;u.fill(1,p,p+f),m+=n.length,p+=f}return{pos:l,layer:u}};return{stella_octangula:a([e(new Lt(1),1)],[e(new Lt(1),1,[Math.PI,Math.PI*.5,0])]),icosa_star:a([e(new It(.96),1)],[e(new ht(.58),1)]),octa_dual:a([e(new ht(1),1)],[e(new Nt(.92,.92,.92),1)]),cubocta:a([e(new ht(1.02),1),e(new ht(.96),1,[0,Math.PI*.25,Math.PI*.25])],[e(new Nt(.76,.76,.76),1)]),dodeca_crown:a([e(new la(1),1)],[e(new It(.66),1)])}}function ro(e,a,t){const d=e*Rt,c=a*Rt,o=Math.cos(c)*Math.cos(d),l=Math.cos(c)*Math.sin(d),u=Math.sin(c),m=o,p=l*Math.cos(bt)+u*Math.sin(bt),n=-l*Math.sin(bt)+u*Math.cos(bt);return[m*t,n*t,-p*t]}function io({starCatalog:e=null,starRadius:a=2900,maxStars:t=dt.gpuStarSigils}={}){const d=no(),c=[];if(e&&e.length>=4){const x=[];for(let M=0;M<e.length;M+=4){const Q=e[M],q=e[M+1],k=e[M+2],ee=e[M+3];!Number.isFinite(Q)||!Number.isFinite(q)||!Number.isFinite(k)||k<=4.15&&x.push({ra:Q,dec:q,mag:k,bv:ee})}x.sort((M,Q)=>M.mag-Q.mag);const R=Math.min(t,x.length);for(let M=0;M<R;M++)c.push(x[M])}else{const x=Math.PI*(3-Math.sqrt(5));for(let R=0;R<Math.min(180,t);R++){const M=1-2*((R+.5)/180),Q=Math.asin(Math.max(-1,Math.min(1,M)))*(180/Math.PI),q=R*x*180/Math.PI%360;c.push({ra:q,dec:Q,mag:.5+R/180*3.1,bv:-.2+R*.618%1*1.7})}}let o=0;const l=c.map((x,R)=>{const M=eo(x.bv,x.mag),Q=d[M.kind]||d.icosa_star,q=Q.pos,k=Q.layer,ee=q.length/3;o+=ee;const K=ro(x.ra,x.dec,a),N=Math.max(0,Math.min(1,(4.1-x.mag)/5.4)),te=a*(.0085+Math.pow(N,1.55)*.024),se=.56+Math.pow(N,1.05)*.44;return{st:x,cls:M,edges:q,layers:k,vCount:ee,center:K,polyRadius:te,bright:se,phase:R*1.6180339%(Math.PI*2)}}),u=new Float32Array(o*3),m=new Float32Array(o*3),p=new Float32Array(o*3),n=new Float32Array(o*4),f=new Float32Array(o*2);let y=0;for(const x of l){const{cls:R,edges:M,layers:Q,vCount:q,center:k,polyRadius:ee,bright:K,phase:N}=x;for(let te=0;te<q;te++){const se=y*3,A=y*4,F=y*2;u[se]=k[0],u[se+1]=k[1],u[se+2]=k[2],m[se]=M[te*3],m[se+1]=M[te*3+1],m[se+2]=M[te*3+2],p[se]=R.rgb[0],p[se+1]=R.rgb[1],p[se+2]=R.rgb[2],n[A]=ee,n[A+1]=K,n[A+2]=R.band,n[A+3]=N,f[F]=R.solidId,f[F+1]=Q[te],y++}}const b=new ye;b.setAttribute("position",new Fe(u,3)),b.setAttribute("aLocal",new Fe(m,3)),b.setAttribute("aColor",new Fe(p,3)),b.setAttribute("aMeta",new Fe(n,4)),b.setAttribute("aSolidInfo",new Fe(f,2));const W={uTime:{value:0},uIntensity:{value:0},uBands:{value:new sa(0,0,0,0)},uRedMode:{value:0},uFamSolidId:{value:-1},uFamHeart:{value:new Be(1237136)},uJuliaC:{value:new ia(-.1,-.72)},uSolidOuter:{value:ft.map(x=>new Be(x[0],x[1],x[2]))},uSolidInner:{value:ft.map(x=>new Be(x[0],x[1],x[2]))},uClipHorizon:{value:1},uHeatmapMix:{value:.42},uWaveDrive:{value:1},uFreqNorm:{value:.45},uFloorGlow:{value:.62}},z=new at({uniforms:W,transparent:!0,depthWrite:!1,blending:ra,vertexShader:`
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
    `}),w=new ut(b,z);return w.name="iptRealStar3DPolyField",w.frustumCulled=!1,w.renderOrder=4,w.visible=!1,{lines:w,uniforms:W,starCount:l.length}}function so({domeRadius:e=260,floorY:a=-34.2,skyGroup:t=null,starCatalog:d=null}={}){const c=new me;c.name="iptPlanetariumShowGroup",c.visible=!1;const o=io({starCatalog:d,starRadius:t?2900:e*.91,maxStars:dt.gpuStarSigils});t?t.add(o.lines):c.add(o.lines);const l=za({domeRadius:e,floorY:a});c.add(l.root);const u=new me,m=new Map;["sun","moon","mercury","venus","mars","jupiter","saturn","uranus","neptune"].forEach(L=>{const T=Qa(L),C=new me,oe=Bt(T,L==="sun"?11.8:L==="moon"||L==="jupiter"||L==="saturn"?8.6:6.6,Tt);oe.renderOrder=5,C.add(oe);const ce=new ye().setFromPoints([new ie(0,0,0),new ie(0,-1,0)]),j=new Te({color:Tt(T[0]),transparent:!0,opacity:.34,blending:_e,depthWrite:!1}),O=new Le(ce,j);O.renderOrder=4,C.visible=!1,O.visible=!1,u.add(C,O),m.set(L,{holder:C,stack:oe,beam:O,beamMat:j,nesting:T})}),c.add(u);const n=28,f=[];for(let L=0;L<dt.maxAspectArcs;L++){const T=new Float32Array((n+1)*3),C=new ye;C.setAttribute("position",new Fe(T,3));const ae=new Te({color:16765562,transparent:!0,opacity:0,blending:_e,depthWrite:!1}),oe=new Le(C,ae);oe.visible=!1,oe.frustumCulled=!1,oe.renderOrder=4,c.add(oe),f.push({line:oe,geo:C,mat:ae})}const y=new Map,b=new me;c.add(b);function W(L){const T=Yt[L]||"solis",C=Je[T]?.kit||"icosa",ae=`${L}:${C}`;if(y.has(ae))return y.get(ae);const oe=Kt[C]||Kt.icosa,ce=Je[T]?.accentHex,j=Bt(oe,8,(O,pe)=>pe===0&&ce?ce:Tt(O));return j.visible=!1,j.renderOrder=5,b.add(j),y.set(ae,j),j}const z=new me;z.position.set(0,a+21,-44),c.add(z);let w=null,x="",R="";function M(L){if(!L||L.sigKey===R)return;R=L.sigKey;const T=oo(L);for(let C=0;C<5;C++)o.uniforms.uSolidOuter.value[C].setRGB(T.outer[C][0],T.outer[C][1],T.outer[C][2]),o.uniforms.uSolidInner.value[C].setRGB(T.inner[C][0],T.inner[C][1],T.inner[C][2])}function Q(L=null){const T=L||Xt();return M(T),w&&T.sigKey===x||(w&&(w.userData?.skinnedFamiliar?.dispose?.(),z.remove(w)),x=T.sigKey,w=pa(T,8.2),w.renderOrder=6,z.add(w)),T}let q=!1,k=0,ee=0,K=[];function N(L){return q=!!L,q&&(Q(),c.visible=!0,o.lines.visible=!0),q}const te=new ie,se=new ie,A=new ie;function F(L,{solarNodes:T=[],deepNodes:C=[],audio:ae=0,bass:oe=0,mid:ce=0,treble:j=0,redMode:O=!1,clipHorizon:pe=1,juliaC:X=null,m2Floor:xe=null,camera:ze=null,skyCalendarAnchor:Me=null}={}){const ue=Math.min(.05,L||.016);if(k+=((q?1:0)-k)*Math.min(1,ue*2.8),!q&&k<.008)return k=0,c.visible=!1,o.lines.visible=!1,k;c.visible=!0,o.lines.visible=!0,ee+=ue;const be=Math.max(0,Math.min(1.4,Number(ae)||0)),Ge=Math.max(0,Math.min(1.4,Number(oe)||0)),Ee=Math.max(0,Math.min(1.4,Number(ce)||be)),de=Math.max(0,Math.min(1.4,Number(j)||0)),Xe=O?1:0,le=Q(),Oe=Qt[le.innerSolid]??-1,D=xe?.paletteMode==="spectral"?"spectral":"familiar",S=xe?.tilingId||"auto",P=D==="spectral"||S==="wire"?1:S==="stellation"||S==="stelldual"?.55:.22,E=xe&&xe.m2tOn===!1?0:1,U=Number.isFinite(xe?.freqNorm)?Math.max(0,Math.min(1,xe.freqNorm)):.45,V=Number.isFinite(xe?.glow)?Math.max(.18,Math.min(1,xe.glow)):.62;o.uniforms.uTime.value=ee,o.uniforms.uIntensity.value=k,o.uniforms.uBands.value.set(Ge,Ee,(Ee+de)*.5,de),o.uniforms.uRedMode.value=Xe,o.uniforms.uFamSolidId.value=le.isMinted?Oe:-1,o.uniforms.uFamHeart.value.set(le.palette.heart.hex),o.uniforms.uHeatmapMix.value=P,o.uniforms.uWaveDrive.value=E,o.uniforms.uFreqNorm.value=U,o.uniforms.uFloorGlow.value=V,X&&Number.isFinite(X.re)&&Number.isFinite(X.im)?o.uniforms.uJuliaC.value.set(X.re,X.im):le.mbtiJulia&&o.uniforms.uJuliaC.value.set(le.mbtiJulia.re,le.mbtiJulia.im),o.uniforms.uClipHorizon.value=Math.max(0,Math.min(1,Number(pe))),l.update(ue,{showFade:k,audio:be,bass:Ge,mid:Ee,treble:de,redMode:!!O,designKey:le,m2Floor:xe,solarNodes:T,camera:ze,skyCalendarAnchor:Me});const Z=16*(1+be*.55),fe=[];for(let I=0;I<T.length;I++){const H=T[I],G=m.get(H.spec?.key);if(!G)continue;const i=k>.02&&H.group.visible&&(H.altDeg>1||pe<.25);if(G.holder.visible=i,G.beam.visible=i&&pe>.25,i){const s=H.group.position;G.holder.position.copy(s);const g=(.78+.22*k)*(1+Ge*.22);if(G.holder.scale.setScalar(g),G.stack.children.forEach(h=>Gt(h,ue,Z)),G.beam.visible){const h=G.beam.geometry.attributes.position;h.setXYZ(0,s.x,s.y,s.z),h.setXYZ(1,s.x*.96,a+.5,s.z*.96),h.needsUpdate=!0,G.beamMat.opacity=(.16+be*.24)*k*pe}const r=s.length()||1;fe.push({key:H.spec.key,name:H.spec.name,pos:s,unit:{x:s.x/r,y:s.y/r,z:s.z/r}})}}const Ae=ao(fe);K=Ae.map(I=>`${I.a.name}–${I.b.name} ${I.aspect.name} (${Math.round(I.sepDeg)}°)`);const He=e*.9;for(let I=0;I<f.length;I++){const H=f[I],G=Ae[I];if(G&&k>.04){H.line.visible=!0,te.set(G.a.unit.x,G.a.unit.y,G.a.unit.z).normalize(),se.set(G.b.unit.x,G.b.unit.y,G.b.unit.z).normalize();const i=H.geo.attributes.position;for(let s=0;s<=n;s++){const g=s/n;A.copy(te).lerp(se,g),A.lengthSq()<1e-4&&A.set(0,1,0),A.normalize().multiplyScalar(He),i.setXYZ(s,A.x,A.y,A.z)}i.needsUpdate=!0,H.mat.color.setHex(O?16729139:G.aspect.hex),H.mat.opacity=(.2+G.strength*.28+be*.16)*k}else H.line.visible=!1}y.forEach(I=>{I.visible=!1});const De=C.filter(I=>I.group.visible&&(I.altDeg>6||pe<.25)).sort((I,H)=>H.altDeg-I.altDeg).slice(0,dt.maxHeroDeepSky);for(let I=0;I<De.length;I++){const H=De[I];if(k>.02){const G=W(H.spec?.id);G.visible=!0,G.position.copy(H.group.position),G.scale.setScalar((.85+.15*k)*(1+de*.2)),G.children.forEach(i=>Gt(i,ue,Z*.85))}}if(w){z.visible=k>.02,z.position.y=a+21+Math.sin(ee*.85)*1.4;const I=(.76+.24*k)*(1+Ge*.2);w.scale.setScalar(I),w.userData?.skinnedFamiliar&&w.userData.skinnedFamiliar.step(ue,ee,{speedScale:Z*.85,fade:k,bass:Ge})}return k}return{group:c,setEnabled:N,isEnabled:()=>q,getFade:()=>k,getRealStarCount:()=>o.starCount,getActiveAspects:()=>[...K],ensureConductorFamiliar:Q,showFX:l,update:F}}const rt=Math.PI/180,ke=260;function lo(){const e=document.createElement("canvas");e.width=e.height=64;const a=e.getContext("2d"),t=a.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.24,"rgba(255,252,240,0.92)"),t.addColorStop(.6,"rgba(180,220,255,0.28)"),t.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=t,a.fillRect(0,0,64,64),new ot(e)}function co(e){const a=document.createElement("canvas");a.width=a.height=64;const t=a.getContext("2d");return t.strokeStyle=e,t.lineWidth=3.2,t.beginPath(),t.moveTo(32,10),t.lineTo(54,32),t.lineTo(32,54),t.lineTo(10,32),t.closePath(),t.stroke(),t.fillStyle=e,t.beginPath(),t.arc(32,32,4.5,0,Math.PI*2),t.fill(),new ot(a)}function tt(e,a="#e6f2ff",t=24){const d=document.createElement("canvas");d.width=512,d.height=84;const c=d.getContext("2d");c.font="600 28px system-ui, -apple-system, Segoe UI, sans-serif",c.textAlign="center",c.textBaseline="middle",c.lineWidth=6,c.strokeStyle="rgba(4,7,14,0.92)",c.strokeText(e,256,42),c.fillStyle=a,c.fillText(e,256,42);const o=new Ye(new je({map:new ot(d),transparent:!0,depthWrite:!1,opacity:.92}));return o.scale.set(t,t*(84/512),1),o}function uo(e,a,t=2451545){const d=ba*rt,c=Math.cos(d),o=Math.sin(d),l=new it().set(1,0,0,0,-o,c,0,-c,-o),{colX:u,colY:m,colZ:p}=Zt(e,a),n=new it().set(u[0],m[0],p[0],u[1],m[1],p[1],u[2],m[2],p[2]);let f=n;if(typeof t=="number"&&Math.abs(t-2451545)>36.5){const z=va(t),w=new it().set(z[0][0],z[0][1],z[0][2],z[1][0],z[1][1],z[1][2],z[2][0],z[2][1],z[2][2]);f=new it().multiplyMatrices(n,w)}const y=l.clone().transpose(),b=new it().multiplyMatrices(f,y),W=new St().setFromMatrix3(b);return new ua().setFromRotationMatrix(W)}function fo(e=11.5){const t=new fa().load(xa.moon),d={uMap:{value:t},uHasMap:{value:t?1:0},uPhaseRad:{value:Math.PI},uDayFade:{value:1}},c=new at({uniforms:d,vertexShader:`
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
      varying vec2 vUv;
      void main() {
        #include <logdepthbuf_fragment>
        vec2 p = vUv * 2.0 - 1.0;
        float r2 = dot(p, p);
        if (r2 > 1.0) discard;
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
        float edgeAA = 1.0 - smoothstep(0.94, 1.0, sqrt(r2));
        gl_FragColor = vec4(col, edgeAA * (0.94 * max(lit, 0.28 * uDayFade)));
      }
    `,transparent:!0,depthWrite:!1}),o=new Ke(new Vt(e,e),c);return o.renderOrder=3,{mesh:o,uniforms:d}}function mo(){const e=ke*.985,a=new me,t=new Te({color:6464767,transparent:!0,opacity:.22,depthWrite:!1}),d=new Te({color:8570111,transparent:!0,opacity:.44,depthWrite:!1});for(const n of[-60,-30,0,30,60]){const f=[];for(let y=0;y<=120;y++){const b=Qe(y/120*360,n);f.push(new ie(b.x*e,b.y*e,b.z*e))}a.add(new Le(new ye().setFromPoints(f),n===0?d:t))}for(let n=0;n<360;n+=30){const f=[];for(let y=-12;y<=12;y++){const b=Qe(n,y*7.5);f.push(new ie(b.x*e,b.y*e,b.z*e))}a.add(new Le(new ye().setFromPoints(f),t))}const c=tt("✦ NCP (Polaris)","#9ad2ff",18);c.position.set(0,0,e*.98);const o=tt("✦ SCP","#9ad2ff",15);o.position.set(0,0,-e*.98),a.add(c,o),a.visible=!1;const l=new me,u=[];for(let n=0;n<=144;n++){const f=Sa(n/144*360,0),y=Qe(f.raDeg,f.decDeg);u.push(new ie(y.x*e,y.y*e,y.z*e))}l.add(new Le(new ye().setFromPoints(u),new Te({color:16762968,transparent:!0,opacity:.44,depthWrite:!1}))),l.visible=!0;const m=[];for(let n=0;n<=90;n++){const f=n/90*180,y=f<=90?f:180-f,b=f<=90?0:180,W=Ze(y,b,e);m.push(new ie(W.x,W.y,W.z))}const p=new Le(new ye().setFromPoints(m),new Te({color:5433032,transparent:!0,opacity:.34,depthWrite:!1}));return p.visible=!1,{eqGrid:a,eclipticGrp:l,meridianLine:p}}function po(){const e={uSunDir:{value:new ie(0,-.5,.86)},uBortle:{value:1}},a=new at({uniforms:e,vertexShader:`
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
      #include <logdepthbuf_pars_fragment>
      uniform vec3 uSunDir;
      uniform float uBortle;
      varying vec3 vDir;

      void main() {
        #include <logdepthbuf_fragment>
        vec3 d = normalize(vDir);
        float alt = d.y; // sin(altitude), 0 at horizon, 1 at zenith
        if (alt < -0.02) discard;

        float sunAlt = uSunDir.y;
        float horiz = pow(1.0 - clamp(alt, 0.0, 1.0), 3.2);
        float sunCos = max(0.0, dot(d, normalize(uSunDir)));

        // 1. Daylight factor (sunAlt > -2 deg -> full crisp azure Rayleigh dome)
        float dayF = smoothstep(-0.04, 0.16, sunAlt);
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

        // 3. Bortle 1–9 Urban Skyglow (warm sodium/LED horizon dome washing out faint Milky Way)
        float bNorm = clamp((uBortle - 1.0) / 8.0, 0.0, 1.0);
        vec3 cityGlow = mix(vec3(0.07, 0.08, 0.15), vec3(0.58, 0.32, 0.14), horiz) * (bNorm * bNorm * 0.92);
        float airglow = 0.028 * horiz * (1.0 - dayF);

        vec3 col = dayCol * dayF + twiCol * twiF + (cityGlow + vec3(0.04, 0.08, 0.14) * airglow) * (1.0 - dayF * 0.8);
        float alpha = clamp(dayF * 0.94 + twiF * 0.78 + bNorm * bNorm * (0.34 + 0.48 * horiz) + airglow, 0.0, 0.96);
        // Smooth horizon feather
        alpha *= smoothstep(-0.02, 0.015, alt);
        gl_FragColor = vec4(col, alpha);
      }
    `,side:Jt,transparent:!0,depthWrite:!1}),t=new Ke(new wt(ke*1.45,48,32),a);return t.renderOrder=-2,t.frustumCulled=!1,{mesh:t,uniforms:e}}function ho(e="volcanic_observatory"){const a=new me,t=ke*.96,d=Za(t,e);a.add(d.mesh);const c=Xa(t);a.add(c.mesh);const o=new me,l=[];for(let p=0;p<=144;p++){const n=p/144*Math.PI*2;l.push(new ie(Math.sin(n)*t*.985,.4,-Math.cos(n)*t*.985))}o.add(new Le(new ye().setFromPoints(l),new Te({color:14266975,transparent:!0,opacity:.62,depthWrite:!1})));const u=[];for(let p=0;p<360;p+=15){const n=p*rt,y=p%45===0?5.5:2.6;u.push(new ie(Math.sin(n)*t*.98,.5,-Math.cos(n)*t*.98),new ie(Math.sin(n)*t*.98,.5+y,-Math.cos(n)*t*.98))}return o.add(new ut(new ye().setFromPoints(u),new Te({color:15123572,transparent:!0,opacity:.68,depthWrite:!1}))),[[0,"N","#ff7c6e"],[45,"NE","#e8d094"],[90,"E","#ffd670"],[135,"SE","#e8d094"],[180,"S","#7ef2ff"],[225,"SW","#e8d094"],[270,"W","#ffd670"],[315,"NW","#e8d094"]].forEach(([p,n,f])=>{const y=p*rt,b=tt(n,f,p%90===0?22:15);b.position.set(Math.sin(y)*t*.96,8.8,-Math.cos(y)*t*.96),b.renderOrder=4,o.add(b)}),{groundGroup:a,compassGroup:o,biomeWrap:d,m2Floor:c}}function go(){const e=new me,a=ke*.99,t=new Te({color:5163238,transparent:!0,opacity:.22,depthWrite:!1});for(const c of[15,30,45,60,75]){const o=[];for(let l=0;l<=120;l++){const u=Ze(c,l/120*360,a);o.push(new ie(u.x,u.y,u.z))}e.add(new Le(new ye().setFromPoints(o),t))}for(let c=0;c<360;c+=30){const o=[];for(let l=0;l<=30;l++){const u=Ze(l/30*90,c,a);o.push(new ie(u.x,u.y,u.z))}e.add(new Le(new ye().setFromPoints(o),t))}const d=tt("✦ ZENITH (90°)","#7eeeff",20);return d.position.set(0,a*.98,0),e.add(d),e}function Po({skyGroup:e,milkyWay:a,constLines:t,constNames:d,calculateAllPositions:c,starCatalog:o=null,services:l=null}={}){const u=new me;u.name="nightSkyDomeRoot";const m=lo(),p=po();let n={...ha[0]},f=kt(n),y="auto";const{groundGroup:b,compassGroup:W,biomeWrap:z,m2Floor:w}=ho(f.id),x=go(),{eqGrid:R,eclipticGrp:M,meridianLine:Q}=mo(),q=Ua({radius:ke*.91,onStateChange:()=>{l?.call?.("syncStoryCaption")}}),k=so({domeRadius:ke,floorY:-ke*.96*.14,skyGroup:e,starCatalog:o});x.visible=!0,u.add(p.mesh,b,W,x,R,M,Q,q.group,k.group);let ee=n.bortle,K=!0,N=0,te=null,se="",A=null,F="m2",L=0,T=!0,C=!1,ae=!0,oe=!1,ce=!0,j=!0,O=24610245e-1,pe=-30,X=null;const xe=[{key:"sun",name:"The Sun",targetSys:"solar",color:16773280,size:17,info:"Our G2V main-sequence star — drives twilight, daylight & sky brightness across your horizon."},{key:"moon",name:"The Moon",targetSys:"orbital&planet=earth",color:15133944,size:13.5,info:"Earth’s natural satellite with real topocentric phase — press Fly There to open Earth’s Moon’s-Eye Satellite Theater!"},{key:"mercury",name:"Mercury",targetSys:"solar",color:13156532,size:7.5,info:"Swift innermost planet visible near dusk or dawn twilight."},{key:"venus",name:"Venus",targetSys:"solar",color:16773832,size:11.5,info:"Dazzling Morning/Evening Star (−4.4 mag) shrouded in reflective sulfuric clouds."},{key:"mars",name:"Mars",targetSys:"orbital&planet=mars",color:16743508,size:9.5,info:"The Red Planet — press Fly There to open Mars’s Phobos, Deimos & MRO Orbital Theater!"},{key:"jupiter",name:"Jupiter",targetSys:"orbital&planet=jupiter",color:16768678,size:11,info:"King of Planets — press Fly There to open Jupiter’s Galilean 1:2:4 & Juno Theater!"},{key:"saturn",name:"Saturn",targetSys:"orbital&planet=saturn",color:15782544,size:10,info:"Ringed gas giant — press Fly There to open Saturn’s Cassini Ring & Titan Theater!"},{key:"uranus",name:"Uranus",targetSys:"orbital&planet=uranus",color:8318709,size:7.5,info:"97.77° sideways ice giant — press Fly There to open Uranus’s Orbital Theater!"},{key:"neptune",name:"Neptune",targetSys:"orbital&planet=neptune",color:6067967,size:7.5,info:"Deep azure outermost planet — press Fly There to open Neptune & Retrograde Triton!"}],ze=[],Me=[];let ue=null;xe.forEach(i=>{const s=new me;let g;if(i.key==="moon"){ue=fo(i.size),g=ue.mesh;const _=new Ye(new je({map:m,color:14214399,transparent:!0,opacity:.24,depthWrite:!1,blending:_e}));_.scale.set(i.size*1.9,i.size*1.9,1),s.add(_)}else g=new Ye(new je({map:m,color:i.color,transparent:!0,depthWrite:!1,blending:_e})),g.scale.set(i.size,i.size,1);const r="#"+i.color.toString(16).padStart(6,"0"),h=tt(i.name,r,19);h.position.set(0,i.size*.72+4.5,0);const v=new Ke(new wt(9.5,8,8),new lt({visible:!1}));v.userData.skyPickKind="solar",v.userData.skyPickId=i.key,s.add(g,h,v),u.add(s),Me.push(v),ze.push({spec:i,group:s,sprite:g,label:h,altDeg:0,azDeg:0,raDeg:0,decDeg:0,mag:null,phaseFraction:1,phaseDeg:180,phaseName:""})});const Ue=new me;u.add(Ue);const be=new Map;function Ge(i){if(be.has(i.id))return be.get(i.id);const s=new me,g="#"+(i.color||8319743).toString(16).padStart(6,"0"),r=new Ye(new je({map:m,color:i.color||8319743,transparent:!0,depthWrite:!1,blending:_e}));r.scale.set(9.5,9.5,1);const h=tt(`${i.shortName||i.name} (LIVE)`,g,19);h.position.set(0,8.2,0);const v=new Ke(new wt(9,8,8),new lt({visible:!1}));v.userData.skyPickKind="sat",v.userData.skyPickId=i.id,s.add(r,h,v);const _=new Le(new ye,new Te({color:i.color||8319743,transparent:!0,opacity:.65,depthWrite:!1}));Ue.add(s,_),Me.push(v);const J={spec:i,group:s,sprite:r,label:h,arcLine:_,altDeg:-90,azDeg:0,rangeKm:0,sunlit:!1,altKm:0,velKmS:0};return be.set(i.id,J),J}const Ee=new me;u.add(Ee);const de=[],Xe=new Map;ga.forEach(i=>{const s="#"+i.color.toString(16).padStart(6,"0");Xe.has(s)||Xe.set(s,co(s));const g=new me,r=new Ye(new je({map:Xe.get(s),transparent:!0,depthWrite:!1,opacity:.88}));r.scale.set(8.2,8.2,1);const h=tt(i.name,s,18);h.position.set(0,7.6,0);const v=new Ke(new wt(8.8,8,8),new lt({visible:!1}));v.userData.skyPickKind="deep",v.userData.skyPickId=i.id,g.add(r,h,v),Ee.add(g),Me.push(v),de.push({spec:i,group:g,sprite:r,label:h,altDeg:0,azDeg:0})});let le=null,Oe=null,D=null,S=null;function B(i){if(le)return;le=new me,le.visible=C;const s=i.systems||[],g=new Float32Array(s.length*3),r=new Float32Array(s.length*3),h=new Float32Array(s.length),v=ke*.95;for(let Y=0;Y<s.length;Y++){const he=s[Y],We=Qe(he.ra||0,he.dec||0);g[Y*3]=We.x*v,g[Y*3+1]=We.y*v,g[Y*3+2]=We.z*v;const Ie=La(he.teff);r[Y*3]=Math.min(1,Ie[0]*.65+.35),r[Y*3+1]=Math.min(1,Ie[1]*.85+.25),r[Y*3+2]=Math.min(1,Ie[2]*.85+.25),h[Y]=he.planetCount>=3?5.6:3.8}const _=new ye;_.setAttribute("position",new Fe(g,3)),_.setAttribute("color",new Fe(r,3)),_.setAttribute("aSize",new Fe(h,1));const J=new at({uniforms:{uOpacity:{value:.86},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,vertexColors:!0,blending:_e});S=new Ut(_,J),S.frustumCulled=!1,le.add(S),Oe=g,D=s,u.add(le),V(O)}const P=new Ke(new da(5.5,6.8,36),new lt({color:16768875,transparent:!0,opacity:.94,side:Et,depthWrite:!1}));P.visible=!1,u.add(P);function E(i){return C=!!i,le?le.visible=C:C&&Ea().then(s=>B(s)).catch(()=>{}),C}const U=new St;function V(i){O=i;const s=st(i,n.lon),g=uo(n.lat,s,i);e&&e.quaternion.copy(g);const{colX:r,colY:h,colZ:v}=Zt(n.lat,s);U.set(r[0],h[0],v[0],0,r[1],h[1],v[1],0,r[2],h[2],v[2],0,0,0,0,1),R.quaternion.setFromRotationMatrix(U),M.quaternion.setFromRotationMatrix(U),q.group.quaternion.setFromRotationMatrix(U),le&&le.quaternion.setFromRotationMatrix(U);let _=-30,J=new ie(0,-.5,.86);for(let Ce=0;Ce<ze.length;Ce++){const $=ze[Ce],Ne=ya($.spec.key,i,n.lat,n.lon);if(!Ne){$.group.visible=!1;continue}const{altDeg:ge,azDeg:ve,raDeg:Ve,decDeg:mt,mag:pt,phaseFraction:ne,phaseDeg:we,phaseName:Pe}=Ne,re=Ze(ge,ve,ke*.92);$.group.position.set(re.x,re.y,re.z),$.altDeg=ge,$.azDeg=ve,$.raDeg=Ve,$.decDeg=mt,$.mag=pt,$.phaseFraction=ne,$.phaseDeg=we,$.phaseName=Pe,$.group.visible=!K||ge>-2.5,$.spec.key==="sun"&&(_=ge,J.set(re.x,re.y,re.z).normalize()),$.spec.key==="moon"&&ue&&(ue.uniforms.uPhaseRad.value=we*rt)}pe=_,p.uniforms.uSunDir.value.copy(J),p.uniforms.uBortle.value=ee;const Y=1-Math.max(0,Math.min(1,(_+14)/16)),he=1-Math.max(0,Math.min(1,(_+6)/9)),We=Math.max(.05,1-(ee-1)/8*.9),Ie=Ht(ee);if(ue&&(ue.uniforms.uDayFade.value=.25+.75*he),a&&a.material&&a.material.uniforms&&a.material.uniforms.uOpacity&&(a.material.uniforms.uOpacity.value=.88*Y*We),e)for(let Ce=0;Ce<e.children.length;Ce++){const $=e.children[Ce];if($&&$.isPoints&&$.material&&typeof $.userData.starMagMax=="number"){const Ne=$.userData.starMagMax,ge=Ne===1/0?5.35:Ne-.75,ve=Math.max(0,Math.min(1,(Ie-ge+.45)/1.45));$.material.opacity=.95*he*ve}}t&&t.material&&(t.material.opacity=.3*(.15+.85*he)),S&&S.material&&S.material.uniforms&&S.material.uniforms.uOpacity&&(S.material.uniforms.uOpacity.value=.86*he),Ee.visible=T&&he>.12;for(let Ce=0;Ce<de.length;Ce++){const $=de[Ce],Ne=zt($.spec.ra,$.spec.dec,i),ge=gt(Ne.raDeg,Ne.decDeg,n.lat,s,!0);$.altDeg=ge.altDeg,$.azDeg=ge.azDeg;const ve=Ze(ge.altDeg,ge.azDeg,ke*.93);$.group.position.set(ve.x,ve.y,ve.z),$.group.visible=!K||ge.altDeg>1.5}return{lstDeg:s,sunAltDeg:_,darkFactor:Y,nelm:Ie}}function Z(i,s){if(!s)return null;const g=n.tzOffset??Math.round((n.lon||0)/15);if(i==="solar"){const r=s.spec,h=Je.wm_icosa,v="#"+r.color.toString(16).padStart(6,"0"),_=Ct(r.key,O,n.lat,n.lon,g),J=r.key==="moon"?` · ${s.phaseName} (${Math.round((s.phaseFraction||0)*100)}% lit)`:typeof s.mag=="number"?` · Mag ${s.mag>=0?"+":""}${s.mag.toFixed(1)}`:"";return{id:r.targetSys,isNightSkyTarget:!0,name:r.name,arm:`${n.name} · Solar System (±1′ VSOP87)`,telemetry:`ALT ${s.altDeg>=0?"+":""}${s.altDeg.toFixed(1)}° · AZ ${s.azDeg.toFixed(1)}° (${vt(s.azDeg)})${J} · Rise ${_.riseStr} · Transit ${_.transitStr} · Set ${_.setStr}`,summary:r.info,style:{label:"Solar System",color:r.color,hex:v,operator:h},group:{position:s.group.position.clone()}}}if(i==="deep"){const r=s.spec,h=Je[Yt[r.id]||"solis"]||Je.solis,v="#"+r.color.toString(16).padStart(6,"0"),_=Ct({ra:r.ra,dec:r.dec},O,n.lat,n.lon,g);return{id:r.id,isNightSkyTarget:!0,name:r.name,arm:`${n.name} · Flyable 3D Destination`,telemetry:`ALT ${s.altDeg>=0?"+":""}${s.altDeg.toFixed(1)}° · AZ ${s.azDeg.toFixed(1)}° (${vt(s.azDeg)}) · ${wa(r.ra,r.dec)} · Rise ${_.riseStr} · Transit ${_.transitStr} · Set ${_.setStr}`,summary:`${r.info} Click Fly There → to leave Earth and enter its full 3D simulation!`,style:{label:r.cat,color:r.color,hex:v,operator:h},group:{position:s.group.position.clone()}}}if(i==="sat"){const r=s.spec,h=Je.wm_icosa,v="#"+(r.color||8319743).toString(16).padStart(6,"0");return{id:"orbital&planet=earth",isNightSkyTarget:!0,name:`${r.name} (LIVE SGP4 Pass)`,arm:`${n.name} · Live Overhead Satellite`,telemetry:`ALT +${s.altDeg.toFixed(1)}° · AZ ${s.azDeg.toFixed(1)}° (${vt(s.azDeg)}) · RANGE ${Math.round(s.rangeKm).toLocaleString()} km · HGT ${Math.round(s.altKm)} km · ${s.sunlit?"SUNLIT VISIBLE":"IN EARTH SHADOW"}`,summary:`Real-time NORAD SGP4 overhead pass computed from live CelesTrak orbital elements! Press Fly There → to inspect ${r.shortName||r.name} in Earth's 3D Satellite Theater.`,style:{label:"Live Satellite",color:r.color||8319743,hex:v,operator:h},group:{position:s.group.position.clone()}}}if(i==="nasa"){const r=s.sys,h=Oa(r.teff),v=Je[Ia(r.teff)]||Je.solis,_=Na(r.teff,r.spec),J=Ct({ra:r.ra||0,dec:r.dec||0},O,n.lat,n.lon,g);return{id:r.curatedId||`nasa:${r.slug}`,isNightSkyTarget:!0,name:`${r.host} (${r.planetCount} Exoplanet${r.planetCount>1?"s":""})`,arm:`${n.name} · NASA Archive Host Star`,telemetry:`ALT +${s.altDeg.toFixed(1)}° · AZ ${s.azDeg.toFixed(1)}° (${vt(s.azDeg)}) · ${_} · ${r.distLy?Math.round(r.distLy)+" ly":"Milky Way"} · Transit ${J.transitStr}`,summary:`Confirmed exoplanet host (${r.planets.map(Y=>Y.letter).join(", ")}) discovered via ${r.primaryMethod||"Archive"} (${r.primaryFacility||"NASA"}). Click Fly There → to visit this star in 3D!`,style:{label:"NASA Exoplanet Host",color:parseInt(h.slice(1),16),hex:h,operator:v},group:{position:s.worldPos}}}return null}function fe(i){if(!i)return X=null,P.visible=!1,null;const s=ze.find(r=>r.spec.key===i);if(s)return X={kind:"solar",ref:s},P.visible=!0,P.position.copy(s.group.position),Z("solar",s);const g=de.find(r=>r.spec.id===i);if(g)return X={kind:"deep",ref:g},P.visible=!0,P.position.copy(g.group.position),Z("deep",g);if(be.has(i)){const r=be.get(i);return X={kind:"sat",ref:r},P.visible=!0,P.position.copy(r.group.position),Z("sat",r)}return null}function Ae(i,s=10){const g=String(i||"").trim().toLowerCase(),r=[];for(const h of ze){const v=h.spec.name.toLowerCase();(!g||v.includes(g)||h.spec.key.includes(g))&&r.push({id:h.spec.key,name:h.spec.name,cat:"Solar System",altDeg:h.altDeg,azDeg:h.azDeg,score:v.startsWith(g)?100:60})}for(const h of de){const v=h.spec.name.toLowerCase();(!g||v.includes(g)||h.spec.id.includes(g)||h.spec.cat.includes(g))&&r.push({id:h.spec.id,name:h.spec.name,cat:h.spec.cat,altDeg:h.altDeg,azDeg:h.azDeg,score:v.startsWith(g)?90:50})}return be.forEach(h=>{const v=h.spec.name.toLowerCase();(!g||v.includes(g)||h.spec.id.includes(g))&&r.push({id:h.spec.id,name:`${h.spec.name} (LIVE)`,cat:"Satellite",altDeg:h.altDeg,azDeg:h.azDeg,score:v.startsWith(g)?95:55})}),r.sort((h,v)=>(v.altDeg>0?1:0)-(h.altDeg>0?1:0)||v.score-h.score||h.name.localeCompare(v.name)),r.slice(0,s)}const He=new St,De=new ma,I=new ie;function H(i){const s=Me.filter(r=>r.parent&&r.parent.visible&&r.parent.parent&&r.parent.parent.visible),g=i.intersectObjects(s,!1);if(g.length){const{skyPickId:r}=g[0].object.userData;return fe(r)}if(C&&le&&Oe&&D){le.updateMatrixWorld(!0),He.copy(le.matrixWorld).invert(),De.copy(i.ray).applyMatrix4(He);let r=-1,h=28;for(let v=0;v<D.length;v++){I.set(Oe[v*3],Oe[v*3+1],Oe[v*3+2]);const _=De.distanceSqToPoint(I);if(_<h){const J=I.clone().applyMatrix4(le.matrixWorld);(!K||J.y>4)&&(h=_,r=v)}}if(r>=0){const v=D[r],_=st(O,n.lon),J=gt(v.ra||0,v.dec||0,n.lat,_,!0),Y=Ze(J.altDeg,J.azDeg,ke*.94),he=new ie(Y.x,Y.y,Y.z);return X={kind:"nasa",ref:{sys:v,altDeg:J.altDeg,azDeg:J.azDeg,worldPos:he}},P.visible=!0,P.position.copy(he),Z("nasa",X.ref)}}return X=null,P.visible=!1,null}function G(i,s={}){const g=s.jd||O,r=s.showLabels!==!1,h=V(g);for(let ne=0;ne<ze.length;ne++)ze[ne].label.visible=r;for(let ne=0;ne<de.length;ne++)de[ne].label.visible=r;if(ue&&s.camera&&ue.mesh.lookAt(s.camera.position),Ue.visible=j,j&&typeof s.skySatResolver=="function"){const ne=s.skySatResolver(n.lat,n.lon,g)||[],we=new Set;for(let Pe=0;Pe<ne.length;Pe++){const re=ne[Pe],Se=Ge(re);we.add(re.id),Se.altDeg=re.altDeg,Se.azDeg=re.azDeg,Se.rangeKm=re.rangeKm,Se.sunlit=re.sunlit,Se.altKm=re.altKm,Se.velKmS=re.velKmS;const xt=re.altDeg>1;if(Se.group.visible=xt,Se.label.visible=xt&&r,xt){const Mt=Ze(re.altDeg,re.azDeg,ke*.9);if(Se.group.position.set(Mt.x,Mt.y,Mt.z),Se.sprite.material.opacity=re.sunlit?.98:.45,Array.isArray(re.arcPoints)&&re.arcPoints.length>2){const ea=re.arcPoints.map(Ot=>{const Dt=Ze(Ot.altDeg,Ot.azDeg,ke*.905);return new ie(Dt.x,Dt.y,Dt.z)});Se.arcLine.geometry.dispose(),Se.arcLine.geometry=new ye().setFromPoints(ea),Se.arcLine.visible=!0}else Se.arcLine.visible=!1}else Se.arcLine.visible=!1}be.forEach((Pe,re)=>{we.has(re)||(Pe.group.visible=!1,Pe.arcLine.visible=!1)})}q.update(i);const v=typeof document<"u"&&document.body.classList.contains("night-vision")?1:0,_=l?.getMusicFeed?.(),J=_&&_.active&&_.visualizerOn?_:null,Y=Math.max(0,Math.min(1.4,Math.max(Number(s.audioEnergy)||0,J&&Number(J.amp)||0))),he=Math.max(0,Math.min(1.4,Math.max(Number(s.bassEnergy)||Y,J&&Number(J.bass)||0))),We=Math.max(0,Math.min(1.4,Math.max(Number(s.midEnergy)||Y,J&&Number(J.mid)||0))),Ie=Math.max(0,Math.min(1.4,Math.max(Number(s.trebleEnergy)||Y,J&&Number(J.treble)||0))),Ce=K?Math.max(0,1-N*1.35):0,$=`${Math.floor(O*4)}:${te?.id||""}`;($!==se||!A)&&(se=$,A=Wt(O));const Ne=st(O,n.lon),ge=(ne,we)=>{const Pe=zt(ne,we,O);return gt(Pe.raDeg,Pe.decDeg,n.lat,Ne,!0)},ve={activeShower:A.primaryShower,radiantAltAz:null,cometAltAz:null,cometArchetype:null,supernovaAltAz:null,supernovaColor:null};A.primaryShower&&(ve.radiantAltAz=ge(A.primaryShower.raDeg,A.primaryShower.decDeg));const Ve=te||A.nearbyEvent;if(Ve){const ne=Ca(Ve,O);if(Ve.cometId&&ne){const we=ge(ne.raDeg,ne.decDeg);ve.cometAltAz=te&&we.altDeg<14?{altDeg:22,azDeg:we.azDeg}:we,ve.cometArchetype=Ve.cometArchetype||"great"}if(Ve.supernova&&ne){const we=ge(ne.raDeg,ne.decDeg);ve.supernovaAltAz=te&&we.altDeg<12?{altDeg:24,azDeg:we.azDeg}:we,ve.supernovaColor=Ve.supernova.colorHex||"#fff4d4"}}else if(A.primaryComet){ve.cometAltAz=ge(A.primaryComet.raDeg,A.primaryComet.decDeg);const ne=A.primaryComet.comet?.id;ve.cometArchetype=ne==="ztf2022"||ne==="tsuchinshan"?"emerald":A.primaryComet.comet?.sungrazer||A.primaryComet.comet?.striatedFan?"sungrazer":"great"}k.update(i,{solarNodes:ze,deepNodes:de,audio:Y,bass:he,mid:We,treble:Ie,redMode:v>.5,clipHorizon:Ce,juliaC:s.juliaC||null,m2Floor:s.m2Floor||null,camera:s.camera||null,skyCalendarAnchor:ve}),L+=Math.min(.05,i||.016);const mt=Math.max(0,Math.min(1,(pe+14)/24)),pt=Xt();return w.uniforms.uTime.value=L,w.uniforms.uAudioEnergy.value=Y,w.uniforms.uDayFade.value=mt,w.uniforms.uRedMode.value=v,w.uniforms.uBezelColor&&w.uniforms.uBezelColor.value.set(pt.palette.bezel.hex),w.uniforms.uHeartColor&&w.uniforms.uHeartColor.value.set(pt.palette.heart.hex),z.uniforms.uDayFade.value=mt,z.uniforms.uRedMode.value=v,X&&P.visible&&((X.kind==="solar"||X.kind==="deep"||X.kind==="sat")&&P.position.copy(X.ref.group.position),s.camera&&P.lookAt(s.camera.position)),{...h,observer:n,bortle:ee,nelm:Ht(ee)}}return{root:u,getObserver:()=>({...n}),setObserver:i=>(i&&(n={id:i.id||"custom",name:i.name||`${i.lat.toFixed(2)}°, ${i.lon.toFixed(2)}°`,lat:Math.max(-89.99,Math.min(89.99,Number(i.lat)||0)),lon:((Number(i.lon)||0)+540)%360-180,bortle:i.bortle??ee,tzOffset:i.tzOffset??Math.round((Number(i.lon)||0)/15)},i.bortle!==void 0&&(ee=i.bortle),f=kt({...n,bortle:ee}),z.setBiome(y!=="auto"?y:f.id),V(O)),n),getBiome:()=>f,setBiomeOverride:i=>(y=i||"auto",z.setBiome(y!=="auto"?y:f.id),y),setBortle:i=>(ee=Math.max(1,Math.min(9,Number(i)||1)),f=kt({...n,bortle:ee}),z.setBiome(y!=="auto"?y:f.id),V(O),ee),getBortle:()=>ee,setAltAzGrid:i=>(ae=!!i,x.visible=ae,ae),getAltAzGrid:()=>ae,setEqGrid:i=>(oe=!!i,R.visible=oe,oe),getEqGrid:()=>oe,setEcliptic:i=>(ce=!!i,M.visible=ce,Q.visible=ce,ce),getEcliptic:()=>ce,setSatPasses:i=>(j=!!i,Ue.visible=j,j),getSatPasses:()=>j,setDeepTargets:i=>(T=!!i,Ee.visible=T,T),getDeepTargets:()=>T,setFloorMode:i=>(F=["m2","biome","off"].includes(i)?i:"m2",K=F!=="off",b.visible=K,w.uniforms.uM2Enabled.value=F==="m2"?1:0,V(O),F),getFloorMode:()=>F,setEnclosureFactor:(i=0)=>{const s=Math.max(0,Math.min(1,Number(i)||0));N=s;const g=Math.max(0,Math.min(1,1-s*1.45)),r=Math.max(0,Math.min(1,1-Math.max(0,s-.25)*1.55));w.uniforms.uOpacity&&(w.uniforms.uOpacity.value=g),w.mesh?.material&&(w.mesh.material.depthWrite=g>.92),w.mesh&&(w.mesh.visible=K&&g>.02),z.uniforms.uOpacity&&(z.uniforms.uOpacity.value=r),z.mesh?.material&&(z.mesh.material.depthWrite=r>.92),z.mesh&&(z.mesh.visible=K&&r>.02),b.visible=K&&(g>.02||r>.02)},setIptShow:i=>{const s=!!i,g=k.isEnabled();return k.setEnabled(s),s&&!g?(x.visible=!1,R.visible=!1,M.visible=!1,Q.visible=!1):!s&&g&&(x.visible=ae,R.visible=oe,M.visible=ce,Q.visible=ce),s},getIptShow:()=>k.isEnabled(),showFX:k.showFX,setHistoricalEvent:i=>(te=i||null,se="",te),getActiveSkyCalendar:()=>({...A||Wt(O),activeHistoricalEvent:te}),setGround:i=>(F=i?F==="off"?"m2":F:"off",K=F!=="off",b.visible=K,w.uniforms.uM2Enabled.value=F==="m2"?1:0,V(O),K),getGround:()=>K,setNasaHosts:E,getNasaHosts:()=>C,setConstellations:i=>(t&&(t.visible=!!i),d&&(d.visible=!!i),!!i),getSunAltDeg:()=>pe,getLiveSkyHarmonics:()=>{const i=st(O,n.lon),s=ze.map(r=>({key:r.spec.key,name:r.spec.name,altDeg:Number.isFinite(r.altDeg)?r.altDeg:-45,azDeg:Number.isFinite(r.azDeg)?r.azDeg:0,visible:(r.altDeg||-45)>-2.5,mag:r.mag,phaseFraction:r.phaseFraction}));let g=null;if(X&&X.ref){const r=X.ref;X.kind==="solar"?g={kind:"solar",id:r.spec.key,name:r.spec.name,altDeg:r.altDeg||0,azDeg:r.azDeg||0}:X.kind==="deep"?g={kind:"deep",id:r.spec.id,name:r.spec.name,altDeg:r.altDeg||0,azDeg:r.azDeg||0,cat:r.spec.cat||""}:X.kind==="nasa"&&(g={kind:"nasa",id:r.sys.slug,name:r.sys.host,altDeg:r.altDeg||0,azDeg:r.azDeg||0})}return{lstDeg:i,lat:n.lat,lon:n.lon,observerName:n.name,sunAltDeg:pe,bodies:s,selected:g}},getEquatorialCamAngles:(i,s)=>{const g=st(O,n.lon),r=zt(i,s,O),h=gt(r.raDeg,r.decDeg,n.lat,g,!0);return{theta:h.azDeg*rt,phi:Math.max(.1,Math.min(1.48,Math.PI*.5-h.altDeg*rt)),altDeg:h.altDeg,azDeg:h.azDeg}},starStories:q,searchTargets:Ae,selectTarget:fe,pick:H,update:G}}export{uo as computeSkyGroupQuaternion,Po as createNightSkyDome};
