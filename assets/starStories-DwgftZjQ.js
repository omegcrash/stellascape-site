import{G as ke,f as be,C as F,c as G,d as U,u as we,e as j,h as oe,j as Z,B as De,n as ge,x as Ve,V as W,L as je,o as Ke}from"./three.module-9m266HQl.js";const q=Math.PI/180,Te=.01720209895,_e=[{id:"halley",name:"1P/Halley",shortName:"Halley",q:.5871,e:.96728,i:162.24,node:58.42,peri:111.33,T:244647096e-2,nucleusKm:11,comaCol:6484704,ionCol:5023999,dustCol:16770224,activity:1.25,meteorStream:{name:"Orionids & η Aquariids",peakDate:"May 6 & Oct 21",color:7526655},note:"75.3-yr retrograde king of periodic comets (parent of Orionid & η Aquariid showers)"},{id:"encke",name:"2P/Encke",shortName:"Encke",q:.336,e:.8483,i:11.78,node:334.57,peri:186.54,T:2460240,nucleusKm:4.8,comaCol:5828808,ionCol:4891391,dustCol:16767132,activity:.95,meteorStream:{name:"Taurids",peakDate:"Nov 5–12",color:16762994},note:"Shortest-period bright comet (3.30 yr, plunges inside Mercury; parent of Taurids)"},{id:"c67p",name:"67P/Churyumov–Gerasimenko",shortName:"67P (Rosetta)",q:1.241,e:.6409,i:7.04,node:50.14,peri:12.78,T:24595205e-1,nucleusKm:4.1,comaCol:8186080,ionCol:6075135,dustCol:16768434,activity:.85,bilobed:!0,note:'ESA Rosetta target with iconic bilobed "rubber ducky" nucleus & sunlit jets'},{id:"swifttuttle",name:"109P/Swift–Tuttle",shortName:"Swift-Tuttle",q:.9595,e:.9632,i:113.45,node:139.38,peri:152.98,T:24489688e-1,nucleusKm:26,comaCol:7006424,ionCol:5286143,dustCol:16769716,activity:1.15,meteorStream:{name:"Perseids",peakDate:"Aug 12–13",color:8841471},note:"26-km giant parent comet of the annual Perseid meteor shower (Aug 12–13)"},{id:"tempeltuttle",name:"55P/Tempel–Tuttle",shortName:"Tempel-Tuttle",q:.9766,e:.9055,i:162.49,node:235.26,peri:172.5,T:24508725e-1,nucleusKm:3.6,comaCol:6743772,ionCol:5416703,dustCol:16768688,activity:.9,meteorStream:{name:"Leonids",peakDate:"Nov 17–18",color:16758892},note:"33.2-yr parent of the Leonid meteor storms (Nov 17–18; returns May 2031)"},{id:"halebopp",name:"C/1995 O1 (Hale–Bopp)",shortName:"Hale-Bopp",q:.9141,e:.99509,i:89.43,node:282.47,peri:130.59,T:24505396e-1,nucleusKm:60,comaCol:7403754,ionCol:3972863,dustCol:16771759,activity:1.65,sodiumTail:!0,note:"Great Comet of 1997 (~60 km nucleus) — iconic blue ion, golden dust & rare sodium tails"},{id:"neowise",name:"C/2020 F3 (NEOWISE)",shortName:"NEOWISE",q:.2947,e:.99918,i:128.94,node:61.01,peri:37.28,T:245903418e-2,nucleusKm:5,comaCol:8450776,ionCol:5023487,dustCol:16765562,activity:1.45,striatedFan:!0,note:"Blazing 2020 naked-eye comet with sweeping striated golden dust fan"},{id:"tsuchinshan",name:"C/2023 A3 (Tsuchinshan–ATLAS)",shortName:"Tsuchinshan-ATLAS",q:.3914,e:.9999,i:139.11,node:21.56,peri:308.49,T:246058124e-2,nucleusKm:2,comaCol:8188132,ionCol:5419263,dustCol:16770218,activity:1.35,antiTail:!0,note:"October 2024 Great Comet featuring a razor-sharp sunward anti-tail needle"},{id:"ztf2022",name:"C/2022 E3 (ZTF · Green Anti-Tail)",shortName:"C/2022 E3 (ZTF)",q:1.1122,e:1.00027,i:109.17,node:302.56,peri:145.82,T:245995728e-2,nucleusKm:1,comaCol:3604378,ionCol:4634879,dustCol:16770738,activity:1.2,antiTail:!0,note:"Iconic emerald-green C2 coma & crisp sunward optical anti-tail spike (Jan 2023)"},{id:"hyakutake",name:"C/1996 B2 (Hyakutake)",shortName:"Hyakutake",q:.2302,e:.99989,i:124.92,node:188.05,peri:130.18,T:24502049e-1,nucleusKm:4.2,comaCol:5175039,ionCol:3053823,dustCol:16769208,activity:1.45,ionDisconnect:!0,note:"Record 500-million-km electric-blue ion tail & vivid magnetic disconnection events"},{id:"mcnaught",name:"C/2006 P1 (McNaught)",shortName:"McNaught",q:.1707,e:.99992,i:77.84,node:267.41,peri:155.98,T:24541133e-1,nucleusKm:25,comaCol:9105628,ionCol:5023999,dustCol:16765042,activity:1.75,striatedFan:!0,note:"Great Comet of 2007 (mag −5.5, visible in daylight!) with vast striated Finson–Probstein dust fan"},{id:"holmes",name:"17P/Holmes (Mega-Outburst)",shortName:"17P/Holmes",q:2.0532,e:.4324,i:19.09,node:326.86,peri:24.27,T:24542248e-1,nucleusKm:3.4,comaCol:16764792,ionCol:16758872,dustCol:16766600,activity:1.55,outburstShell:!0,note:"Oct 2007 million-fold outburst — spherical golden dust coma briefly grew larger than the Sun!"},{id:"lovejoy",name:"C/2011 W3 (Lovejoy · Sungrazer)",shortName:"Lovejoy (Sungrazer)",q:.00555,e:.99993,i:134.36,node:326.37,peri:53.51,T:245591151e-2,nucleusKm:.5,comaCol:16773320,ionCol:9492735,dustCol:16770216,activity:1.85,sungrazer:!0,note:"Kreutz Sungrazer — skimmed 140,000 km through the solar corona and emerged with a headless ribbon tail!"},{id:"elstpizarro",name:"133P/Elst–Pizarro (Main-Belt Comet)",shortName:"133P (Main-Belt)",q:2.64,e:.1652,i:1.39,node:160.12,peri:131.65,T:2458340,nucleusKm:3.8,comaCol:14209732,ionCol:10406120,dustCol:16769208,activity:.72,mainBelt:!0,note:"Active asteroid / Main-Belt Comet orbiting between Mars & Jupiter that sprouts a dusty tail from buried ice"},{id:"borisov",name:"2I/Borisov (Interstellar)",shortName:"2I/Borisov",q:2.0066,e:3.3565,i:44.05,node:308.15,peri:209.13,T:245882605e-2,nucleusKm:.8,comaCol:7135487,ionCol:5943039,dustCol:15653058,activity:1.05,hyperbolic:!0,note:"First active interstellar comet (e = 3.36, CO-rich ice from another star system)"},{id:"atlas3i",name:"3I/ATLAS (Interstellar)",shortName:"3I/ATLAS",q:1.356,e:6.139,i:175.11,node:322.16,peri:128.01,T:246097798e-2,nucleusKm:2.5,comaCol:7402751,ionCol:5424383,dustCol:16048056,activity:1.2,hyperbolic:!0,note:"Third confirmed interstellar object (e = 6.14, blazing hyperbolic plunge in late 2025)"},{id:"great1577",name:"C/1577 V1 (Great Comet of 1577)",shortName:"Great Comet 1577",q:.1775,e:.9999,i:104.88,node:31.24,peri:255.67,T:229735145e-2,nucleusKm:18,comaCol:16771248,ionCol:6469887,dustCol:16765048,activity:1.75,striatedFan:!0,historical:!0,note:"Tycho Brahe measured zero diurnal parallax in 1577, shattering Aristotle’s crystalline spheres forever"},{id:"great1811",name:"C/1811 F1 (Great Comet of 1811)",shortName:"Great Comet 1811",q:1.0354,e:.99512,i:106.93,node:143.09,peri:65.41,T:238276825e-2,nucleusKm:35,comaCol:8189152,ionCol:5023999,dustCol:16770216,activity:1.7,historical:!0,note:"Immortalized in Tolstoy’s War and Peace — vast 1.8-million-km coma visible to the naked eye for 260 days"},{id:"great1882",name:"C/1882 R1 (Great September Comet)",shortName:"Great Comet 1882",q:.00775,e:.9999,i:142.01,node:347.66,peri:69.59,T:240870622e-2,nucleusKm:50,comaCol:16774352,ionCol:8046847,dustCol:16766592,activity:2.1,sungrazer:!0,striatedFan:!0,historical:!0,note:"King of Kreutz Sungrazers — blazed at mag −17 beside the Sun in broad daylight before splitting into 5 nuclei"},{id:"ikeyaseki",name:"C/1965 S1 (Ikeya–Seki)",shortName:"Ikeya-Seki 1965",q:.00778,e:.99991,i:141.86,node:346.99,peri:69.05,T:243905468e-2,nucleusKm:5,comaCol:16773316,ionCol:7259391,dustCol:16765556,activity:1.95,sungrazer:!0,striatedFan:!0,historical:!0,note:"Brightest comet of the 20th century (mag −10) — Kreutz sibling of 1882 visible in midday skies over Japan"}];function We(e){const r=e.node*q,a=e.peri*q,i=e.i*q,t=Math.cos(r),o=Math.sin(r),l=Math.cos(a),h=Math.sin(a),c=Math.cos(i),m=Math.sin(i);return[t*l-o*h*c,-t*h-o*l*c,o*l+t*h*c,-o*h+t*l*c,h*m,l*m]}function qe(e,r){const a=e.P6||We(e),i=r-e.T;let t,o,l,h;if(e.e<1){const f=e.q/(1-e.e),L=Te/Math.pow(f,1.5),w=2*Math.PI/L;let d=i/w%1;d>.5&&(d-=1),d<-.5&&(d+=1),d*=2*Math.PI;let v=d+e.e*Math.sin(d);for(let k=0;k<40;k++){const I=(v-e.e*Math.sin(v)-d)/Math.max(1e-6,1-e.e*Math.cos(v));if(v-=Math.max(-.5,Math.min(.5,I)),Math.abs(I)<1e-10)break}const n=Math.sin(v),T=Math.cos(v),u=Math.sqrt(Math.max(1e-9,1-e.e*e.e));t=f*(T-e.e),o=f*u*n,l=-n,h=u*T}else{const f=e.q/(e.e-1),w=Te/Math.pow(f,1.5)*i;let d=Math.asinh(w/e.e);for(let u=0;u<40;u++){const k=e.e*Math.sinh(d)-d-w,I=e.e*Math.cosh(d)-1,P=k/Math.max(1e-6,I);if(d-=Math.max(-1,Math.min(1,P)),Math.abs(P)<1e-10)break}const v=Math.cosh(d),n=Math.sinh(d),T=Math.sqrt(e.e*e.e-1);t=f*(e.e-v),o=f*T*n,l=-n,h=T*v}const c=a[0]*t+a[1]*o,m=a[2]*t+a[3]*o,s=a[4]*t+a[5]*o,C=Math.hypot(c,m,s)||1e-9,_=a[0]*l+a[1]*h,g=a[2]*l+a[3]*h,b=a[4]*l+a[5]*h,x=Math.hypot(_,g,b)||1;return{x:c,y:m,z:s,r:C,vx:_/x,vy:g/x,vz:b/x}}function Ye(e,r=1){const a=Math.max(.12,e),i=1/(1+Math.pow(a/3.4,3.2)),t=Math.pow(1/a,1.85);return Math.min(2.6,r*(.06/Math.sqrt(a)+1.15*t*i))}const Ae=23.4392911*q;function Ie(e,r,a=null){const i=qe(e,r);let t,o,l;if(a&&Number.isFinite(a.x)&&Number.isFinite(a.y))t=a.x,o=a.y,l=a.z||0;else{const w=r-2451545,d=(100.46435+.985609101*w)*q,v=(357.52911+.98560028*w)*q,n=1.00014-.01671*Math.cos(v)-14e-5*Math.cos(2*v),T=d+(1.9146*Math.sin(v)+.02*Math.sin(2*v))*q;t=n*Math.cos(T),o=n*Math.sin(T),l=0}const h=i.x-t,c=i.y-o,m=i.z-l,s=Math.hypot(h,c,m)||1e-6,C=Math.cos(Ae),_=Math.sin(Ae),g=h,b=c*C-m*_,x=c*_+m*C,f=(Math.atan2(b,g)/q%360+360)%360,L=Math.asin(Math.max(-1,Math.min(1,x/s)))/q;return{raDeg:f,decDeg:L,distEarthAU:s,distSunAU:i.r,activity:Ye(i.r,e.activity||1)}}const Se={aurora:["curtains","corona","steve","pulsating","dunes"],sprites:["auto","jellyfish","carrot","column","angel","giganticjet","elves"],meteors:["auto","shower","earthgrazer","bolide","storm"],comet:["great","emerald","sungrazer"],halo:["halo22","pillars","corona_ring"]},xe={"aurora:curtains":{id:"aurora:curtains",family:"aurora",variant:"curtains",kicker:"AURORA · DRAPERY CURTAINS",title:"Geomagnetic Silk Curtains",altitude:"95 – 300 km · Lower Thermosphere",spectrum:"O I 557.7 nm (emerald) · O I 630.0 nm (crimson-violet)",cue:"aurora_surge",tags:["#aurora","#curtains","#geomagnetic"],science:"Solar-wind electrons spiral down Earth’s dipole field lines and excite atomic oxygen, carving sharp bright lower borders where atmospheric density rises steeply.",familiarVoice:e=>"Look up with me — the magnetic roof of our home is singing. Solar electrons are braiding straight down the field lines above our floor, turning oxygen into living silk."},"aurora:corona":{id:"aurora:corona",family:"aurora",variant:"corona",kicker:"AURORA · MAGNETIC ZENITH",title:"Zenith Aurora Corona",altitude:"100 – 400 km · Magnetic Zenith",spectrum:"Perspective-converging parallel field rays",cue:"aurora_surge",tags:["#aurora","#corona","#zenith"],science:"When an auroral substorm sweeps directly overhead, parallel vertical rays appear by perspective to burst outward from a single crown — the magnetic zenith.",familiarVoice:e=>"Stand right beneath the crown with me! Those rays are completely parallel, yet from our terrace they open like a cathedral rose window straight above our heads."},"aurora:steve":{id:"aurora:steve",family:"aurora",variant:"steve",kicker:"SUB-AURORAL · OPTICAL PHENOMENON",title:"STEVE & Picket Fence",altitude:"130 – 450 km · Sub-Auroral Ion Drift",spectrum:"Mauve-purple thermal continuum + 557.7 nm green picket bars",cue:"aurora_surge",tags:["#steve","#picketfence","#aurora"],science:'Strong Thermal Emission Velocity Enhancement (STEVE) is a 6 km/s river of superheated plasma flowing westward across the sub-auroral sky, accompanied by rhythmic green "picket fence" bars below.',familiarVoice:e=>"That mauve ribbon isn’t ordinary aurora at all — it’s a supersonic river of glowing plasma tearing across our quiet latitude, with emerald picket-fence bars marching underneath."},"aurora:pulsating":{id:"aurora:pulsating",family:"aurora",variant:"pulsating",kicker:"AURORA · DIFFUSE PATCHES",title:"Pulsating Aurora Patches",altitude:"85 – 115 km · Chorus-Wave Precipitation",spectrum:"Soft cyan-emerald broad patches · slow 3–4 s harmonic swell",cue:"aurora_surge",tags:["#aurora","#pulsating","#choruswaves"],science:'Driven by magnetospheric "chorus" radio waves scattering high-energy electrons into the mesopause, broad translucent patches drift and breathe softly across the post-midnight sky.',familiarVoice:e=>"Breathe slow with this one. Distant magnetospheric chorus waves are tapping the upper air like soft mallets, making the whole dark vault glow and sigh in slow tides."},"aurora:dunes":{id:"aurora:dunes",family:"aurora",variant:"dunes",kicker:"AURORA · GRAVITY-WAVE RIPPLES",title:"The Dunes (Mesospheric Ripples)",altitude:"~100 km · Mesospheric Waveguide",spectrum:"Horizontal O I 557.7 nm parallel wave crests",cue:"aurora_surge",tags:["#aurora","#dunes","#gravitywaves"],science:'Discovered by citizen scientists in 2018, "The Dunes" trace horizontal atmospheric gravity waves — invisible ocean swells of oxygen density lit from within by auroral electrons.',familiarVoice:e=>"My favorite rare visitor at home: horizontal sand dunes painted across the edge of space! You’re seeing real waves in the upper atmosphere made luminous by starlight and solar wind."},"sprites:jellyfish":{id:"sprites:jellyfish",family:"sprites",variant:"jellyfish",kicker:"TLE SPRITE · MESOSPHERIC DISCHARGE",title:"Jellyfish Red Sprite",altitude:"50 – 90 km · Mesosphere",spectrum:"N₂ First Positive crimson (660–760 nm) + violet lower streamers",cue:"sprite",tags:["#redsprite","#jellyfish","#tle"],science:"Triggered by powerful positive cloud-to-ground lightning far below, Jellyfish Sprites bloom up to 50 km wide with a diffuse red halo cap and sweeping downward plasma tendrils.",familiarVoice:e=>"There — above the distant storm horizon! A giant crimson jellyfish of cold nitrogen plasma, wider than a city, blooming halfway to space for a single heartbeat."},"sprites:carrot":{id:"sprites:carrot",family:"sprites",variant:"carrot",kicker:"TLE SPRITE · CARROT MORPHOLOGY",title:"Carrot Red Sprite",altitude:"45 – 88 km · Mesosphere",spectrum:"Narrow incandescent scarlet column + upward crown tufts",cue:"sprite",tags:["#redsprite","#carrot","#tle"],science:"Carrot Sprites concentrate their electric breakdown into a bright tapering central trunk crowned by delicate upward hair-like tufts and fine violet roots reaching toward the stratosphere.",familiarVoice:e=>"A sharp Carrot Sprite! Notice how its golden-scarlet core shoots fine feathery tufts upward into the dark while delicate violet roots reach back down toward the clouds."},"sprites:column":{id:"sprites:column",family:"sprites",variant:"column",kicker:"TLE SPRITE · COLUMNIFORM CHOIR",title:'Columniform ("C-Sprite") Pillars',altitude:"65 – 85 km · Mesosphere",spectrum:"Parallel vertical N₂ scarlet filaments",cue:"sprite",tags:["#csprite","#columniform","#tle"],science:'Often appearing in synchronized "dancing" clusters across tens of kilometers, Columniform Sprites stand like glowing vertical crimson organ pipes lit simultaneously by a single storm.',familiarVoice:e=>"An entire choir of Column Sprites standing shoulder to shoulder! Like crimson organ pipes struck all at once by a thunderhead hundreds of miles beyond our horizon."},"sprites:angel":{id:"sprites:angel",family:"sprites",variant:"angel",kicker:"TLE SPRITE · SYMMETRIC FORM",title:"Angel / Winged Sprite",altitude:"55 – 88 km · Mesosphere",spectrum:"Bilateral scarlet-violet streamer wings + bright central spine",cue:"sprite",tags:["#angelsprite","#redsprite","#tle"],science:'When streamer branches bifurcate symmetrically from a central ionization node, a luminous winged "Angel Sprite" emerges briefly in the cold upper mesosphere.',familiarVoice:e=>"Did you catch those wings? When the electric field splits evenly on both sides of a central spark, the upper sky unfurls an Angel Sprite right before our eyes."},"sprites:giganticjet":{id:"sprites:giganticjet",family:"sprites",variant:"giganticjet",kicker:"TLE · STRATOSPHERIC-IONOSPHERIC BRIDGE",title:"Blue Jet & Gigantic Jet",altitude:"18 – 85 km · Cloud Top to Ionosphere",spectrum:"N₂⁺ cobalt-blue cone (428 nm) crowning into scarlet N₂ plasma",cue:"bluejet",tags:["#bluejet","#giganticjet","#tle"],science:"The rarest of all lightning cousins: Gigantic Jets erupt straight upward out of storm tops as electric-blue cones before transitioning into a towering red sprite crown at the ionosphere.",familiarVoice:e=>"A Gigantic Jet — the bridge between Earth’s weather and open space! Sapphire fire climbing from the horizon all the way up until the thin air turns it crimson."},"sprites:elves":{id:"sprites:elves",family:"sprites",variant:"elves",kicker:"TLE · IONOSPHERIC EMP RING",title:"ELVES Expanding Halo",altitude:"85 – 100 km · Lower Ionosphere",spectrum:"Rapidly expanding crimson-amber double halo (up to 400 km wide)",cue:"elves",tags:["#elves","#ionosphere","#tle"],science:"Emission of Light and Very Low Frequency Perturbations due to Electromagnetic Pulse Sources (ELVES) are vast horizontal rings lit where a lightning EMP hits the ionosphere.",familiarVoice:e=>"An ELVES ring rippling across the ceiling of the atmosphere! An electromagnetic wave from a distant storm just kissed the ionosphere and painted a 400-kilometer halo."},"meteors:shower":{id:"meteors:shower",family:"meteors",variant:"shower",kicker:"METEOR SHOWER · MULTI-SPECTRAL CHEMISTRY",title:"Radiant Multi-Spectral Shower",altitude:"80 – 115 km · Mesopause",spectrum:"Mg (emerald 518 nm) · Na (gold 589 nm) · Ca⁺ (violet 393 nm) · Fe (ivory)",cue:"meteor",tags:["#meteorshower","#spectroscopy","#geminids"],science:"Each meteor’s color reveals its exact mineral vapor as cometary or asteroidal grains ablate at 35–70 km/s: magnesium glows emerald, sodium burns gold, calcium flashes violet.",familiarVoice:e=>"Watch the colors as they streak by — emerald for magnesium, gold for sodium, violet for calcium. Every shooting star is a tiny laboratory burning its biography across our sky."},"meteors:earthgrazer":{id:"meteors:earthgrazer",family:"meteors",variant:"earthgrazer",kicker:"METEOR · SHALLOW ATMOSPHERIC SKIM",title:"Slow Earthgrazer Meteor",altitude:"90 – 105 km · Tangential Skim",spectrum:"Long golden-amber luminous arc across 40°–80° of sky",cue:"fireball",tags:["#earthgrazer","#meteor","#rare"],science:"Entering the atmosphere at a grazing angle near the horizon, an Earthgrazer glides slowly for several seconds across vast stretches of the sky before vaporizing or skipping back into space.",familiarVoice:e=>"Take your time with this one — an Earthgrazer! Because it skims the top of our atmosphere almost horizontally, it takes whole seconds to sail across our dome."},"meteors:bolide":{id:"meteors:bolide",family:"meteors",variant:"bolide",kicker:"FIREBALL · TERMINAL FRAGMENTATION",title:"Fragmenting Bolide Fireball",altitude:"30 – 85 km · Airburst Fragmentation",spectrum:"Blazing Mg-cyan plasma head splitting into incandescent amber sparks",cue:"fireball",tags:["#bolide","#fireball","#meteor"],science:"Ram pressure ahead of a centimeter-to-meter-scale meteoroid exceeds its tensile strength, fracturing it mid-flight into a dazzling cluster of glowing sparks and a persistent ionized train.",familiarVoice:e=>"Hold onto the rail — a Fragmenting Bolide! Watch the turquoise plasma head shatter mid-flight into trailing golden embers as the upper air catches it."},"meteors:storm":{id:"meteors:storm",family:"meteors",variant:"storm",kicker:"METEOR STORM · DENSE COMETARY STREAM",title:"Leonid-Class Meteor Storm",altitude:"80 – 120 km · Fresh Comet Trail Crossing",spectrum:"Dense multi-spectral cascade radiating from overhead",cue:"meteor",tags:["#meteorstorm","#leonids","#shootingstars"],science:"When Earth threads a dense, recently shed ribbon of cometary dust, dozens of multi-spectral meteors stream continuously outward from a single celestial radiant.",familiarVoice:e=>"We’ve drifted straight into a fresh ribbon of comet dust! Sit back beneath the M² floor with me while the whole sky rains emerald, gold, and sapphire sparks."},"comet:great":{id:"comet:great",family:"comet",variant:"great",kicker:"COMET · GREAT DUAL-TAIL VISITOR",title:"Great Dual-Tail Comet (Hale-Bopp / NEOWISE)",altitude:"Inner Solar System · 0.5 – 1.5 AU",spectrum:"Type I CO⁺ blue ion tail + Type II curved golden silicate dust fan",cue:"motes",tags:["#greatcomet","#iontail","#dusttail"],science:"Solar wind sweeps ionized carbon monoxide straight back into a sapphire plasma tail, while sunlight radiation pressure curves heavier golden dust grains into a broad sweeping fan.",familiarVoice:e=>"Look at both tails splitting apart in the dark: the straight sapphire beam pushed by solar wind, and the golden dust fan curving lazily along its ancient orbit."},"comet:emerald":{id:"comet:emerald",family:"comet",variant:"emerald",kicker:"COMET · DIATOMIC CARBON C₂ + ANTI-TAIL",title:"Emerald C₂ Comet & Anti-Tail (ZTF / Lovejoy)",altitude:"Inner Solar System · Orbital Plane Crossing",spectrum:"C₂ Swan-band jade-emerald coma + slender plasma tail + sunward anti-tail",cue:"motes",tags:["#emeraldcomet","#antitail","#c2"],science:'Ultraviolet sunlight excites diatomic carbon (C₂) in the coma into vivid emerald fluorescence; when Earth crosses the comet’s orbital plane, perspective reveals a needle-sharp sunward "anti-tail".',familiarVoice:e=>"Glowing pure emerald from diatomic carbon! And look just ahead of the coma — that delicate golden needle pointing the opposite way is a real perspective anti-tail."},"comet:sungrazer":{id:"comet:sungrazer",family:"comet",variant:"sungrazer",kicker:"COMET · KREUTZ SUNGRAZER PLUME",title:"Striated Sungrazer (McNaught-Class)",altitude:"Perihelion Emergence · Low Twilight / Night Sky",spectrum:"Sweeping multi-band striated golden-ivory synchrone dust plume",cue:"motes",tags:["#sungrazer","#mcnaught","#comet"],science:'Intense perihelion heating unleashes colossal dust outbursts that fan into dramatic parallel "synchrone" striations stretching tens of degrees above the horizon.',familiarVoice:e=>"A Kreutz Sungrazer climbing back from the Sun’s fire! Every golden stripe across that giant curved plume marks a separate burst of dust shed near perihelion."},"halo:halo22":{id:"halo:halo22",family:"halo",variant:"halo22",kicker:"ATMOSPHERIC OPTICS · HEXAGONAL ICE",title:"22° Moon Halo & Moondogs",altitude:"6 – 12 km · High Cirrostratus Ice Crystals",spectrum:"22° minimum-deviation prism ring + horizontal parselenae",cue:"motes",tags:["#moonhalo","#moondogs","#iceoptics"],science:"Millions of randomly oriented hexagonal ice prisms suspended in high cirrus bend moonlight by at least 22°, painting a luminous ring with warm amber inside and twin moondogs on the flanks.",familiarVoice:e=>"High icy cirrus has turned the Moon into a celestial compass! Hexagonal crystal prisms bend its light at exactly 22 degrees — sacred geometry woven straight out of winter air."},"halo:pillars":{id:"halo:pillars",family:"halo",variant:"pillars",kicker:"ATMOSPHERIC OPTICS · DIAMOND DUST",title:"Diamond-Dust Light Pillars",altitude:"0.1 – 3 km · Plate-Crystal Ice Suspension",spectrum:"Vertical specular reflection columns in Familiar/Horizon hues",cue:"motes",tags:["#lightpillars","#diamonddust","#winteroptics"],science:"Flat hexagonal plate ice crystals gently fluttering horizontally in frigid air act as millions of tiny mirrors, stretching distant lights, planets, and the Moon into vertical crystalline columns.",familiarVoice:e=>"Diamond dust drifting in the cold air! Millions of tiny flat ice plates are acting like floating mirrors, pulling starlight and horizon glow into vertical crystal pillars."},"halo:corona_ring":{id:"halo:corona_ring",family:"halo",variant:"corona_ring",kicker:"ATMOSPHERIC OPTICS · WAVE DIFFRACTION",title:"Iridescent Lunar Corona",altitude:"4 – 9 km · Uniform Cloud Droplets",spectrum:"Pastel wave-diffraction aureole (gold → rose → cyan → violet)",cue:"motes",tags:["#lunarcorona","#iridescence","#diffraction"],science:"Unlike ice halos formed by refraction, an iridescent lunar corona is pure quantum wave diffraction of moonlight bending around uniform microscopic cloud droplets.",familiarVoice:e=>"Pure wave diffraction hugging the Moon! When cloud droplets share nearly the same tiny size, moonlight interferes with itself and blooms into pastel pearl and rose rings."}},da=Object.values(xe);function Je(e,r=null){const a=r?`${e}:${r}`:String(e||"");return xe[a]||xe["aurora:curtains"]}function ha(e,r=null){const a=Je(e),i=r?.isMinted&&r?.name?r.name:"Your Familiar",t=r?.innerSolid?r.innerSolid[0].toUpperCase()+r.innerSolid.slice(1):"Star Heart",o=typeof a.familiarVoice=="function"?a.familiarVoice(i):"";return{...a,narratorName:i,narratorRole:r?.isMinted?`${i} · Home Observatory Companion (${t})`:"Home Observatory Familiar · Forge in the Cave to personalize",narration:o}}const te=Math.PI/180,Re="stellascape_planetarium_show_fx_v1",Fe=["aurora","sprites","motes","comet","meteors","nlc","halo"],ma={aurora:{label:"Aurora Curtains",short:"Aurora",icon:"🌌",desc:"5 real aurora morphologies (Curtains, Corona, STEVE, Pulsating, Dunes)"},sprites:{label:"Red Sprites & Jets",short:"Sprites",icon:"⚡",desc:"6 TLE species (Jellyfish, Carrot, Column, Angel, Gigantic Jet, ELVES)"},motes:{label:"Familiar Aura",short:"Aura",icon:"✨",desc:"Conductor aura halo & rising M² star-motes"},comet:{label:"Great Comet",short:"Comet",icon:"☄",desc:"3 comet archetypes (Great Dual-Tail, Emerald C₂ Anti-Tail, Sungrazer)"},meteors:{label:"Meteor Shower",short:"Meteors",icon:"🌠",desc:"Multi-spectral Mg/Na/Ca/Fe shower, Earthgrazers & Fragmenting Bolides"},nlc:{label:"Noctilucent Clouds",short:"Clouds",icon:"☁",desc:"Electric-silver mesospheric horizon wave wisps"},halo:{label:"Atmospheric Optics",short:"Optics",icon:"◯",desc:"22° Moon Halo, Diamond-Dust Light Pillars & Iridescent Lunar Corona"}},Ze={curtains:0,corona:1,steve:2,pulsating:3,dunes:4},Ee={jellyfish:0,carrot:1,column:2,angel:3},Xe={great:0,emerald:1,sungrazer:2},Me={aurora:{id:"aurora",name:"Aurora Sanctuary",icon:"🌌",desc:"Silk aurora curtains, Familiar aura motes & diamond-dust optics",layers:{aurora:!0,sprites:!1,motes:!1,comet:!1,meteors:!0,nlc:!0,halo:!0},variants:{aurora:"curtains",sprites:"auto",meteors:"shower",comet:"great",halo:"pillars"},auroraNatural:.45,intensity:.92},steve_night:{id:"steve_night",name:"STEVE & Picket Fence",icon:"🟣",desc:"Mauve plasma river, emerald picket-fence bars & slow earthgrazers",layers:{aurora:!0,sprites:!1,motes:!1,comet:!0,meteors:!0,nlc:!1,halo:!1},variants:{aurora:"steve",sprites:"auto",meteors:"earthgrazer",comet:"emerald",halo:"halo22"},auroraNatural:.72,intensity:.96},sprites:{id:"sprites",name:"Sprite Storm",icon:"⚡",desc:"All 6 TLE species — Jellyfish, Carrot, Column, Angel, Gigantic Jets & ELVES",layers:{aurora:!0,sprites:!0,motes:!1,comet:!1,meteors:!1,nlc:!0,halo:!1},variants:{aurora:"corona",sprites:"auto",meteors:"bolide",comet:"great",halo:"halo22"},auroraNatural:.3,intensity:.96},comet:{id:"comet",name:"Comet & Meteor Storm",icon:"☄",desc:"Great dual-tail comet, multi-spectral shower & fragmenting bolides",layers:{aurora:!1,sprites:!1,motes:!1,comet:!0,meteors:!0,nlc:!0,halo:!0},variants:{aurora:"dunes",sprites:"auto",meteors:"storm",comet:"great",halo:"corona_ring"},auroraNatural:.65,intensity:.94},familiar:{id:"familiar",name:"Familiar Sanctuary",icon:"✨",desc:"Your Familiar Design Key flowing through Dunes aurora, motes & light pillars",layers:{aurora:!0,sprites:!1,motes:!1,comet:!1,meteors:!1,nlc:!1,halo:!0},variants:{aurora:"dunes",sprites:"angel",meteors:"shower",comet:"emerald",halo:"pillars"},auroraNatural:.14,intensity:.9},concert:{id:"concert",name:"Cosmic Concert",icon:"✦",desc:"Full living symphony: auroras, all 6 sprites, comet, bolides & optics",layers:{aurora:!0,sprites:!0,motes:!1,comet:!0,meteors:!0,nlc:!0,halo:!0},variants:{aurora:"curtains",sprites:"auto",meteors:"auto",comet:"great",halo:"pillars"},auroraNatural:.34,intensity:1},clean:{id:"clean",name:"Pure Stars",icon:"◌",desc:"No atmospheric show overlays — pure 3D star polyhedra & M² floor",layers:{aurora:!1,sprites:!1,motes:!1,comet:!1,meteors:!1,nlc:!1,halo:!1},variants:{aurora:"curtains",sprites:"auto",meteors:"auto",comet:"great",halo:"halo22"},auroraNatural:.5,intensity:0}};function $e(){const e=Me.concert;return{moodId:e.id,layers:{...e.layers},variants:{...e.variants},intensity:e.intensity,auroraNatural:e.auroraNatural}}function Qe(){const e=$e();try{if(typeof window<"u"&&window.localStorage){const r=window.localStorage.getItem(Re);if(r){const a=JSON.parse(r),i={...e.layers};a.layers&&typeof a.layers=="object"&&Fe.forEach(o=>{typeof a.layers[o]=="boolean"&&(i[o]=a.layers[o])});const t={...e.variants};return a.variants&&typeof a.variants=="object"&&Object.keys(Se).forEach(o=>{Se[o].includes(a.variants[o])&&(t[o]=a.variants[o])}),{moodId:Me[a.moodId]?a.moodId:"custom",layers:i,variants:t,intensity:Number.isFinite(a.intensity)?Math.max(0,Math.min(1.2,a.intensity)):e.intensity,auroraNatural:Number.isFinite(a.auroraNatural)?Math.max(0,Math.min(1,a.auroraNatural)):e.auroraNatural}}}}catch{}return e}function $(e){try{typeof window<"u"&&window.localStorage&&e&&window.localStorage.setItem(Re,JSON.stringify(e))}catch{}return e}function z(e,r,a,i=new W){const t=e*te,o=r*te,l=Math.cos(t);return i.set(l*Math.sin(o)*a,Math.sin(t)*a,-l*Math.cos(o)*a),i}function ea(e=248){const r=new be(e*.96,72,40,0,Math.PI*2,0,Math.PI*.54),a={uTime:{value:0},uIntensity:{value:0},uMode:{value:0},uAudio:{value:0},uBass:{value:0},uMid:{value:0},uSurge:{value:0},uNaturalMix:{value:.35},uFamShell:{value:new F(5429503)},uFamHeart:{value:new F(3735466)},uFamEdge:{value:new F(13133055)},uRedMode:{value:0}},i=new G({uniforms:a,transparent:!0,depthWrite:!1,side:we,blending:U,vertexShader:`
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
        float gain = (0.56 + uMid * 0.22 + uBass * 0.16 + uSurge * 0.42) * uIntensity;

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
    `}),t=new j(r,i);return t.name="planetariumAuroraCurtains",t.renderOrder=1,t.frustumCulled=!1,{mesh:t,uniforms:a}}function aa(e=232){const r=new ke;r.name="planetariumTleSprites";const a=[],i=new oe(1,1);for(let g=0;g<4;g++){const b={uLife:{value:0},uSeed:{value:g*17.3+3.1},uKind:{value:0},uColHead:{value:new F(16723026)},uColTail:{value:new F(7162623)},uRedMode:{value:0}},x=new G({uniforms:b,transparent:!0,depthWrite:!1,side:Z,blending:U,vertexShader:`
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
      `}),f=new j(i,x);f.visible=!1,f.renderOrder=3,r.add(f),a.push({mesh:f,uniforms:b,age:99,dur:1.25})}const t=[];for(let g=0;g<2;g++){const b={uLife:{value:0},uSeed:{value:g*11.7+1.4},uGigantic:{value:1},uRedMode:{value:0}},x=new G({uniforms:b,transparent:!0,depthWrite:!1,side:Z,blending:U,vertexShader:`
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
      `}),f=new j(i,x);f.visible=!1,f.renderOrder=3,r.add(f),t.push({mesh:f,uniforms:b,age:99,dur:1.4})}const o={uLife:{value:0},uCol:{value:new F(16730728)},uRedMode:{value:0}},l=new G({uniforms:o,transparent:!0,depthWrite:!1,side:Z,blending:U,vertexShader:`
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
    `}),h=new j(i,l);h.visible=!1,h.renderOrder=3,r.add(h);const c={mesh:h,uniforms:o,age:99,dur:1.55};let m=0;function s(g=null,b=null,x="jellyfish"){const f=a[m%a.length];m++;const L=Number.isFinite(g)?g:180+(-40+Math.random()*80),w=Number.isFinite(b)?b:17+Math.random()*14;z(w,L,e,f.mesh.position),f.mesh.lookAt(0,0,0);const d=Ee[x]??m%4,v=d===2?56:d===1?46:50;return f.mesh.scale.set(v*(d===2?1.15:.96),v*1.26,1),f.age=0,f.dur=1.2+Math.random()*.35,f.uniforms.uKind.value=d,f.uniforms.uSeed.value=Math.random()*100,f.mesh.visible=!0,Object.keys(Ee)[d]||"jellyfish"}function C(g=null,b=!0){const x=t[m%t.length];m++;const f=Number.isFinite(g)?g:180+(-42+Math.random()*84);return z(b?15:12,f,e,x.mesh.position),x.mesh.lookAt(0,0,0),x.mesh.scale.set(b?42:34,b?76:62,1),x.age=0,x.dur=1.38+Math.random()*.3,x.uniforms.uGigantic.value=b?1:0,x.uniforms.uSeed.value=Math.random()*100,x.mesh.visible=!0,"giganticjet"}function _(g=null,b=null){const x=Number.isFinite(g)?g:180+(-26+Math.random()*52),f=Number.isFinite(b)?b:34+Math.random()*18;return z(f,x,e*.95,c.mesh.position),c.mesh.lookAt(0,0,0),c.mesh.scale.set(132,132,1),c.age=0,c.dur=1.55,c.mesh.visible=!0,"elves"}return{group:r,spriteSlots:a,jetSlots:t,elvesSlot:c,triggerRedSprite:s,triggerBlueJet:C,triggerElves:_}}function ta(e=-35){const r=new ke;r.name="planetariumFamiliarAura";const a={uTime:{value:0},uIntensity:{value:0},uAudio:{value:0},uBurst:{value:0},uShell:{value:new F(7260415)},uHeart:{value:new F(4915128)},uRedMode:{value:0}},i=new j(new oe(34,34),new G({uniforms:a,transparent:!0,depthWrite:!1,side:Z,blending:U,vertexShader:`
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
      `}));i.position.set(0,e+21,-44),i.renderOrder=4,r.add(i);const t=260,o=new Float32Array(t*4),l=new Float32Array(t*3);for(let s=0;s<t;s++){const C=Math.random();o[s*4+0]=10+Math.sqrt(C)*145,o[s*4+1]=Math.random()*Math.PI*2,o[s*4+2]=Math.random(),o[s*4+3]=.65+Math.random()*1.35}const h=new De;h.setAttribute("position",new ge(l,3)),h.setAttribute("aSeed",new ge(o,4));const c={uTime:{value:0},uIntensity:{value:0},uFloorY:{value:e},uTreble:{value:0},uBurst:{value:0},uShell:{value:new F(7915775)},uHeart:{value:new F(5439416)},uRedMode:{value:0}},m=new Ve(h,new G({uniforms:c,transparent:!0,depthWrite:!1,blending:U,vertexShader:`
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
      `}));return m.frustumCulled=!1,m.renderOrder=4,m.visible=!1,r.add(m),{group:r,auraMesh:i,auraUniforms:a,motePoints:m,moteUniforms:c}}function oa(e=236){const r={uTime:{value:0},uIntensity:{value:0},uKind:{value:0},uAudio:{value:0},uRedMode:{value:0}},a=new j(new oe(102,48),new G({uniforms:r,transparent:!0,depthWrite:!1,side:Z,blending:U,vertexShader:`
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
      `}));return z(25,156,e,a.position),a.lookAt(0,0,0),a.rotateZ(.26),a.renderOrder=3,a.name="planetariumGreatComet",{mesh:a,uniforms:r}}const pe=[{name:"Mg",head:7536580,tail:1620098},{name:"Na",head:16771208,tail:16749612},{name:"Ca",head:12113151,tail:7757567},{name:"Fe",head:16774880,tail:14198882}];function ra(e=226){const t=new Float32Array(660),o=new Float32Array(660),l=new De;l.setAttribute("position",new ge(t,3)),l.setAttribute("color",new ge(o,3));const h=new je({vertexColors:!0,transparent:!0,opacity:.96,blending:U,depthWrite:!1}),c=new Ke(l,h);c.frustumCulled=!1,c.renderOrder=4,c.name="planetariumMeteorShower";const m=[];for(let w=0;w<22;w++)m.push({active:!1,kind:"shower",age:0,dur:.9,start:new W,dir:new W,arcLen:36,tailFrac:.34,boost:1,headCol:new F(14221298),tailCol:new F(16757844),didFragment:!1});let s=0;const C=new W,_=new W,g=new W;function b(){const w=m[s%22];return s++,w}function x({kind:w="shower",azBias:d=null,radiant:v=null}={}){const n=b(),T=Number.isFinite(d)?d:180+(-55+Math.random()*110),u=Math.random()<.5?-1:1;if(w==="earthgrazer"){const k=16+Math.random()*14;z(k,T-u*26,e,n.start),z(Math.max(8,k-6),T+u*34,e,g),n.dur=2.9+Math.random()*.6,n.tailFrac=.58,n.boost=1.25,n.headCol.setHex(16773296),n.tailCol.setHex(16747572)}else if(v&&Number.isFinite(v.altDeg)&&Number.isFinite(v.azDeg)&&v.altDeg>-6){const k=Math.random()*Math.PI*2,I=7+Math.random()*18,P=w==="bolide"?24+Math.random()*14:12+Math.random()*16,J=Math.max(8,Math.min(84,v.altDeg+Math.sin(k)*I)),X=v.azDeg+Math.cos(k)*I/Math.max(.28,Math.cos(J*te)),D=Math.max(6,Math.min(86,v.altDeg+Math.sin(k)*(I+P))),Q=v.azDeg+Math.cos(k)*(I+P)/Math.max(.28,Math.cos(D*te));if(z(J,X,e,n.start),z(D,Q,e,g),w==="bolide")n.dur=1.65,n.tailFrac=.54,n.boost=1.45,n.headCol.setHex(8978408),n.tailCol.setHex(16749624);else{const R=pe[Math.floor(Math.random()*pe.length)];n.dur=.65+Math.random()*.5,n.tailFrac=.36,n.boost=1.02,n.headCol.setHex(R.head),n.tailCol.setHex(R.tail)}}else if(w==="bolide"){const k=38+Math.random()*18;z(k,T,e,n.start),z(Math.max(10,k-22),T+u*28,e,g),n.dur=1.7,n.tailFrac=.54,n.boost=1.45,n.headCol.setHex(8978408),n.tailCol.setHex(16749624)}else{const k=26+Math.random()*44;z(k,T,e,n.start),z(Math.max(8,k-(10+Math.random()*15)),T+u*(11+Math.random()*17),e,g);const I=pe[Math.floor(Math.random()*pe.length)];n.dur=.68+Math.random()*.52,n.tailFrac=.34,n.boost=.95,n.headCol.setHex(I.head),n.tailCol.setHex(I.tail)}return n.dir.copy(g).sub(n.start),n.arcLen=n.dir.length(),n.dir.normalize(),n.kind=w,n.age=0,n.didFragment=!1,n.active=!0,w}function f(w){const d=w.start.clone().addScaledVector(w.dir,w.arcLen*.52).normalize().multiplyScalar(e);for(let v=0;v<3;v++){const n=b();n.start.copy(d);const T=new W((Math.random()-.5)*.22,-.06-Math.random()*.14,(Math.random()-.5)*.22);n.dir.copy(w.dir).add(T).normalize(),n.arcLen=w.arcLen*(.28+Math.random()*.16),n.dur=.72+Math.random()*.28,n.tailFrac=.42,n.boost=1.05,n.headCol.setHex(v===0?16771222:16757844),n.tailCol.setHex(16734760),n.kind="fragment",n.age=0,n.didFragment=!0,n.active=!0}}function L(w,d,v){t.fill(0),o.fill(0);let n=!1;for(let T=0;T<22;T++){const u=m[T];if(!u.active)continue;u.age+=w;const k=u.age/u.dur;if(k>=1){u.active=!1;continue}u.kind==="bolide"&&!u.didFragment&&k>.42&&(u.didFragment=!0,f(u)),n=!0;const I=1-Math.pow(1-k,1.45),P=Math.max(0,I-u.tailFrac*(1-k*.45)),J=Math.sin(Math.min(1,k)*Math.PI)*d*u.boost,X=T*5*2;for(let D=0;D<5;D++){const Q=P+(I-P)*D/5,R=P+(I-P)*(D+1)/5;C.copy(u.start).addScaledVector(u.dir,Q*u.arcLen).normalize().multiplyScalar(e),_.copy(u.start).addScaledVector(u.dir,R*u.arcLen).normalize().multiplyScalar(e);const Y=Math.pow(D/5,1.6)*J,S=Math.pow((D+1)/5,1.6)*J,y=u.tailCol.r+(u.headCol.r-u.tailCol.r)*(D/5),p=u.tailCol.g+(u.headCol.g-u.tailCol.g)*(D/5),O=u.tailCol.b+(u.headCol.b-u.tailCol.b)*(D/5),re=u.tailCol.r+(u.headCol.r-u.tailCol.r)*((D+1)/5),ie=u.tailCol.g+(u.headCol.g-u.tailCol.g)*((D+1)/5),ne=u.tailCol.b+(u.headCol.b-u.tailCol.b)*((D+1)/5),E=(X+D*2)*3;t[E+0]=C.x,t[E+1]=C.y,t[E+2]=C.z,t[E+3]=_.x,t[E+4]=_.y,t[E+5]=_.z,v?(o[E+0]=Y*1.1,o[E+1]=Y*.12,o[E+2]=Y*.06,o[E+3]=S*1.1,o[E+4]=S*.12,o[E+5]=S*.06):(o[E+0]=y*Y,o[E+1]=p*Y,o[E+2]=O*Y,o[E+3]=re*S,o[E+4]=ie*S,o[E+5]=ne*S)}}c.visible=n&&d>.01,l.attributes.position.needsUpdate=!0,l.attributes.color.needsUpdate=!0}return{lines:c,spawnMeteor:x,update:L}}function ia(e=246){const r={uIntensity:{value:0},uCoronaMode:{value:0},uRedMode:{value:0}},a=new j(new oe(142,142),new G({uniforms:r,transparent:!0,depthWrite:!1,side:Z,blending:U,vertexShader:`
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
      `}));a.visible=!1,a.renderOrder=2,a.name="planetariumMoonHalo";const i={uTime:{value:0},uIntensity:{value:0},uColA:{value:new F(10412799)},uColB:{value:new F(16763256)},uRedMode:{value:0}},t=new j(new be(e*.97,72,24,0,Math.PI*2,Math.PI*.24,Math.PI*.26),new G({uniforms:i,transparent:!0,depthWrite:!1,side:we,blending:U,vertexShader:`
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
      `}));t.visible=!1,t.renderOrder=2,t.frustumCulled=!1,t.name="planetariumLightPillars";const o={uTime:{value:0},uIntensity:{value:0},uTint:{value:new F(9491711)},uRedMode:{value:0}},l=new j(new be(e*.98,64,24,0,Math.PI*2,Math.PI*.34,Math.PI*.18),new G({uniforms:o,transparent:!0,depthWrite:!1,side:we,blending:U,vertexShader:`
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
      `}));return l.renderOrder=1,l.frustumCulled=!1,l.name="planetariumNoctilucentClouds",{haloMesh:a,haloUniforms:r,pillarsMesh:t,pillarsUniforms:i,nlcMesh:l,nlcUniforms:o}}function na(e=232){const r={uTime:{value:0},uIntensity:{value:0},uCol:{value:new F(16773320)},uRedMode:{value:0}},a=new j(new oe(54,54),new G({uniforms:r,transparent:!0,depthWrite:!1,side:Z,blending:U,vertexShader:`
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
      `}));return a.visible=!1,a.renderOrder=4,a.name="planetariumGuestStarSupernova",{mesh:a,uniforms:r}}function fa({domeRadius:e=252,floorY:r=-35}={}){const a=new ke;a.name="planetariumShowFXRoot",a.visible=!1;const i=ea(e-4),t=aa(e-20),o=ta(r),l=oa(e-16),h=ra(e-26),c=ia(e-6),m=na(e-18);a.add(i.mesh),a.add(c.nlcMesh),a.add(c.pillarsMesh),a.add(c.haloMesh),a.add(l.mesh),a.add(m.mesh),a.add(t.group),a.add(h.lines),a.add(o.group);let s=Qe(),C=0,_=0,g=0,b=1.2,x=1.6,f=0,L=180,w=0,d=`aurora:${s.variants.aurora||"curtains"}`;const v=new W,n=new W;function T(S,y=!0){const p=Me[S];return p&&(s={moodId:p.id,layers:{...p.layers},variants:{...p.variants},intensity:p.intensity,auroraNatural:p.auroraNatural},p.layers.aurora?d=`aurora:${p.variants.aurora}`:p.layers.comet&&(d=`comet:${p.variants.comet}`),y&&$(s)),R()}function u(S={},y=!1){return s={...s,moodId:"custom",intensity:.96,layers:{aurora:!1,sprites:!1,motes:!1,comet:!1,meteors:!1,nlc:!1,halo:!1,...S}},y&&$(s),R()}function k(S,y,p=!0){return Fe.includes(S)&&(s.layers[S]=!!y,s.moodId="custom",s.intensity<.05&&y&&(s.intensity=.92),p&&$(s)),R()}function I(S,y,p=!0){const O=Se[S];return!O||!O.includes(y)||(s.variants[S]=y,s.layers[S]=!0,s.moodId="custom",s.intensity<.05&&(s.intensity=.92),y!=="auto"&&(d=`${S}:${y}`),p&&$(s)),R()}function P(S,y=!0){const p=Number(S);return Number.isFinite(p)&&(s.intensity=Math.max(0,Math.min(1.2,p)),y&&$(s)),R()}function J(S,y=!0){const p=Number(S);return Number.isFinite(p)&&(s.auroraNatural=Math.max(0,Math.min(1,p)),y&&$(s)),R()}const X=["jellyfish","carrot","column","angel","giganticjet","elves"];function D(S,y,p){const O=S==="auto"?X[w++%X.length]:S;return O==="giganticjet"||O==="bluejet"?(t.triggerBlueJet(y,!0),d="sprites:giganticjet","sprites:giganticjet"):O==="elves"?(t.triggerElves(y,p),d="sprites:elves","sprites:elves"):(d=`sprites:${t.triggerRedSprite(y,p,O)}`,d)}function Q(S,y={}){const p=Number.isFinite(y.azDeg)?y.azDeg:L+(-28+Math.random()*56);switch(S){case"sprite":return D(y.species||s.variants.sprites||"auto",p,y.altDeg),!0;case"jellyfish":case"carrot":case"column":case"angel":return D(S,p,y.altDeg),!0;case"bluejet":case"giganticjet":return t.triggerBlueJet(p,!0),d="sprites:giganticjet",!0;case"elves":return t.triggerElves(Number.isFinite(y.azDeg)?y.azDeg:L+(-18+Math.random()*36),y.altDeg),d="sprites:elves",!0;case"fireball":case"bolide":return h.spawnMeteor({kind:"bolide",azBias:p}),d="meteors:bolide",!0;case"earthgrazer":return h.spawnMeteor({kind:"earthgrazer",azBias:p}),d="meteors:earthgrazer",!0;case"meteor":return h.spawnMeteor({kind:"shower",azBias:p}),d="meteors:shower",!0;case"aurora_surge":return _=1,d=`aurora:${s.variants.aurora||"curtains"}`,!0;case"motes":return g=1,!0;default:return!1}}function R(){return{moodId:s.moodId,layers:{...s.layers},variants:{...s.variants},intensity:s.intensity,auroraNatural:s.auroraNatural,lastActiveCardId:d}}function Y(S,{showFade:y=0,audio:p=0,bass:O=0,mid:re=0,treble:ie=0,redMode:ne=!1,designKey:E=null,m2Floor:se=null,solarNodes:Ne=[],camera:ee=null,skyCalendarAnchor:H=null}={}){const K=Math.min(.05,S||.016),ve=!!(H?.supernovaAltAz&&H.supernovaAltAz.altDeg>1.5),le=!!(H?.cometAltAz&&H.cometAltAz.altDeg>2),V=Math.max(0,Math.min(1.2,y*s.intensity));if(V<.008&&!ve&&!le){a.visible=!1;return}a.visible=!0,C+=K,ee&&typeof ee.getWorldDirection=="function"&&(ee.getWorldDirection(n),n.x*n.x+n.z*n.z>1e-4&&(L=Math.atan2(n.x,-n.z)/te));const B=ne?1:0,ce=se?.paletteMode==="spectral"||se?.tilingId==="wire",ue=.68+.32*(Number.isFinite(se?.glow)?Math.max(.18,Math.min(1,se.glow)):.62),ae=ce?"#38c8ff":E?.palette?.shell?.hex||"#64c2ff",de=ce?"#36ffa8":E?.palette?.heart?.hex||"#4affb8",Pe=ce?"#be4dff":E?.palette?.edge?.hex||"#c874ff";_=Math.max(0,_-K*.42),g=Math.max(0,g-K*.55),i.mesh.visible=!!s.layers.aurora,i.mesh.visible&&(i.uniforms.uTime.value=C,i.uniforms.uIntensity.value=V*ue,i.uniforms.uMode.value=Ze[s.variants.aurora]??0,i.uniforms.uAudio.value=p,i.uniforms.uBass.value=O,i.uniforms.uMid.value=re,i.uniforms.uSurge.value=_,i.uniforms.uNaturalMix.value=s.auroraNatural,i.uniforms.uFamShell.value.set(ae),i.uniforms.uFamHeart.value.set(de),i.uniforms.uFamEdge.value.set(Pe),i.uniforms.uRedMode.value=B),b-=K;const He=O-f;if(f=O,s.layers.sprites&&b<=0){const M=O>.52&&He>.08,A=b<=-4.4;if(M||A){const N=L+(-34+Math.random()*68);D(s.variants.sprites||"auto",N),b=M?1.45:2.5}}let he=!1;for(let M=0;M<t.spriteSlots.length;M++){const A=t.spriteSlots[M];if(A.age<A.dur){A.age+=K;const N=Math.min(1,A.age/A.dur);A.uniforms.uLife.value=N<1?N:0,A.uniforms.uRedMode.value=B,A.mesh.visible=N<1,A.mesh.visible&&(he=!0)}else A.mesh.visible=!1}for(let M=0;M<t.jetSlots.length;M++){const A=t.jetSlots[M];if(A.age<A.dur){A.age+=K;const N=Math.min(1,A.age/A.dur);A.uniforms.uLife.value=N<1?N:0,A.uniforms.uRedMode.value=B,A.mesh.visible=N<1,A.mesh.visible&&(he=!0)}else A.mesh.visible=!1}if(t.elvesSlot.age<t.elvesSlot.dur){t.elvesSlot.age+=K;const M=Math.min(1,t.elvesSlot.age/t.elvesSlot.dur);t.elvesSlot.uniforms.uLife.value=M<1?M:0,t.elvesSlot.uniforms.uRedMode.value=B,t.elvesSlot.mesh.visible=M<1,t.elvesSlot.mesh.visible&&(he=!0)}else t.elvesSlot.mesh.visible=!1;t.group.visible=he,o.group.visible=!!s.layers.motes,o.group.visible&&(o.auraUniforms.uTime.value=C,o.auraUniforms.uIntensity.value=V*ue,o.auraUniforms.uAudio.value=p,o.auraUniforms.uBurst.value=g,o.auraUniforms.uShell.value.set(ae),o.auraUniforms.uHeart.value.set(de),o.auraUniforms.uRedMode.value=B,ee&&o.auraMesh.lookAt(ee.position),o.moteUniforms.uTime.value=C,o.moteUniforms.uIntensity.value=V*ue,o.moteUniforms.uTreble.value=ie,o.moteUniforms.uBurst.value=g,o.moteUniforms.uShell.value.set(ae),o.moteUniforms.uHeart.value.set(de),o.moteUniforms.uRedMode.value=B);const Ue=!!s.layers.comet||le;if(l.mesh.visible=Ue,l.mesh.visible){le?(z(H.cometAltAz.altDeg,H.cometAltAz.azDeg,e-16,l.mesh.position),l.mesh.lookAt(0,0,0),l.mesh.rotateZ(.28)):(z(25,156,e-16,l.mesh.position),l.mesh.lookAt(0,0,0),l.mesh.rotateZ(.26)),l.uniforms.uTime.value=C,l.uniforms.uIntensity.value=le?Math.max(.88,V):V;const M=H?.cometArchetype||s.variants.comet;l.uniforms.uKind.value=Xe[M]??0,l.uniforms.uAudio.value=p,l.uniforms.uRedMode.value=B}m.mesh.visible=ve,ve&&(z(H.supernovaAltAz.altDeg,H.supernovaAltAz.azDeg,e-18,m.mesh.position),m.mesh.lookAt(0,0,0),m.uniforms.uTime.value=C,m.uniforms.uIntensity.value=1,H.supernovaColor&&m.uniforms.uCol.value.set(H.supernovaColor),m.uniforms.uRedMode.value=B);const ye=H?.radiantAltAz||null;if(s.layers.meteors){const M=s.variants.meteors||"auto";if(x-=K*((M==="storm"?3.2:M==="earthgrazer"?.55:ye?1.35:1)+ie*.9),x<=0){let N=M;if(M==="auto"){const Ce=Math.random();N=Ce<.68?"shower":Ce<.85?"earthgrazer":"bolide"}else M==="storm"&&(N=Math.random()<.16?"bolide":"shower");h.spawnMeteor({kind:N,azBias:L+(-42+Math.random()*84),radiant:ye}),M==="storm"?x=.14+Math.random()*.22:x=1.1+Math.random()*2.1}}h.update(K,Math.max(V,ye?.72*y:0),ne),c.nlcMesh.visible=!!s.layers.nlc,c.nlcMesh.visible&&(c.nlcUniforms.uTime.value=C,c.nlcUniforms.uIntensity.value=V,c.nlcUniforms.uTint.value.set(ce?"#74d6ff":ae),c.nlcUniforms.uRedMode.value=B);const me=s.variants.halo||"halo22";c.pillarsMesh.visible=!!(s.layers.halo&&me==="pillars"),c.pillarsMesh.visible&&(c.pillarsUniforms.uTime.value=C,c.pillarsUniforms.uIntensity.value=V*ue,c.pillarsUniforms.uColA.value.set(ae),c.pillarsUniforms.uColB.value.set(de),c.pillarsUniforms.uRedMode.value=B);const fe=Ne.find(M=>M.spec?.key==="moon"),Be=!!(fe&&fe.group?.visible&&fe.altDeg>6),Ge=!!(s.layers.halo&&(me==="halo22"||me==="corona_ring"));c.haloMesh.visible=Ge&&Be,c.haloMesh.visible&&(v.copy(fe.group.position).normalize().multiplyScalar(e-12),c.haloMesh.position.copy(v),c.haloMesh.lookAt(0,0,0),c.haloUniforms.uCoronaMode.value=me==="corona_ring"?1:0,c.haloUniforms.uIntensity.value=V,c.haloUniforms.uRedMode.value=B)}return{root:a,setMood:T,setPureEventLayers:u,setElement:k,setVariant:I,setIntensity:P,setAuroraNatural:J,triggerCue:Q,getState:R,update:Y}}function ze(e){const r=Math.floor(e+.5),a=e+.5-r;let i=r;if(r>=2299161){const b=Math.floor((r-186721625e-2)/36524.25);i=r+1+b-Math.floor(b/4)}const t=i+1524,o=Math.floor((t-122.1)/365.25),l=Math.floor(365.25*o),h=Math.floor((t-l)/30.6001),c=t-l-Math.floor(30.6001*h)+a,m=Math.floor(c),s=h<14?h-1:h-13,C=s>2?o-4716:o-4715,g=([0,31,59,90,120,151,181,212,243,273,304,334][Math.max(0,Math.min(11,s-1))]||0)+m;return{year:C,month:s,day:m,dayOfYear:g}}const sa=[{id:"quadrantids",name:"Quadrantids",code:"QUA",startDoy:1,peakDoy:4,endDoy:10,raDeg:230,decDeg:49,zhr:120,velocityKms:41,parent:"Asteroid (196256) 2003 EH1",constellation:"Boötes",note:"Razor-sharp 6-hour January peak famous for bright blue-white fireballs."},{id:"lyrids",name:"Lyrids",code:"LYR",startDoy:104,peakDoy:112,endDoy:116,raDeg:271,decDeg:34,zhr:18,velocityKms:49,parent:"Comet C/1861 G1 (Thatcher)",constellation:"Lyra",note:"Observed continuously for 2,700 years (first recorded in China, 687 BCE)."},{id:"eta_aquariids",name:"Eta Aquariids",code:"ETA",startDoy:109,peakDoy:126,endDoy:148,raDeg:338,decDeg:-1,zhr:50,velocityKms:66,parent:"Comet 1P/Halley",constellation:"Aquarius",note:"Fast 66 km/s Halley debris renowned for long, glowing Southern-hemisphere earthgrazers."},{id:"delta_aquariids",name:"Southern Delta Aquariids",code:"SDA",startDoy:193,peakDoy:211,endDoy:235,raDeg:340,decDeg:-16,zhr:25,velocityKms:41,parent:"Comet 96P/Machholz",constellation:"Aquarius",note:"Steady mid-summer shower overlapping with the rising Perseids."},{id:"perseids",name:"Perseids",code:"PER",startDoy:198,peakDoy:225,endDoy:236,raDeg:48,decDeg:58,zhr:100,velocityKms:59,parent:"Comet 109P/Swift–Tuttle",constellation:"Perseus",note:"Beloved August shower radiating from Perseus — rich in emerald-green magnesium bolides."},{id:"draconids",name:"Draconids",code:"DRA",startDoy:279,peakDoy:281,endDoy:284,raDeg:262,decDeg:54,zhr:10,velocityKms:20,parent:"Comet 21P/Giacobini–Zinner",constellation:"Draco",note:"Unusually slow 20 km/s evening meteors capable of historic surprise outbursts."},{id:"orionids",name:"Orionids",code:"ORI",startDoy:275,peakDoy:294,endDoy:311,raDeg:95,decDeg:16,zhr:20,velocityKms:66,parent:"Comet 1P/Halley",constellation:"Orion",note:"Second annual crossing of Comet Halley’s dust river just north of Betelgeuse."},{id:"taurids",name:"Taurids (Fireball Swarm)",code:"TAU",startDoy:283,peakDoy:312,endDoy:326,raDeg:54,decDeg:18,zhr:10,velocityKms:28,parent:"Comet 2P/Encke",constellation:"Taurus",note:'Slow, stately amber "Halloween fireballs" rich in pebble-sized bolides.'},{id:"leonids",name:"Leonids",code:"LEO",startDoy:310,peakDoy:321,endDoy:334,raDeg:152,decDeg:22,zhr:15,velocityKms:71,parent:"Comet 55P/Tempel–Tuttle",constellation:"Leo",note:"Fastest major shower (71 km/s) — produces civilization-shaking storms every ~33 years."},{id:"geminids",name:"Geminids",code:"GEM",startDoy:338,peakDoy:348,endDoy:354,raDeg:112,decDeg:33,zhr:150,velocityKms:35,parent:"Rock-Comet (3200) Phaethon",constellation:"Gemini",note:"Strongest reliable annual shower (ZHR ~150) — multi-colored emerald, gold & violet meteors radiating near Castor."},{id:"ursids",name:"Ursids",code:"URS",startDoy:351,peakDoy:356,endDoy:361,raDeg:217,decDeg:76,zhr:10,velocityKms:33,parent:"Comet 8P/Tuttle",constellation:"Ursa Minor",note:"Quiet solstice shower radiating near Kochab in the Little Dipper."}];function la(e){const{dayOfYear:r}=ze(e),a=[];for(const i of sa)if(r>=i.startDoy&&r<=i.endDoy){const t=Math.max(1,(i.endDoy-i.startDoy)*.5),o=Math.abs(r-i.peakDoy),l=Math.max(.18,Math.exp(-Math.pow(o/(t*.55),2)));a.push({...i,daysFromPeak:r-i.peakDoy,strength:l,isPeak:o<=1.5})}return a.sort((i,t)=>t.strength*t.zhr-i.strength*i.zhr),a}const Le=[{id:"halley_1066",cat:"comet",year:1066,dateLabel:"Apr 24, 1066 (Jul.)",jd:21105283646e-4,title:"1P/Halley · Bayeux Tapestry Apparition",location:{id:"hastings",name:"Hastings, England",lat:50.855,lon:.573,bortle:1,tzOffset:0},cometId:"halley",cometArchetype:"great",fallbackRaDec:{raDeg:102,decDeg:18},showMood:"comet",tags:["#halley1066","#bayeux","#greatcomet"],science:"Halley’s 1066 return passed just 0.10 AU from Earth, blazing at mag −4 across Europe and stitched directly into the Bayeux Tapestry above King Harold II.",familiarVoice:"Step outside with me into the spring of 1066. Chroniclers called this blazing sword in the sky an omen of crowns — yet we know it’s our old friend Halley returning right on Kepler’s clock."},{id:"comet_1577",cat:"comet",year:1577,dateLabel:"Nov 13, 1577 (Jul.)",jd:22973742396e-4,title:"Great Comet of 1577 · Tycho’s Parallax Proof",location:{id:"uraniborg",name:"Uraniborg, Hven (Denmark)",lat:55.908,lon:12.696,bortle:1,tzOffset:1},cometId:"great1577",cometArchetype:"sungrazer",showMood:"comet",tags:["#comet1577","#tychobrahe","#greatcomet"],science:"Using precision brass sextants on Hven, Tycho Brahe proved the 1577 comet showed far less parallax than the Moon — smashing Aristotle’s immutable crystalline spheres forever.",familiarVoice:"Look up from Tycho’s island observatory! When he measured this comet’s angle and found it sailed far beyond the Moon, humanity’s glass ceiling over the heavens shattered overnight."},{id:"comet_1811",cat:"comet",year:1811,dateLabel:"Oct 15, 1811",jd:23828013646e-4,title:'Great Comet of 1811 · "War and Peace"',location:{id:"paris",name:"Paris, France",lat:48.856,lon:2.352,bortle:2,tzOffset:1},cometId:"great1811",cometArchetype:"great",showMood:"comet",tags:["#comet1811","#greatcomet","#history"],science:"Visible to the naked eye for an astonishing 260 consecutive days, C/1811 F1 sported a coma wider than the Sun and inspired Tolstoy’s iconic sky scene in War and Peace.",familiarVoice:"For nine straight months this giant hung above autumn harvests and Napoleon’s Europe. Its coma alone swelled wider than our Sun — a lantern big enough to hold an entire era."},{id:"comet_1882",cat:"comet",year:1882,dateLabel:"Sep 21, 1882",jd:24087106875e-4,title:"Great September Comet of 1882 · Kreutz King",location:{id:"capetown",name:"Cape Town, South Africa",lat:-33.925,lon:18.424,bortle:1,tzOffset:2},cometId:"great1882",cometArchetype:"sungrazer",showMood:"comet",tags:["#comet1882","#sungrazer","#kreutz"],science:"Skimming just 480,000 km above the solar photosphere, C/1882 R1 blazed at mag −17 in broad daylight before solar tides split it into five glowing sibling nuclei.",familiarVoice:"The undisputed king of Kreutz Sungrazers! David Gill photographed this golden monster right from Cape Town — and accidentally discovered so many background stars on the plate that he invented modern photographic star catalogs."},{id:"halley_1910",cat:"comet",year:1910,dateLabel:"May 19, 1910",jd:24188106354e-4,title:"1P/Halley 1910 · Earth Passes Through Its Tail",location:{id:"yerkes",name:"Williams Bay (Yerkes Obs.)",lat:42.57,lon:-88.556,bortle:2,tzOffset:-6},cometId:"halley",cometArchetype:"great",showMood:"comet",tags:["#halley1910","#tailtransit","#comet"],science:'On May 19, 1910, Earth sailed directly through Halley’s 100°-long tail! Spectroscopes had detected cyanogen gas, sparking "comet pill" panic — though the tail was a near-perfect vacuum.',familiarVoice:"In May 1910 the whole Earth swam right through Halley’s gossamer tail! People sealed their windows against cyanogen gas, never realizing a comet’s tail is gentler than a whisper of starlight."},{id:"ikeyaseki_1965",cat:"comet",year:1965,dateLabel:"Oct 28, 1965",jd:24390623646e-4,title:"Comet Ikeya–Seki (1965) · Daylight Sungrazer",location:{id:"tokyo",name:"Mt. Norikura, Japan",lat:36.106,lon:137.554,bortle:1,tzOffset:9},cometId:"ikeyaseki",cometArchetype:"sungrazer",showMood:"comet",tags:["#ikeyaseki","#sungrazer","#1965"],science:"Discovered independently by Japanese amateurs Kaoru Ikeya and Tsutomu Seki, this Kreutz sibling of 1882 reached mag −10 and unfurled a razor-curved 25° golden plume over dawn skies.",familiarVoice:"Two backyard observers with handmade telescopes found this sibling of 1882! Hold your hand up to block the dawn glare — its pleated golden plume swept across Japan’s morning sky like silk."},{id:"halley_1986",cat:"comet",year:1986,dateLabel:"Apr 10, 1986",jd:24465319271e-4,title:"1P/Halley 1986 · The Halley Armada Encounter",location:{id:"siding",name:"Siding Spring, Australia",lat:-31.277,lon:149.066,bortle:1,tzOffset:10},cometId:"halley",cometArchetype:"great",showMood:"comet",tags:["#halley1986","#giotto","#armada"],science:"Five international spacecraft (ESA Giotto, Vega 1 & 2, Sakigake, Suisei) flew into Halley’s coma in March 1986, capturing humanity’s first close-up portrait of a pitch-black icy comet nucleus.",familiarVoice:"For the first time in human history, we didn’t just watch Halley from home — we sent five ships out to shake its hand, revealing a jet-black peanut of ancient ice breathing bright geysers into space."},{id:"hyakutake_1996",cat:"comet",year:1996,dateLabel:"Mar 25, 1996",jd:2450168875e-3,title:"Comet Hyakutake (1996) · 500-Million-km Ion Tail",location:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},cometId:"hyakutake",cometArchetype:"great",showMood:"comet",tags:["#hyakutake","#iontail","#1996"],science:"Passing just 0.10 AU from Earth, C/1996 B2 Hyakutake stretched an electric-blue CO⁺ plasma tail across half the dark sky — later measured by Ulysses at a record 500 million km long!",familiarVoice:"A sudden spring surprise! Passing right past Earth’s porch, Hyakutake draped a ghostly blue plasma ribbon halfway across our dark roof — the longest comet tail ever measured."},{id:"halebopp_1997",cat:"comet",year:1997,dateLabel:"Apr 1, 1997",jd:24505406042e-4,title:"Comet Hale–Bopp (1997) · Great Comet of a Generation",location:{id:"flagstaff",name:"Lowell Obs., Flagstaff AZ",lat:35.203,lon:-111.664,bortle:2,tzOffset:-7},cometId:"halebopp",cometArchetype:"great",showMood:"comet",tags:["#halebopp","#greatcomet","#1997"],science:"Powered by a colossal ~60 km nucleus, C/1995 O1 Hale–Bopp shone naked-eye for 18 months with textbook twin blue ion and golden dust tails plus a newly discovered third neutral-sodium tail.",familiarVoice:"If you looked up in the spring of 1997, you never forgot this sight. A 60-kilometer mountain of primordial ice painting twin sapphire and gold brushstrokes across the evening dusk."},{id:"mcnaught_2007",cat:"comet",year:2007,dateLabel:"Jan 20, 2007",jd:24541215e-1,title:"Comet McNaught (2007) · Pleated Golden Fan",location:{id:"paranal",name:"Cerro Paranal, Chile",lat:-24.627,lon:-70.404,bortle:1,tzOffset:-3},cometId:"mcnaught",cometArchetype:"sungrazer",showMood:"comet",tags:["#mcnaught","#striae","#2007"],science:"Blazing to magnitude −5.5 in January 2007, C/2006 P1 McNaught unfurled a colossal pleated fan of Finson–Probstein dust striae spanning 35° across Southern Hemisphere twilight.",familiarVoice:"Stand with me in the Atacama dusk of 2007! McNaught was so bright you could spot it beside the Sun at noon, and after sunset its pleated golden fan rose like a phoenix wing above the Pacific."},{id:"neowise_2020",cat:"comet",year:2020,dateLabel:"Jul 18, 2020",jd:24590497083e-4,title:"Comet NEOWISE (2020) · Summer Twin Tails",location:{id:"seattle",name:"Seattle, WA",lat:47.6062,lon:-122.3321,bortle:2,tzOffset:-7},cometId:"neowise",cometArchetype:"great",showMood:"comet",tags:["#neowise","#2020","#comet"],science:"Spotted by NASA’s NEOWISE infrared telescope in March 2020, C/2020 F3 survived a scorching Mercury-distance perihelion to grace northern summer skies beneath the Big Dipper.",familiarVoice:"In the quiet summer of 2020, millions stepped outside after sunset to find NEOWISE hovering right beneath the Big Dipper — a reminder that the cosmos never stops moving above our roofs."},{id:"ztf_2023",cat:"comet",year:2023,dateLabel:"Feb 1, 2023",jd:24599767188e-4,title:"C/2022 E3 (ZTF) · Emerald Comet & Anti-Tail",location:{id:"lapalma",name:"Roque de los Muchachos, La Palma",lat:28.763,lon:-17.894,bortle:1,tzOffset:0},cometId:"ztf2022",cometArchetype:"emerald",showMood:"comet",tags:["#ztf2022","#emeraldcomet","#antitail"],science:"Returning after 50,000 years, C/2022 E3 (ZTF) glowed vivid diatomic-carbon emerald and flashed a razor-sharp sunward perspective anti-tail as Earth crossed its orbital plane.",familiarVoice:"The last time this emerald traveler visited Earth, woolly mammoths walked beneath these very stars. Look for the tiny golden anti-tail needle pointing the opposite way from its jade coma!"},{id:"tsuchinshan_2024",cat:"comet",year:2024,dateLabel:"Oct 14, 2024",jd:24605984688e-4,title:"C/2023 A3 (Tsuchinshan–ATLAS) · October Anti-Tail",location:{id:"atacama",name:"Atacama Desert, Chile",lat:-23.023,lon:-67.755,bortle:1,tzOffset:-3},cometId:"tsuchinshan",cometArchetype:"emerald",showMood:"comet",tags:["#tsuchinshanatlas","#2024","#antitail"],science:"On October 14, 2024, Earth sliced directly through C/2023 A3’s orbital plane, turning its sunlit dust sheet into an unmistakable razor-fine anti-tail spear opposite a sweeping 20° tail.",familiarVoice:"Look at that razor-straight spear of light pointing sunward — an optical knife-edge formed the exact evening Earth crossed Tsuchinshan–ATLAS’s orbital sheet."},{id:"atlas3i_2025",cat:"comet",year:2025,dateLabel:"Nov 14, 2025",jd:24609941563e-4,title:"3I/ATLAS · Third Interstellar Visitor (e = 6.14)",location:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},cometId:"atlas3i",cometArchetype:"great",showMood:"concert",tags:["#3iatlas","#interstellar","#hyperbolic"],science:"Only the third interstellar object ever discovered passing through our Solar System (hyperbolic eccentricity e = 6.14, JPL Solution 29) — unbound to the Sun and bound back for the Milky Way.",familiarVoice:"A messenger born around a completely different star! Unlike Halley or Hale–Bopp, 3I/ATLAS isn’t bound to our Sun at all — it’s just passing through our neighborhood once, forever."},{id:"sn_1006",cat:"supernova",year:1006,dateLabel:"May 1, 1006 (Jul.)",jd:20886203542e-4,title:"SN 1006 in Lupus · Brightest Star Ever Recorded",location:{id:"cairo",name:"Cairo, Egypt (Ali ibn Ridwan)",lat:30.044,lon:31.236,bortle:1,tzOffset:2},raDec:{raDeg:225.7,decDeg:-41.93},supernova:{mag:-7.5,colorHex:"#fff4d4",label:"SN 1006 Guest Star (mag −7.5)"},showMood:"familiar",tags:["#sn1006","#supernova","#gueststar"],science:"Type Ia thermonuclear detonation 7,200 ly away in Lupus — reached magnitude −7.5 (a quarter as bright as the Full Moon), casting shadows at midnight across Egypt, China, Japan, and Europe.",familiarVoice:"Stand with physician Ali ibn Ridwan on a Cairo rooftop in 1006. That blazing white diamond in Lupus is a white dwarf that just detonated — bright enough to cast shadows across our terrace at midnight!"},{id:"sn_1054",cat:"supernova",year:1054,dateLabel:"Jul 4, 1054 (Pre-Dawn, Jul.)",jd:21062153438e-4,title:"SN 1054 · Birth of the Crab Nebula (Taurus)",location:{id:"kaifeng",name:"Kaifeng, Song Dynasty China",lat:34.797,lon:114.307,bortle:1,tzOffset:8},raDec:{raDeg:83.633,decDeg:22.014},supernova:{mag:-6,colorHex:"#d8f2ff",label:"SN 1054 Guest Star (Crab Birth)"},showMood:"familiar",tags:["#sn1054","#crabnebula","#gueststar"],science:'Recorded by Song Dynasty imperial astronomers as a "Guest Star" visible in broad daylight for 23 days near Zeta Tauri — leaving behind the Crab Nebula and its 30-Hz spinning pulsar.',familiarVoice:"This exact morning in 1054, imperial astronomers watched a new blue-white star ignite right above Orion’s horns. Today we can lift off from home and fly straight into the Crab Nebula it left behind!"},{id:"sn_1572",cat:"supernova",year:1572,dateLabel:"Nov 11, 1572 (Jul.)",jd:22955463542e-4,title:"SN 1572 · Tycho’s Supernova (Cassiopeia)",location:{id:"herrevad",name:"Herrevad Abbey, Denmark",lat:56.088,lon:13.235,bortle:1,tzOffset:1},raDec:{raDeg:6.33,decDeg:64.14},supernova:{mag:-4,colorHex:"#ffe4a8",label:"SN 1572 Tycho’s Nova Stella"},showMood:"aurora",auroraVariant:"curtains",tags:["#sn1572","#tycho","#supernova"],science:"Tycho Brahe’s De Nova Stella (1573) proved this Venus-bright newcomer in Cassiopeia belonged to the fixed starry sphere — overturning two millennia of dogma that the distant stars never change.",familiarVoice:"Right in the W of Cassiopeia! Tycho couldn’t believe his eyes — a star brighter than Venus where no star had ever been, proving the distant universe is alive and still being born."},{id:"sn_1604",cat:"supernova",year:1604,dateLabel:"Oct 17, 1604",jd:23071982083e-4,title:"SN 1604 · Kepler’s Supernova (Ophiuchus)",location:{id:"prague",name:"Prague, Bohemia (Kepler)",lat:50.075,lon:14.437,bortle:1,tzOffset:1},raDec:{raDeg:262.67,decDeg:-21.48},supernova:{mag:-2.5,colorHex:"#ffd698",label:"SN 1604 Kepler’s Star"},showMood:"familiar",tags:["#sn1604","#kepler","#supernova"],science:"The last naked-eye supernova ever witnessed inside our own Milky Way — ignited right beside a triple conjunction of Mars, Jupiter, and Saturn as Johannes Kepler watched from Prague.",familiarVoice:"Over four hundred years ago, Johannes Kepler looked up from Prague at a rare gathering of planets — and found a brand-new golden star shining beside them. Our Galaxy is overdue for the next one!"},{id:"leonids_1833",cat:"storm",year:1833,dateLabel:"Nov 13, 1833",jd:23908667708e-4,title:'1833 Great Leonid Storm · "The Stars Fell"',location:{id:"boston",name:"Boston, Massachusetts",lat:42.36,lon:-71.059,bortle:1,tzOffset:-5},raDec:{raDeg:152,decDeg:22},showMood:"comet",meteorVariant:"storm",tags:["#leonids1833","#meteorstorm","#history"],science:"Up to 100,000 meteors per hour rained down across North America — all radiating from a single fixed point in Leo, birthing the modern science of meteor astronomy overnight.",familiarVoice:"Witness the night the stars fell like snow! Observers in 1833 noticed every single streak pointed straight back to the sickle of Leo — proving shooting stars come from deep space, not weather."},{id:"carrington_1859",cat:"storm",year:1859,dateLabel:"Sep 2, 1859",jd:24002907e-1,title:"The Carrington Superstorm (1859) · Global Aurora",location:{id:"havana",name:"Havana, Cuba (Tropical Aurora!)",lat:23.114,lon:-82.367,bortle:1,tzOffset:-5},raDec:{raDeg:340,decDeg:42},showMood:"sprites",auroraVariant:"corona",tags:["#carrington1859","#aurora","#superstorm"],science:"Triggered by Richard Carrington’s white-light solar flare 17.6 hours earlier, the strongest geomagnetic storm in recorded history lit crimson & emerald zenith coronas all the way to Cuba and Hawaii!",familiarVoice:"We’re standing in tropical Cuba — and the entire sky overhead is blazing with an aurora corona so bright Rocky Mountain miners woke up thinking dawn had broken at 1 a.m.!"},{id:"eddington_1919",cat:"storm",year:1919,dateLabel:"May 29, 1919",jd:242210809415e-5,title:"1919 Eddington Total Eclipse · Einstein Proven",location:{id:"principe",name:"Príncipe Island, Gulf of Guinea",lat:1.614,lon:7.419,bortle:1,tzOffset:0},raDec:{raDeg:65.5,decDeg:21.5},targetBody:"sun",fov:40,showMood:"clean",tags:["#eddington1919","#einstein","#eclipse"],science:"During 6m51s of totality against the bright Hyades star cluster, Arthur Eddington measured starlight bending 1.75″ around the Sun’s limb — confirming Einstein’s curved spacetime.",familiarVoice:"During totality against the Hyades cluster, Arthur Eddington photographed starlight curving around the darkened Sun — proving gravity isn’t an invisible rope, it’s the geometry of space itself."},{id:"conjunction_2020",cat:"storm",year:2020,dateLabel:"Dec 21, 2020",jd:24592056979e-4,title:"2020 Great Conjunction · Jupiter & Saturn (0.1°)",location:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},showMood:"clean",targetBody:"jupiter",fov:3.8,tags:["#greatconjunction","#jupiter","#saturn"],science:"On the 2020 Winter Solstice, Jupiter and Saturn closed to just 6.1 arcminutes (0.10°) — their closest observable pairing since Galileo’s lifetime in 1623.",familiarVoice:"The Winter Solstice of 2020! Look at Jupiter and Saturn nestled so close you could frame both giant ring worlds inside a single telescope eyepiece for the first time in nearly four centuries."},{id:"g5_storm_2024",cat:"storm",year:2024,dateLabel:"May 11, 2024",jd:24604418e-1,title:"May 2024 G5 Superstorm · Global STEVE & Corona",location:{id:"seattle",name:"Seattle, WA",lat:47.6062,lon:-122.3321,bortle:2,tzOffset:-7},raDec:{raDeg:255,decDeg:45},showMood:"steve_night",auroraVariant:"steve",tags:["#g5storm2024","#steve","#aurora"],science:"Seven earth-directed cannibal CMEs from giant sunspot region AR 3664 sparked Earth’s strongest G5 geomagnetic storm in 21 years — painting magenta-emerald coronas & STEVE across mid-latitudes.",familiarVoice:"Seven solar storms stacked together from sunspot AR 3664 and turned skies from Seattle to Florida into a cathedral of magenta, mauve STEVE rivers, and emerald picket fences!"},{id:"geminids_tonight",cat:"shower",year:2026,dateLabel:"Dec 14, 2026 (Peak!)",jd:24613888229e-4,title:"Geminids Peak · Real Radiant in Gemini (ZHR 150)",location:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},raDec:{raDeg:112,decDeg:33},showMood:"concert",meteorVariant:"storm",tags:["#geminids","#phaethon","#meteorshower"],science:"Shed by active rock-comet (3200) Phaethon, the Geminids peak on Dec 13–14 at up to 150 multi-colored meteors per hour radiating cleanly from near Castor in Gemini.",familiarVoice:"Happy Geminids peak night at home! Every shooting star you see tonight is a pebble shed by rock-comet Phaethon, radiating straight outward from Castor in Gemini above our floor."}];function pa(e){return Le.find(r=>r.id===e)||null}function ga(e,r=null){if(!e)return null;const a=Number.isFinite(r)?r:e.jd;if(e.cometId){const i=_e.find(t=>t.id===e.cometId);if(i){const t=Ie(i,a);return{raDeg:t.raDeg,decDeg:t.decDeg,distEarthAU:t.distEarthAU,distSunAU:t.distSunAU,comet:i}}}return e.raDec?{raDeg:e.raDec.raDeg,decDeg:e.raDec.decDeg}:e.fallbackRaDec?{raDeg:e.fallbackRaDec.raDeg,decDeg:e.fallbackRaDec.decDeg}:null}function va(e){const r=la(e),a=[];for(const t of _e){const o=Math.abs(e-t.T),l=t.e<.98?365.25*90:540;if(o>l&&t.id!=="halley")continue;const h=Ie(t,e);h.distSunAU<1.85&&h.distEarthAU<2.6&&a.push({comet:t,...h})}a.sort((t,o)=>o.activity-t.activity);const i=Le.find(t=>Math.abs(t.jd-e)<=25)||null;return{calendar:ze(e),activeShowers:r,primaryShower:r[0]||null,activeComets:a,primaryComet:a[0]||null,nearbyEvent:i}}const Oe=[{id:"orion_hunter",episode:1,skyCultureId:"western",title:"The Hunter & The Scorpion",subtitle:"Orion’s Eternal Chase Across the Turning Seasons",culture:"Ancient Greek · Mediterranean",constellation:"Orion & Scorpius",operatorId:"aurelion",voiceProfile:"am_michael",voiceLang:"en-us",voiceSpeed:.93,featuredSystemId:"orion",featuredSystemLabel:"Orion Nebula (M42)",plateKey:"orion",plateSpanDeg:29,plateRotDeg:0,reticleUv:[0,-4.4],reticleRa:83.82,reticleDec:-5.39,reticleObject:"orion_m42",reticleLabel:"Orion Nebula · M42",reticleSublabel:"1,344 ly · Trapezium Star Nursery",skyLocation:{id:"athens_story",name:"Athens, Greece (Ancient Sky)",lat:37.9838,lon:23.7275,bortle:1,tzOffset:2},skyDateIso:"2026-01-15T20:45:00Z",centerRa:84.05,centerDec:-1.2,viewFov:56,themeColor:16765562,guideConstellation:{id:"orion_guide",color:9169151,coreColor:15137791,labelHex:"#e6fbff",chains:[[[88.79,7.41],[83.78,9.93],[81.28,6.35],[83,-.3],[84.05,-1.2],[85.19,-1.94],[88.79,7.41]],[[85.19,-1.94],[86.94,-9.67]],[[83,-.3],[78.63,-8.2]],[[84.05,-1.2],[83.82,-5.39],[83.86,-5.91]]],stars:[{name:"Betelgeuse · Shoulder",ra:88.79,dec:7.41,labelRa:95.5,labelDec:9.2},{name:"Bellatrix",ra:81.28,dec:6.35,labelRa:75.5,labelDec:8.2},{name:"Orion’s Belt",ra:84.05,dec:-1.2,labelRa:92.2,labelDec:-.6},{name:"Rigel · Foot",ra:78.63,dec:-8.2,labelRa:72.8,labelDec:-9.8},{name:"Saiph",ra:86.94,dec:-9.67,labelRa:92.5,labelDec:-10.8}]},anchorStars:[{name:"Betelgeuse",ra:88.79,dec:7.41},{name:"Bellatrix",ra:81.28,dec:6.35},{name:"Meissa",ra:83.78,dec:9.93},{name:"Alnitak",ra:85.19,dec:-1.94},{name:"Alnilam",ra:84.05,dec:-1.2},{name:"Mintaka",ra:83,dec:-.3},{name:"Saiph",ra:86.94,dec:-9.67},{name:"Rigel",ra:78.63,dec:-8.2}],beats:[{title:"I · The Giant Awakens in Winter",durationSec:11.5,color:16765562,plateKey:"orion",kineticFx:"star_ignite",camFov:58,narration:"Step out onto a cold Aegean hill in mid-January and look south. Seven blazing beacons snap into the unmistakable silhouette of Orion—red Betelgeuse burning at his shoulder, blue-white Rigel bracing his stride, and three diamond belt stars crossing the very center of the winter sky.",strokes:[[[-.3,11.1],[4.7,8.6],[1.1,-.7],[0,0],[-1,.9],[-2.8,7.6],[-.3,11.1]],[[1.1,-.7],[2.9,-8.5],[4.2,-11.5]],[[-1,.9],[-5.4,-7],[-7.2,-10.2]],[[4.7,8.6],[6.2,13.8],[5.4,18.8]],[[-2.8,7.6],[-7.5,6.4],[-10.8,4.8]],[[-10.4,10.2],[-11.8,6.6],[-11.4,2.2],[-9.6,-1.8]],[[.2,-1.6],[.4,-4.4],[-.2,-5.6]]]},{title:"II · The Boast That Shook the Earth",durationSec:11.5,color:16770206,plateKey:"orion_bow",plateUpright:!0,kineticFx:"bow_arrow",camFov:52,narration:"Son of Poseidon, taller than any pine on Crete, Orion swung his oak club and shook his lion-pelt cloak against the charging Bull of Heaven. Flush with pride, he made a vow loud enough for the mountains to hear: no wild creature on Earth could ever outrun his aim.",strokes:[[[-1.2,11.8],[3.6,9.2],[1,-.4],[0,0],[-1.2,1],[-3.6,8],[-1.2,11.8]],[[1,-.4],[4.4,-7.8],[6.4,-10.8]],[[-1.2,1],[-6.6,-6.2],[-8.8,-9.8]],[[3.6,9.2],[1.2,8],[-4.5,6.2]],[[-3.6,8],[-8.2,6.8],[-12.2,5.8]],[[-9.8,12.2],[-12.8,6.2],[-12.2,.2],[-9.2,-3.4]],[[-4.5,6.2],[-9.8,6],[-15.2,5.8]]]},{title:"III · Gaia’s Quiet Answer",durationSec:11,color:16751466,plateKey:"orion_gaia_scorpion",plateUpright:!0,kineticFx:"tremor",camFov:54,narration:"Gaia—Mother Earth herself—heard the hunter’s boast and felt the forests shiver. She did not summon a storm or a sea-monster to humble him. Instead, the dark soil split softly beneath Orion’s heel, and a single armoured guardian stepped into the moonlight.",strokes:[[[.5,11.4],[5.2,8.6],[1.4,-.6],[0,0],[-1.1,.8],[-2.4,7.6],[.5,11.4]],[[1.4,-.6],[3.4,-8.2],[5.2,-10.6]],[[-1.1,.8],[-4.4,-7.4],[-5.8,-9.8]],[[5.2,8.6],[8.8,13.6],[10.4,17.8]],[[-2.4,7.6],[-6.8,3.2],[-9.5,-.8]],[[-14,-10.5],[-8.5,-12.4],[-2,-10.8],[5,-12.2]],[[10,-11.5],[13.5,-9.2],[11.2,-6.5]]]},{title:"IV · The Great Scorpion Rises",durationSec:11.5,color:16739194,plateKey:"scorpius",skyDateIso:"2026-07-15T19:45:00Z",centerRa:251.5,centerDec:-28.5,plateSpanDeg:38,plateRotDeg:24,guideConstellation:{id:"scorpius_guide",color:16754840,coreColor:16771286,labelHex:"#ffe8d6",chains:[[[241.36,-19.81],[240.08,-22.62],[239.71,-26.11]],[[240.08,-22.62],[247.35,-26.43],[248.97,-28.22],[252.54,-34.29],[252.97,-38.05],[253.65,-42.36],[258.04,-43.24],[264.33,-42.99],[266.9,-40.13],[265.62,-39.03],[263.4,-37.1],[262.69,-37.3]]],stars:[{name:"Graffias · Claw",ra:241.36,dec:-19.81,labelRa:236.2,labelDec:-18.2},{name:"Dschubba · Crown",ra:240.08,dec:-22.62,labelRa:234,labelDec:-23},{name:"Antares · Crimson Heart",ra:247.35,dec:-26.43,labelRa:253.5,labelDec:-23.8},{name:"Sargas · Tail Bend",ra:264.33,dec:-42.99,labelRa:270,labelDec:-42.2},{name:"Shaula · Stinger",ra:263.4,dec:-37.1,labelRa:269.5,labelDec:-35.6}]},kineticFx:"scorpion_pulse",camFov:58,narration:"Armoured in starlight, the Great Scorpion uncoiled—twin claws snapping wide, segmented tail arching high overhead, its heart pulsing crimson like Antares. In a single heartbeat, the smallest sentinel of the living Earth brought the mightiest hunter to his knees.",strokes:[[[-10.5,5.2],[-6.2,3.4],[-2.2,1.8],[2.4,.2],[6.6,-2.4],[8.6,-6.8],[4.8,-9.2]],[[4.8,-9.2],[1.6,-7.4],[3.2,-4.4],[5.4,-3.2]],[[-10.5,5.2],[-13.8,8.6],[-11.4,11.2],[-8.6,9.2]],[[-10.5,5.2],[-14.2,1.4],[-11.8,-2],[-8.8,-.4]],[[-6.2,3.4],[-5.4,7.6],[-3.2,9.4]],[[-2.2,1.8],[-1,6.2],[1.4,7.8]],[[-4.2,2.2],[-4.8,-3.4],[-2.4,-6.2]]]},{title:"V · The Nursery Hidden in His Sword",durationSec:12.5,color:10281727,plateKey:"orion",isFinale:!0,kineticFx:"nebula_bloom",camFov:44,narration:"Placed on opposite edges of the sky so they never meet again, Orion slips below the western sea the moment Scorpius rises in summer. Yet look closely at the fuzzy jewel hanging from his belt: it isn’t a star at all, but the Orion Nebula—a glowing cradle 1,344 light-years away where hundreds of brand-new suns are igniting tonight.",strokes:[[[-.3,11.1],[4.7,8.6],[1.1,-.7],[0,0],[-1,.9],[-2.8,7.6],[-.3,11.1]],[[1.1,-.7],[2.9,-8.5],[4.2,-11.5]],[[-1,.9],[-5.4,-7],[-7.2,-10.2]],[[4.7,8.6],[6.2,13.8],[5.4,18.8]],[[-2.8,7.6],[-7.5,6.4],[-10.8,4.8]],[[-10.4,10.2],[-11.8,6.6],[-11.4,2.2],[-9.6,-1.8]],[[0,-2],[2.6,-4.4],[0,-6.8],[-2.6,-4.4],[0,-2]]]}]},{id:"maui_fishhook",episode:2,skyCultureId:"polynesian",title:"Manaiakalani · Maui’s Great Fishhook",subtitle:"Hauling the Islands Out of the Midnight Pacific",culture:"Hawaiian · Polynesian Wayfinding",constellation:"Manaiakalani (Scorpius)",operatorId:"solis",voiceProfile:"af_heart",voiceLang:"en-us",voiceSpeed:.95,featuredSystemId:"lagoon",featuredSystemLabel:"Lagoon Nebula (M8)",plateKey:"maui_hook",plateSpanDeg:30,plateRotDeg:4,reticleUv:[12,5.2],reticleRa:270.9,reticleDec:-24.38,reticleObject:"lagoon_m8",reticleLabel:"Lagoon Nebula · M8",reticleSublabel:"4,100 ly · Galactic Core Star Cradle",skyLocation:{id:"maunakea",name:"Mauna Kea, Hawaii",lat:19.8207,lon:-155.4681,bortle:1,tzOffset:-10},skyDateIso:"2026-07-15T08:15:00Z",centerRa:256,centerDec:-32,viewFov:54,themeColor:8190175,guideConstellation:{id:"maui_hook_guide",color:8190175,coreColor:14679800,labelHex:"#d8fff6",chains:[[[241.36,-19.81],[240.08,-22.62],[247.35,-26.43],[248.97,-28.22],[252.54,-34.29],[252.97,-38.05],[253.65,-42.36],[258.04,-43.24],[264.33,-42.99],[266.9,-40.13],[265.62,-39.03],[263.4,-37.1],[262.69,-37.3]]],stars:[{name:"Acrab · Line Lash",ra:241.36,dec:-19.81,labelRa:235.2,labelDec:-17.8},{name:"Lehuakona · Antares",ra:247.35,dec:-26.43,labelRa:254.2,labelDec:-24.2},{name:"Sargas · Hook Bend",ra:264.33,dec:-42.99,labelRa:269.5,labelDec:-45.2},{name:"Shaula · Barb Tip",ra:263.4,dec:-37.1,labelRa:269.5,labelDec:-35.2}]},anchorStars:[{name:"Acrab",ra:241.36,dec:-19.81},{name:"Antares (Lehuakona)",ra:247.35,dec:-26.43},{name:"Epsilon",ra:252.54,dec:-34.29},{name:"Zeta",ra:253.5,dec:-42.36},{name:"Sargas",ra:264.33,dec:-43},{name:"Shaula",ra:263.4,dec:-37.1}],beats:[{title:"I · The Hook Carved of Ancestral Bone",durationSec:11.5,color:8190175,plateKey:"maui_hook",kineticFx:"ocean_swell",camFov:56,narration:"Look south from Hawaiʻi on a warm July night and forget the scorpion altogether. Across Moana Nui—the vast Pacific—wayfinders looked up at these exact stars and saw Manaiakalani: the gleaming celestial fishhook of Maui, lashed in braided sennit cord beside the bright river of the Milky Way.",strokes:[[[-12.4,12.2],[-10,9],[-7.3,5.6],[-4.8,1.5],[-2.9,-2.3],[-2.1,-10.4],[1.7,-11.2],[7.1,-11],[8.2,-7.8],[6.3,-5.1],[3.6,-6.2]],[[-14.2,10.6],[-12.4,12.2],[-10.4,13.8]],[[-11.8,9.6],[-9.2,11.2]],[[-14.5,-13.5],[-7,-14.2],[0,-13.2],[7.5,-14.2],[14.5,-13.5]],[[-8.5,5.6],[-7.3,7.2],[-6.1,5.6],[-7.3,4],[-8.5,5.6]]]},{title:"II · Casting Into the Abyssal Sea",durationSec:11,color:6478079,plateKey:"maui_canoe_cast",plateUpright:!0,kineticFx:"hook_plunge",camFov:52,narration:"Far beyond the reef where the water turns black as obsidian, Maui lowered Manaiakalani down past the coral shelves and into the silent floor of the ocean. His brothers laughed at the youngest boy—until the fishing line snapped taut like a bowstring and dragged the whole double-hulled canoe backward.",strokes:[[[-12,14],[-9.5,6],[-6.8,-2],[-4.2,-8.5],[-1.5,-12.8],[3,-13.2],[6.8,-10.8],[5.8,-7.4],[3.4,-8.4]],[[-16,12.8],[-11.5,11.4],[-4,11.4],[1.5,12.8],[-4,10.2],[-11.5,10.2],[-16,12.8]],[[-7.5,11.4],[-7.5,17.5],[-2.5,14.5],[-7.5,11.4]],[[-14.5,-6.2],[-8,-4.5],[-1,-6.5],[6,-4.5],[14,-6.2]],[[-5,-11],[0,-9.2],[5,-11],[10,-12.6]]]},{title:"III · Hauling Up the Islands",durationSec:11.5,color:16765562,plateKey:"maui_islands_rise",plateUpright:!0,kineticFx:"islands_rise",camFov:54,narration:"“Paddle forward—and never look back!” Maui shouted, bracing his heels against the timber ribs. The sea boiled white with foam. Out of the deep rose green basalt cliffs, misty ridges, and towering volcanic peaks—the great islands of Hawaiʻi breaking into daylight for the first time.",strokes:[[[-11,15.2],[-8.4,10.2],[-6.2,5.2],[-3.8,.2],[-1.8,-4.2],[2.2,-5.2],[6.4,-4.8],[6,-1.6],[3.8,-2.6]],[[-15.5,-11],[-10.5,-5.2],[-6.2,-8.2],[-1,-2.5],[4.5,-7.8],[9.5,-4.4],[15.5,-11]],[[-3.2,-4.5],[-1,-1.2],[1.2,-4.5]],[[-15,-11.5],[-8,-10.2],[0,-11.8],[8,-10.2],[15,-11.5]],[[-9,14],[-4,16.2],[2,14.6],[8,16.5]]]},{title:"IV · One Glance Breaks the Spell",durationSec:11,color:16751208,plateKey:"maui_island_chain",plateUpright:!0,kineticFx:"ocean_swell",camFov:54,narration:"Hearing the thunder of waterfalls behind them, one brother couldn’t resist—he turned his head just for an instant. The sacred chant snapped. Instead of one single continent, the rising land fractured into a radiant chain of islands scattered like emerald jewels across the sea.",strokes:[[[-12.4,13.8],[-9.2,10.4],[-6.5,6.2],[-3,1.8],[-1.8,-2.4],[2.4,-3.4],[7.2,-3],[6.6,.2],[4.2,-.8]],[[-14.5,-11.2],[-11.5,-8.5],[-8.5,-11.2]],[[-7,-11.4],[-4.2,-8.8],[-1.5,-11.4]],[[0,-11.4],[3.2,-8.4],[6.4,-11.4]],[[7.5,-11.4],[11.5,-6.8],[15.5,-11.4]]]},{title:"V · Wayfinder’s Compass to the Galactic Core",durationSec:12.5,color:8319743,plateKey:"maui_hook",isFinale:!0,kineticFx:"nebula_bloom",camFov:46,narration:"Maui flung Manaiakalani into the southern sky so voyagers would never lose their way across thousands of miles of open water. Follow the curve of its barbed tip tonight: it points straight into the blazing heart of our Milky Way, where the rose-gold Lagoon Nebula births new stars 4,100 light-years away.",strokes:[[[-12.4,12.2],[-10,9],[-7.3,5.6],[-4.8,1.5],[-2.9,-2.3],[-2.1,-10.4],[1.7,-11.2],[7.1,-11],[8.2,-7.8],[6.3,-5.1],[3.6,-6.2]],[[-14.2,10.6],[-12.4,12.2],[-10.4,13.8]],[[9.5,5.5],[12.5,7.6],[15.5,5.5],[12.5,3.4],[9.5,5.5]],[[6.3,-5.1],[9.2,-.8],[12.5,3.4]],[[-14,-13.5],[0,-13],[14,-13.5]]]}]},{id:"qixi_magpie_bridge",episode:3,skyCultureId:"chinese",title:"The Cowherd & The Weaver Girl",subtitle:"Qīxī — The Magpie Bridge Across the Silver River",culture:"Chinese · East Asian Star Lore",constellation:"Zhī Nǚ, Niú Láng & Tiānjīn",operatorId:"vespera",voiceProfile:"bf_emma",voiceLang:"en-gb",voiceSpeed:.95,featuredSystemId:"ring",featuredSystemLabel:"Ring Nebula (M57)",plateKey:"qixi_bridge",plateSpanDeg:44,plateRotDeg:0,reticleUv:[-8.6,5.2],reticleRa:283.4,reticleDec:33.03,reticleObject:"ring_m57",reticleLabel:"Ring Nebula · M57",reticleSublabel:"2,567 ly · Planetary Nebula & White Dwarf",skyLocation:{id:"beijing_story",name:"Beijing, China (Qīxī Night)",lat:39.9042,lon:116.4074,bortle:1,tzOffset:8},skyDateIso:"2026-08-19T14:00:00Z",centerRa:294,centerDec:26.5,viewFov:64,themeColor:16754392,guideConstellation:{id:"qixi_triangle_guide",color:16759010,coreColor:16772856,labelHex:"#ffe6f6",chains:[[[279.23,38.78],[310.36,45.28],[297.7,8.87],[279.23,38.78]],[[296.56,10.61],[297.7,8.87],[298.83,6.41]]],stars:[{name:"Vega · Zhī Nǚ (Weaver)",ra:279.23,dec:38.78,labelRa:274.5,labelDec:41.2},{name:"Altair · Niú Láng (Cowherd)",ra:297.7,dec:8.87,labelRa:297.5,labelDec:5.5},{name:"Deneb · Magpie Bridge",ra:310.36,dec:45.28,labelRa:313.5,labelDec:41.8}]},anchorStars:[{name:"Vega (Zhī Nǚ)",ra:279.23,dec:38.78},{name:"Altair (Niú Láng)",ra:297.7,dec:8.87},{name:"Deneb (Tiānjīn)",ra:310.36,dec:45.28},{name:"Albireo",ra:292.68,dec:27.96}],beats:[{title:"I · Two Lanterns Across the Silver River",durationSec:11.5,color:11589887,plateKey:"qixi_two_banks",plateUpright:!0,showGuideOnSpread:!0,kineticFx:"silk_ribbons",camFov:64,narration:"On warm August nights, the Milky Way pours straight overhead like a luminous Silver River—Tiānhé. On its western bank gleams Vega, the celestial Weaver Girl, Zhī Nǚ. Directly across the rushing starlight stands Altair, the humble Cowherd, Niú Láng, flanked closely by two smaller stars—their twin children.",strokes:[[[-13,10.8],[-15.8,7.6],[-13,4.4],[-10.2,7.6],[-13,10.8]],[[3.3,-19.1],[1.4,-15.8],[5.4,-22.2]],[[14.5,17.3],[6.5,9.2],[-1.2,0]],[[-6.5,19.5],[-2.5,10],[1.8,.5],[6.2,-9],[11.5,-18.5]],[[-12.5,16.5],[-8,6.5],[-3.8,-3.5],[.8,-13],[5.5,-22.5]]]},{title:"II · Weaving Sunset Clouds of Silk",durationSec:11,color:16754392,plateKey:"qixi_loom_cottage",plateUpright:!0,kineticFx:"silk_ribbons",camFov:60,narration:"Every evening Zhī Nǚ sat at heaven’s loom, weaving sunset clouds of rose and amber silk. Yet the palace of the sky was quiet and cold. Descending to Earth, she met kind Niú Láng—and for a season, heaven’s greatest weaver chose the simple warmth of a thatched roof and laughter.",strokes:[[[-13,10.8],[-16.2,9.2],[-16.2,5.2],[-10,5.2],[-10,9.2],[-13,10.8]],[[-10,8.8],[-5.2,6],[-1.8,1.5],[1.2,-4.5],[3.3,-12],[3.3,-19.1]],[[-10.8,6.4],[-6.8,2.2],[-3.4,-3.2],[-.4,-10.5],[2.4,-17.5]],[[1,-16.5],[3.3,-19.1],[6.2,-16.2],[3.3,-14.2],[1,-16.5]],[[14.5,17.3],[11.2,13.5],[15.8,11.2]]]},{title:"III · The Silver Hairpin Slashes the Sky",durationSec:11,color:7783679,plateKey:"qixi_hairpin_river",plateUpright:!0,kineticFx:"hairpin_slash",camFov:62,narration:"When the Queen Mother discovered heaven’s loom silent, she swept Zhī Nǚ back among the clouds. Niú Láng raced after her carrying their two children in woven baskets—until a single sweep of the Queen’s silver hairpin tore open the rushing Silver River of the Milky Way between them.",strokes:[[[-13,10.8],[-15.8,8.2],[-13,5.5],[-10.4,8.2],[-13,10.8]],[[3.3,-19.1],[1.2,-16.8],[3.3,-14.5],[5.4,-16.8],[3.3,-19.1]],[[-14.5,-14],[-7.2,-6.8],[0,.2],[7.5,7.6],[15.5,15.8]],[[-11,-16.5],[-4,-9.2],[3.2,-2],[10.4,5.2],[17.5,12.6]],[[-16.8,-10.2],[-9.8,-3],[-2.8,4.2],[4.4,11.4],[11.8,18.6]]]},{title:"IV · The Flock of Magpies Takes Wing",durationSec:11.5,color:16770206,plateKey:"qixi_bridge",plateUpright:!0,showGuideOnSpread:!0,kineticFx:"magpie_flock",camFov:58,narration:"Even the birds of Earth could not bear their sorrow. On the seventh night of the seventh lunar month, every magpie rises into the dark—thousands of black-and-white wings linking feather to feather across the celestial ford of Cygnus to form Quèqiáo, a living bridge of wings.",strokes:[[[-13,10.8],[-8.8,5.5],[-4.5,.8],[-.5,-4.5],[1.8,-11.5],[3.3,-19.1]],[[-10.2,8.8],[-7.8,6.8],[-5.4,8.4]],[[-5.8,3.8],[-3.2,1.8],[-.6,3.4]],[[-2.2,-1.8],[.4,-3.6],[3,-2]],[[14.5,17.3],[7.8,12.2],[2.4,6.2],[8.8,4.4],[14.5,17.3]]]},{title:"V · The Sapphire Ring Beside Vega’s Loom",durationSec:12.5,color:16762604,plateKey:"qixi_bridge",plateUpright:!0,showGuideOnSpread:!0,isFinale:!0,kineticFx:"nebula_bloom",camFov:50,narration:"In reality, Vega and Altair stand more than fifteen light-years apart—a crossing no bird could finish in a lifetime. Yet tucked right beside Zhī Nǚ’s harp lies one of the sky’s purest treasures: the Ring Nebula, a luminous sapphire halo breathed outward by a dying sun 2,567 light-years from home.",strokes:[[[-13,10.8],[-8.8,5.5],[-4.5,.8],[-.5,-4.5],[1.8,-11.5],[3.3,-19.1]],[[-4.2,-1.2],[-1.8,1.4],[.6,-1.2],[-1.8,-3.8],[-4.2,-1.2]],[[-10.4,5.6],[-8.2,7.2],[-6.4,5.2],[-8.4,3.4],[-10.4,5.6]],[[-13,10.8],[-15.8,7.6],[-13,4.4],[-10.2,7.6],[-13,10.8]],[[14.5,17.3],[6.5,9.2],[-1.2,0]]]}]},{id:"emu_in_the_sky",episode:4,skyCultureId:"kamilaroi",title:"Gawarrgay · The Emu in the Sky",subtitle:"Reading the Dark Dust Lanes of the Southern Milky Way",culture:"Aboriginal Australian · Kamilaroi & Euahlayi",constellation:"Gawarrgay (Dark Milky Way Dust)",operatorId:"caelum",voiceProfile:"bm_george",voiceLang:"en-gb",voiceSpeed:.94,featuredSystemId:"cosmiccliffs",featuredSystemLabel:"Carina Nebula · Cosmic Cliffs",plateKey:"emu_sky",plateSpanDeg:66,plateRotDeg:32,reticleUv:[-22,-14],reticleRa:192.5,reticleDec:-62.5,reticleObject:"carina_cliffs",reticleLabel:"Coalsack & Carina Cliffs",reticleSublabel:"Dark Molecular Dust · Star Nursery",skyLocation:{id:"siding_story",name:"Coonabarabran, Australia (Kamilaroi Country)",lat:-31.277,lon:149.066,bortle:1,tzOffset:10},skyDateIso:"2026-05-15T15:00:00Z",centerRa:264,centerDec:-42,viewFov:86,themeColor:16767130,guideConstellation:{id:"emu_pointers_guide",color:10416383,coreColor:15269119,labelHex:"#e2fbff",chains:[[[187.79,-57.11],[186.65,-63.1]],[[191.93,-59.69],[183.79,-58.75]],[[219.9,-60.83],[210.96,-60.37]]],stars:[{name:"Southern Cross · Crux",ra:186.65,dec:-63.1,labelRa:180.5,labelDec:-67.5},{name:"Alpha & Beta Centauri",ra:215.4,dec:-60.6,labelRa:216,labelDec:-66.5}]},anchorStars:[{name:"Coalsack (Emu Head)",ra:192.5,dec:-62.5},{name:"Acrux (Crux)",ra:186.65,dec:-63.1},{name:"Alpha Centauri",ra:219.9,dec:-60.83},{name:"Antares",ra:247.35,dec:-26.43},{name:"Shaula",ra:263.4,dec:-37.1}],beats:[{title:"I · Looking Between the Stars",durationSec:11.5,color:16767130,plateKey:"emu_sky",darkCloudContour:!0,kineticFx:"dark_dust_river",camFov:86,narration:"Most star maps teach us to connect bright dots of light. Stand beneath the clear autumn sky of New South Wales and let your eyes soften instead—look at the dark shadows carved straight through the glowing Milky Way. There, spanning half the southern heavens, runs Gawarrgay: the great Emu in the Sky.",strokes:[[[-30,-14],[-25,-12],[-20,-14],[-25,-16.5],[-30,-14]],[[-20,-14],[-10,-10],[0,-2],[8,4]],[[8,4],[16,12],[26,10],[24,-1],[14,-4],[8,4]],[[24,-1],[32,4],[38,8]],[[26,10],[34,16],[40,20]]]},{title:"II · The Head in the Coalsack",durationSec:11,color:16770218,plateKey:"emu_coalsack_head",plateUpright:!0,plateSpanDeg:40,kineticFx:"dark_dust_river",camFov:62,narration:"Right beside the Southern Cross sits the pitch-black pocket astronomers call the Coalsack—that is the proud head and beak of the Emu. From there her slender neck stretches past Alpha and Beta Centauri, swelling into a broad feathered body resting across the heart of Scorpius and Sagittarius.",strokes:[[[-30,-14],[-25,-12],[-20,-14],[-25,-16.5],[-30,-14]],[[-20,-14],[-10,-10],[0,-2],[8,4]],[[8,4],[16,12],[26,10],[24,-1],[14,-4],[8,4]],[[24,-1],[32,4],[38,8]],[[26,10],[34,16],[40,20]]]},{title:"III · A Living Calendar of the Seasons",durationSec:11.5,color:16758904,plateKey:"emu_running_plains",plateUpright:!0,plateSpanDeg:46,kineticFx:"emu_stride",camFov:66,narration:"For tens of thousands of years, Kamilaroi and Euahlayi people did not merely admire Gawarrgay—they read her posture like a living calendar. When she rises just after sunset in April and May with her long legs visible, she is running across the plains: the females are chasing mates and it is time to prepare for the harvest.",strokes:[[[-30,-14],[-25,-12],[-20,-14],[-25,-16.5],[-30,-14]],[[-20,-14],[-10,-10],[0,-2],[8,4]],[[8,4],[16,12],[26,10],[24,-1],[14,-4],[8,4]],[[24,-1],[32,4],[38,8]],[[26,10],[34,16],[40,20]]]},{title:"IV · The Nesting Spirit Overhead",durationSec:11,color:14203135,plateKey:"emu_nesting_eggs",plateUpright:!0,plateSpanDeg:44,kineticFx:"emu_stride",camFov:64,narration:"By June and July, as Earth swings around the Sun, the Emu tilts horizontally overhead—her legs vanish into the horizon mist, and only her rounded body remains, like a father emu sitting quietly upon his nest of dark green eggs. Earth below and sky above move in one unbroken rhythm.",strokes:[[[-30,-14],[-25,-12],[-20,-14],[-25,-16.5],[-30,-14]],[[-20,-14],[-10,-10],[0,-2],[8,4]],[[8,4],[16,12],[26,10],[24,-1],[14,-4],[8,4]],[[24,-1],[32,4],[38,8]],[[26,10],[34,16],[40,20]]]},{title:"V · Cradles Made of Cosmic Dust",durationSec:12.5,color:10283263,plateKey:"emu_sky",darkCloudContour:!0,isFinale:!0,kineticFx:"nebula_bloom",camFov:66,narration:"Modern astrophysics revealed why those dark lanes look so black: they are not empty holes in space at all, but colossal cold clouds of interstellar carbon, silicate dust, and hydrogen gas blocking the stars behind them—the exact dark molecular clouds that collapse to form the Carina Nebula and the next generation of worlds.",strokes:[[[-30,-14],[-25,-12],[-20,-14],[-25,-16.5],[-30,-14]],[[-20,-14],[-10,-10],[0,-2],[8,4]],[[8,4],[16,12],[26,10],[24,-1],[14,-4],[8,4]],[[24,-1],[32,4],[38,8]],[[26,10],[34,16],[40,20]]]}]},{id:"yacana_dark_river",episode:5,skyCultureId:"andean",title:"Yacana & the Dark River",subtitle:"The Mother Llama Whose Eyes Are Alpha & Beta Centauri",culture:"Andean · Inca Astronomy",constellation:"Yacana (Centaurus Dark Cloud)",operatorId:"wm_icosa",voiceProfile:"bf_isabella",voiceLang:"en-gb",voiceSpeed:.94,featuredSystemId:"cen",featuredSystemLabel:"Alpha Centauri (4.37 ly)",plateKey:"yacana",plateSpanDeg:42,plateRotDeg:-6,reticleUv:[-8.5,-5.5],reticleRa:219.9,reticleDec:-60.83,reticleObject:"alpha_cen",reticleLabel:"Alpha Centauri · Triple Sun",reticleSublabel:"4.37 ly · Closest Neighboring Stars",skyLocation:{id:"cusco_story",name:"Cusco, Peru (Andean Sky)",lat:-13.532,lon:-71.967,bortle:1,tzOffset:-5},skyDateIso:"2026-06-15T01:30:00Z",centerRa:226,centerDec:-52.5,viewFov:56,themeColor:10414335,guideConstellation:{id:"yacana_eyes_guide",color:10414335,coreColor:15399679,labelHex:"#e6faff",chains:[[[187.79,-57.11],[186.65,-63.1]],[[191.93,-59.69],[183.79,-58.75]]],stars:[{name:"Alpha Centauri · Eye I",ra:219.9,dec:-60.83,labelRa:226.5,labelDec:-63.5},{name:"Beta Centauri · Eye II",ra:210.96,dec:-60.37,labelRa:204.2,labelDec:-63.5}]},anchorStars:[{name:"Alpha Centauri (Eye I)",ra:219.9,dec:-60.83},{name:"Hadar / Beta Cen (Eye II)",ra:210.96,dec:-60.37},{name:"Acrux (Chakana)",ra:186.65,dec:-63.1}],beats:[{title:"I · The River Between the Peaks",durationSec:11.5,color:10414335,plateKey:"yacana_andes_river",plateUpright:!0,kineticFx:"dark_dust_river",camFov:58,narration:"High in the thin, crystal air of the Andes above Cusco, the Milky Way is called Mayu—the Great Celestial River. Inca sky-watchers saw the earthly Vilcanota River flowing below as a mirror of Mayu above, carrying water from the cosmic ocean straight back to the mountain springs.",strokes:[[[-11,-5.4],[-5.5,-5.8]],[[-11,-5.4],[-5.5,-5.8],[0,-1],[8,5],[16,8],[18,0],[8,-5],[-4,-6.5],[-11,-5.4]],[[0,-5],[5,-2.5],[9,-5.5],[3,-7.5],[0,-5]]]},{title:"II · Twin Eyes in the Dark Cloud",durationSec:11,color:16769692,plateKey:"yacana_star_eyes",plateUpright:!0,showGuideOnSpread:!0,centerRa:211.8,centerDec:-65.2,plateSpanDeg:31.5,kineticFx:"star_ignite",camFov:46,narration:"Walking straight through the center of that dark river is Yacana—the giant Mother Llama, guardian spirit of every herd in the highlands. Her body is shaped from a velvet-dark cloud of interstellar dust, while two of the brightest stars in the southern sky—Alpha and Beta Centauri—shine out as her watchful eyes.",strokes:[[[-11,-5.4],[-5.5,-5.8]],[[-11,-5.4],[-5.5,-5.8],[0,-1],[8,5],[16,8],[18,0],[8,-5],[-4,-6.5],[-11,-5.4]],[[0,-5],[5,-2.5],[9,-5.5],[3,-7.5],[0,-5]]]},{title:"III · Uñallamacha Beneath Her Fleece",durationSec:11,color:12117759,plateKey:"yacana",darkCloudContour:!0,skyDateIso:"2026-06-15T02:30:00Z",centerRa:244,centerDec:-42,kineticFx:"dark_dust_river",camFov:74,narration:"Look gently beneath her curved belly and you can trace a smaller dark shape nestled close against her wool: Uñallamacha, her baby calf, nursing as they cross the night together. Close behind trails Atoq, the Fox—forever kept at bay by the mother’s steady stride.",strokes:[[[-11,-5.4],[-5.5,-5.8]],[[-11,-5.4],[-5.5,-5.8],[0,-1],[8,5],[16,8],[18,0],[8,-5],[-4,-6.5],[-11,-5.4]],[[0,-5],[5,-2.5],[9,-5.5],[3,-7.5],[0,-5]]]},{title:"IV · Drinking the Midnight Ocean",durationSec:11.5,color:8190175,plateKey:"yacana_drinking_sea",plateUpright:!0,plateFlipX:!0,centerRa:234,centerDec:-52.5,plateSpanDeg:46,kineticFx:"ocean_swell",camFov:56,narration:"In the ancient Huarochirí chronicle, at the quietest hour of midnight, Yacana bows her long neck down to the western horizon and drinks deeply from the sea—holding back the great tides so the ocean never floods the valleys, and gifting soft wool and spring rain to the people of the mountains.",strokes:[[[-11,-5.4],[-5.5,-5.8]],[[-11,-5.4],[-5.5,-5.8],[0,-1],[8,5],[16,8],[18,0],[8,-5],[-4,-6.5],[-11,-5.4]],[[0,-5],[5,-2.5],[9,-5.5],[3,-7.5],[0,-5]]]},{title:"V · Our Nearest Neighbor Among the Stars",durationSec:12.5,color:16765562,plateKey:"yacana",darkCloudContour:!0,isFinale:!0,kineticFx:"nebula_bloom",camFov:50,narration:"And that gleaming eye of Yacana—Alpha Centauri—holds a wonder of its own. It is not one star, but a triple star system just 4.37 light-years from Earth: the very closest neighboring suns to our Solar System, orbited by Proxima b, an Earth-sized world circling quietly in the habitable zone.",strokes:[[[-11,-5.4],[-5.5,-5.8]],[[-11,-5.4],[-5.5,-5.8],[0,-1],[8,5],[16,8],[18,0],[8,-5],[-4,-6.5],[-11,-5.4]],[[0,-5],[5,-2.5],[9,-5.5],[3,-7.5],[0,-5]]]}]},{id:"sah_sopdet_nile",episode:6,skyCultureId:"egyptian",title:"Sopdet & the Return of the Nile",subtitle:"Sah, Sirius, and the Star That Kept Egypt Alive",culture:"Ancient Egyptian · Kemet",constellation:"Sah (Orion) & Sopdet (Sirius)",operatorId:"wm_dodeca",voiceProfile:"bm_fable",voiceLang:"en-gb",voiceSpeed:.95,featuredSystemId:"sirius",featuredSystemLabel:"Sirius A & B (8.6 ly)",plateKey:"sah_sopdet",plateSpanDeg:36,plateRotDeg:14,reticleUv:[9,-7.2],reticleRa:101.29,reticleDec:-16.72,reticleObject:"sirius_ab",reticleLabel:"Sirius A & White Dwarf B",reticleSublabel:"8.6 ly · Brightest Star & Crystallized Core",skyLocation:{id:"thebes_story",name:"Thebes / Luxor, Egypt",lat:25.6872,lon:32.6396,bortle:1,tzOffset:2},skyDateIso:"2026-01-20T20:15:00Z",centerRa:92.5,centerDec:-9.5,viewFov:56,themeColor:16769154,guideConstellation:{id:"sah_sopdet_guide",color:16769154,coreColor:16774868,labelHex:"#fff4cc",chains:[[[88.79,7.41],[81.28,6.35],[83,-.3],[84.05,-1.2],[85.19,-1.94],[88.79,7.41]],[[85.19,-1.94],[86.94,-9.67]],[[83,-.3],[78.63,-8.2]],[[83,-.3],[85.19,-1.94],[101.29,-16.72]]],stars:[{name:"Betelgeuse · Sah",ra:88.79,dec:7.41,labelRa:95.2,labelDec:5.8},{name:"Orion’s Belt → Follow to Sirius",ra:84.05,dec:-1.2,labelRa:74.2,labelDec:.2},{name:"Sopdet · Sirius",ra:101.29,dec:-16.72,labelRa:108,labelDec:-17.8}]},anchorStars:[{name:"Sirius (Sopdet)",ra:101.29,dec:-16.72},{name:"Betelgeuse (Sah)",ra:88.79,dec:7.41},{name:"Alnilam",ra:84.05,dec:-1.2},{name:"Rigel",ra:78.63,dec:-8.2}],beats:[{title:"I · Seventy Days of Silence",durationSec:11.5,color:16769154,plateKey:"egypt_dry_nile_wait",plateUpright:!0,kineticFx:"nile_ripple",camFov:58,narration:"Along the sun-baked banks of ancient Egypt, every farmer and temple astronomer watched the eastern horizon for one star above all others. Each spring, Sopdet—the blazing star we call Sirius—vanished into the Sun’s glare for seventy breathless days, leaving the fields cracked and waiting.",strokes:[[[-8.5,16],[-4,14],[-8.5,8],[-10,2]],[[8.8,-7.2],[4,-8.5],[14,-16],[11.5,-18.5],[8.8,-7.2]],[[-14,-13],[-4,-15],[6,-13.5],[16,-15]]]},{title:"II · Sah Glances Back Across the Sky",durationSec:11,color:16765562,plateKey:"sah_sopdet",kineticFx:"star_ignite",camFov:54,narration:"Just ahead of her strode Sah—the tall celestial figure carved across the ceilings of Dendera and the Tomb of Senenmut, standing where Greeks later drew Orion. Sailing in his papyrus star-barque with the ankh of life in hand, Sah turned his head back over his shoulder—watching for Sopdet to follow him out of the dawn.",strokes:[[[-8.5,16],[-4,14],[-8.5,8],[-10,2]],[[8.8,-7.2],[4,-8.5],[14,-16],[11.5,-18.5],[8.8,-7.2]],[[-14,-13],[-4,-15],[6,-13.5],[16,-15]]]},{title:"III · The Pre-Dawn Flash of Sopdet",durationSec:11.5,color:12120319,plateKey:"egypt_heliacal_dawn",plateUpright:!0,kineticFx:"heliacal_dawn",camFov:52,narration:"Then, on a single July morning just moments before sunrise, a razor-bright blue-white spark pierced the amber twilight above the eastern desert. Sopdet had returned! Temple horns echoed down the river valley: Wepet Renpet—the Opening of the Year—had begun.",strokes:[[[-8.5,16],[-4,14],[-8.5,8],[-10,2]],[[8.8,-7.2],[4,-8.5],[14,-16],[11.5,-18.5],[8.8,-7.2]],[[-14,-13],[-4,-15],[6,-13.5],[16,-15]]]},{title:"IV · The Calendar That Built a Civilization",durationSec:11,color:8190175,plateKey:"egypt_nile_flood",plateUpright:!0,kineticFx:"nile_ripple",camFov:54,narration:"Within days of Sopdet’s return, the Nile swelled with rich black silt carried down from the Ethiopian highlands, turning desert into harvest. By counting the exact days between each rising of Sirius, Egyptian astronomers measured the 365-and-a-quarter-day solar year—the direct ancestor of the calendar hanging on your wall today.",strokes:[[[-8.5,16],[-4,14],[-8.5,8],[-10,2]],[[8.8,-7.2],[4,-8.5],[14,-16],[11.5,-18.5],[8.8,-7.2]],[[-14,-13],[-4,-15],[6,-13.5],[16,-15]]]},{title:"V · The Hidden Diamond Beside Sirius",durationSec:12.5,color:10281727,plateKey:"sah_sopdet",isFinale:!0,kineticFx:"nebula_bloom",camFov:44,narration:"At just 8.6 light-years away, Sirius shines twenty-five times brighter than our Sun—the single brightest star in Earth’s entire night sky. Yet locked in a fifty-year waltz beside it hides an astonishing partner: Sirius B, an Earth-sized white dwarf so dense that a single teaspoon of its crystallized star-core weighs more than an elephant.",strokes:[[[-8.5,16],[-4,14],[-8.5,8],[-10,2]],[[8.8,-7.2],[4,-8.5],[14,-16],[11.5,-18.5],[8.8,-7.2]],[[-14,-13],[-4,-15],[6,-13.5],[16,-15]]]}]},{id:"callisto_bear",episode:7,skyCultureId:"western",title:"The Bear With the Impossible Tail",subtitle:"Callisto, Zeus’s Throw & Why Ursa Major Has the Big Dipper’s Handle",culture:"Ancient Greek · Classical Star Atlases",constellation:"Ursa Major (The Big Dipper)",operatorId:"caelum",voiceProfile:"bm_george",voiceLang:"en-gb",voiceSpeed:.94,featuredSystemId:"m81",featuredSystemLabel:"Bode’s Galaxy (M81)",plateKey:"ursa_major",plateSpanDeg:41.5,plateRotDeg:-24,reticleUv:[10.5,12],reticleRa:148.89,reticleDec:69.07,reticleObject:"m81_bode",reticleLabel:"Bode’s Galaxy · M81",reticleSublabel:"11.8 Mly · Grand-Design Spiral",skyLocation:{id:"northern_sky_story",name:"Northern Sky (54°N · Circumpolar)",lat:54,lon:15,bortle:1,tzOffset:1},skyDateIso:"2026-10-08T20:00:00Z",centerRa:175.5,centerDec:55,viewFov:56,themeColor:16767130,guideConstellation:{id:"ursa_major_guide",color:9169151,coreColor:16773316,labelHex:"#ffe9b8",chains:[[[165.93,61.75],[165.46,56.38],[178.46,53.69],[183.86,57.03],[165.93,61.75]],[[183.86,57.03],[193.51,55.96],[200.98,54.93],[206.89,49.31]],[[165.46,56.38],[165.93,61.75],[156,76],[37.95,89.26]]],stars:[{name:"Dubhe · Pointer",ra:165.93,dec:61.75,labelRa:158,labelDec:63},{name:"Merak · Pointer",ra:165.46,dec:56.38,labelRa:157.5,labelDec:55.2},{name:"Phecda",ra:178.46,dec:53.69,labelRa:178,labelDec:51},{name:"Megrez",ra:183.86,dec:57.03,labelRa:184.5,labelDec:59.5},{name:"Alioth · Tail",ra:193.51,dec:55.96,labelRa:194,labelDec:58.6},{name:"Mizar & Alcor",ra:200.98,dec:54.93,labelRa:202.5,labelDec:57.6},{name:"Alkaid · Tail Tip",ra:206.89,dec:49.31,labelRa:211.5,labelDec:48.2}]},anchorStars:[{name:"Dubhe",ra:165.93,dec:61.75},{name:"Merak",ra:165.46,dec:56.38},{name:"Phecda",ra:178.46,dec:53.69},{name:"Megrez",ra:183.86,dec:57.03},{name:"Alioth",ra:193.51,dec:55.96},{name:"Mizar",ra:200.98,dec:54.93},{name:"Alkaid",ra:206.89,dec:49.31}],beats:[{title:"I · Wait—Why Does a Bear Have a Tail?",durationSec:28,color:16767130,plateKey:"ursa_major",plateFlipX:!0,plateRotDeg:-24,kineticFx:"star_ignite",camFov:58,narration:"Look high in the northern sky at the Great Bear, and almost every stargazer asks the exact same question: wait—why does a bear have a giant, sweeping tail? Real bears have barely a stub, yet for four centuries every grand star atlas—from Johann Bayer and Johannes Hevelius to modern planetariums—has painted Ursa Major with an impossibly long tail tracing the three bright stars of the Big Dipper’s handle.",strokes:[[[-9.8,4.7],[-10,-.6],[-2.9,-3.3],[0,0],[-9.8,4.7]],[[0,0],[5.3,-1.1],[9.3,-2.1],[12.6,-7.7]],[[-9.8,4.7],[-15.2,3.8],[-17.4,.8]]]},{title:"II · Callisto & The Jealous Queen",durationSec:23.5,color:16770228,plateKey:"callisto_curse",plateUpright:!0,kineticFx:"celestial_swirl",camFov:52,narration:"The ancient Greeks noticed the absurdity too, and turned it into one of the most memorable myths in the sky. Callisto was a swift hunter of the Arcadian forests who caught the eye of Zeus. When Hera discovered them, she cursed Callisto into a shaggy bear—silencing her voice, yet leaving her human mind awake behind dark, startled eyes.",strokes:[[[-9.8,4.7],[-10,-.6],[-2.9,-3.3],[0,0],[-9.8,4.7]],[[0,0],[5.3,-1.1],[9.3,-2.1],[12.6,-7.7]],[[-10,-.6],[-11.4,-7.4],[-13.2,-10.8]]]},{title:"III · The Throw That Stretched the Tail",durationSec:27,color:16762998,plateKey:"callisto_throw",plateUpright:!0,kineticFx:"star_ignite",camFov:54,narration:"Years later, Callisto’s own son Arcas wandered into the woods with his spear raised, not recognizing his mother in the bear before him. To save them both, Zeus swept down, seized the Great Bear by her stubby little tail, and swung her high into the heavens. She was so heavy, and the fling so mighty, that her tail stretched out across thirty degrees of starlight—Alioth, Mizar, and Alkaid locked forever behind her.",strokes:[[[-9.8,4.7],[-10,-.6],[-2.9,-3.3],[0,0],[-9.8,4.7]],[[0,0],[5.3,-1.1],[9.3,-2.1],[12.6,-7.7]],[[5.3,-1.1],[9.3,-2.1],[12.6,-7.7]]]},{title:"IV · Never Allowed to Drink the Sea",durationSec:26,color:9169151,plateKey:"callisto_ocean_wheel",plateUpright:!0,kineticFx:"celestial_swirl",camFov:56,narration:"Still furious, Hera asked Oceanus and Tethys never to let the Great Bear rest beneath the western waves. And that is why, from northern skies, Ursa Major is circumpolar: wheeling endlessly around Polaris through every hour of the night—climbing nose-down in winter, striding upright in spring—while her two Pointer Stars, Dubhe and Merak, forever aim travelers straight toward True North.",strokes:[[[-10,-.6],[-9.8,4.7],[-10.8,13.5],[-11.5,22]],[[-9.8,4.7],[-10,-.6],[-2.9,-3.3],[0,0],[-9.8,4.7]],[[0,0],[5.3,-1.1],[9.3,-2.1],[12.6,-7.7]]]},{title:"V · Two Spiral Galaxies Above Her Brow",durationSec:26.5,color:10281727,plateKey:"ursa_major",plateFlipX:!0,plateRotDeg:-24,isFinale:!0,kineticFx:"nebula_bloom",camFov:44,narration:"Look just beyond the Great Bear’s pointed ear and you’ll find a cosmic jewel the ancients could never have imagined: Bode’s Galaxy, M81, and the starburst Cigar Galaxy, M82, locked in a slow gravitational dance nearly twelve million light-years away. Follow the impossible tail, trace the Pointer Stars, and jump right into M81’s grand spiral arms.",strokes:[[[-9.8,4.7],[-10,-.6],[-2.9,-3.3],[0,0],[-9.8,4.7]],[[0,0],[5.3,-1.1],[9.3,-2.1],[12.6,-7.7]],[[-15.2,3.8],[-12.5,9.2],[-9.8,4.7]]]}]}];for(const e of Oe)Array.isArray(e.beats)&&e.beats.forEach((r,a)=>{r.audioUrl||(r.audioUrl=`./audio/stories/${e.id}_b${a+1}.mp3`)});function ya(e){return Oe.find(r=>r.id===e)||null}export{sa as A,_e as C,Le as H,da as S,Fe as a,ha as b,ma as c,Oe as d,ya as e,We as f,pa as g,Ye as h,fa as i,va as j,ga as r,qe as s};
