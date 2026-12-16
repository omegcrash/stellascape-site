import{l as it,r as nt,p as st,g as oe,S as lt,c as ct}from"./caveCatalog-DISOCFuR.js";import{G as Ne,f as Ie,C as F,c as K,d as q,u as Oe,e as Y,h as ge,j as se,B as We,n as Ee,x as ut,V as X,L as dt,o as mt}from"./three.module-ClO8l6ZV.js";const $=Math.PI/180,Ue=.01720209895,qe=[{id:"halley",name:"1P/Halley",shortName:"Halley",q:.5871,e:.96728,i:162.24,node:58.42,peri:111.33,T:244647096e-2,nucleusKm:11,comaCol:6484704,ionCol:5023999,dustCol:16770224,activity:1.25,meteorStream:{name:"Orionids & η Aquariids",peakDate:"May 6 & Oct 21",color:7526655},note:"75.3-yr retrograde king of periodic comets (parent of Orionid & η Aquariid showers)"},{id:"encke",name:"2P/Encke",shortName:"Encke",q:.336,e:.8483,i:11.78,node:334.57,peri:186.54,T:2460240,nucleusKm:4.8,comaCol:5828808,ionCol:4891391,dustCol:16767132,activity:.95,meteorStream:{name:"Taurids",peakDate:"Nov 5–12",color:16762994},note:"Shortest-period bright comet (3.30 yr, plunges inside Mercury; parent of Taurids)"},{id:"c67p",name:"67P/Churyumov–Gerasimenko",shortName:"67P (Rosetta)",q:1.241,e:.6409,i:7.04,node:50.14,peri:12.78,T:24595205e-1,nucleusKm:4.1,comaCol:8186080,ionCol:6075135,dustCol:16768434,activity:.85,bilobed:!0,note:'ESA Rosetta target with iconic bilobed "rubber ducky" nucleus & sunlit jets'},{id:"swifttuttle",name:"109P/Swift–Tuttle",shortName:"Swift-Tuttle",q:.9595,e:.9632,i:113.45,node:139.38,peri:152.98,T:24489688e-1,nucleusKm:26,comaCol:7006424,ionCol:5286143,dustCol:16769716,activity:1.15,meteorStream:{name:"Perseids",peakDate:"Aug 12–13",color:8841471},note:"26-km giant parent comet of the annual Perseid meteor shower (Aug 12–13)"},{id:"tempeltuttle",name:"55P/Tempel–Tuttle",shortName:"Tempel-Tuttle",q:.9766,e:.9055,i:162.49,node:235.26,peri:172.5,T:24508725e-1,nucleusKm:3.6,comaCol:6743772,ionCol:5416703,dustCol:16768688,activity:.9,meteorStream:{name:"Leonids",peakDate:"Nov 17–18",color:16758892},note:"33.2-yr parent of the Leonid meteor storms (Nov 17–18; returns May 2031)"},{id:"halebopp",name:"C/1995 O1 (Hale–Bopp)",shortName:"Hale-Bopp",q:.9141,e:.99509,i:89.43,node:282.47,peri:130.59,T:24505396e-1,nucleusKm:60,comaCol:7403754,ionCol:3972863,dustCol:16771759,activity:1.65,sodiumTail:!0,note:"Great Comet of 1997 (~60 km nucleus) — iconic blue ion, golden dust & rare sodium tails"},{id:"neowise",name:"C/2020 F3 (NEOWISE)",shortName:"NEOWISE",q:.2947,e:.99918,i:128.94,node:61.01,peri:37.28,T:245903418e-2,nucleusKm:5,comaCol:8450776,ionCol:5023487,dustCol:16765562,activity:1.45,striatedFan:!0,note:"Blazing 2020 naked-eye comet with sweeping striated golden dust fan"},{id:"tsuchinshan",name:"C/2023 A3 (Tsuchinshan–ATLAS)",shortName:"Tsuchinshan-ATLAS",q:.3914,e:.9999,i:139.11,node:21.56,peri:308.49,T:246058124e-2,nucleusKm:2,comaCol:8188132,ionCol:5419263,dustCol:16770218,activity:1.35,antiTail:!0,note:"October 2024 Great Comet featuring a razor-sharp sunward anti-tail needle"},{id:"ztf2022",name:"C/2022 E3 (ZTF · Green Anti-Tail)",shortName:"C/2022 E3 (ZTF)",q:1.1122,e:1.00027,i:109.17,node:302.56,peri:145.82,T:245995728e-2,nucleusKm:1,comaCol:3604378,ionCol:4634879,dustCol:16770738,activity:1.2,antiTail:!0,note:"Iconic emerald-green C2 coma & crisp sunward optical anti-tail spike (Jan 2023)"},{id:"hyakutake",name:"C/1996 B2 (Hyakutake)",shortName:"Hyakutake",q:.2302,e:.99989,i:124.92,node:188.05,peri:130.18,T:24502049e-1,nucleusKm:4.2,comaCol:5175039,ionCol:3053823,dustCol:16769208,activity:1.45,ionDisconnect:!0,note:"Record 500-million-km electric-blue ion tail & vivid magnetic disconnection events"},{id:"mcnaught",name:"C/2006 P1 (McNaught)",shortName:"McNaught",q:.1707,e:.99992,i:77.84,node:267.41,peri:155.98,T:24541133e-1,nucleusKm:25,comaCol:9105628,ionCol:5023999,dustCol:16765042,activity:1.75,striatedFan:!0,note:"Great Comet of 2007 (mag −5.5, visible in daylight!) with vast striated Finson–Probstein dust fan"},{id:"holmes",name:"17P/Holmes (Mega-Outburst)",shortName:"17P/Holmes",q:2.0532,e:.4324,i:19.09,node:326.86,peri:24.27,T:24542248e-1,nucleusKm:3.4,comaCol:16764792,ionCol:16758872,dustCol:16766600,activity:1.55,outburstShell:!0,note:"Oct 2007 million-fold outburst — spherical golden dust coma briefly grew larger than the Sun!"},{id:"lovejoy",name:"C/2011 W3 (Lovejoy · Sungrazer)",shortName:"Lovejoy (Sungrazer)",q:.00555,e:.99993,i:134.36,node:326.37,peri:53.51,T:245591151e-2,nucleusKm:.5,comaCol:16773320,ionCol:9492735,dustCol:16770216,activity:1.85,sungrazer:!0,note:"Kreutz Sungrazer — skimmed 140,000 km through the solar corona and emerged with a headless ribbon tail!"},{id:"elstpizarro",name:"133P/Elst–Pizarro (Main-Belt Comet)",shortName:"133P (Main-Belt)",q:2.64,e:.1652,i:1.39,node:160.12,peri:131.65,T:2458340,nucleusKm:3.8,comaCol:14209732,ionCol:10406120,dustCol:16769208,activity:.72,mainBelt:!0,note:"Active asteroid / Main-Belt Comet orbiting between Mars & Jupiter that sprouts a dusty tail from buried ice"},{id:"borisov",name:"2I/Borisov (Interstellar)",shortName:"2I/Borisov",q:2.0066,e:3.3565,i:44.05,node:308.15,peri:209.13,T:245882605e-2,nucleusKm:.8,comaCol:7135487,ionCol:5943039,dustCol:15653058,activity:1.05,hyperbolic:!0,note:"First active interstellar comet (e = 3.36, CO-rich ice from another star system)"},{id:"atlas3i",name:"3I/ATLAS (Interstellar)",shortName:"3I/ATLAS",q:1.356,e:6.139,i:175.11,node:322.16,peri:128.01,T:246097798e-2,nucleusKm:2.5,comaCol:7402751,ionCol:5424383,dustCol:16048056,activity:1.2,hyperbolic:!0,note:"Third confirmed interstellar object (e = 6.14, blazing hyperbolic plunge in late 2025)"},{id:"great1577",name:"C/1577 V1 (Great Comet of 1577)",shortName:"Great Comet 1577",q:.1775,e:.9999,i:104.88,node:31.24,peri:255.67,T:229735145e-2,nucleusKm:18,comaCol:16771248,ionCol:6469887,dustCol:16765048,activity:1.75,striatedFan:!0,historical:!0,note:"Tycho Brahe measured zero diurnal parallax in 1577, shattering Aristotle’s crystalline spheres forever"},{id:"great1811",name:"C/1811 F1 (Great Comet of 1811)",shortName:"Great Comet 1811",q:1.0354,e:.99512,i:106.93,node:143.09,peri:65.41,T:238276825e-2,nucleusKm:35,comaCol:8189152,ionCol:5023999,dustCol:16770216,activity:1.7,historical:!0,note:"Immortalized in Tolstoy’s War and Peace — vast 1.8-million-km coma visible to the naked eye for 260 days"},{id:"great1882",name:"C/1882 R1 (Great September Comet)",shortName:"Great Comet 1882",q:.00775,e:.9999,i:142.01,node:347.66,peri:69.59,T:240870622e-2,nucleusKm:50,comaCol:16774352,ionCol:8046847,dustCol:16766592,activity:2.1,sungrazer:!0,striatedFan:!0,historical:!0,note:"King of Kreutz Sungrazers — blazed at mag −17 beside the Sun in broad daylight before splitting into 5 nuclei"},{id:"ikeyaseki",name:"C/1965 S1 (Ikeya–Seki)",shortName:"Ikeya-Seki 1965",q:.00778,e:.99991,i:141.86,node:346.99,peri:69.05,T:243905468e-2,nucleusKm:5,comaCol:16773316,ionCol:7259391,dustCol:16765556,activity:1.95,sungrazer:!0,striatedFan:!0,historical:!0,note:"Brightest comet of the 20th century (mag −10) — Kreutz sibling of 1882 visible in midday skies over Japan"}];function ht(e){const o=e.node*$,t=e.peri*$,r=e.i*$,a=Math.cos(o),i=Math.sin(o),s=Math.cos(t),h=Math.sin(t),u=Math.cos(r),g=Math.sin(r);return[a*s-i*h*u,-a*h-i*s*u,i*s+a*h*u,-i*h+a*s*u,h*g,s*g]}function ft(e,o){const t=e.P6||ht(e),r=o-e.T;let a,i,s,h;if(e.e<1){const f=e.q/(1-e.e),R=Ue/Math.pow(f,1.5),b=2*Math.PI/R;let d=r/b%1;d>.5&&(d-=1),d<-.5&&(d+=1),d*=2*Math.PI;let v=d+e.e*Math.sin(d);for(let x=0;x<40;x++){const T=(v-e.e*Math.sin(v)-d)/Math.max(1e-6,1-e.e*Math.cos(v));if(v-=Math.max(-.5,Math.min(.5,T)),Math.abs(T)<1e-10)break}const n=Math.sin(v),w=Math.cos(v),m=Math.sqrt(Math.max(1e-9,1-e.e*e.e));a=f*(w-e.e),i=f*m*n,s=-n,h=m*w}else{const f=e.q/(e.e-1),b=Ue/Math.pow(f,1.5)*r;let d=Math.asinh(b/e.e);for(let m=0;m<40;m++){const x=e.e*Math.sinh(d)-d-b,T=e.e*Math.cosh(d)-1,P=x/Math.max(1e-6,T);if(d-=Math.max(-1,Math.min(1,P)),Math.abs(P)<1e-10)break}const v=Math.cosh(d),n=Math.sinh(d),w=Math.sqrt(e.e*e.e-1);a=f*(e.e-v),i=f*w*n,s=-n,h=w*v}const u=t[0]*a+t[1]*i,g=t[2]*a+t[3]*i,l=t[4]*a+t[5]*i,c=Math.hypot(u,g,l)||1e-9,D=t[0]*s+t[1]*h,p=t[2]*s+t[3]*h,M=t[4]*s+t[5]*h,k=Math.hypot(D,p,M)||1;return{x:u,y:g,z:l,r:c,vx:D/k,vy:p/k,vz:M/k}}function pt(e,o=1){const t=Math.max(.12,e),r=1/(1+Math.pow(t/3.4,3.2)),a=Math.pow(1/t,1.85);return Math.min(2.6,o*(.06/Math.sqrt(t)+1.15*a*r))}const Be=23.4392911*$;function Ke(e,o,t=null){const r=ft(e,o);let a,i,s;if(t&&Number.isFinite(t.x)&&Number.isFinite(t.y))a=t.x,i=t.y,s=t.z||0;else{const b=o-2451545,d=(100.46435+.985609101*b)*$,v=(357.52911+.98560028*b)*$,n=1.00014-.01671*Math.cos(v)-14e-5*Math.cos(2*v),w=d+(1.9146*Math.sin(v)+.02*Math.sin(2*v))*$;a=n*Math.cos(w),i=n*Math.sin(w),s=0}const h=r.x-a,u=r.y-i,g=r.z-s,l=Math.hypot(h,u,g)||1e-6,c=Math.cos(Be),D=Math.sin(Be),p=h,M=u*c-g*D,k=u*D+g*c,f=(Math.atan2(M,p)/$%360+360)%360,R=Math.asin(Math.max(-1,Math.min(1,k/l)))/$;return{raDeg:f,decDeg:R,distEarthAU:l,distSunAU:r.r,activity:pt(r.r,e.activity||1)}}const Ge={tetrahedron:144.72,cube:136.1,octahedron:172.06,icosahedron:210.42,dodecahedron:183.58},gt={tetrahedron:"triangle",cube:"square",octahedron:"squaretri",icosahedron:"goldtri",dodecahedron:"penrose"},vt={tetrahedron:"Triangles {3,6}",cube:"Squares {4,4}",octahedron:"Square + Triangle",icosahedron:"Golden Triangles",dodecahedron:"Penrose Rhombs"},De=[212,173,85],yt=[127,203,182],J=Math.PI/180,ze=180/Math.PI,Ae={ei:.7946544722917661,sn:.5773502691896257,tf:.3333333333333333},ue={fire:90,earth:210,space:150},bt=150,St=.72;function ke(e,o){return(e%o+o)%o}function Ye(e,o){return[e[0]*o[0]+e[1]*o[2],e[0]*o[1]+e[1]*o[3],e[2]*o[0]+e[3]*o[2],e[2]*o[1]+e[3]*o[3]]}function Ve(e,o){const t=Math.max(0,Math.min(4,e)),r=Math.cosh(t*.5),a=Math.sinh(t*.5),i=Math.cos(o),s=Math.sin(o);return[r+a*i,a*s,a*s,r-a*i]}function Mt(e){const o=Math.atan2(e[2]-e[1],e[0]+e[3]),t=Math.cos(-o),r=Math.sin(-o),a=Ye([t,-r,r,t],e),i=2*Math.acosh(Math.max(1,.5*(a[0]+a[3]))),s=i>1e-5?ke(Math.atan2(a[1],.5*(a[0]-a[3]))*ze,360):0;return{L:i,theta:s,phi:o*ze}}function wt(e="INFP-Λ",o=60,t=.45){const r=String(e||"INFP").toUpperCase().replace(/[^EISNTFJP]/g,""),a=r.length>=4?r.slice(0,4):"INFP",i=(a[0]==="E"?1:-1)*Ae.ei,s=(a[1]==="S"?1:-1)*Ae.sn,h=(a[2]==="T"?1:-1)*Ae.tf,u=(a[3]==="J"?1:-1)*.75,g=i*Math.cos(ue.space*J)+s*Math.cos(ue.earth*J)+h*Math.cos(ue.fire*J),l=i*Math.sin(ue.space*J)+s*Math.sin(ue.earth*J)+h*Math.sin(ue.fire*J),c=Math.hypot(g,l),D=St*Math.tanh(c*1.15),p=.5*(1-u),M=c>1e-4?ke(Math.atan2(l,g)*ze,360):0,k=ke(M+bt*p,360),f=Ve(D,k*J),R=Ve(Math.max(.15,Math.min(1.1,Number(t)||.45)),ke(Number(o)||0,360)*J),b=Ye(R,f),{L:d,theta:v,phi:n}=Mt(b),w=Math.max(.84,Math.min(1.08,.86+.22*((d-.25)/1.15))),m=(v+2*n)*J,x=w*Math.cos(m),T=w*Math.sin(m),P=.5*x-.25*(x*x-T*T),W=.5*T-.5*x*T;let U="Balanced";return d>=.95?U="Resonant":d<=.45?U="Suppressed":(Math.abs(n)>=3||w>1)&&(U="Sheared"),{mbti:a,mbtiLabel:`${a}-Λ`,re:P,im:W,L:d,theta:v,phi:n,r:w,state:U}}const Re=new Set;let Z={baseSkinOverride:null,shellSkinsOverride:null,edgeSkinOverride:void 0,coreSkinOverride:void 0,bezelSkinOverride:void 0};function N(e){return Math.max(0,Math.min(255,Math.round(Number(e)||0)))}function Ce(e,o="#d4ad55"){return!Array.isArray(e)||e.length<3?o:"#"+e.slice(0,3).map(t=>N(t).toString(16).padStart(2,"0")).join("")}function _e(e,o="212, 173, 85"){return!Array.isArray(e)||e.length<3?o:`${N(e[0])}, ${N(e[1])}, ${N(e[2])}`}function xt(e,o=[140,210,255]){if(!e)return o;const t=String(e).split(",").map(r=>parseFloat(r.trim()));return t.length===3&&t.every(Number.isFinite)?t:o}function fe(e,o,t){return[e[0]+(o[0]-e[0])*t,e[1]+(o[1]-e[1])*t,e[2]+(o[2]-e[2])*t]}function de(e,o){const t=[N(e[0]),N(e[1]),N(e[2])];return{rgb:t,unit:[t[0]/255,t[1]/255,t[2]/255],hex:Ce(t,o),cssRgb:_e(t)}}function Je(e=null,o=null){const t=e!==null?e:it(),r=Z.baseSkinOverride!=null||Array.isArray(Z.shellSkinsOverride)||Z.edgeSkinOverride!==void 0||Z.coreSkinOverride!==void 0||Z.bezelSkinOverride!==void 0,a=o!==null?o:r?Z:t?.tryOnPreview||Z,i=t?.innerSolid||"icosahedron",s=t?.secondSolid||"octahedron",h=t?.chirality||"outward",u=t?.spinSign||(h==="inward"?-1:1),g=Array.isArray(t?.nestingOrder)&&t.nestingOrder.length>=2?[...t.nestingOrder]:[i,s,"cube","tetrahedron","dodecahedron"],l=[...g].reverse(),c=nt(t||{skinId:"harmonic_crystal"},{baseSkinOverride:a?.baseSkinOverride??null,shellSkinsOverride:a?.shellSkinsOverride??null,edgeSkinOverride:a?.edgeSkinOverride,coreSkinOverride:a?.coreSkinOverride,bezelSkinOverride:a?.bezelSkinOverride,facetTattooOverride:a?.facetTattooOverride,customPlateOverride:a?.customPlateOverride}),D=st(t?.preferredSkyDateIso||t?.forgedAt),p=c.edgeSkinId?oe(c.edgeSkinId):null,M=c.coreSkinId?oe(c.coreSkinId):oe(c.shellIds[0]),k=c.bezelSkinId?oe(c.bezelSkinId):oe(c.shellIds[4]||c.shellIds[0]),f=g.map((ee,te)=>{const E=oe(c.shellIds[te]||c.shellIds[0]),G=xt(lt[ee]?.colorRgb,[140,210,255]),ne=E.useElementColors?G:E.facetBase,ae=E.useElementColors?fe(G,[255,255,255],.52):E.facetHighlight,B=p?p.edgeColor:E.useElementColors?fe(G,[255,255,255],.36):E.edgeColor,V=p?p.edgeOpacity:E.edgeOpacity;return{index:te,solidName:ee,skinId:E.id,skinName:E.name,useElementColors:!!E.useElementColors,facetBase:[N(ne[0]),N(ne[1]),N(ne[2])],facetHighlight:[N(ae[0]),N(ae[1]),N(ae[2])],edgeColor:[N(B[0]),N(B[1]),N(B[2])],facetOpacity:E.facetOpacity,edgeOpacity:V,metallic:E.metallic,specularStrength:E.specularStrength,iridescent:!!E.iridescent,wireOnly:!!E.wireOnly}}),R=c.shellIds.every(ee=>ee===c.shellIds[0])&&!c.edgeSkinId&&!c.coreSkinId&&!c.bezelSkinId,b=oe(c.shellIds[4]||c.shellIds[0]),d=oe(c.shellIds[0]),v=f.every(ee=>ee.useElementColors)&&!c.edgeSkinId&&!c.coreSkinId&&!c.bezelSkinId,n=f[f.length-1]||f[0],w=f[0],m=v?Array.isArray(t?.accentRgb)?t.accentRgb:n.facetBase:fe(n.facetBase,n.facetHighlight,.24),x=v?w.facetBase:fe(w.facetBase,w.facetHighlight,.16),T=n.facetHighlight,P=p?p.edgeColor:n.edgeColor,W=M.coreColor||[255,226,156],U=k.bezelColor||De,z=Ge[i]||183.58,_=Ge[s]||144.72,Q=t?.mint?.shortSig?parseInt(t.mint.shortSig.slice(0,4),16)/65535:.35,C=z*.78+_*.22,y=t?.tier||"free",L=!ct(c,y,{studioUnlock:!1}),le=R?b.name:`${d.name.split(" ")[0]} · ${b.name.split(" ")[0]} Forge`,ce=[t?.mint?.mintId||t?.key||"none",i,s,h,c.shellIds.join(","),c.edgeSkinId||"",c.coreSkinId||"",c.bezelSkinId||"",c.facetTattooId||"none",c.customPlateDataUrl?String(c.customPlateDataUrl.length):""].join("|"),re=t?.code||t?.archetype?.code||"INFP-Λ",ie=t?.archetypeTitle||t?.archetype?.title||"The Deep-Sky Dreamer",A=wt(re,60,.45);return{op:t,isMinted:!!t,name:t?.name||"Earth Observer",mbtiCode:re,archetypeTitle:ie,mbtiJulia:A,isTryOn:L,lookLabel:le,swatchCss:b.swatchCss,innerSolid:i,secondSolid:s,chirality:h,spinSign:u,nestingOrder:g,outerToInner:l,tiling:gt[i]||"goldtri",tilingLabel:vt[i]||"Golden Triangles",freqHz:C,sigSeed:Q,astral:D,appearance:c,facetTattooId:c.facetTattooId||"none",customPlateDataUrl:c.customPlateDataUrl||null,useElementColors:v,shells:f,palette:{shell:de(m,"#ec8c6e"),shellSecondary:de(x,"#c87c62"),shellHighlight:de(T,"#ffe6d6"),edge:de(P,"#ffd8c2"),heart:de(W,"#12e090"),bezel:de(U,"#d4ad55")},sigKey:ce}}function kt(e=null){if(typeof document>"u"||!document.documentElement)return;const o=e||Je(),t=document.documentElement.style,r=o.palette;if(t.setProperty("--fam-shell",r.shell.hex),t.setProperty("--fam-shell-rgb",r.shell.cssRgb),t.setProperty("--fam-edge",r.edge.hex),t.setProperty("--fam-edge-rgb",r.edge.cssRgb),t.setProperty("--fam-heart",r.heart.hex),t.setProperty("--fam-heart-rgb",r.heart.cssRgb),t.setProperty("--fam-bezel",r.bezel.hex),t.setProperty("--fam-bezel-rgb",r.bezel.cssRgb),o.useElementColors)t.setProperty("--brass",Ce(De)),t.setProperty("--brass-rgb",_e(De)),t.setProperty("--verd",Ce(yt));else{const a=r.bezel.rgb,s=(.299*a[0]+.587*a[1]+.114*a[2])/255<.45?fe(a,r.edge.rgb,.65):a;t.setProperty("--brass",Ce(s)),t.setProperty("--brass-rgb",_e(s)),t.setProperty("--verd",r.heart.hex)}}function Wt(){return{...Z}}function Ct(e={}){return Z={baseSkinOverride:e.baseSkinOverride??null,shellSkinsOverride:Array.isArray(e.shellSkinsOverride)?[...e.shellSkinsOverride]:null,edgeSkinOverride:e.edgeSkinOverride,coreSkinOverride:e.coreSkinOverride,bezelSkinOverride:e.bezelSkinOverride},Et()}function qt(){return Ct({baseSkinOverride:null,shellSkinsOverride:null,edgeSkinOverride:void 0,coreSkinOverride:void 0,bezelSkinOverride:void 0})}function Et(){const e=Je();return kt(e),Re.forEach(o=>{try{o(e)}catch{}}),typeof window<"u"&&typeof CustomEvent=="function"&&window.dispatchEvent(new CustomEvent("stellascape-familiar-design-key",{detail:e})),e}function Kt(e){return typeof e!="function"?()=>{}:(Re.add(e),()=>Re.delete(e))}function Yt({querySystem:e=null,storedSystem:o=null,hasFamiliar:t=!1}={}){const r=typeof e=="string"?e.trim():"";return r||(t?"sky":(typeof o=="string"?o.trim():"")||"cave")}const Pe={aurora:["curtains","corona","steve","pulsating","dunes"],sprites:["auto","jellyfish","carrot","column","angel","giganticjet","elves"],meteors:["auto","shower","earthgrazer","bolide","storm"],comet:["great","emerald","sungrazer"],halo:["halo22","pillars","corona_ring"]},Le={"aurora:curtains":{id:"aurora:curtains",family:"aurora",variant:"curtains",kicker:"AURORA · DRAPERY CURTAINS",title:"Geomagnetic Silk Curtains",altitude:"95 – 300 km · Lower Thermosphere",spectrum:"O I 557.7 nm (emerald) · O I 630.0 nm (crimson-violet)",cue:"aurora_surge",tags:["#aurora","#curtains","#geomagnetic"],science:"Solar-wind electrons spiral down Earth’s dipole field lines and excite atomic oxygen, carving sharp bright lower borders where atmospheric density rises steeply.",familiarVoice:e=>"Look up with me — the magnetic roof of our home is singing. Solar electrons are braiding straight down the field lines above our floor, turning oxygen into living silk."},"aurora:corona":{id:"aurora:corona",family:"aurora",variant:"corona",kicker:"AURORA · MAGNETIC ZENITH",title:"Zenith Aurora Corona",altitude:"100 – 400 km · Magnetic Zenith",spectrum:"Perspective-converging parallel field rays",cue:"aurora_surge",tags:["#aurora","#corona","#zenith"],science:"When an auroral substorm sweeps directly overhead, parallel vertical rays appear by perspective to burst outward from a single crown — the magnetic zenith.",familiarVoice:e=>"Stand right beneath the crown with me! Those rays are completely parallel, yet from our terrace they open like a cathedral rose window straight above our heads."},"aurora:steve":{id:"aurora:steve",family:"aurora",variant:"steve",kicker:"SUB-AURORAL · OPTICAL PHENOMENON",title:"STEVE & Picket Fence",altitude:"130 – 450 km · Sub-Auroral Ion Drift",spectrum:"Mauve-purple thermal continuum + 557.7 nm green picket bars",cue:"aurora_surge",tags:["#steve","#picketfence","#aurora"],science:'Strong Thermal Emission Velocity Enhancement (STEVE) is a 6 km/s river of superheated plasma flowing westward across the sub-auroral sky, accompanied by rhythmic green "picket fence" bars below.',familiarVoice:e=>"That mauve ribbon isn’t ordinary aurora at all — it’s a supersonic river of glowing plasma tearing across our quiet latitude, with emerald picket-fence bars marching underneath."},"aurora:pulsating":{id:"aurora:pulsating",family:"aurora",variant:"pulsating",kicker:"AURORA · DIFFUSE PATCHES",title:"Pulsating Aurora Patches",altitude:"85 – 115 km · Chorus-Wave Precipitation",spectrum:"Soft cyan-emerald broad patches · slow 3–4 s harmonic swell",cue:"aurora_surge",tags:["#aurora","#pulsating","#choruswaves"],science:'Driven by magnetospheric "chorus" radio waves scattering high-energy electrons into the mesopause, broad translucent patches drift and breathe softly across the post-midnight sky.',familiarVoice:e=>"Breathe slow with this one. Distant magnetospheric chorus waves are tapping the upper air like soft mallets, making the whole dark vault glow and sigh in slow tides."},"aurora:dunes":{id:"aurora:dunes",family:"aurora",variant:"dunes",kicker:"AURORA · GRAVITY-WAVE RIPPLES",title:"The Dunes (Mesospheric Ripples)",altitude:"~100 km · Mesospheric Waveguide",spectrum:"Horizontal O I 557.7 nm parallel wave crests",cue:"aurora_surge",tags:["#aurora","#dunes","#gravitywaves"],science:'Discovered by citizen scientists in 2018, "The Dunes" trace horizontal atmospheric gravity waves — invisible ocean swells of oxygen density lit from within by auroral electrons.',familiarVoice:e=>"My favorite rare visitor at home: horizontal sand dunes painted across the edge of space! You’re seeing real waves in the upper atmosphere made luminous by starlight and solar wind."},"sprites:jellyfish":{id:"sprites:jellyfish",family:"sprites",variant:"jellyfish",kicker:"TLE SPRITE · MESOSPHERIC DISCHARGE",title:"Jellyfish Red Sprite",altitude:"50 – 90 km · Mesosphere",spectrum:"N₂ First Positive crimson (660–760 nm) + violet lower streamers",cue:"sprite",tags:["#redsprite","#jellyfish","#tle"],science:"Triggered by powerful positive cloud-to-ground lightning far below, Jellyfish Sprites bloom up to 50 km wide with a diffuse red halo cap and sweeping downward plasma tendrils.",familiarVoice:e=>"There — above the distant storm horizon! A giant crimson jellyfish of cold nitrogen plasma, wider than a city, blooming halfway to space for a single heartbeat."},"sprites:carrot":{id:"sprites:carrot",family:"sprites",variant:"carrot",kicker:"TLE SPRITE · CARROT MORPHOLOGY",title:"Carrot Red Sprite",altitude:"45 – 88 km · Mesosphere",spectrum:"Narrow incandescent scarlet column + upward crown tufts",cue:"sprite",tags:["#redsprite","#carrot","#tle"],science:"Carrot Sprites concentrate their electric breakdown into a bright tapering central trunk crowned by delicate upward hair-like tufts and fine violet roots reaching toward the stratosphere.",familiarVoice:e=>"A sharp Carrot Sprite! Notice how its golden-scarlet core shoots fine feathery tufts upward into the dark while delicate violet roots reach back down toward the clouds."},"sprites:column":{id:"sprites:column",family:"sprites",variant:"column",kicker:"TLE SPRITE · COLUMNIFORM CHOIR",title:'Columniform ("C-Sprite") Pillars',altitude:"65 – 85 km · Mesosphere",spectrum:"Parallel vertical N₂ scarlet filaments",cue:"sprite",tags:["#csprite","#columniform","#tle"],science:'Often appearing in synchronized "dancing" clusters across tens of kilometers, Columniform Sprites stand like glowing vertical crimson organ pipes lit simultaneously by a single storm.',familiarVoice:e=>"An entire choir of Column Sprites standing shoulder to shoulder! Like crimson organ pipes struck all at once by a thunderhead hundreds of miles beyond our horizon."},"sprites:angel":{id:"sprites:angel",family:"sprites",variant:"angel",kicker:"TLE SPRITE · SYMMETRIC FORM",title:"Angel / Winged Sprite",altitude:"55 – 88 km · Mesosphere",spectrum:"Bilateral scarlet-violet streamer wings + bright central spine",cue:"sprite",tags:["#angelsprite","#redsprite","#tle"],science:'When streamer branches bifurcate symmetrically from a central ionization node, a luminous winged "Angel Sprite" emerges briefly in the cold upper mesosphere.',familiarVoice:e=>"Did you catch those wings? When the electric field splits evenly on both sides of a central spark, the upper sky unfurls an Angel Sprite right before our eyes."},"sprites:giganticjet":{id:"sprites:giganticjet",family:"sprites",variant:"giganticjet",kicker:"TLE · STRATOSPHERIC-IONOSPHERIC BRIDGE",title:"Blue Jet & Gigantic Jet",altitude:"18 – 85 km · Cloud Top to Ionosphere",spectrum:"N₂⁺ cobalt-blue cone (428 nm) crowning into scarlet N₂ plasma",cue:"bluejet",tags:["#bluejet","#giganticjet","#tle"],science:"The rarest of all lightning cousins: Gigantic Jets erupt straight upward out of storm tops as electric-blue cones before transitioning into a towering red sprite crown at the ionosphere.",familiarVoice:e=>"A Gigantic Jet — the bridge between Earth’s weather and open space! Sapphire fire climbing from the horizon all the way up until the thin air turns it crimson."},"sprites:elves":{id:"sprites:elves",family:"sprites",variant:"elves",kicker:"TLE · IONOSPHERIC EMP RING",title:"ELVES Expanding Halo",altitude:"85 – 100 km · Lower Ionosphere",spectrum:"Rapidly expanding crimson-amber double halo (up to 400 km wide)",cue:"elves",tags:["#elves","#ionosphere","#tle"],science:"Emission of Light and Very Low Frequency Perturbations due to Electromagnetic Pulse Sources (ELVES) are vast horizontal rings lit where a lightning EMP hits the ionosphere.",familiarVoice:e=>"An ELVES ring rippling across the ceiling of the atmosphere! An electromagnetic wave from a distant storm just kissed the ionosphere and painted a 400-kilometer halo."},"meteors:shower":{id:"meteors:shower",family:"meteors",variant:"shower",kicker:"METEOR SHOWER · MULTI-SPECTRAL CHEMISTRY",title:"Radiant Multi-Spectral Shower",altitude:"80 – 115 km · Mesopause",spectrum:"Mg (emerald 518 nm) · Na (gold 589 nm) · Ca⁺ (violet 393 nm) · Fe (ivory)",cue:"meteor",tags:["#meteorshower","#spectroscopy","#geminids"],science:"Each meteor’s color reveals its exact mineral vapor as cometary or asteroidal grains ablate at 35–70 km/s: magnesium glows emerald, sodium burns gold, calcium flashes violet.",familiarVoice:e=>"Watch the colors as they streak by — emerald for magnesium, gold for sodium, violet for calcium. Every shooting star is a tiny laboratory burning its biography across our sky."},"meteors:earthgrazer":{id:"meteors:earthgrazer",family:"meteors",variant:"earthgrazer",kicker:"METEOR · SHALLOW ATMOSPHERIC SKIM",title:"Slow Earthgrazer Meteor",altitude:"90 – 105 km · Tangential Skim",spectrum:"Long golden-amber luminous arc across 40°–80° of sky",cue:"fireball",tags:["#earthgrazer","#meteor","#rare"],science:"Entering the atmosphere at a grazing angle near the horizon, an Earthgrazer glides slowly for several seconds across vast stretches of the sky before vaporizing or skipping back into space.",familiarVoice:e=>"Take your time with this one — an Earthgrazer! Because it skims the top of our atmosphere almost horizontally, it takes whole seconds to sail across our dome."},"meteors:bolide":{id:"meteors:bolide",family:"meteors",variant:"bolide",kicker:"FIREBALL · TERMINAL FRAGMENTATION",title:"Fragmenting Bolide Fireball",altitude:"30 – 85 km · Airburst Fragmentation",spectrum:"Blazing Mg-cyan plasma head splitting into incandescent amber sparks",cue:"fireball",tags:["#bolide","#fireball","#meteor"],science:"Ram pressure ahead of a centimeter-to-meter-scale meteoroid exceeds its tensile strength, fracturing it mid-flight into a dazzling cluster of glowing sparks and a persistent ionized train.",familiarVoice:e=>"Hold onto the rail — a Fragmenting Bolide! Watch the turquoise plasma head shatter mid-flight into trailing golden embers as the upper air catches it."},"meteors:storm":{id:"meteors:storm",family:"meteors",variant:"storm",kicker:"METEOR STORM · DENSE COMETARY STREAM",title:"Leonid-Class Meteor Storm",altitude:"80 – 120 km · Fresh Comet Trail Crossing",spectrum:"Dense multi-spectral cascade radiating from overhead",cue:"meteor",tags:["#meteorstorm","#leonids","#shootingstars"],science:"When Earth threads a dense, recently shed ribbon of cometary dust, dozens of multi-spectral meteors stream continuously outward from a single celestial radiant.",familiarVoice:e=>"We’ve drifted straight into a fresh ribbon of comet dust! Sit back beneath the M² floor with me while the whole sky rains emerald, gold, and sapphire sparks."},"comet:great":{id:"comet:great",family:"comet",variant:"great",kicker:"COMET · GREAT DUAL-TAIL VISITOR",title:"Great Dual-Tail Comet (Hale-Bopp / NEOWISE)",altitude:"Inner Solar System · 0.5 – 1.5 AU",spectrum:"Type I CO⁺ blue ion tail + Type II curved golden silicate dust fan",cue:"motes",tags:["#greatcomet","#iontail","#dusttail"],science:"Solar wind sweeps ionized carbon monoxide straight back into a sapphire plasma tail, while sunlight radiation pressure curves heavier golden dust grains into a broad sweeping fan.",familiarVoice:e=>"Look at both tails splitting apart in the dark: the straight sapphire beam pushed by solar wind, and the golden dust fan curving lazily along its ancient orbit."},"comet:emerald":{id:"comet:emerald",family:"comet",variant:"emerald",kicker:"COMET · DIATOMIC CARBON C₂ + ANTI-TAIL",title:"Emerald C₂ Comet & Anti-Tail (ZTF / Lovejoy)",altitude:"Inner Solar System · Orbital Plane Crossing",spectrum:"C₂ Swan-band jade-emerald coma + slender plasma tail + sunward anti-tail",cue:"motes",tags:["#emeraldcomet","#antitail","#c2"],science:'Ultraviolet sunlight excites diatomic carbon (C₂) in the coma into vivid emerald fluorescence; when Earth crosses the comet’s orbital plane, perspective reveals a needle-sharp sunward "anti-tail".',familiarVoice:e=>"Glowing pure emerald from diatomic carbon! And look just ahead of the coma — that delicate golden needle pointing the opposite way is a real perspective anti-tail."},"comet:sungrazer":{id:"comet:sungrazer",family:"comet",variant:"sungrazer",kicker:"COMET · KREUTZ SUNGRAZER PLUME",title:"Striated Sungrazer (McNaught-Class)",altitude:"Perihelion Emergence · Low Twilight / Night Sky",spectrum:"Sweeping multi-band striated golden-ivory synchrone dust plume",cue:"motes",tags:["#sungrazer","#mcnaught","#comet"],science:'Intense perihelion heating unleashes colossal dust outbursts that fan into dramatic parallel "synchrone" striations stretching tens of degrees above the horizon.',familiarVoice:e=>"A Kreutz Sungrazer climbing back from the Sun’s fire! Every golden stripe across that giant curved plume marks a separate burst of dust shed near perihelion."},"halo:halo22":{id:"halo:halo22",family:"halo",variant:"halo22",kicker:"ATMOSPHERIC OPTICS · HEXAGONAL ICE",title:"22° Moon Halo & Moondogs",altitude:"6 – 12 km · High Cirrostratus Ice Crystals",spectrum:"22° minimum-deviation prism ring + horizontal parselenae",cue:"motes",tags:["#moonhalo","#moondogs","#iceoptics"],science:"Millions of randomly oriented hexagonal ice prisms suspended in high cirrus bend moonlight by at least 22°, painting a luminous ring with warm amber inside and twin moondogs on the flanks.",familiarVoice:e=>"High icy cirrus has turned the Moon into a celestial compass! Hexagonal crystal prisms bend its light at exactly 22 degrees — sacred geometry woven straight out of winter air."},"halo:pillars":{id:"halo:pillars",family:"halo",variant:"pillars",kicker:"ATMOSPHERIC OPTICS · DIAMOND DUST",title:"Diamond-Dust Light Pillars",altitude:"0.1 – 3 km · Plate-Crystal Ice Suspension",spectrum:"Vertical specular reflection columns in Familiar/Horizon hues",cue:"motes",tags:["#lightpillars","#diamonddust","#winteroptics"],science:"Flat hexagonal plate ice crystals gently fluttering horizontally in frigid air act as millions of tiny mirrors, stretching distant lights, planets, and the Moon into vertical crystalline columns.",familiarVoice:e=>"Diamond dust drifting in the cold air! Millions of tiny flat ice plates are acting like floating mirrors, pulling starlight and horizon glow into vertical crystal pillars."},"halo:corona_ring":{id:"halo:corona_ring",family:"halo",variant:"corona_ring",kicker:"ATMOSPHERIC OPTICS · WAVE DIFFRACTION",title:"Iridescent Lunar Corona",altitude:"4 – 9 km · Uniform Cloud Droplets",spectrum:"Pastel wave-diffraction aureole (gold → rose → cyan → violet)",cue:"motes",tags:["#lunarcorona","#iridescence","#diffraction"],science:"Unlike ice halos formed by refraction, an iridescent lunar corona is pure quantum wave diffraction of moonlight bending around uniform microscopic cloud droplets.",familiarVoice:e=>"Pure wave diffraction hugging the Moon! When cloud droplets share nearly the same tiny size, moonlight interferes with itself and blooms into pastel pearl and rose rings."}},Jt=Object.values(Le);function Tt(e,o=null){const t=o?`${e}:${o}`:String(e||"");return Le[t]||Le["aurora:curtains"]}function Zt(e,o=null){const t=Tt(e),r=o?.isMinted&&o?.name?o.name:"Your Familiar",a=o?.innerSolid?o.innerSolid[0].toUpperCase()+o.innerSolid.slice(1):"Star Heart",i=typeof t.familiarVoice=="function"?t.familiarVoice(r):"";return{...t,narratorName:r,narratorRole:o?.isMinted?`${r} · Home Observatory Companion (${a})`:"Home Observatory Familiar · Forge in the Cave to personalize",narration:i}}const pe=Math.PI/180,Ze="stellascape_planetarium_show_fx_v1",Xe=["aurora","sprites","motes","comet","meteors","nlc","halo"],Xt={aurora:{label:"Aurora Curtains",short:"Aurora",icon:"🌌",desc:"5 real aurora morphologies (Curtains, Corona, STEVE, Pulsating, Dunes)"},sprites:{label:"Red Sprites & Jets",short:"Sprites",icon:"⚡",desc:"6 TLE species (Jellyfish, Carrot, Column, Angel, Gigantic Jet, ELVES)"},motes:{label:"Familiar Aura",short:"Aura",icon:"✨",desc:"Conductor aura halo & rising M² star-motes"},comet:{label:"Great Comet",short:"Comet",icon:"☄",desc:"3 comet archetypes (Great Dual-Tail, Emerald C₂ Anti-Tail, Sungrazer)"},meteors:{label:"Meteor Shower",short:"Meteors",icon:"🌠",desc:"Multi-spectral Mg/Na/Ca/Fe shower, Earthgrazers & Fragmenting Bolides"},nlc:{label:"Noctilucent Clouds",short:"Clouds",icon:"☁",desc:"Electric-silver mesospheric horizon wave wisps"},halo:{label:"Atmospheric Optics",short:"Optics",icon:"◯",desc:"22° Moon Halo, Diamond-Dust Light Pillars & Iridescent Lunar Corona"}},At={curtains:0,corona:1,steve:2,pulsating:3,dunes:4},je={jellyfish:0,carrot:1,column:2,angel:3},It={great:0,emerald:1,sungrazer:2},Fe={aurora:{id:"aurora",name:"Aurora Sanctuary",icon:"🌌",desc:"Silk aurora curtains, Familiar aura motes & diamond-dust optics",layers:{aurora:!0,sprites:!1,motes:!0,comet:!1,meteors:!0,nlc:!0,halo:!0},variants:{aurora:"curtains",sprites:"auto",meteors:"shower",comet:"great",halo:"pillars"},auroraNatural:.45,intensity:.92},steve_night:{id:"steve_night",name:"STEVE & Picket Fence",icon:"🟣",desc:"Mauve plasma river, emerald picket-fence bars & slow earthgrazers",layers:{aurora:!0,sprites:!1,motes:!0,comet:!0,meteors:!0,nlc:!1,halo:!1},variants:{aurora:"steve",sprites:"auto",meteors:"earthgrazer",comet:"emerald",halo:"halo22"},auroraNatural:.72,intensity:.96},sprites:{id:"sprites",name:"Sprite Storm",icon:"⚡",desc:"All 6 TLE species — Jellyfish, Carrot, Column, Angel, Gigantic Jets & ELVES",layers:{aurora:!0,sprites:!0,motes:!0,comet:!1,meteors:!1,nlc:!0,halo:!1},variants:{aurora:"corona",sprites:"auto",meteors:"bolide",comet:"great",halo:"halo22"},auroraNatural:.3,intensity:.96},comet:{id:"comet",name:"Comet & Meteor Storm",icon:"☄",desc:"Great dual-tail comet, multi-spectral shower & fragmenting bolides",layers:{aurora:!1,sprites:!1,motes:!0,comet:!0,meteors:!0,nlc:!0,halo:!0},variants:{aurora:"dunes",sprites:"auto",meteors:"storm",comet:"great",halo:"corona_ring"},auroraNatural:.65,intensity:.94},familiar:{id:"familiar",name:"Familiar Sanctuary",icon:"✨",desc:"Your Familiar Design Key flowing through Dunes aurora, motes & light pillars",layers:{aurora:!0,sprites:!1,motes:!0,comet:!1,meteors:!1,nlc:!1,halo:!0},variants:{aurora:"dunes",sprites:"angel",meteors:"shower",comet:"emerald",halo:"pillars"},auroraNatural:.14,intensity:.9},concert:{id:"concert",name:"Cosmic Concert",icon:"✦",desc:"Full living symphony: auroras, all 6 sprites, comet, bolides & optics",layers:{aurora:!0,sprites:!0,motes:!0,comet:!0,meteors:!0,nlc:!0,halo:!0},variants:{aurora:"curtains",sprites:"auto",meteors:"auto",comet:"great",halo:"pillars"},auroraNatural:.34,intensity:1},clean:{id:"clean",name:"Pure Stars",icon:"◌",desc:"No atmospheric show overlays — pure 3D star polyhedra & M² floor",layers:{aurora:!1,sprites:!1,motes:!1,comet:!1,meteors:!1,nlc:!1,halo:!1},variants:{aurora:"curtains",sprites:"auto",meteors:"auto",comet:"great",halo:"halo22"},auroraNatural:.5,intensity:0}};function Ot(){const e=Fe.concert;return{moodId:e.id,layers:{...e.layers},variants:{...e.variants},intensity:e.intensity,auroraNatural:e.auroraNatural}}function Dt(){const e=Ot();try{if(typeof window<"u"&&window.localStorage){const o=window.localStorage.getItem(Ze);if(o){const t=JSON.parse(o),r={...e.layers};t.layers&&typeof t.layers=="object"&&Xe.forEach(i=>{typeof t.layers[i]=="boolean"&&(r[i]=t.layers[i])});const a={...e.variants};return t.variants&&typeof t.variants=="object"&&Object.keys(Pe).forEach(i=>{Pe[i].includes(t.variants[i])&&(a[i]=t.variants[i])}),{moodId:Fe[t.moodId]?t.moodId:"custom",layers:r,variants:a,intensity:Number.isFinite(t.intensity)?Math.max(0,Math.min(1.2,t.intensity)):e.intensity,auroraNatural:Number.isFinite(t.auroraNatural)?Math.max(0,Math.min(1,t.auroraNatural)):e.auroraNatural}}}}catch{}return e}function he(e){try{typeof window<"u"&&window.localStorage&&e&&window.localStorage.setItem(Ze,JSON.stringify(e))}catch{}return e}function H(e,o,t,r=new X){const a=e*pe,i=o*pe,s=Math.cos(a);return r.set(s*Math.sin(i)*t,Math.sin(a)*t,-s*Math.cos(i)*t),r}function zt(e=248){const o=new Ie(e*.96,72,40,0,Math.PI*2,0,Math.PI*.54),t={uTime:{value:0},uIntensity:{value:0},uMode:{value:0},uAudio:{value:0},uBass:{value:0},uMid:{value:0},uSurge:{value:0},uNaturalMix:{value:.35},uFamShell:{value:new F(5429503)},uFamHeart:{value:new F(3735466)},uFamEdge:{value:new F(13133055)},uRedMode:{value:0}},r=new K({uniforms:t,transparent:!0,depthWrite:!1,side:Oe,blending:q,vertexShader:`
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
      uniform float uTime;
      uniform float uIntensity;
      uniform float uMode;
      uniform float uAudio;
      uniform float uBass;
      uniform float uMid;
      uniform float uSurge;
      uniform float uNaturalMix;
      uniform vec3 uFamShell;
      uniform vec3 uFamHeart;
      uniform vec3 uFamEdge;
      uniform float uRedMode;
      varying vec3 vDir;

      float hash31(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      float noise3(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash31(i + vec3(0,0,0)), hash31(i + vec3(1,0,0)), f.x),
              mix(hash31(i + vec3(0,1,0)), hash31(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash31(i + vec3(0,0,1)), hash31(i + vec3(1,0,1)), f.x),
              mix(hash31(i + vec3(0,1,1)), hash31(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }

      vec2 evalCurtain(vec3 d, float rotAng, float altBase, float freqInt, float spd, float t) {
        float cA = cos(rotAng), sA = sin(rotAng);
        vec2 h = normalize(vec2(d.x, d.z) + vec2(1e-5, 0.0));
        vec2 hr = vec2(h.x * cA - h.y * sA, h.x * sA + h.y * cA);
        float alt = asin(clamp(d.y, 0.0, 1.0));

        float fold = sin(hr.x * 3.2 + hr.y * 2.4 + t * spd) * 0.11
                   + cos(hr.x * freqInt - hr.y * (freqInt * 0.8) - t * spd * 0.72) * 0.065;
        float baseH = altBase + fold;
        float above = alt - baseH;
        float lowerCut = smoothstep(-0.04, 0.032, above);
        float upperFade = exp(-max(0.0, above) * (3.0 - uSurge * 0.65));
        float env = lowerCut * upperFade * smoothstep(0.07, 0.22, alt) * smoothstep(1.44, 0.90, alt);

        vec3 rayP = vec3(hr.x * 5.8 + fold * 2.4, t * 0.22, hr.y * 5.8 - fold * 2.4);
        float r1 = noise3(rayP);
        float r2 = noise3(rayP * 2.15 + vec3(0.0, alt * 1.4 - t * 0.15, 0.0));
        float rays = smoothstep(0.28, 0.88, r1 * 0.60 + r2 * 0.40);
        float stria = 0.66 + 0.34 * sin(r1 * 12.0 + r2 * 8.0 - t * 0.8);
        return vec2(env * (0.28 + 1.02 * rays) * stria, clamp(above / 0.38, 0.0, 1.0));
      }

      void main() {
        #include <logdepthbuf_fragment>
        if (uIntensity < 0.008) discard;
        vec3 d = normalize(vDir);
        if (d.y < 0.02) discard;

        float t = uTime * 0.40;
        float alt = asin(clamp(d.y, 0.0, 1.0));
        vec2 h = normalize(vec2(d.x, d.z) + vec2(1e-5, 0.0));

        vec3 natBase = vec3(0.08, 1.00, 0.54);
        vec3 natMid  = vec3(0.12, 0.78, 1.00);
        vec3 natTop  = vec3(0.76, 0.20, 1.00);

        vec3 col = vec3(0.0);
        float alpha = 0.0;
        float gain = (0.28 + uMid * 0.20 + uBass * 0.16 + uSurge * 0.38) * uIntensity;

        if (uMode < 0.5) {
          // 0: DRAPERY CURTAINS (3 seamless 360° ribbons)
          vec2 c1 = evalCurtain(d, 0.25, 0.26, 2.0, 0.26, t);
          vec2 c2 = evalCurtain(d, 2.10, 0.42, 3.0, -0.21, t * 1.12);
          vec2 c3 = evalCurtain(d, 4.20, 0.56, 4.0, 0.17, t * 0.88);
          float w1 = c1.x, w2 = c2.x * 0.74, w3 = c3.x * 0.50;
          float total = w1 + w2 + w3;
          if (total < 0.014) discard;
          float hAvg = (c1.y * w1 + c2.y * w2 + c3.y * w3) / max(0.001, total);
          vec3 natCol = hAvg < 0.42 ? mix(natBase, natMid, hAvg / 0.42) : mix(natMid, natTop, (hAvg - 0.42) / 0.58);
          vec3 famCol = hAvg < 0.44 ? mix(uFamHeart, uFamShell, hAvg / 0.44) : mix(uFamShell, uFamEdge, (hAvg - 0.44) / 0.56);
          col = mix(famCol, natCol, clamp(uNaturalMix, 0.0, 1.0));
          col += mix(uFamHeart, natBase, uNaturalMix) * exp(-hAvg * 11.0) * 0.24;
          alpha = clamp(total * gain * 0.68, 0.0, 0.74);

        } else if (uMode < 1.5) {
          // 1: ZENITH AURORA CORONA (rays converging into a dramatic overhead crown at alt ~46° S!)
          vec3 crownDir = normalize(vec3(0.06, 0.72, 0.69));
          float angCos = clamp(dot(d, crownDir), -1.0, 1.0);
          float distC = acos(angCos); // radians from magnetic zenith crown
          vec3 tang = normalize(d - crownDir * angCos + vec3(1e-5, 0.0, 0.0));
          float radialEnv = smoothstep(0.04, 0.20, distC) * exp(-max(0.0, distC - 0.12) * 1.95);
          float sp1 = noise3(tang * 7.5 + vec3(t * 0.26, -t * 0.18, t * 0.20));
          float sp2 = noise3(tang * 15.0 - vec3(t * 0.35, t * 0.15, -t * 0.24));
          float spokes = smoothstep(0.24, 0.86, sp1 * 0.62 + sp2 * 0.38);
          float shimmer = 0.68 + 0.32 * sin(distC * 16.0 - t * 2.2 + sp1 * 6.0);
          float val = radialEnv * (0.26 + 1.15 * spokes) * shimmer * smoothstep(0.06, 0.20, alt);
          if (val < 0.012) discard;
          float tCol = clamp(distC / 0.85, 0.0, 1.0);
          vec3 natCol = tCol < 0.45 ? mix(natTop, natMid, tCol / 0.45) : mix(natMid, natBase, (tCol - 0.45) / 0.55);
          vec3 famCol = tCol < 0.45 ? mix(uFamEdge, uFamShell, tCol / 0.45) : mix(uFamShell, uFamHeart, (tCol - 0.45) / 0.55);
          col = mix(famCol, natCol, clamp(uNaturalMix, 0.0, 1.0));
          col += vec3(0.95, 0.82, 1.0) * exp(-distC * 5.2) * 0.40;
          alpha = clamp(val * gain * 0.86, 0.0, 0.78);

        } else if (uMode < 2.5) {
          // 2: STEVE & PICKET FENCE (Narrow mauve-purple plasma river + marching vertical emerald bars!)
          float archH = 0.56 - 0.34 * (h.x * h.x) + 0.03 * sin(h.x * 5.0 + t * 0.35);
          float dSteve = (alt - archH) / 0.048;
          float steveBand = exp(-(dSteve * dSteve)) * smoothstep(0.10, 0.24, alt);
          float flow = 0.76 + 0.24 * noise3(vec3(h.x * 8.0 + t * 0.9, alt * 6.0, h.y * 8.0));
          float steveVal = steveBand * flow;

          // Marching vertical 557.7 nm emerald "picket fence" bars right underneath the mauve river!
          float picketY = alt - (archH - 0.095);
          float dPickY = picketY / 0.068;
          float picketEnv = exp(-(dPickY * dPickY)) * smoothstep(0.08, 0.18, alt);
          float barCoord = h.x * 36.0 + h.y * 12.0 - t * 1.45;
          float bars = smoothstep(0.42, 0.92, 0.5 + 0.5 * sin(barCoord))
                     * smoothstep(0.28, 0.78, noise3(vec3(h.x * 6.0 - t * 0.4, 1.2, h.y * 6.0)));
          float picketVal = picketEnv * bars * 1.15;

          float val = steveVal + picketVal;
          if (val < 0.012) discard;
          vec3 mauveCol = mix(mix(uFamEdge, vec3(0.86, 0.52, 0.98), 0.72), vec3(0.92, 0.64, 0.96), clamp(uNaturalMix, 0.0, 1.0));
          vec3 fenceCol = mix(uFamHeart, vec3(0.10, 1.00, 0.52), clamp(0.35 + uNaturalMix * 0.65, 0.0, 1.0));
          col = (mauveCol * steveVal * 1.12 + fenceCol * picketVal * 1.28) / max(0.001, val);
          alpha = clamp(val * gain * 0.88, 0.0, 0.82);

        } else if (uMode < 3.5) {
          // 3: PULSATING DIFFUSE PATCHES (Broad dreamy clouds gently swelling on slow 3.2s chorus-wave tides)
          vec3 p = d * 3.8 + vec3(t * 0.08, 0.0, -t * 0.06);
          float patch1 = smoothstep(0.38, 0.82, noise3(p));
          float patch2 = smoothstep(0.42, 0.84, noise3(p * 1.7 + vec3(4.2, -1.8, 2.7)));
          // Slow Rule-#7 3.2..4.4s gentle harmonic breathing (NEVER rapid strobing!)
          float pulse1 = 0.35 + 0.65 * (0.5 + 0.5 * sin(uTime * 1.65 + noise3(d * 1.8) * 6.283));
          float pulse2 = 0.35 + 0.65 * (0.5 + 0.5 * cos(uTime * 1.25 - noise3(d * 2.1 + 3.0) * 6.283));
          float env = smoothstep(0.10, 0.28, alt) * smoothstep(1.48, 0.85, alt);
          float val = (patch1 * pulse1 * 0.75 + patch2 * pulse2 * 0.65) * env;
          if (val < 0.015) discard;
          vec3 natCol = mix(vec3(0.16, 0.94, 0.74), vec3(0.34, 0.78, 1.0), patch2);
          vec3 famCol = mix(uFamHeart, uFamShell, patch2);
          col = mix(famCol, natCol, clamp(uNaturalMix, 0.0, 1.0));
          alpha = clamp(val * gain * 0.64, 0.0, 0.68);

        } else {
          // 4: THE DUNES (Rare horizontal mesospheric gravity-wave sand-dune ripples!)
          float wavePhase = alt * 34.0 + sin(h.x * 3.0 + h.y * 2.0 + t * 0.25) * 2.4 - t * 0.55;
          float crests = pow(max(0.0001, 0.5 + 0.5 * sin(wavePhase)), 2.2);
          float modField = smoothstep(0.26, 0.82, noise3(vec3(h.x * 3.2, alt * 2.5, h.y * 3.2) + vec3(t * 0.10, 0.0, 0.0)));
          float bandEnv = smoothstep(0.14, 0.32, alt) * smoothstep(1.08, 0.62, alt);
          float val = crests * (0.35 + 0.85 * modField) * bandEnv;
          if (val < 0.014) discard;
          vec3 natCol = mix(vec3(0.08, 0.96, 0.58), vec3(0.42, 1.0, 0.82), crests);
          vec3 famCol = mix(uFamShell, uFamHeart, crests);
          col = mix(famCol, natCol, clamp(uNaturalMix, 0.0, 1.0));
          alpha = clamp(val * gain * 0.76, 0.0, 0.74);
        }

        if (alpha < 0.004) discard;
        if (uRedMode > 0.5) {
          float lum = dot(col, vec3(0.299, 0.587, 0.114));
          col = vec3(lum * 1.4, lum * 0.12, lum * 0.06);
        }
        gl_FragColor = vec4(col * (0.95 + uSurge * 0.35), alpha);
      }
    `}),a=new Y(o,r);return a.name="planetariumAuroraCurtains",a.renderOrder=1,a.frustumCulled=!1,{mesh:a,uniforms:t}}function Rt(e=232){const o=new Ne;o.name="planetariumTleSprites";const t=[],r=new ge(1,1);for(let p=0;p<4;p++){const M={uLife:{value:0},uSeed:{value:p*17.3+3.1},uKind:{value:0},uColHead:{value:new F(16723026)},uColTail:{value:new F(7162623)},uRedMode:{value:0}},k=new K({uniforms:M,transparent:!0,depthWrite:!1,side:se,blending:q,vertexShader:`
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
        uniform float uLife;
        uniform float uSeed;
        uniform float uKind;
        uniform vec3 uColHead;
        uniform vec3 uColTail;
        uniform float uRedMode;
        varying vec2 vUv;

        void main() {
          #include <logdepthbuf_fragment>
          if (uLife <= 0.004) discard;
          vec2 p = vUv * 2.0 - 1.0;
          float edgeMask = smoothstep(1.0, 0.72, abs(p.x)) * smoothstep(1.0, 0.76, abs(p.y));
          float val = 0.0;
          float hMix = smoothstep(-0.62, 0.34, p.y);

          if (uKind < 0.5) {
            // 0: JELLYFISH SPRITE (wide glowing crimson dome halo + flared outward tendrils)
            float hx = p.x / 0.48;
            float hy = (p.y - 0.42) / 0.24;
            float haloCap = exp(-(hx * hx + hy * hy)) * 0.76;
            float tendrils = 0.0;
            for (int k = 0; k < 9; k++) {
              float fk = float(k);
              float baseX = (fk - 4.0) * 0.13 + sin(uSeed + fk * 2.13) * 0.04;
              float spread = (fk - 4.0) * 0.055 * clamp(0.45 - p.y, 0.0, 1.4);
              float wig = sin(p.y * 12.0 + fk * 1.9 + uSeed) * 0.026 * smoothstep(0.45, -0.85, p.y);
              float dx = (p.x - (baseX + spread + wig)) / (0.018 + 0.016 * smoothstep(0.4, -0.7, p.y));
              float lenLim = -0.35 - 0.52 * fract(sin(fk * 12.9898 + uSeed) * 43758.5453);
              float yEnv = smoothstep(0.56, 0.25, p.y) * smoothstep(lenLim, lenLim + 0.34, p.y);
              tendrils += exp(-(dx * dx)) * yEnv * (0.50 + 0.35 * (1.0 - abs(fk - 4.0) * 0.18));
            }
            val = clamp(haloCap + tendrils * 0.80, 0.0, 1.38);

          } else if (uKind < 1.5) {
            // 1: CARROT SPRITE (narrow tapering glowing trunk + upward crown tufts + deep roots)
            float trunkW = 0.04 + 0.14 * smoothstep(-0.65, 0.38, p.y) * smoothstep(0.82, 0.38, p.y);
            float dxT = p.x / max(0.025, trunkW);
            float trunk = exp(-(dxT * dxT)) * smoothstep(-0.75, -0.15, p.y) * smoothstep(0.78, 0.36, p.y);
            // Upward feathery hair tufts sprouting from the top of the carrot!
            float tufts = 0.0;
            for (int k = 0; k < 7; k++) {
              float fk = float(k) - 3.0;
              float tx = fk * 0.065 * (1.0 + max(0.0, p.y - 0.28) * 1.6);
              float dtx = (p.x - tx) / 0.016;
              float tyEnv = smoothstep(0.25, 0.45, p.y) * smoothstep(0.92, 0.52, p.y);
              tufts += exp(-(dtx * dtx)) * tyEnv * 0.55;
            }
            // Delicate roots descending below
            float roots = 0.0;
            for (int k = 0; k < 5; k++) {
              float fk = float(k) - 2.0;
              float rx = fk * 0.055 * clamp(0.15 - p.y, 0.0, 1.2);
              float drx = (p.x - rx) / 0.015;
              float ryEnv = smoothstep(-0.02, -0.22, p.y) * smoothstep(-0.92, -0.45, p.y);
              roots += exp(-(drx * drx)) * ryEnv * 0.65;
            }
            val = clamp(trunk * 1.15 + tufts + roots, 0.0, 1.42);

          } else if (uKind < 2.5) {
            // 2: COLUMNIFORM ("C-SPRITE") CHOIR — 7 parallel vertical scarlet organ pipes!
            float cols = 0.0;
            for (int k = 0; k < 7; k++) {
              float fk = float(k) - 3.0;
              float cx = fk * 0.22 + sin(uSeed + fk * 3.1) * 0.035;
              float topY = 0.45 + 0.24 * fract(sin(fk * 19.3 + uSeed) * 43758.5);
              float botY = -0.35 - 0.34 * fract(sin(fk * 7.7 + uSeed) * 29183.1);
              float dx = (p.x - cx) / 0.024;
              float yEnv = smoothstep(topY + 0.10, topY - 0.14, p.y) * smoothstep(botY - 0.10, botY + 0.18, p.y);
              float bead = 0.78 + 0.22 * sin(p.y * 22.0 + fk * 2.4 + uSeed);
              cols += exp(-(dx * dx)) * yEnv * bead * 0.92;
            }
            val = clamp(cols, 0.0, 1.35);

          } else {
            // 3: ANGEL / WINGED SPRITE — glowing central vertical spine + bilateral symmetrical wings!
            float dxSpine = p.x / 0.038;
            float spine = exp(-(dxSpine * dxSpine)) * smoothstep(0.84, 0.30, p.y) * smoothstep(-0.88, -0.20, p.y);
            float ax = abs(p.x);
            float wingY = 0.26 - ax * 0.42 + sin(ax * 5.2) * 0.12;
            float dWy = (p.y - wingY) / (0.14 + ax * 0.18);
            float wingEnv = smoothstep(0.04, 0.20, ax) * smoothstep(0.92, 0.45, ax) * exp(-(dWy * dWy));
            float feathers = 0.55 + 0.45 * sin(ax * 26.0 - p.y * 14.0 + uSeed);
            float haloTop = exp(-((p.x / 0.22) * (p.x / 0.22) + ((p.y - 0.58) / 0.14) * ((p.y - 0.58) / 0.14))) * 0.65;
            val = clamp(spine * 1.15 + wingEnv * feathers * 0.95 + haloTop, 0.0, 1.40);
          }

          val *= edgeMask;
          float env = pow(max(0.0001, sin(clamp(uLife, 0.0, 1.0) * 3.14159265)), 0.72);
          float alpha = clamp(val * env * 0.90, 0.0, 0.94);
          if (alpha < 0.006) discard;

          vec3 col = mix(uColTail, uColHead, hMix);
          col += vec3(1.0, 0.85, 0.78) * smoothstep(0.72, 1.28, val) * 0.48;
          if (uRedMode > 0.5) {
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = vec3(lum * 1.4, lum * 0.12, lum * 0.06);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `}),f=new Y(r,k);f.visible=!1,f.renderOrder=3,o.add(f),t.push({mesh:f,uniforms:M,age:99,dur:1.25})}const a=[];for(let p=0;p<2;p++){const M={uLife:{value:0},uSeed:{value:p*11.7+1.4},uGigantic:{value:1},uRedMode:{value:0}},k=new K({uniforms:M,transparent:!0,depthWrite:!1,side:se,blending:q,vertexShader:`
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
        uniform float uLife;
        uniform float uSeed;
        uniform float uGigantic;
        uniform float uRedMode;
        varying vec2 vUv;
        void main() {
          #include <logdepthbuf_fragment>
          if (uLife <= 0.004) discard;
          float y = vUv.y;
          float x = vUv.x * 2.0 - 1.0;
          float grow = smoothstep(0.0, 0.34, uLife);
          float yCut = smoothstep(grow + 0.08, max(0.0, grow - 0.18), y);
          float coneW = 0.055 + y * (0.24 + uGigantic * 0.10);
          float dx = x / coneW;
          float core = exp(-(dx * dx));
          float fil = 0.72 + 0.28 * sin(x * 26.0 + y * 14.0 + uSeed);
          float baseFade = smoothstep(0.0, 0.10, y) * smoothstep(1.0, 0.58, y);

          // Gigantic Jet upper crimson crown blooming at y = 0.65..0.95!
          float crownX = x / 0.42;
          float crownY = (y - 0.78) / 0.16;
          float crown = uGigantic * exp(-(crownX * crownX + crownY * crownY)) * smoothstep(0.24, 0.52, uLife) * 0.85;

          float env = pow(max(0.0001, sin(clamp(uLife, 0.0, 1.0) * 3.14159265)), 0.72);
          float val = core * fil * baseFade * yCut + crown;
          float alpha = clamp(val * env * 0.88, 0.0, 0.92);
          if (alpha < 0.005) discard;

          vec3 blueCol = mix(vec3(0.18, 0.52, 1.0), vec3(0.68, 0.94, 1.0), smoothstep(0.45, 0.95, core) * (1.0 - y * 0.45));
          vec3 redCrown = vec3(1.0, 0.24, 0.44);
          vec3 col = mix(blueCol, redCrown, uGigantic * smoothstep(0.54, 0.78, y));
          if (uRedMode > 0.5) {
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = vec3(lum * 1.4, lum * 0.12, lum * 0.06);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `}),f=new Y(r,k);f.visible=!1,f.renderOrder=3,o.add(f),a.push({mesh:f,uniforms:M,age:99,dur:1.4})}const i={uLife:{value:0},uCol:{value:new F(16730728)},uRedMode:{value:0}},s=new K({uniforms:i,transparent:!0,depthWrite:!1,side:se,blending:q,vertexShader:`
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
      uniform float uLife;
      uniform vec3 uCol;
      uniform float uRedMode;
      varying vec2 vUv;
      void main() {
        #include <logdepthbuf_fragment>
        if (uLife <= 0.004) discard;
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float rad = 0.08 + uLife * 0.82;
        float d1 = (r - rad) / 0.055;
        float d2 = (r - rad * 0.72) / 0.045;
        float ring = exp(-(d1 * d1)) + exp(-(d2 * d2)) * 0.42;
        float env = smoothstep(0.0, 0.14, uLife) * smoothstep(1.0, 0.25, uLife);
        float edge = smoothstep(1.0, 0.82, r);
        float alpha = clamp(ring * env * edge * 0.68, 0.0, 0.78);
        if (alpha < 0.005) discard;
        vec3 col = mix(uCol, vec3(1.0, 0.84, 0.56), exp(-(d1 * d1)) * 0.45);
        if (uRedMode > 0.5) {
          float lum = dot(col, vec3(0.299, 0.587, 0.114));
          col = vec3(lum * 1.4, lum * 0.12, lum * 0.06);
        }
        gl_FragColor = vec4(col, alpha);
      }
    `}),h=new Y(r,s);h.visible=!1,h.renderOrder=3,o.add(h);const u={mesh:h,uniforms:i,age:99,dur:1.55};let g=0;function l(p=null,M=null,k="jellyfish"){const f=t[g%t.length];g++;const R=Number.isFinite(p)?p:180+(-40+Math.random()*80),b=Number.isFinite(M)?M:17+Math.random()*14;H(b,R,e,f.mesh.position),f.mesh.lookAt(0,0,0);const d=je[k]??g%4,v=d===2?56:d===1?46:50;return f.mesh.scale.set(v*(d===2?1.15:.96),v*1.26,1),f.age=0,f.dur=1.2+Math.random()*.35,f.uniforms.uKind.value=d,f.uniforms.uSeed.value=Math.random()*100,f.mesh.visible=!0,Object.keys(je)[d]||"jellyfish"}function c(p=null,M=!0){const k=a[g%a.length];g++;const f=Number.isFinite(p)?p:180+(-42+Math.random()*84);return H(M?15:12,f,e,k.mesh.position),k.mesh.lookAt(0,0,0),k.mesh.scale.set(M?42:34,M?76:62,1),k.age=0,k.dur=1.38+Math.random()*.3,k.uniforms.uGigantic.value=M?1:0,k.uniforms.uSeed.value=Math.random()*100,k.mesh.visible=!0,"giganticjet"}function D(p=null,M=null){const k=Number.isFinite(p)?p:180+(-26+Math.random()*52),f=Number.isFinite(M)?M:34+Math.random()*18;return H(f,k,e*.95,u.mesh.position),u.mesh.lookAt(0,0,0),u.mesh.scale.set(132,132,1),u.age=0,u.dur=1.55,u.mesh.visible=!0,"elves"}return{group:o,spriteSlots:t,jetSlots:a,elvesSlot:u,triggerRedSprite:l,triggerBlueJet:c,triggerElves:D}}function _t(e=-35){const o=new Ne;o.name="planetariumFamiliarAura";const t={uTime:{value:0},uIntensity:{value:0},uAudio:{value:0},uBurst:{value:0},uShell:{value:new F(7260415)},uHeart:{value:new F(4915128)},uRedMode:{value:0}},r=new Y(new ge(34,34),new K({uniforms:t,transparent:!0,depthWrite:!1,side:se,blending:q,vertexShader:`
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
        uniform float uTime;
        uniform float uIntensity;
        uniform float uAudio;
        uniform float uBurst;
        uniform vec3 uShell;
        uniform vec3 uHeart;
        uniform float uRedMode;
        varying vec2 vUv;
        void main() {
          #include <logdepthbuf_fragment>
          if (uIntensity < 0.008) discard;
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 0.98) discard;
          float ang = atan(p.y, p.x);

          float core = exp(-(r * r) * 7.2) * 0.58;
          float rRing = 0.42 + 0.03 * sin(ang * 5.0 + uTime * 1.4) + uAudio * 0.04;
          float dRing = (r - rRing) / 0.045;
          float ring = exp(-(dRing * dRing)) * (0.48 + 0.25 * sin(ang * 3.0 - uTime * 0.9));
          float rOuter = 0.68 + 0.025 * cos(ang * 8.0 - uTime * 1.1) + uBurst * 0.12;
          float dOut = (r - rOuter) / 0.036;
          float outer = exp(-(dOut * dOut)) * 0.34;
          float rays = (0.5 + 0.5 * sin(ang * 12.0 + uTime * 0.7)) * exp(-r * 3.4) * 0.26;

          float val = (core + ring + outer + rays) * smoothstep(0.98, 0.72, r);
          float alpha = clamp(val * (0.55 + uAudio * 0.35 + uBurst * 0.55) * uIntensity, 0.0, 0.86);
          if (alpha < 0.005) discard;
          vec3 col = mix(uHeart, uShell, smoothstep(0.18, 0.72, r));
          if (uRedMode > 0.5) {
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = vec3(lum * 1.4, lum * 0.12, lum * 0.06);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `}));r.position.set(0,e+21,-44),r.renderOrder=4,o.add(r);const a=260,i=new Float32Array(a*4),s=new Float32Array(a*3);for(let l=0;l<a;l++){const c=Math.random();i[l*4+0]=10+Math.sqrt(c)*145,i[l*4+1]=Math.random()*Math.PI*2,i[l*4+2]=Math.random(),i[l*4+3]=.65+Math.random()*1.35}const h=new We;h.setAttribute("position",new Ee(s,3)),h.setAttribute("aSeed",new Ee(i,4));const u={uTime:{value:0},uIntensity:{value:0},uFloorY:{value:e},uTreble:{value:0},uBurst:{value:0},uShell:{value:new F(7915775)},uHeart:{value:new F(5439416)},uRedMode:{value:0}},g=new ut(h,new K({uniforms:u,transparent:!0,depthWrite:!1,blending:q,vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        attribute vec4 aSeed;
        uniform float uTime;
        uniform float uIntensity;
        uniform float uFloorY;
        uniform float uTreble;
        uniform float uBurst;
        varying float vLife;
        varying float vMix;
        void main() {
          float cycle = fract(aSeed.z + uTime * (0.042 + aSeed.w * 0.018 + uBurst * 0.06));
          float r = aSeed.x * (1.0 - cycle * 0.14);
          float ang = aSeed.y + uTime * (0.06 + 0.04 * sin(aSeed.z * 6.283)) + cycle * 0.85;
          float y = uFloorY + 1.2 + cycle * 112.0;
          vec3 p = vec3(cos(ang) * r, y, sin(ang) * r);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vLife = smoothstep(0.0, 0.16, cycle) * smoothstep(1.0, 0.72, cycle);
          vMix = fract(aSeed.z * 7.13 + cycle * 0.5);
          float ptSz = (3.8 + aSeed.w * 3.8) * (1.0 + uTreble * 0.45 + uBurst * 0.55) * (135.0 / max(24.0, -mv.z));
          gl_PointSize = clamp(ptSz, 2.0, 18.0);
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }
      `,fragmentShader:`
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uIntensity;
        uniform vec3 uShell;
        uniform vec3 uHeart;
        uniform float uRedMode;
        varying float vLife;
        varying float vMix;
        void main() {
          #include <logdepthbuf_fragment>
          if (uIntensity < 0.008) discard;
          vec2 p = gl_PointCoord * 2.0 - 1.0;
          float r2 = dot(p, p);
          if (r2 > 1.0) discard;
          float glow = exp(-r2 * 4.2);
          float alpha = clamp(glow * vLife * uIntensity * 0.82, 0.0, 0.92);
          if (alpha < 0.005) discard;
          vec3 col = mix(uHeart, uShell, vMix);
          col += vec3(1.0) * exp(-r2 * 14.0) * 0.45;
          if (uRedMode > 0.5) {
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = vec3(lum * 1.4, lum * 0.12, lum * 0.06);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `}));return g.frustumCulled=!1,g.renderOrder=4,o.add(g),{group:o,auraMesh:r,auraUniforms:t,motePoints:g,moteUniforms:u}}function Pt(e=236){const o={uTime:{value:0},uIntensity:{value:0},uKind:{value:0},uAudio:{value:0},uRedMode:{value:0}},t=new Y(new ge(102,48),new K({uniforms:o,transparent:!0,depthWrite:!1,side:se,blending:q,vertexShader:`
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
        uniform float uTime;
        uniform float uIntensity;
        uniform float uKind;
        uniform float uAudio;
        uniform float uRedMode;
        varying vec2 vUv;
        void main() {
          #include <logdepthbuf_fragment>
          if (uIntensity < 0.008) discard;
          vec2 anchor = uKind > 0.5 && uKind < 1.5 ? vec2(0.32, 0.38) : vec2(0.16, 0.34);
          vec2 q = vUv - anchor;
          float borderFade = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.84, vUv.x)
                           * smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.86, vUv.y);

          vec2 cn = vec2(q.x * 2.1, q.y);
          float rComa = length(cn);
          float nucleus = exp(-(rComa * rComa) * 1650.0);
          float coma = exp(-(rComa * rComa) * (uKind > 0.5 && uKind < 1.5 ? 72.0 : 140.0)) * 0.96;

          vec3 col = vec3(0.0);
          float lum = 0.0;

          if (uKind < 0.5) {
            // 0: GREAT DUAL-TAIL (Hale-Bopp / NEOWISE)
            float tLen = max(0.0, q.x);
            float ionY = q.y - tLen * 0.24;
            float dIon = ionY / (0.014 + tLen * 0.042);
            float wind = 0.84 + 0.16 * sin(tLen * 32.0 - uTime * 2.6 + ionY * 18.0);
            float ionTail = smoothstep(-0.02, 0.03, q.x) * exp(-tLen * 2.1) * exp(-(dIon * dIon)) * wind;

            float dustY = q.y - (tLen * 0.44 + tLen * tLen * 0.48);
            float dDust = dustY / (0.024 + tLen * 0.145);
            float dustTail = smoothstep(-0.02, 0.04, q.x) * exp(-tLen * 2.45) * exp(-(dDust * dDust)) * 0.88;

            col = vec3(1.0, 0.99, 0.94) * nucleus * 1.45
                + vec3(0.45, 0.96, 0.90) * coma
                + vec3(0.24, 0.72, 1.0) * ionTail * 0.92
                + vec3(1.0, 0.80, 0.46) * dustTail * 0.82;
            lum = max(nucleus, max(coma, max(ionTail, dustTail)));

          } else if (uKind < 1.5) {
            // 1: EMERALD C2 COMET & SUNWARD ANTI-TAIL (ZTF / Lovejoy)
            float tLen = max(0.0, q.x);
            float ionY = q.y - tLen * 0.22;
            float dIon = ionY / (0.012 + tLen * 0.034);
            float ionTail = smoothstep(-0.015, 0.03, q.x) * exp(-tLen * 2.6) * exp(-(dIon * dIon)) * 0.85;

            // Sunward needle-sharp golden perspective anti-tail pointing left-down!
            float aLen = max(0.0, -q.x);
            float antiY = q.y + aLen * 0.22;
            float dAnti = antiY / (0.010 + aLen * 0.024);
            float antiTail = smoothstep(-0.015, 0.025, -q.x) * exp(-aLen * 5.8) * exp(-(dAnti * dAnti)) * 0.86;

            col = vec3(0.96, 1.0, 0.96) * nucleus * 1.45
                + vec3(0.10, 1.00, 0.56) * coma * 1.15
                + vec3(0.22, 0.92, 0.82) * ionTail * 0.90
                + vec3(1.00, 0.86, 0.52) * antiTail * 0.88;
            lum = max(nucleus, max(coma, max(ionTail, antiTail)));

          } else {
            // 2: STRIATED KREUTZ SUNGRAZER (McNaught-Class sweeping golden synchrone fan!)
            float tLen = max(0.0, q.x);
            float curve = tLen * 0.34 + tLen * tLen * 0.68;
            float dFan = (q.y - curve) / (0.026 + tLen * 0.22);
            float fanEnv = smoothstep(-0.02, 0.04, q.x) * exp(-tLen * 1.75) * exp(-(dFan * dFan));
            // Parallel golden synchrone dust outburst striations!
            float stria = 0.62 + 0.38 * sin((q.y - tLen * 0.30) * 68.0 - tLen * 12.0);
            float plume = fanEnv * stria * 1.12;
            col = vec3(1.0, 0.98, 0.90) * nucleus * 1.50
                + vec3(1.0, 0.90, 0.62) * coma
                + mix(vec3(1.0, 0.78, 0.38), vec3(1.0, 0.94, 0.74), stria) * plume;
            lum = max(nucleus, max(coma, plume));
          }

          float alpha = clamp(lum * borderFade * (0.80 + uAudio * 0.20) * uIntensity, 0.0, 0.96);
          if (alpha < 0.005) discard;
          if (uRedMode > 0.5) {
            float l = dot(col, vec3(0.299, 0.587, 0.114));
            col = vec3(l * 1.4, l * 0.12, l * 0.06);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `}));return H(25,156,e,t.position),t.lookAt(0,0,0),t.rotateZ(.26),t.renderOrder=3,t.name="planetariumGreatComet",{mesh:t,uniforms:o}}const xe=[{name:"Mg",head:7536580,tail:1620098},{name:"Na",head:16771208,tail:16749612},{name:"Ca",head:12113151,tail:7757567},{name:"Fe",head:16774880,tail:14198882}];function Lt(e=226){const a=new Float32Array(660),i=new Float32Array(660),s=new We;s.setAttribute("position",new Ee(a,3)),s.setAttribute("color",new Ee(i,3));const h=new dt({vertexColors:!0,transparent:!0,opacity:.96,blending:q,depthWrite:!1}),u=new mt(s,h);u.frustumCulled=!1,u.renderOrder=4,u.name="planetariumMeteorShower";const g=[];for(let b=0;b<22;b++)g.push({active:!1,kind:"shower",age:0,dur:.9,start:new X,dir:new X,arcLen:36,tailFrac:.34,boost:1,headCol:new F(14221298),tailCol:new F(16757844),didFragment:!1});let l=0;const c=new X,D=new X,p=new X;function M(){const b=g[l%22];return l++,b}function k({kind:b="shower",azBias:d=null,radiant:v=null}={}){const n=M(),w=Number.isFinite(d)?d:180+(-55+Math.random()*110),m=Math.random()<.5?-1:1;if(b==="earthgrazer"){const x=16+Math.random()*14;H(x,w-m*26,e,n.start),H(Math.max(8,x-6),w+m*34,e,p),n.dur=2.9+Math.random()*.6,n.tailFrac=.58,n.boost=1.25,n.headCol.setHex(16773296),n.tailCol.setHex(16747572)}else if(v&&Number.isFinite(v.altDeg)&&Number.isFinite(v.azDeg)&&v.altDeg>-6){const x=Math.random()*Math.PI*2,T=7+Math.random()*18,P=b==="bolide"?24+Math.random()*14:12+Math.random()*16,W=Math.max(8,Math.min(84,v.altDeg+Math.sin(x)*T)),U=v.azDeg+Math.cos(x)*T/Math.max(.28,Math.cos(W*pe)),z=Math.max(6,Math.min(86,v.altDeg+Math.sin(x)*(T+P))),_=v.azDeg+Math.cos(x)*(T+P)/Math.max(.28,Math.cos(z*pe));if(H(W,U,e,n.start),H(z,_,e,p),b==="bolide")n.dur=1.65,n.tailFrac=.54,n.boost=1.45,n.headCol.setHex(8978408),n.tailCol.setHex(16749624);else{const Q=xe[Math.floor(Math.random()*xe.length)];n.dur=.65+Math.random()*.5,n.tailFrac=.36,n.boost=1.02,n.headCol.setHex(Q.head),n.tailCol.setHex(Q.tail)}}else if(b==="bolide"){const x=38+Math.random()*18;H(x,w,e,n.start),H(Math.max(10,x-22),w+m*28,e,p),n.dur=1.7,n.tailFrac=.54,n.boost=1.45,n.headCol.setHex(8978408),n.tailCol.setHex(16749624)}else{const x=26+Math.random()*44;H(x,w,e,n.start),H(Math.max(8,x-(10+Math.random()*15)),w+m*(11+Math.random()*17),e,p);const T=xe[Math.floor(Math.random()*xe.length)];n.dur=.68+Math.random()*.52,n.tailFrac=.34,n.boost=.95,n.headCol.setHex(T.head),n.tailCol.setHex(T.tail)}return n.dir.copy(p).sub(n.start),n.arcLen=n.dir.length(),n.dir.normalize(),n.kind=b,n.age=0,n.didFragment=!1,n.active=!0,b}function f(b){const d=b.start.clone().addScaledVector(b.dir,b.arcLen*.52).normalize().multiplyScalar(e);for(let v=0;v<3;v++){const n=M();n.start.copy(d);const w=new X((Math.random()-.5)*.22,-.06-Math.random()*.14,(Math.random()-.5)*.22);n.dir.copy(b.dir).add(w).normalize(),n.arcLen=b.arcLen*(.28+Math.random()*.16),n.dur=.72+Math.random()*.28,n.tailFrac=.42,n.boost=1.05,n.headCol.setHex(v===0?16771222:16757844),n.tailCol.setHex(16734760),n.kind="fragment",n.age=0,n.didFragment=!0,n.active=!0}}function R(b,d,v){a.fill(0),i.fill(0);let n=!1;for(let w=0;w<22;w++){const m=g[w];if(!m.active)continue;m.age+=b;const x=m.age/m.dur;if(x>=1){m.active=!1;continue}m.kind==="bolide"&&!m.didFragment&&x>.42&&(m.didFragment=!0,f(m)),n=!0;const T=1-Math.pow(1-x,1.45),P=Math.max(0,T-m.tailFrac*(1-x*.45)),W=Math.sin(Math.min(1,x)*Math.PI)*d*m.boost,U=w*5*2;for(let z=0;z<5;z++){const _=P+(T-P)*z/5,Q=P+(T-P)*(z+1)/5;c.copy(m.start).addScaledVector(m.dir,_*m.arcLen).normalize().multiplyScalar(e),D.copy(m.start).addScaledVector(m.dir,Q*m.arcLen).normalize().multiplyScalar(e);const C=Math.pow(z/5,1.6)*W,y=Math.pow((z+1)/5,1.6)*W,S=m.tailCol.r+(m.headCol.r-m.tailCol.r)*(z/5),L=m.tailCol.g+(m.headCol.g-m.tailCol.g)*(z/5),le=m.tailCol.b+(m.headCol.b-m.tailCol.b)*(z/5),ce=m.tailCol.r+(m.headCol.r-m.tailCol.r)*((z+1)/5),re=m.tailCol.g+(m.headCol.g-m.tailCol.g)*((z+1)/5),ie=m.tailCol.b+(m.headCol.b-m.tailCol.b)*((z+1)/5),A=(U+z*2)*3;a[A+0]=c.x,a[A+1]=c.y,a[A+2]=c.z,a[A+3]=D.x,a[A+4]=D.y,a[A+5]=D.z,v?(i[A+0]=C*1.1,i[A+1]=C*.12,i[A+2]=C*.06,i[A+3]=y*1.1,i[A+4]=y*.12,i[A+5]=y*.06):(i[A+0]=S*C,i[A+1]=L*C,i[A+2]=le*C,i[A+3]=ce*y,i[A+4]=re*y,i[A+5]=ie*y)}}u.visible=n&&d>.01,s.attributes.position.needsUpdate=!0,s.attributes.color.needsUpdate=!0}return{lines:u,spawnMeteor:k,update:R}}function Nt(e=246){const o={uIntensity:{value:0},uCoronaMode:{value:0},uRedMode:{value:0}},t=new Y(new ge(142,142),new K({uniforms:o,transparent:!0,depthWrite:!1,side:se,blending:q,vertexShader:`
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
        uniform float uIntensity;
        uniform float uCoronaMode;
        uniform float uRedMode;
        varying vec2 vUv;
        void main() {
          #include <logdepthbuf_fragment>
          if (uIntensity < 0.008) discard;
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 0.98) discard;

          vec3 col = vec3(0.0);
          float alpha = 0.0;
          if (uCoronaMode < 0.5) {
            // 22° Ice-Crystal Halo + horizontal Moondogs
            float dRing = (r - 0.62) / (r < 0.62 ? 0.022 : 0.085);
            float ring = exp(-(dRing * dRing));
            float dogL = length((p - vec2(-0.62, 0.0)) / vec2(0.06, 0.14));
            float dogR = length((p - vec2( 0.62, 0.0)) / vec2(0.06, 0.14));
            float dogs = (exp(-(dogL * dogL)) + exp(-(dogR * dogR))) * 0.42;
            col = mix(vec3(1.0, 0.78, 0.56), vec3(0.72, 0.88, 1.0), smoothstep(0.58, 0.70, r));
            alpha = clamp((ring * 0.30 + dogs * 0.34) * smoothstep(0.98, 0.78, r) * uIntensity, 0.0, 0.48);
          } else {
            // Iridescent Lunar Corona (tight pastel diffraction aureole: pearl -> gold -> rose -> cyan -> violet!)
            float aureole = exp(-(r * r) * 14.0) * 0.52;
            float d1 = (r - 0.24) / 0.055;
            float d2 = (r - 0.36) / 0.065;
            float d3 = (r - 0.48) / 0.075;
            float r1 = exp(-(d1 * d1));
            float r2 = exp(-(d2 * d2));
            float r3 = exp(-(d3 * d3));
            col = vec3(0.96, 0.98, 1.0) * aureole
                + vec3(1.0, 0.82, 0.46) * r1 * 0.55
                + vec3(0.96, 0.48, 0.72) * r2 * 0.48
                + vec3(0.46, 0.86, 1.0) * r3 * 0.40;
            alpha = clamp((aureole + r1 * 0.42 + r2 * 0.34 + r3 * 0.24) * smoothstep(0.88, 0.55, r) * uIntensity, 0.0, 0.62);
          }
          if (alpha < 0.004) discard;
          if (uRedMode > 0.5) {
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = vec3(lum * 1.3, lum * 0.12, lum * 0.06);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `}));t.visible=!1,t.renderOrder=2,t.name="planetariumMoonHalo";const r={uTime:{value:0},uIntensity:{value:0},uColA:{value:new F(10412799)},uColB:{value:new F(16763256)},uRedMode:{value:0}},a=new Y(new Ie(e*.97,72,24,0,Math.PI*2,Math.PI*.24,Math.PI*.26),new K({uniforms:r,transparent:!0,depthWrite:!1,side:Oe,blending:q,vertexShader:`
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
        uniform float uTime;
        uniform float uIntensity;
        uniform vec3 uColA;
        uniform vec3 uColB;
        uniform float uRedMode;
        varying vec3 vDir;
        void main() {
          #include <logdepthbuf_fragment>
          if (uIntensity < 0.008) discard;
          vec3 d = normalize(vDir);
          float alt = asin(clamp(d.y, 0.0, 1.0));
          if (alt < 0.015 || alt > 0.52) discard;
          vec2 h = normalize(vec2(d.x, d.z) + vec2(1e-5, 0.0));
          // Seamless 360° angular pillars using periodic dot products with 10 fixed unit directions!
          float sum = 0.0;
          float tintMix = 0.0;
          for (int i = 0; i < 10; i++) {
            float fi = float(i);
            float ang = fi * 0.6283185 + sin(fi * 2.1) * 0.14;
            vec2 pDir = vec2(cos(ang), sin(ang));
            float sep = 1.0 - dot(h, pDir); // 0 right on pillar azimuth
            float dAz = sep / 0.00045;
            float colPeak = exp(-dAz);
            float hMax = 0.16 + 0.18 * fract(sin(fi * 17.3) * 43758.5);
            float vFade = smoothstep(0.015, 0.055, alt) * exp(-max(0.0, alt - 0.04) / hMax);
            float shimmer = 0.78 + 0.22 * sin(alt * 28.0 - uTime * 1.1 + fi * 1.9);
            float contrib = colPeak * vFade * shimmer;
            sum += contrib;
            tintMix += contrib * mod(fi, 2.0);
          }
          if (sum < 0.012) discard;
          float tM = clamp(tintMix / max(0.001, sum), 0.0, 1.0);
          vec3 col = mix(uColA, uColB, tM);
          float alpha = clamp(sum * 0.42 * uIntensity, 0.0, 0.56);
          if (uRedMode > 0.5) {
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = vec3(lum * 1.3, lum * 0.12, lum * 0.06);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `}));a.visible=!1,a.renderOrder=2,a.frustumCulled=!1,a.name="planetariumLightPillars";const i={uTime:{value:0},uIntensity:{value:0},uTint:{value:new F(9491711)},uRedMode:{value:0}},s=new Y(new Ie(e*.98,64,24,0,Math.PI*2,Math.PI*.34,Math.PI*.18),new K({uniforms:i,transparent:!0,depthWrite:!1,side:Oe,blending:q,vertexShader:`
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
        uniform float uTime;
        uniform float uIntensity;
        uniform vec3 uTint;
        uniform float uRedMode;
        varying vec3 vDir;
        void main() {
          #include <logdepthbuf_fragment>
          if (uIntensity < 0.008) discard;
          vec3 d = normalize(vDir);
          float alt = asin(clamp(d.y, 0.0, 1.0));
          vec2 h = normalize(vec2(d.x, d.z) + vec2(1e-5, 0.0));
          float bandEnv = smoothstep(0.03, 0.11, alt) * smoothstep(0.32, 0.16, alt);
          if (bandEnv < 0.01) discard;
          float w1 = sin(alt * 54.0 + sin(h.x * 3.0 + h.y * 2.0 + uTime * 0.14) * 3.2 - uTime * 0.22);
          float w2 = cos(h.x * 7.0 - h.y * 5.0 - alt * 28.0 + uTime * 0.11);
          float wisp = smoothstep(0.15, 0.92, (0.5 + 0.5 * w1) * (0.55 + 0.45 * w2));
          float alpha = clamp(wisp * bandEnv * 0.20 * uIntensity, 0.0, 0.28);
          if (alpha < 0.004) discard;
          vec3 col = mix(uTint, vec3(0.88, 0.96, 1.0), wisp * 0.55);
          if (uRedMode > 0.5) {
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = vec3(lum * 1.3, lum * 0.12, lum * 0.06);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `}));return s.renderOrder=1,s.frustumCulled=!1,s.name="planetariumNoctilucentClouds",{haloMesh:t,haloUniforms:o,pillarsMesh:a,pillarsUniforms:r,nlcMesh:s,nlcUniforms:i}}function Ft(e=232){const o={uTime:{value:0},uIntensity:{value:0},uCol:{value:new F(16773320)},uRedMode:{value:0}},t=new Y(new ge(54,54),new K({uniforms:o,transparent:!0,depthWrite:!1,side:se,blending:q,vertexShader:`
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
        uniform float uTime;
        uniform float uIntensity;
        uniform vec3 uCol;
        uniform float uRedMode;
        varying vec2 vUv;
        void main() {
          #include <logdepthbuf_fragment>
          if (uIntensity < 0.008) discard;
          vec2 p = vUv * 2.0 - 1.0;
          float r = length(p);
          if (r > 0.98) discard;
          float core = exp(-(r * r) * 95.0) * 1.45;
          float halo = exp(-(r * r) * 9.5) * 0.62;
          // Crisp 4-point primary + 4-point diagonal optical diffraction star spikes!
          float spH = exp(-(p.y * p.y) * 900.0) * exp(-abs(p.x) * 3.8);
          float spV = exp(-(p.x * p.x) * 900.0) * exp(-abs(p.y) * 3.8);
          vec2 d45 = vec2(p.x + p.y, p.x - p.y) * 0.70710678;
          float spD = (exp(-(d45.y * d45.y) * 1400.0) * exp(-abs(d45.x) * 6.0)
                    +  exp(-(d45.x * d45.x) * 1400.0) * exp(-abs(d45.y) * 6.0)) * 0.55;
          float pulse = 0.92 + 0.08 * sin(uTime * 1.8);
          float val = (core + halo + (spH + spV + spD) * 0.95) * pulse * smoothstep(0.98, 0.72, r);
          float alpha = clamp(val * uIntensity, 0.0, 0.98);
          if (alpha < 0.004) discard;
          vec3 col = mix(uCol, vec3(1.0, 0.99, 0.96), clamp(core, 0.0, 1.0));
          if (uRedMode > 0.5) {
            float lum = dot(col, vec3(0.299, 0.587, 0.114));
            col = vec3(lum * 1.4, lum * 0.12, lum * 0.06);
          }
          gl_FragColor = vec4(col, alpha);
        }
      `}));return t.visible=!1,t.renderOrder=4,t.name="planetariumGuestStarSupernova",{mesh:t,uniforms:o}}function $t({domeRadius:e=252,floorY:o=-35}={}){const t=new Ne;t.name="planetariumShowFXRoot",t.visible=!1;const r=zt(e-4),a=Rt(e-20),i=_t(o),s=Pt(e-16),h=Lt(e-26),u=Nt(e-6),g=Ft(e-18);t.add(r.mesh),t.add(u.nlcMesh),t.add(u.pillarsMesh),t.add(u.haloMesh),t.add(s.mesh),t.add(g.mesh),t.add(a.group),t.add(h.lines),t.add(i.group);let l=Dt(),c=0,D=0,p=0,M=1.2,k=1.6,f=0,R=180,b=0,d=`aurora:${l.variants.aurora||"curtains"}`;const v=new X,n=new X;function w(C,y=!0){const S=Fe[C];return S&&(l={moodId:S.id,layers:{...S.layers},variants:{...S.variants},intensity:S.intensity,auroraNatural:S.auroraNatural},S.layers.aurora?d=`aurora:${S.variants.aurora}`:S.layers.comet&&(d=`comet:${S.variants.comet}`),y&&he(l)),_()}function m(C,y,S=!0){return Xe.includes(C)&&(l.layers[C]=!!y,l.moodId="custom",l.intensity<.05&&y&&(l.intensity=.92),S&&he(l)),_()}function x(C,y,S=!0){const L=Pe[C];return!L||!L.includes(y)||(l.variants[C]=y,l.layers[C]=!0,l.moodId="custom",l.intensity<.05&&(l.intensity=.92),y!=="auto"&&(d=`${C}:${y}`),S&&he(l)),_()}function T(C,y=!0){const S=Number(C);return Number.isFinite(S)&&(l.intensity=Math.max(0,Math.min(1.2,S)),y&&he(l)),_()}function P(C,y=!0){const S=Number(C);return Number.isFinite(S)&&(l.auroraNatural=Math.max(0,Math.min(1,S)),y&&he(l)),_()}const W=["jellyfish","carrot","column","angel","giganticjet","elves"];function U(C,y,S){const L=C==="auto"?W[b++%W.length]:C;return L==="giganticjet"||L==="bluejet"?(a.triggerBlueJet(y,!0),d="sprites:giganticjet","sprites:giganticjet"):L==="elves"?(a.triggerElves(y,S),d="sprites:elves","sprites:elves"):(d=`sprites:${a.triggerRedSprite(y,S,L)}`,d)}function z(C,y={}){const S=Number.isFinite(y.azDeg)?y.azDeg:R+(-28+Math.random()*56);switch(C){case"sprite":return U(y.species||l.variants.sprites||"auto",S,y.altDeg),!0;case"jellyfish":case"carrot":case"column":case"angel":return U(C,S,y.altDeg),!0;case"bluejet":case"giganticjet":return a.triggerBlueJet(S,!0),d="sprites:giganticjet",!0;case"elves":return a.triggerElves(Number.isFinite(y.azDeg)?y.azDeg:R+(-18+Math.random()*36),y.altDeg),d="sprites:elves",!0;case"fireball":case"bolide":return h.spawnMeteor({kind:"bolide",azBias:S}),d="meteors:bolide",!0;case"earthgrazer":return h.spawnMeteor({kind:"earthgrazer",azBias:S}),d="meteors:earthgrazer",!0;case"meteor":return h.spawnMeteor({kind:"shower",azBias:S}),d="meteors:shower",!0;case"aurora_surge":return D=1,d=`aurora:${l.variants.aurora||"curtains"}`,!0;case"motes":return p=1,!0;default:return!1}}function _(){return{moodId:l.moodId,layers:{...l.layers},variants:{...l.variants},intensity:l.intensity,auroraNatural:l.auroraNatural,lastActiveCardId:d}}function Q(C,{showFade:y=0,audio:S=0,bass:L=0,mid:le=0,treble:ce=0,redMode:re=!1,designKey:ie=null,m2Floor:A=null,solarNodes:ee=[],camera:te=null,skyCalendarAnchor:E=null}={}){const G=Math.min(.05,C||.016),ne=!!(E?.supernovaAltAz&&E.supernovaAltAz.altDeg>1.5),ae=!!(E?.cometAltAz&&E.cometAltAz.altDeg>2),B=Math.max(0,Math.min(1.2,y*l.intensity));if(B<.008&&!ne&&!ae){t.visible=!1;return}t.visible=!0,c+=G,te&&typeof te.getWorldDirection=="function"&&(te.getWorldDirection(n),n.x*n.x+n.z*n.z>1e-4&&(R=Math.atan2(n.x,-n.z)/pe));const V=re?1:0,ve=A?.paletteMode==="spectral"||A?.tilingId==="wire",ye=.68+.32*(Number.isFinite(A?.glow)?Math.max(.18,Math.min(1,A.glow)):.62),me=ve?"#38c8ff":ie?.palette?.shell?.hex||"#64c2ff",be=ve?"#36ffa8":ie?.palette?.heart?.hex||"#4affb8",et=ve?"#be4dff":ie?.palette?.edge?.hex||"#c874ff";D=Math.max(0,D-G*.42),p=Math.max(0,p-G*.55),r.mesh.visible=!!l.layers.aurora,r.mesh.visible&&(r.uniforms.uTime.value=c,r.uniforms.uIntensity.value=B*ye,r.uniforms.uMode.value=At[l.variants.aurora]??0,r.uniforms.uAudio.value=S,r.uniforms.uBass.value=L,r.uniforms.uMid.value=le,r.uniforms.uSurge.value=D,r.uniforms.uNaturalMix.value=l.auroraNatural,r.uniforms.uFamShell.value.set(me),r.uniforms.uFamHeart.value.set(be),r.uniforms.uFamEdge.value.set(et),r.uniforms.uRedMode.value=V),M-=G;const tt=L-f;if(f=L,l.layers.sprites&&M<=0){const I=L>.52&&tt>.08,O=M<=-4.4;if(I||O){const j=R+(-34+Math.random()*68);U(l.variants.sprites||"auto",j),M=I?1.45:2.5}}let Se=!1;for(let I=0;I<a.spriteSlots.length;I++){const O=a.spriteSlots[I];if(O.age<O.dur){O.age+=G;const j=Math.min(1,O.age/O.dur);O.uniforms.uLife.value=j<1?j:0,O.uniforms.uRedMode.value=V,O.mesh.visible=j<1,O.mesh.visible&&(Se=!0)}else O.mesh.visible=!1}for(let I=0;I<a.jetSlots.length;I++){const O=a.jetSlots[I];if(O.age<O.dur){O.age+=G;const j=Math.min(1,O.age/O.dur);O.uniforms.uLife.value=j<1?j:0,O.uniforms.uRedMode.value=V,O.mesh.visible=j<1,O.mesh.visible&&(Se=!0)}else O.mesh.visible=!1}if(a.elvesSlot.age<a.elvesSlot.dur){a.elvesSlot.age+=G;const I=Math.min(1,a.elvesSlot.age/a.elvesSlot.dur);a.elvesSlot.uniforms.uLife.value=I<1?I:0,a.elvesSlot.uniforms.uRedMode.value=V,a.elvesSlot.mesh.visible=I<1,a.elvesSlot.mesh.visible&&(Se=!0)}else a.elvesSlot.mesh.visible=!1;a.group.visible=Se,i.group.visible=!!l.layers.motes,i.group.visible&&(i.auraUniforms.uTime.value=c,i.auraUniforms.uIntensity.value=B*ye,i.auraUniforms.uAudio.value=S,i.auraUniforms.uBurst.value=p,i.auraUniforms.uShell.value.set(me),i.auraUniforms.uHeart.value.set(be),i.auraUniforms.uRedMode.value=V,te&&i.auraMesh.lookAt(te.position),i.moteUniforms.uTime.value=c,i.moteUniforms.uIntensity.value=B*ye,i.moteUniforms.uTreble.value=ce,i.moteUniforms.uBurst.value=p,i.moteUniforms.uShell.value.set(me),i.moteUniforms.uHeart.value.set(be),i.moteUniforms.uRedMode.value=V);const at=!!l.layers.comet||ae;if(s.mesh.visible=at,s.mesh.visible){ae?(H(E.cometAltAz.altDeg,E.cometAltAz.azDeg,e-16,s.mesh.position),s.mesh.lookAt(0,0,0),s.mesh.rotateZ(.28)):(H(25,156,e-16,s.mesh.position),s.mesh.lookAt(0,0,0),s.mesh.rotateZ(.26)),s.uniforms.uTime.value=c,s.uniforms.uIntensity.value=ae?Math.max(.88,B):B;const I=E?.cometArchetype||l.variants.comet;s.uniforms.uKind.value=It[I]??0,s.uniforms.uAudio.value=S,s.uniforms.uRedMode.value=V}g.mesh.visible=ne,ne&&(H(E.supernovaAltAz.altDeg,E.supernovaAltAz.azDeg,e-18,g.mesh.position),g.mesh.lookAt(0,0,0),g.uniforms.uTime.value=c,g.uniforms.uIntensity.value=1,E.supernovaColor&&g.uniforms.uCol.value.set(E.supernovaColor),g.uniforms.uRedMode.value=V);const Te=E?.radiantAltAz||null;if(l.layers.meteors){const I=l.variants.meteors||"auto";if(k-=G*((I==="storm"?3.2:I==="earthgrazer"?.55:Te?1.35:1)+ce*.9),k<=0){let j=I;if(I==="auto"){const He=Math.random();j=He<.68?"shower":He<.85?"earthgrazer":"bolide"}else I==="storm"&&(j=Math.random()<.16?"bolide":"shower");h.spawnMeteor({kind:j,azBias:R+(-42+Math.random()*84),radiant:Te}),k=I==="storm"?.32+Math.random()*.5:1.1+Math.random()*2.1}}h.update(G,Math.max(B,Te?.72*y:0),re),u.nlcMesh.visible=!!l.layers.nlc,u.nlcMesh.visible&&(u.nlcUniforms.uTime.value=c,u.nlcUniforms.uIntensity.value=B,u.nlcUniforms.uTint.value.set(ve?"#74d6ff":me),u.nlcUniforms.uRedMode.value=V);const Me=l.variants.halo||"halo22";u.pillarsMesh.visible=!!(l.layers.halo&&Me==="pillars"),u.pillarsMesh.visible&&(u.pillarsUniforms.uTime.value=c,u.pillarsUniforms.uIntensity.value=B*ye,u.pillarsUniforms.uColA.value.set(me),u.pillarsUniforms.uColB.value.set(be),u.pillarsUniforms.uRedMode.value=V);const we=ee.find(I=>I.spec?.key==="moon"),ot=!!(we&&we.group?.visible&&we.altDeg>6),rt=!!(l.layers.halo&&(Me==="halo22"||Me==="corona_ring"));u.haloMesh.visible=rt&&ot,u.haloMesh.visible&&(v.copy(we.group.position).normalize().multiplyScalar(e-12),u.haloMesh.position.copy(v),u.haloMesh.lookAt(0,0,0),u.haloUniforms.uCoronaMode.value=Me==="corona_ring"?1:0,u.haloUniforms.uIntensity.value=B,u.haloUniforms.uRedMode.value=V)}return{root:t,setMood:w,setElement:m,setVariant:x,setIntensity:T,setAuroraNatural:P,triggerCue:z,getState:_,update:Q}}function $e(e){const o=Math.floor(e+.5),t=e+.5-o;let r=o;if(o>=2299161){const M=Math.floor((o-186721625e-2)/36524.25);r=o+1+M-Math.floor(M/4)}const a=r+1524,i=Math.floor((a-122.1)/365.25),s=Math.floor(365.25*i),h=Math.floor((a-s)/30.6001),u=a-s-Math.floor(30.6001*h)+t,g=Math.floor(u),l=h<14?h-1:h-13,c=l>2?i-4716:i-4715,p=([0,31,59,90,120,151,181,212,243,273,304,334][Math.max(0,Math.min(11,l-1))]||0)+g;return{year:c,month:l,day:g,dayOfYear:p}}const Ht=[{id:"quadrantids",name:"Quadrantids",code:"QUA",startDoy:1,peakDoy:4,endDoy:10,raDeg:230,decDeg:49,zhr:120,velocityKms:41,parent:"Asteroid (196256) 2003 EH1",constellation:"Boötes",note:"Razor-sharp 6-hour January peak famous for bright blue-white fireballs."},{id:"lyrids",name:"Lyrids",code:"LYR",startDoy:104,peakDoy:112,endDoy:116,raDeg:271,decDeg:34,zhr:18,velocityKms:49,parent:"Comet C/1861 G1 (Thatcher)",constellation:"Lyra",note:"Observed continuously for 2,700 years (first recorded in China, 687 BCE)."},{id:"eta_aquariids",name:"Eta Aquariids",code:"ETA",startDoy:109,peakDoy:126,endDoy:148,raDeg:338,decDeg:-1,zhr:50,velocityKms:66,parent:"Comet 1P/Halley",constellation:"Aquarius",note:"Fast 66 km/s Halley debris renowned for long, glowing Southern-hemisphere earthgrazers."},{id:"delta_aquariids",name:"Southern Delta Aquariids",code:"SDA",startDoy:193,peakDoy:211,endDoy:235,raDeg:340,decDeg:-16,zhr:25,velocityKms:41,parent:"Comet 96P/Machholz",constellation:"Aquarius",note:"Steady mid-summer shower overlapping with the rising Perseids."},{id:"perseids",name:"Perseids",code:"PER",startDoy:198,peakDoy:225,endDoy:236,raDeg:48,decDeg:58,zhr:100,velocityKms:59,parent:"Comet 109P/Swift–Tuttle",constellation:"Perseus",note:"Beloved August shower radiating from Perseus — rich in emerald-green magnesium bolides."},{id:"draconids",name:"Draconids",code:"DRA",startDoy:279,peakDoy:281,endDoy:284,raDeg:262,decDeg:54,zhr:10,velocityKms:20,parent:"Comet 21P/Giacobini–Zinner",constellation:"Draco",note:"Unusually slow 20 km/s evening meteors capable of historic surprise outbursts."},{id:"orionids",name:"Orionids",code:"ORI",startDoy:275,peakDoy:294,endDoy:311,raDeg:95,decDeg:16,zhr:20,velocityKms:66,parent:"Comet 1P/Halley",constellation:"Orion",note:"Second annual crossing of Comet Halley’s dust river just north of Betelgeuse."},{id:"taurids",name:"Taurids (Fireball Swarm)",code:"TAU",startDoy:283,peakDoy:312,endDoy:326,raDeg:54,decDeg:18,zhr:10,velocityKms:28,parent:"Comet 2P/Encke",constellation:"Taurus",note:'Slow, stately amber "Halloween fireballs" rich in pebble-sized bolides.'},{id:"leonids",name:"Leonids",code:"LEO",startDoy:310,peakDoy:321,endDoy:334,raDeg:152,decDeg:22,zhr:15,velocityKms:71,parent:"Comet 55P/Tempel–Tuttle",constellation:"Leo",note:"Fastest major shower (71 km/s) — produces civilization-shaking storms every ~33 years."},{id:"geminids",name:"Geminids",code:"GEM",startDoy:338,peakDoy:348,endDoy:354,raDeg:112,decDeg:33,zhr:150,velocityKms:35,parent:"Rock-Comet (3200) Phaethon",constellation:"Gemini",note:"Strongest reliable annual shower (ZHR ~150) — multi-colored emerald, gold & violet meteors radiating near Castor."},{id:"ursids",name:"Ursids",code:"URS",startDoy:351,peakDoy:356,endDoy:361,raDeg:217,decDeg:76,zhr:10,velocityKms:33,parent:"Comet 8P/Tuttle",constellation:"Ursa Minor",note:"Quiet solstice shower radiating near Kochab in the Little Dipper."}];function Ut(e){const{dayOfYear:o}=$e(e),t=[];for(const r of Ht)if(o>=r.startDoy&&o<=r.endDoy){const a=Math.max(1,(r.endDoy-r.startDoy)*.5),i=Math.abs(o-r.peakDoy),s=Math.max(.18,Math.exp(-Math.pow(i/(a*.55),2)));t.push({...r,daysFromPeak:o-r.peakDoy,strength:s,isPeak:i<=1.5})}return t.sort((r,a)=>a.strength*a.zhr-r.strength*r.zhr),t}const Qe=[{id:"halley_1066",cat:"comet",year:1066,dateLabel:"Apr 24, 1066",jd:21104745e-1,title:"1P/Halley · Bayeux Tapestry Apparition",location:{id:"hastings",name:"Hastings, England",lat:50.855,lon:.573,bortle:1,tzOffset:0},cometId:"halley",cometArchetype:"great",fallbackRaDec:{raDeg:102,decDeg:18},showMood:"comet",tags:["#halley1066","#bayeux","#greatcomet"],science:"Halley’s 1066 return passed just 0.10 AU from Earth, blazing at mag −4 across Europe and stitched directly into the Bayeux Tapestry above King Harold II.",familiarVoice:"Step outside with me into the spring of 1066. Chroniclers called this blazing sword in the sky an omen of crowns — yet we know it’s our old friend Halley returning right on Kepler’s clock."},{id:"comet_1577",cat:"comet",year:1577,dateLabel:"Nov 13, 1577",jd:22973688e-1,title:"Great Comet of 1577 · Tycho’s Parallax Proof",location:{id:"uraniborg",name:"Uraniborg, Hven (Denmark)",lat:55.908,lon:12.696,bortle:1,tzOffset:1},cometId:"great1577",cometArchetype:"sungrazer",showMood:"comet",tags:["#comet1577","#tychobrahe","#greatcomet"],science:"Using precision brass sextants on Hven, Tycho Brahe proved the 1577 comet showed far less parallax than the Moon — smashing Aristotle’s immutable crystalline spheres forever.",familiarVoice:"Look up from Tycho’s island observatory! When he measured this comet’s angle and found it sailed far beyond the Moon, humanity’s glass ceiling over the heavens shattered overnight."},{id:"comet_1811",cat:"comet",year:1811,dateLabel:"Oct 15, 1811",jd:23828018e-1,title:'Great Comet of 1811 · "War and Peace"',location:{id:"paris",name:"Paris, France",lat:48.856,lon:2.352,bortle:2,tzOffset:1},cometId:"great1811",cometArchetype:"great",showMood:"comet",tags:["#comet1811","#greatcomet","#history"],science:"Visible to the naked eye for an astonishing 260 consecutive days, C/1811 F1 sported a coma wider than the Sun and inspired Tolstoy’s iconic sky scene in War and Peace.",familiarVoice:"For nine straight months this giant hung above autumn harvests and Napoleon’s Europe. Its coma alone swelled wider than our Sun — a lantern big enough to hold an entire era."},{id:"comet_1882",cat:"comet",year:1882,dateLabel:"Sep 21, 1882",jd:24087101e-1,title:"Great September Comet of 1882 · Kreutz King",location:{id:"capetown",name:"Cape Town, South Africa",lat:-33.925,lon:18.424,bortle:1,tzOffset:2},cometId:"great1882",cometArchetype:"sungrazer",showMood:"comet",tags:["#comet1882","#sungrazer","#kreutz"],science:"Skimming just 480,000 km above the solar photosphere, C/1882 R1 blazed at mag −17 in broad daylight before solar tides split it into five glowing sibling nuclei.",familiarVoice:"The undisputed king of Kreutz Sungrazers! David Gill photographed this golden monster right from Cape Town — and accidentally discovered so many background stars on the plate that he invented modern photographic star catalogs."},{id:"halley_1910",cat:"comet",year:1910,dateLabel:"May 19, 1910",jd:24188113e-1,title:"1P/Halley 1910 · Earth Passes Through Its Tail",location:{id:"yerkes",name:"Williams Bay (Yerkes Obs.)",lat:42.57,lon:-88.556,bortle:2,tzOffset:-6},cometId:"halley",cometArchetype:"great",showMood:"comet",tags:["#halley1910","#tailtransit","#comet"],science:'On May 19, 1910, Earth sailed directly through Halley’s 100°-long tail! Spectroscopes had detected cyanogen gas, sparking "comet pill" panic — though the tail was a near-perfect vacuum.',familiarVoice:"In May 1910 the whole Earth swam right through Halley’s gossamer tail! People sealed their windows against cyanogen gas, never realizing a comet’s tail is gentler than a whisper of starlight."},{id:"ikeyaseki_1965",cat:"comet",year:1965,dateLabel:"Oct 28, 1965",jd:24390618e-1,title:"Comet Ikeya–Seki (1965) · Daylight Sungrazer",location:{id:"tokyo",name:"Mt. Norikura, Japan",lat:36.106,lon:137.554,bortle:1,tzOffset:9},cometId:"ikeyaseki",cometArchetype:"sungrazer",showMood:"comet",tags:["#ikeyaseki","#sungrazer","#1965"],science:"Discovered independently by Japanese amateurs Kaoru Ikeya and Tsutomu Seki, this Kreutz sibling of 1882 reached mag −10 and unfurled a razor-curved 25° golden plume over dawn skies.",familiarVoice:"Two backyard observers with handmade telescopes found this sibling of 1882! Hold your hand up to block the dawn glare — its pleated golden plume swept across Japan’s morning sky like silk."},{id:"halley_1986",cat:"comet",year:1986,dateLabel:"Apr 10, 1986",jd:24465308e-1,title:"1P/Halley 1986 · The Halley Armada Encounter",location:{id:"siding",name:"Siding Spring, Australia",lat:-31.277,lon:149.066,bortle:1,tzOffset:10},cometId:"halley",cometArchetype:"great",showMood:"comet",tags:["#halley1986","#giotto","#armada"],science:"Five international spacecraft (ESA Giotto, Vega 1 & 2, Sakigake, Suisei) flew into Halley’s coma in March 1986, capturing humanity’s first close-up portrait of a pitch-black icy comet nucleus.",familiarVoice:"For the first time in human history, we didn’t just watch Halley from home — we sent five ships out to shake its hand, revealing a jet-black peanut of ancient ice breathing bright geysers into space."},{id:"hyakutake_1996",cat:"comet",year:1996,dateLabel:"Mar 25, 1996",jd:2450168,title:"Comet Hyakutake (1996) · 500-Million-km Ion Tail",location:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},cometId:"hyakutake",cometArchetype:"great",showMood:"comet",tags:["#hyakutake","#iontail","#1996"],science:"Passing just 0.10 AU from Earth, C/1996 B2 Hyakutake stretched an electric-blue CO⁺ plasma tail across half the dark sky — later measured by Ulysses at a record 500 million km long!",familiarVoice:"A sudden spring surprise! Passing right past Earth’s porch, Hyakutake draped a ghostly blue plasma ribbon halfway across our dark roof — the longest comet tail ever measured."},{id:"halebopp_1997",cat:"comet",year:1997,dateLabel:"Apr 1, 1997",jd:24505397e-1,title:"Comet Hale–Bopp (1997) · Great Comet of a Generation",location:{id:"flagstaff",name:"Lowell Obs., Flagstaff AZ",lat:35.203,lon:-111.664,bortle:2,tzOffset:-7},cometId:"halebopp",cometArchetype:"great",showMood:"comet",tags:["#halebopp","#greatcomet","#1997"],science:"Powered by a colossal ~60 km nucleus, C/1995 O1 Hale–Bopp shone naked-eye for 18 months with textbook twin blue ion and golden dust tails plus a newly discovered third neutral-sodium tail.",familiarVoice:"If you looked up in the spring of 1997, you never forgot this sight. A 60-kilometer mountain of primordial ice painting twin sapphire and gold brushstrokes across the evening dusk."},{id:"mcnaught_2007",cat:"comet",year:2007,dateLabel:"Jan 20, 2007",jd:2454121,title:"Comet McNaught (2007) · Pleated Golden Fan",location:{id:"paranal",name:"Cerro Paranal, Chile",lat:-24.627,lon:-70.404,bortle:1,tzOffset:-3},cometId:"mcnaught",cometArchetype:"sungrazer",showMood:"comet",tags:["#mcnaught","#striae","#2007"],science:"Blazing to magnitude −5.5 in January 2007, C/2006 P1 McNaught unfurled a colossal pleated fan of Finson–Probstein dust striae spanning 35° across Southern Hemisphere twilight.",familiarVoice:"Stand with me in the Atacama dusk of 2007! McNaught was so bright you could spot it beside the Sun at noon, and after sunset its pleated golden fan rose like a phoenix wing above the Pacific."},{id:"neowise_2020",cat:"comet",year:2020,dateLabel:"Jul 18, 2020",jd:24590488e-1,title:"Comet NEOWISE (2020) · Summer Twin Tails",location:{id:"seattle",name:"Seattle, WA",lat:47.6062,lon:-122.3321,bortle:2,tzOffset:-7},cometId:"neowise",cometArchetype:"great",showMood:"comet",tags:["#neowise","#2020","#comet"],science:"Spotted by NASA’s NEOWISE infrared telescope in March 2020, C/2020 F3 survived a scorching Mercury-distance perihelion to grace northern summer skies beneath the Big Dipper.",familiarVoice:"In the quiet summer of 2020, millions stepped outside after sunset to find NEOWISE hovering right beneath the Big Dipper — a reminder that the cosmos never stops moving above our roofs."},{id:"ztf_2023",cat:"comet",year:2023,dateLabel:"Feb 1, 2023",jd:24599768e-1,title:"C/2022 E3 (ZTF) · Emerald Comet & Anti-Tail",location:{id:"lapalma",name:"Roque de los Muchachos, La Palma",lat:28.763,lon:-17.894,bortle:1,tzOffset:0},cometId:"ztf2022",cometArchetype:"emerald",showMood:"comet",tags:["#ztf2022","#emeraldcomet","#antitail"],science:"Returning after 50,000 years, C/2022 E3 (ZTF) glowed vivid diatomic-carbon emerald and flashed a razor-sharp sunward perspective anti-tail as Earth crossed its orbital plane.",familiarVoice:"The last time this emerald traveler visited Earth, woolly mammoths walked beneath these very stars. Look for the tiny golden anti-tail needle pointing the opposite way from its jade coma!"},{id:"tsuchinshan_2024",cat:"comet",year:2024,dateLabel:"Oct 14, 2024",jd:24605981e-1,title:"C/2023 A3 (Tsuchinshan–ATLAS) · October Anti-Tail",location:{id:"atacama",name:"Atacama Desert, Chile",lat:-23.023,lon:-67.755,bortle:1,tzOffset:-3},cometId:"tsuchinshan",cometArchetype:"emerald",showMood:"comet",tags:["#tsuchinshanatlas","#2024","#antitail"],science:"On October 14, 2024, Earth sliced directly through C/2023 A3’s orbital plane, turning its sunlit dust sheet into an unmistakable razor-fine anti-tail spear opposite a sweeping 20° tail.",familiarVoice:"Look at that razor-straight spear of light pointing sunward — an optical knife-edge formed the exact evening Earth crossed Tsuchinshan–ATLAS’s orbital sheet."},{id:"atlas3i_2025",cat:"comet",year:2025,dateLabel:"Oct 29, 2025",jd:2460978,title:"3I/ATLAS · Third Interstellar Visitor (e = 6.14)",location:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},cometId:"atlas3i",cometArchetype:"great",showMood:"concert",tags:["#3iatlas","#interstellar","#hyperbolic"],science:"Only the third interstellar object ever discovered passing through our Solar System (hyperbolic eccentricity e = 6.14, JPL Solution 29) — unbound to the Sun and bound back for the Milky Way.",familiarVoice:"A messenger born around a completely different star! Unlike Halley or Hale–Bopp, 3I/ATLAS isn’t bound to our Sun at all — it’s just passing through our neighborhood once, forever."},{id:"sn_1006",cat:"supernova",year:1006,dateLabel:"May 1, 1006",jd:20885677e-1,title:"SN 1006 in Lupus · Brightest Star Ever Recorded",location:{id:"cairo",name:"Cairo, Egypt (Ali ibn Ridwan)",lat:30.044,lon:31.236,bortle:1,tzOffset:2},raDec:{raDeg:225.7,decDeg:-41.93},supernova:{mag:-7.5,colorHex:"#fff4d4",label:"SN 1006 Guest Star (mag −7.5)"},showMood:"familiar",tags:["#sn1006","#supernova","#gueststar"],science:"Type Ia thermonuclear detonation 7,200 ly away in Lupus — reached magnitude −7.5 (a quarter as bright as the Full Moon), casting shadows at midnight across Egypt, China, Japan, and Europe.",familiarVoice:"Stand with physician Ali ibn Ridwan on a Cairo rooftop in 1006. That blazing white diamond in Lupus is a white dwarf that just detonated — bright enough to cast shadows across our terrace at midnight!"},{id:"sn_1054",cat:"supernova",year:1054,dateLabel:"Jul 4, 1054 (Pre-Dawn)",jd:210620835e-2,title:"SN 1054 · Birth of the Crab Nebula (Taurus)",location:{id:"kaifeng",name:"Kaifeng, Song Dynasty China",lat:34.797,lon:114.307,bortle:1,tzOffset:8},raDec:{raDeg:83.633,decDeg:22.014},supernova:{mag:-6,colorHex:"#d8f2ff",label:"SN 1054 Guest Star (Crab Birth)"},showMood:"familiar",tags:["#sn1054","#crabnebula","#gueststar"],science:'Recorded by Song Dynasty imperial astronomers as a "Guest Star" visible in broad daylight for 23 days near Zeta Tauri — leaving behind the Crab Nebula and its 30-Hz spinning pulsar.',familiarVoice:"This exact morning in 1054, imperial astronomers watched a new blue-white star ignite right above Orion’s horns. Today we can lift off from home and fly straight into the Crab Nebula it left behind!"},{id:"sn_1572",cat:"supernova",year:1572,dateLabel:"Nov 11, 1572",jd:22955407e-1,title:"SN 1572 · Tycho’s Supernova (Cassiopeia)",location:{id:"herrevad",name:"Herrevad Abbey, Denmark",lat:56.088,lon:13.235,bortle:1,tzOffset:1},raDec:{raDeg:6.33,decDeg:64.14},supernova:{mag:-4,colorHex:"#ffe4a8",label:"SN 1572 Tycho’s Nova Stella"},showMood:"aurora",auroraVariant:"curtains",tags:["#sn1572","#tycho","#supernova"],science:"Tycho Brahe’s De Nova Stella (1573) proved this Venus-bright newcomer in Cassiopeia belonged to the fixed starry sphere — overturning two millennia of dogma that the distant stars never change.",familiarVoice:"Right in the W of Cassiopeia! Tycho couldn’t believe his eyes — a star brighter than Venus where no star had ever been, proving the distant universe is alive and still being born."},{id:"sn_1604",cat:"supernova",year:1604,dateLabel:"Oct 17, 1604",jd:23072057e-1,title:"SN 1604 · Kepler’s Supernova (Ophiuchus)",location:{id:"prague",name:"Prague, Bohemia (Kepler)",lat:50.075,lon:14.437,bortle:1,tzOffset:1},raDec:{raDeg:262.67,decDeg:-21.48},supernova:{mag:-2.5,colorHex:"#ffd698",label:"SN 1604 Kepler’s Star"},showMood:"familiar",tags:["#sn1604","#kepler","#supernova"],science:"The last naked-eye supernova ever witnessed inside our own Milky Way — ignited right beside a triple conjunction of Mars, Jupiter, and Saturn as Johannes Kepler watched from Prague.",familiarVoice:"Over four hundred years ago, Johannes Kepler looked up from Prague at a rare gathering of planets — and found a brand-new golden star shining beside them. Our Galaxy is overdue for the next one!"},{id:"leonids_1833",cat:"storm",year:1833,dateLabel:"Nov 13, 1833",jd:23908658e-1,title:'1833 Great Leonid Storm · "The Stars Fell"',location:{id:"boston",name:"Boston, Massachusetts",lat:42.36,lon:-71.059,bortle:1,tzOffset:-5},raDec:{raDeg:152,decDeg:22},showMood:"comet",meteorVariant:"storm",cometId:"tempeltuttle",tags:["#leonids1833","#meteorstorm","#history"],science:"Up to 100,000 meteors per hour rained down across North America — all radiating from a single fixed point in Leo, birthing the modern science of meteor astronomy overnight.",familiarVoice:"Witness the night the stars fell like snow! Observers in 1833 noticed every single streak pointed straight back to the sickle of Leo — proving shooting stars come from deep space, not weather."},{id:"carrington_1859",cat:"storm",year:1859,dateLabel:"Sep 2, 1859",jd:24002907e-1,title:"The Carrington Superstorm (1859) · Global Aurora",location:{id:"havana",name:"Havana, Cuba (Tropical Aurora!)",lat:23.114,lon:-82.367,bortle:1,tzOffset:-5},raDec:{raDeg:340,decDeg:42},showMood:"sprites",auroraVariant:"corona",tags:["#carrington1859","#aurora","#superstorm"],science:"Triggered by Richard Carrington’s white-light solar flare 17.6 hours earlier, the strongest geomagnetic storm in recorded history lit crimson & emerald zenith coronas all the way to Cuba and Hawaii!",familiarVoice:"We’re standing in tropical Cuba — and the entire sky overhead is blazing with an aurora corona so bright Rocky Mountain miners woke up thinking dawn had broken at 1 a.m.!"},{id:"eddington_1919",cat:"storm",year:1919,dateLabel:"May 29, 1919",jd:242210808e-2,title:"1919 Eddington Total Eclipse · Einstein Proven",location:{id:"principe",name:"Príncipe Island, Gulf of Guinea",lat:1.614,lon:7.419,bortle:1,tzOffset:0},raDec:{raDeg:65.5,decDeg:21.5},showMood:"aurora",auroraVariant:"pulsating",tags:["#eddington1919","#einstein","#eclipse"],science:"During 6m51s of totality against the bright Hyades star cluster, Arthur Eddington measured starlight bending 1.75″ around the Sun’s limb — confirming Einstein’s curved spacetime.",familiarVoice:"During totality against the Hyades cluster, Arthur Eddington photographed starlight curving around the darkened Sun — proving gravity isn’t an invisible rope, it’s the geometry of space itself."},{id:"conjunction_2020",cat:"storm",year:2020,dateLabel:"Dec 21, 2020",jd:24592052e-1,title:"2020 Great Conjunction · Jupiter & Saturn (0.1°)",location:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},showMood:"familiar",auroraVariant:"dunes",targetBody:"jupiter",tags:["#greatconjunction","#jupiter","#saturn"],science:"On the 2020 Winter Solstice, Jupiter and Saturn closed to just 6.1 arcminutes (0.10°) — their closest observable pairing since Galileo’s lifetime in 1623.",familiarVoice:"The Winter Solstice of 2020! Look at Jupiter and Saturn nestled so close you could frame both giant ring worlds inside a single telescope eyepiece for the first time in nearly four centuries."},{id:"g5_storm_2024",cat:"storm",year:2024,dateLabel:"May 11, 2024",jd:24604418e-1,title:"May 2024 G5 Superstorm · Global STEVE & Corona",location:{id:"seattle",name:"Seattle, WA",lat:47.6062,lon:-122.3321,bortle:2,tzOffset:-7},raDec:{raDeg:255,decDeg:45},showMood:"steve_night",auroraVariant:"steve",tags:["#g5storm2024","#steve","#aurora"],science:"Seven earth-directed cannibal CMEs from giant sunspot region AR 3664 sparked Earth’s strongest G5 geomagnetic storm in 21 years — painting magenta-emerald coronas & STEVE across mid-latitudes.",familiarVoice:"Seven solar storms stacked together from sunspot AR 3664 and turned skies from Seattle to Florida into a cathedral of magenta, mauve STEVE rivers, and emerald picket fences!"},{id:"geminids_tonight",cat:"shower",year:2026,dateLabel:"Dec 14, 2026 (Peak!)",jd:24613898e-1,title:"Geminids Peak · Real Radiant in Gemini (ZHR 150)",location:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},raDec:{raDeg:112,decDeg:33},showMood:"concert",meteorVariant:"storm",tags:["#geminids","#phaethon","#meteorshower"],science:"Shed by active rock-comet (3200) Phaethon, the Geminids peak on Dec 13–14 at up to 150 multi-colored meteors per hour radiating cleanly from near Castor in Gemini.",familiarVoice:"Happy Geminids peak night at home! Every shooting star you see tonight is a pebble shed by rock-comet Phaethon, radiating straight outward from Castor in Gemini above our floor."}];function Qt(e){return Qe.find(o=>o.id===e)||null}function ea(e,o=null){if(!e)return null;const t=Number.isFinite(o)?o:e.jd;if(e.cometId){const r=qe.find(a=>a.id===e.cometId);if(r){const a=Ke(r,t);return{raDeg:a.raDeg,decDeg:a.decDeg,distEarthAU:a.distEarthAU,distSunAU:a.distSunAU,comet:r}}}return e.raDec?{raDeg:e.raDec.raDeg,decDeg:e.raDec.decDeg}:e.fallbackRaDec?{raDeg:e.fallbackRaDec.raDeg,decDeg:e.fallbackRaDec.decDeg}:null}function ta(e){const o=Ut(e),t=[];for(const a of qe){const i=Math.abs(e-a.T),s=a.e<.98?365.25*90:540;if(i>s&&a.id!=="halley")continue;const h=Ke(a,e);h.distSunAU<1.85&&h.distEarthAU<2.6&&t.push({comet:a,...h})}t.sort((a,i)=>i.activity-a.activity);const r=Qe.find(a=>Math.abs(a.jd-e)<=25)||null;return{calendar:$e(e),activeShowers:o,primaryShower:o[0]||null,activeComets:t,primaryComet:t[0]||null,nearbyEvent:r}}const Bt=[{id:"orion_hunter",episode:1,title:"The Hunter & The Scorpion",subtitle:"Orion’s Eternal Chase Across the Winter Sky",culture:"Ancient Greek · Mediterranean",constellation:"Orion & Scorpius",operatorId:"aurelion",featuredSystemId:"orion",featuredSystemLabel:"Orion Nebula (M42)",skyLocation:{id:"athens_story",name:"Athens, Greece (Ancient Sky)",lat:37.9838,lon:23.7275,bortle:1,tzOffset:2},skyDateIso:"2026-01-15T20:45:00Z",centerRa:84.05,centerDec:-1.2,viewFov:60,themeColor:16765562,anchorStars:[{name:"Betelgeuse",ra:88.79,dec:7.41},{name:"Bellatrix",ra:81.28,dec:6.35},{name:"Meissa",ra:83.78,dec:9.93},{name:"Alnitak",ra:85.19,dec:-1.94},{name:"Alnilam",ra:84.05,dec:-1.2},{name:"Mintaka",ra:83,dec:-.3},{name:"Saiph",ra:86.94,dec:-9.67},{name:"Rigel",ra:78.63,dec:-8.2}],beats:[{title:"I. The Giant Awakens in Winter",durationSec:8.5,color:16765562,narration:"High above the Aegean winter sea, seven brilliant stars ignite the silhouette of Orion—the giant hunter born of Poseidon, striding across the velvet heavens with three belt-stars blazing at his waist.",strokes:[[[-.3,11.1],[4.7,8.6],[1.1,-.7],[0,0],[-1,.9],[-2.8,7.6],[-.3,11.1]],[[1.1,-.7],[2.9,-8.5],[4.2,-11.5]],[[-1,.9],[-5.4,-7],[-7.2,-10.2]],[[4.7,8.6],[6.2,13.8],[5.4,18.8]],[[-2.8,7.6],[-7.5,6.4],[-10.8,4.8]],[[-10.4,10.2],[-11.8,6.6],[-11.4,2.2],[-9.6,-1.8]],[[.2,-1.6],[.4,-4.4],[-.2,-5.6]]]},{title:"II. Drawing the Celestial Bow",durationSec:8.5,color:16770206,narration:"Orion raises his gleaming oak club against the charging Bull of Heaven and pulls his bowstring taut—a warrior who vowed no beast upon the Earth could ever escape his aim.",strokes:[[[-1.2,11.8],[3.6,9.2],[1,-.4],[0,0],[-1.2,1],[-3.6,8],[-1.2,11.8]],[[1,-.4],[4.4,-7.8],[6.4,-10.8]],[[-1.2,1],[-6.6,-6.2],[-8.8,-9.8]],[[3.6,9.2],[1.2,8],[-4.5,6.2]],[[-3.6,8],[-8.2,6.8],[-12.2,5.8]],[[-9.8,12.2],[-12.8,6.2],[-12.2,.2],[-9.2,-3.4]],[[-4.5,6.2],[-9.8,6],[-15.2,5.8]]]},{title:"III. The Boast & Gaia’s Answer",durationSec:8.5,color:16751466,narration:"Hearing his proud boast, Mother Earth—Gaia—trembled beneath his feet. She did not summon a dragon or a titan, but whispered forth a single armoured scorpion from the dark volcanic soil.",strokes:[[[.5,11.4],[5.2,8.6],[1.4,-.6],[0,0],[-1.1,.8],[-2.4,7.6],[.5,11.4]],[[1.4,-.6],[3.4,-8.2],[5.2,-10.6]],[[-1.1,.8],[-4.4,-7.4],[-5.8,-9.8]],[[5.2,8.6],[8.8,13.6],[10.4,17.8]],[[-2.4,7.6],[-6.8,3.2],[-9.5,-.8]],[[-14,-10.5],[-8.5,-12.4],[-2,-10.8],[5,-12.2]],[[10,-11.5],[13.5,-9.2],[11.2,-6.5]]]},{title:"IV. The Great Scorpion Rises",durationSec:9,color:16739194,narration:"Out of the crimson embers of Antares, the giant Scorpion uncoils—curved venomous tail arching overhead, twin claws gleaming—proving that even the mightiest hunter bows before the smallest guardian of the Earth.",strokes:[[[-10.5,5.2],[-6.2,3.4],[-2.2,1.8],[2.4,.2],[6.6,-2.4],[8.6,-6.8],[4.8,-9.2]],[[4.8,-9.2],[1.6,-7.4],[3.2,-4.4],[5.4,-3.2]],[[-10.5,5.2],[-13.8,8.6],[-11.4,11.2],[-8.6,9.2]],[[-10.5,5.2],[-14.2,1.4],[-11.8,-2],[-8.8,-.4]],[[-6.2,3.4],[-5.4,7.6],[-3.2,9.4]],[[-2.2,1.8],[-1,6.2],[1.4,7.8]],[[-4.2,2.2],[-4.8,-3.4],[-2.4,-6.2]]]},{title:"V. Eternal Truce Across the Seasons",durationSec:9.5,color:10281727,narration:"Zeus placed both rivals among the stars, yet separated them across opposite edges of the sky. Whenever Scorpius rises in summer, Orion slips beneath the western horizon—leaving behind the glowing stellar nursery of his sword, where new suns are born tonight.",strokes:[[[-.3,11.1],[4.7,8.6],[1.1,-.7],[0,0],[-1,.9],[-2.8,7.6],[-.3,11.1]],[[1.1,-.7],[2.9,-8.5],[4.2,-11.5]],[[-1,.9],[-5.4,-7],[-7.2,-10.2]],[[4.7,8.6],[6.2,13.8],[5.4,18.8]],[[-2.8,7.6],[-7.5,6.4],[-10.8,4.8]],[[-10.4,10.2],[-11.8,6.6],[-11.4,2.2],[-9.6,-1.8]],[[0,-2],[2.6,-4.4],[0,-6.8],[-2.6,-4.4],[0,-2]]]}]},{id:"maui_fishhook",episode:2,title:"Maui's Great Fishhook",subtitle:"Manaiakalani — Hauling the Islands Out of the Pacific",culture:"Hawaiian · Polynesian Wayfinding",constellation:"Scorpius (Manaiakalani)",operatorId:"solis",featuredSystemId:"lagoon",featuredSystemLabel:"Lagoon Nebula (M8)",skyLocation:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},skyDateIso:"2026-07-15T08:15:00Z",centerRa:256,centerDec:-32,viewFov:54,themeColor:8190175,anchorStars:[{name:"Acrab",ra:241.36,dec:-19.81},{name:"Antares",ra:247.35,dec:-26.43},{name:"Epsilon",ra:252.54,dec:-34.29},{name:"Zeta",ra:253.5,dec:-42.36},{name:"Sargas",ra:264.33,dec:-43},{name:"Shaula",ra:263.4,dec:-37.1}],beats:[{title:"I. The Magical Hook of Ancestral Bone",durationSec:8.5,color:8190175,narration:"Across the vast Pacific, Polynesian navigators never saw a scorpion in the southern summer sky—they saw Manaiakalani, the gleaming celestial fishhook of the demigod Maui, glowing beside the bright river of the Milky Way.",strokes:[[[-12.4,12.2],[-10,9],[-7.3,5.6],[-4.8,1.5],[-2.9,-2.3],[-2.1,-10.4],[1.7,-11.2],[7.1,-11],[8.2,-7.8],[6.3,-5.1],[3.6,-6.2]],[[-14.2,10.6],[-12.4,12.2],[-10.4,13.8]],[[-11.8,9.6],[-9.2,11.2]],[[-14.5,-13.5],[-7,-14.2],[0,-13.2],[7.5,-14.2],[14.5,-13.5]],[[-8.5,5.6],[-7.3,7.2],[-6.1,5.6],[-7.3,4],[-8.5,5.6]]]},{title:"II. Casting Into the Abyssal Sea",durationSec:8.5,color:6478079,narration:"Paddling far beyond the reef with his skeptical brothers, Maui lowered Manaiakalani deep into the midnight ocean. Suddenly the line grew impossibly heavy—snagged not on a fish, but on the seafloor of the world itself.",strokes:[[[-12,14],[-9.5,6],[-6.8,-2],[-4.2,-8.5],[-1.5,-12.8],[3,-13.2],[6.8,-10.8],[5.8,-7.4],[3.4,-8.4]],[[-16,12.8],[-11.5,11.4],[-4,11.4],[1.5,12.8],[-4,10.2],[-11.5,10.2],[-16,12.8]],[[-7.5,11.4],[-7.5,17.5],[-2.5,14.5],[-7.5,11.4]],[[-14.5,-6.2],[-8,-4.5],[-1,-6.5],[6,-4.5],[14,-6.2]],[[-5,-11],[0,-9.2],[5,-11],[10,-12.6]]]},{title:"III. Hauling Up the Islands",durationSec:9,color:16765562,narration:"“Paddle forward and never look back!” Maui shouted as he braced against the canoe. With a roar of foaming surf, colossal emerald volcanic peaks began rising from the dark Pacific—the great islands of Hawai‘i!",strokes:[[[-11,15.2],[-8.4,10.2],[-6.2,5.2],[-3.8,.2],[-1.8,-4.2],[2.2,-5.2],[6.4,-4.8],[6,-1.6],[3.8,-2.6]],[[-15.5,-11],[-10.5,-5.2],[-6.2,-8.2],[-1,-2.5],[4.5,-7.8],[9.5,-4.4],[15.5,-11]],[[-3.2,-4.5],[-1,-1.2],[1.2,-4.5]],[[-15,-11.5],[-8,-10.2],[0,-11.8],[8,-10.2],[15,-11.5]],[[-9,14],[-4,16.2],[2,14.6],[8,16.5]]]},{title:"IV. The Broken Spell — An Archipelago Born",durationSec:8.5,color:16751208,narration:"In awe at the rising mountain, one brother glanced over his shoulder. Instantly the ancient spell shattered—the great landmass fractured into a radiant chain of islands scattered like jewels across the sea.",strokes:[[[-12.4,13.8],[-9.2,10.4],[-6.5,6.2],[-3,1.8],[-1.8,-2.4],[2.4,-3.4],[7.2,-3],[6.6,.2],[4.2,-.8]],[[-14.5,-11.2],[-11.5,-8.5],[-8.5,-11.2]],[[-7,-11.4],[-4.2,-8.8],[-1.5,-11.4]],[[0,-11.4],[3.2,-8.4],[6.4,-11.4]],[[7.5,-11.4],[11.5,-6.8],[15.5,-11.4]]]},{title:"V. Wayfinder’s Compass in the Galactic Core",durationSec:9.5,color:8319743,narration:"Maui flung Manaiakalani high into the southern heavens, where it still guides open-ocean voyagers across thousands of miles of dark water—pointing straight toward the blazing heart of our Milky Way and the Lagoon Nebula.",strokes:[[[-12.4,12.2],[-10,9],[-7.3,5.6],[-4.8,1.5],[-2.9,-2.3],[-2.1,-10.4],[1.7,-11.2],[7.1,-11],[8.2,-7.8],[6.3,-5.1],[3.6,-6.2]],[[-14.2,10.6],[-12.4,12.2],[-10.4,13.8]],[[9.5,5.5],[12.5,7.6],[15.5,5.5],[12.5,3.4],[9.5,5.5]],[[6.3,-5.1],[9.2,-.8],[12.5,3.4]],[[-14,-13.5],[0,-13],[14,-13.5]]]}]},{id:"qixi_magpie_bridge",episode:3,title:"The Cowherd & The Weaver Girl",subtitle:"Qīxī — The Magpie Bridge Across the Silver River",culture:"Chinese · East Asian Star Lore",constellation:"Lyra, Aquila & Cygnus (Summer Triangle)",operatorId:"vespera",featuredSystemId:"ring",featuredSystemLabel:"Ring Nebula (M57)",skyLocation:{id:"beijing_story",name:"Beijing, China (Qīxī Night)",lat:39.9042,lon:116.4074,bortle:1,tzOffset:8},skyDateIso:"2026-08-19T14:00:00Z",centerRa:294,centerDec:28,viewFov:64,themeColor:16754392,anchorStars:[{name:"Vega (Zhī Nǚ)",ra:279.23,dec:38.78},{name:"Altair (Niú Láng)",ra:297.7,dec:8.87},{name:"Deneb",ra:310.36,dec:45.28},{name:"Albireo",ra:292.68,dec:27.96}],beats:[{title:"I. Two Radiant Stars Across the Silver River",durationSec:8.5,color:11589887,narration:"On warm August nights, the Milky Way pours overhead like a shimmering Silver River—Tiānhé. On its western bank gleams Vega, the celestial Weaver Girl; across the current shines Altair, the humble Cowherd.",strokes:[[[-13,10.8],[-15.8,7.6],[-13,4.4],[-10.2,7.6],[-13,10.8]],[[3.3,-19.1],[1.4,-15.8],[5.4,-22.2]],[[14.5,17.3],[6.5,9.2],[-1.2,0]],[[-6.5,19.5],[-2.5,10],[1.8,.5],[6.2,-9],[11.5,-18.5]],[[-12.5,16.5],[-8,6.5],[-3.8,-3.5],[.8,-13],[5.5,-22.5]]]},{title:"II. Weaving Clouds of Rose & Gold",durationSec:8.5,color:16754392,narration:"Zhī Nǚ wove sunset clouds of silk on her starlight loom, yet longed for the quiet warmth of Earth. Falling in love with kind Niú Láng, she descended from heaven and built a peaceful home beside him.",strokes:[[[-13,10.8],[-16.2,9.2],[-16.2,5.2],[-10,5.2],[-10,9.2],[-13,10.8]],[[-10,8.8],[-5.2,6],[-1.8,1.5],[1.2,-4.5],[3.3,-12],[3.3,-19.1]],[[-10.8,6.4],[-6.8,2.2],[-3.4,-3.2],[-.4,-10.5],[2.4,-17.5]],[[1,-16.5],[3.3,-19.1],[6.2,-16.2],[3.3,-14.2],[1,-16.5]],[[14.5,17.3],[11.2,13.5],[15.8,11.2]]]},{title:"III. The Hairpin Slashes the Sky",durationSec:8.5,color:7783679,narration:"Furious that heaven’s loom stood silent, the Queen Mother drew a silver hairpin from her hair and swept it across the sky—carving the rushing Silver River of the Milky Way to hold the lovers apart forever.",strokes:[[[-13,10.8],[-15.8,8.2],[-13,5.5],[-10.4,8.2],[-13,10.8]],[[3.3,-19.1],[1.2,-16.8],[3.3,-14.5],[5.4,-16.8],[3.3,-19.1]],[[-14.5,-14],[-7.2,-6.8],[0,.2],[7.5,7.6],[15.5,15.8]],[[-11,-16.5],[-4,-9.2],[3.2,-2],[10.4,5.2],[17.5,12.6]],[[-16.8,-10.2],[-9.8,-3],[-2.8,4.2],[4.4,11.4],[11.8,18.6]]]},{title:"IV. The Flock of Magpies Takes Flight",durationSec:9,color:16770206,narration:"Moved to tears by their devotion, every magpie on Earth took wing on the seventh night of the seventh lunar month—soaring upward from Cygnus to link wingtip to wingtip into a living bridge across the stars.",strokes:[[[-13,10.8],[-8.8,5.5],[-4.5,.8],[-.5,-4.5],[1.8,-11.5],[3.3,-19.1]],[[-10.2,8.8],[-7.8,6.8],[-5.4,8.4]],[[-5.8,3.8],[-3.2,1.8],[-.6,3.4]],[[-2.2,-1.8],[.4,-3.6],[3,-2]],[[14.5,17.3],[7.8,12.2],[2.4,6.2],[8.8,4.4],[14.5,17.3]]]},{title:"V. Reunion Beneath the Ring Nebula",durationSec:9.5,color:16762604,narration:"Once each year, Niú Láng and Zhī Nǚ cross the Magpie Bridge to meet at the heart of the Milky Way. And right beside Vega’s gleaming harp lies the real Ring Nebula—a luminous sapphire jewel 2,567 light-years away.",strokes:[[[-13,10.8],[-8.8,5.5],[-4.5,.8],[-.5,-4.5],[1.8,-11.5],[3.3,-19.1]],[[-4.2,-1.2],[-1.8,1.4],[.6,-1.2],[-1.8,-3.8],[-4.2,-1.2]],[[-10.4,5.6],[-8.2,7.2],[-6.4,5.2],[-8.4,3.4],[-10.4,5.6]],[[-13,10.8],[-15.8,7.6],[-13,4.4],[-10.2,7.6],[-13,10.8]],[[14.5,17.3],[6.5,9.2],[-1.2,0]]]}]}];function aa(e){return Bt.find(o=>o.id===e)||null}export{Ht as A,qe as C,Qe as H,Jt as S,Je as a,Zt as b,qt as c,vt as d,Xe as e,Xt as f,Wt as g,wt as h,Kt as i,kt as j,Bt as k,Qt as l,ea as m,Et as n,aa as o,ht as p,ft as q,Yt as r,Ct as s,pt as t,$t as u,ta as v};
