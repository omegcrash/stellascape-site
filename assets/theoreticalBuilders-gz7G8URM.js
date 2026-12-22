import{G as V,c as I,h as k,M as P,T as W,g as A,B as F,q as J,m as L,L as _,V as X,aa as ee,d as C,e as R,i as O,ax as ae,O as te,j,ah as oe,C as E,l as q,I as Z,p as ne,R as pe,F as ie,o as re,f as se,ap as ce,af as le,ac as ve,ag as fe,am as he,al as we,aj as ge}from"./three.core-850zSwc6.js";function N(o,l=12,w=.85){const i=document.createElement("canvas");i.width=i.height=128;const r=i.getContext("2d"),s=r.createRadialGradient(64,64,0,64,64,64),d=new E(o),t=Math.round(d.r*255),a=Math.round(d.g*255),v=Math.round(d.b*255);s.addColorStop(0,`rgba(255,255,255,${w})`),s.addColorStop(.22,`rgba(${t},${a},${v},${w*.85})`),s.addColorStop(.55,`rgba(${t},${a},${v},${w*.28})`),s.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=s,r.fillRect(0,0,128,128);const h=new fe(i),y=new he({map:h,transparent:!0,blending:C,depthWrite:!1}),x=new we(y);return x.scale.set(l,l,1),x}function K(o=2.6,l=16773826,w=16749092){const i=new I({uniforms:{uTime:{value:0},uCore:{value:new E(l)},uEdge:{value:new E(w)}},vertexShader:`
      varying vec3 vN; varying vec3 vP; varying vec3 vV;
      void main() {
        vP = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime; uniform vec3 uCore; uniform vec3 uEdge;
      varying vec3 vN; varying vec3 vP; varying vec3 vV;
      float hash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      float noise(vec3 p) {
        vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
          f.z
        );
      }
      void main() {
        float n = noise(vP * 7.0 + uTime * 0.35) * 0.65 + noise(vP * 15.0 - uTime * 0.6) * 0.35;
        float ndv = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
        vec3 col = mix(uEdge, uCore, clamp(pow(ndv, 0.55) * (0.75 + 0.45 * n), 0.0, 1.0));
        col *= 1.15 + 0.35 * n;
        gl_FragColor = vec4(col, 1.0);
      }`});return{mesh:new P(new R(o,48,36),i),mat:i}}function xe(){const o=new V,l=K(2.45,16774866,16751404),w=N(16760405,11.5,.88);o.add(l.mesh,w);const i=new R(7.35,64,48),r=new I({uniforms:{uTime:{value:0},uEmWave:{value:0}},vertexShader:`
      varying vec3 vPos; varying vec3 vN; varying vec3 vV;
      void main() {
        vPos = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime; uniform float uEmWave;
      varying vec3 vPos; varying vec3 vN; varying vec3 vV;
      void main() {
        // Open polar intake apertures + equatorial viewing band slits so the trapped star shines through!
        float lat = abs(vPos.y);
        if (lat > 0.89) discard;
        float az = atan(vPos.z, vPos.x);
        // Sculpted megastructure triangular/hexagonal collector grid
        float g1 = abs(fract(az / 0.2618 + vPos.y * 4.0) - 0.5);
        float g2 = abs(fract(az / 0.2618 - vPos.y * 4.0) - 0.5);
        float g3 = abs(fract(vPos.y * 9.0) - 0.5);
        float seam = smoothstep(0.065, 0.012, min(min(g1, g2), g3));
        // Viewing bay cutouts on select bands to reveal the blazing interior star
        float bay = step(0.32, g3) * step(0.28, abs(fract(az / 0.5236) - 0.5)) * step(0.18, lat) * step(lat, 0.34);
        if (bay > 0.5) discard;

        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float fresnel = pow(1.0 - ndv, 2.2);
        float pulse = 0.72 + 0.28 * sin(uTime * 1.8 + az * 6.0 + vPos.y * 8.0);
        // JWST Infrared (-1) thermal waste-heat glow (~300 K -> 10.4 um)
        float irBoost = clamp(-uEmWave, 0.0, 1.5);

        vec3 armor = mix(vec3(0.08, 0.09, 0.14), vec3(0.24, 0.20, 0.14), fresnel);
        vec3 goldSeam = vec3(1.0, 0.76, 0.28) * (0.95 + 0.55 * pulse);
        vec3 polarRim = vec3(0.32, 0.88, 1.0) * smoothstep(0.82, 0.89, lat) * 1.6;
        vec3 col = armor + goldSeam * seam * 1.25 + polarRim;
        // Inner face warm starlight reflection
        if (!gl_FrontFacing) {
          col = mix(vec3(0.95, 0.62, 0.18), vec3(1.0, 0.90, 0.58), seam) * 0.92;
        }
        // Waste-heat 300 K infrared emission when viewing in JWST IR
        vec3 irThermal = mix(vec3(0.88, 0.18, 0.04), vec3(1.0, 0.68, 0.18), 0.45 + 0.55 * seam);
        col = mix(col, irThermal * 1.45, clamp(irBoost * 0.82, 0.0, 0.92));
        gl_FragColor = vec4(col, 0.96);
      }`,side:k,transparent:!0}),s=new P(i,r);o.add(s);const d=new ae(new oe(7.48,2)),t=new _({color:15122024,transparent:!0,opacity:.42}),a=new L(d,t);o.add(a);const v=[];[{r:9.6,tiltX:.12,tiltZ:.08,speed:.22,col:16764772},{r:10.9,tiltX:1.05,tiltZ:-.35,speed:-.17,col:6478079},{r:12.1,tiltX:-.92,tiltZ:.55,speed:.14,col:15771202}].forEach(c=>{const e=new V;e.rotation.set(c.tiltX,0,c.tiltZ);const n=new P(new W(c.r,.06,12,128),new A({color:c.col,transparent:!0,opacity:.58}));n.rotation.x=Math.PI/2,e.add(n);const f=new re(.68,.16,.36),z=new j({color:c.col,metalness:.86,roughness:.22,emissive:c.col,emissiveIntensity:.32}),M=new Z(f,z,24),u=new ne;for(let b=0;b<24;b++){const T=b/24*Math.PI*2;u.position.set(Math.cos(T)*c.r,0,Math.sin(T)*c.r),u.rotation.set(0,-T,0),u.updateMatrix(),M.setMatrixAt(b,u.matrix)}M.instanceMatrix.needsUpdate=!0,e.add(M),e.userData.speed=c.speed,v.push(e),o.add(e)});const y=new O(.18,.42,18,24,1,!0),x=new A({color:7137535,transparent:!0,opacity:.28,blending:C,depthWrite:!1,side:k}),m=new P(y,x);return o.add(m),{group:o,update(c,e,n=0){l.mat.uniforms.uTime.value=e,r.uniforms.uTime.value=e,r.uniforms.uEmWave.value=n,s.rotation.y+=c*.07,a.rotation.y+=c*.07,v.forEach(f=>{f.rotation.y+=c*f.userData.speed}),x.opacity=.22+.12*Math.sin(e*2.4)}}}function ye(){const o=new V,l=new I({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        vW = normalize(position);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vN; varying vec3 vV; varying vec3 vW;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
      }
      void main() {
        vec3 N = normalize(vN);
        vec3 V = normalize(vV);
        float ndv = clamp(abs(dot(N, V)), 0.0, 1.0);
        // Strong radial gravitational lensing warp near the throat boundary (Einstein ring)
        float lens = pow(1.0 - ndv, 2.4);
        vec3 refr = refract(-V, N, 0.62);
        vec2 skyUv = vec2(atan(refr.z, refr.x) * 1.6 + uTime * 0.14 + lens * 3.8, asin(clamp(refr.y, -1.0, 1.0)) * 2.2);
        float neb1 = noise(skyUv * 2.4);
        float neb2 = noise(skyUv * 5.2 - uTime * 0.18);
        vec3 farSky = mix(vec3(0.02, 0.06, 0.18), vec3(0.14, 0.48, 0.88), neb1);
        farSky += vec3(0.95, 0.64, 0.24) * pow(neb2, 2.8) * 1.15;
        // Pinpoint stars inside the far universe seen through the wormhole!
        float starCell = hash(floor(skyUv * 28.0));
        float starPt = smoothstep(0.975, 0.999, starCell);
        farSky += vec3(0.95, 0.97, 1.0) * starPt * 1.6;
        // Razor-bright double Einstein photon ring + exotic Casimir shimmer
        float einstein = pow(1.0 - ndv, 5.2);
        float secondaryRing = exp(-pow((ndv - 0.24) / 0.045, 2.0));
        vec3 ringCol = mix(vec3(0.35, 0.88, 1.0), vec3(1.0, 0.80, 0.36), 0.5 + 0.5 * sin(uTime * 1.4 + atan(vW.z, vW.x) * 3.0));
        vec3 col = farSky * (0.85 + 0.45 * ndv) + ringCol * (einstein * 2.2 + secondaryRing * 0.95);
        gl_FragColor = vec4(col, 1.0);
      }`}),w=new P(new R(4.3,64,48),l);o.add(w);const i=t=>{const a=[];for(let c=0;c<22;c++){const e=4.35+c/22*7.8,n=4.35+(c+1)/22*7.8,f=t*Math.acosh(e/4.35)*2.4,z=t*Math.acosh(n/4.35)*2.4;for(let M=0;M<48;M++){const u=M/48*Math.PI*2,b=(M+1)/48*Math.PI*2;M%3===0&&a.push(Math.cos(u)*e,f,Math.sin(u)*e,Math.cos(u)*n,z,Math.sin(u)*n),c%3===0&&a.push(Math.cos(u)*e,f,Math.sin(u)*e,Math.cos(b)*e,f,Math.sin(b)*e)}}const x=new F;x.setAttribute("position",new J(a,3));const m=new _({color:t>0?15907145:8087807,transparent:!0,opacity:.36,blending:C,depthWrite:!1});return new L(x,m)},r=i(1),s=i(-1);o.add(r,s);const d=[];for(let t=0;t<3;t++){const a=new P(new W(4.85+t*.42,.045,12,96),new A({color:t===1?16762456:5430527,transparent:!0,opacity:.65-t*.14,blending:C,depthWrite:!1}));a.rotation.set(Math.PI/2+(t-1)*.38,t*.6,0),d.push(a),o.add(a)}return o.add(N(6600959,14,.52)),{group:o,update(t,a){l.uniforms.uTime.value=a,r.rotation.y+=t*.09,s.rotation.y-=t*.09,d.forEach((v,h)=>{v.rotation.z+=t*(h%2===0?.35:-.28),v.rotation.x+=t*.08*(h-1)})}}}function Me(){const o=new V,l=new I({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vP = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        float ndv = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
        float ripple = 0.5 + 0.5 * sin(vP.x * 14.0 + vP.y * 14.0 - uTime * 4.5);
        vec3 col = mix(vec3(0.45, 0.88, 1.0), vec3(1.0, 0.96, 0.82), pow(ndv, 0.45));
        col += vec3(1.0, 0.78, 0.34) * pow(1.0 - ndv, 2.2) * (1.2 + 0.5 * ripple);
        gl_FragColor = vec4(col * 1.35, 1.0);
      }`}),w=new P(new R(2.8,48,36),l);o.add(w,N(16773316,15,.95));const i=new I({uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime; varying vec2 vUv;
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r < 0.24 || r > 1.0) discard;
        float a = atan(p.y, p.x);
        float sp = 0.5 + 0.5 * sin(a * 5.0 - r * 18.0 + uTime * 4.2);
        float sp2 = 0.5 + 0.5 * sin(a * 8.0 - r * 26.0 + uTime * 6.0);
        float fade = smoothstep(0.24, 0.34, r) * smoothstep(1.0, 0.45, r);
        vec3 col = mix(vec3(0.42, 0.86, 1.0), vec3(1.0, 0.92, 0.62), 0.4 + 0.6 * sp);
        col += vec3(1.0, 0.98, 0.92) * pow(sp2, 3.0) * 0.65;
        gl_FragColor = vec4(col, fade * (0.35 + 0.55 * sp));
      }`,transparent:!0,blending:C,depthWrite:!1,side:k}),r=new P(new se(22,22),i);r.rotation.x=-Math.PI/2+.22,o.add(r);const s=1600,d=new Float32Array(s*3),t=new Float32Array(s*3),a=new Float32Array(s),v=new Float32Array(s*3);for(let m=0;m<s;m++){const c=Math.random()*2-1,e=Math.random()*Math.PI*2,n=Math.sqrt(1-c*c),f=m<420,z=f?n*Math.cos(e)*.22:n*Math.cos(e),M=f?(m%2===0?1:-1)*(.85+Math.random()*.25):c*.42,u=f?n*Math.sin(e)*.22:n*Math.sin(e),b=Math.hypot(z,M,u)||1;t[m*3]=z/b,t[m*3+1]=M/b,t[m*3+2]=u/b,a[m]=Math.random();const T=f?new E(8055039):new E(m%3===0?16774352:16762472);v[m*3]=T.r,v[m*3+1]=T.g,v[m*3+2]=T.b}const h=new F;h.setAttribute("position",new q(d,3)),h.setAttribute("color",new q(v,3));const y=new le({size:.22,vertexColors:!0,transparent:!0,opacity:.85,blending:C,depthWrite:!1}),x=new ve(h,y);return o.add(x),{group:o,update(m,c){l.uniforms.uTime.value=c,i.uniforms.uTime.value=c;const e=h.attributes.position.array;for(let n=0;n<s;n++){a[n]=(a[n]+m*.34)%1;const f=2.9+a[n]*11.5;e[n*3]=t[n*3]*f,e[n*3+1]=t[n*3+1]*f,e[n*3+2]=t[n*3+2]*f}h.attributes.position.needsUpdate=!0}}}function be(){const o=new V,l=K(1.25,16777215,4909311),w=N(5434623,7.2,.95),i=new V;i.add(l.mesh,w);const r=new ce(.95,11.5,24,1,!0),s=new A({color:6484223,transparent:!0,opacity:.42,blending:C,depthWrite:!1,side:k}),d=new P(r,s);d.position.y=5.8,d.rotation.x=Math.PI;const t=new P(r,s);t.position.y=-5.8,i.add(d,t),i.rotation.z=.42,o.add(i);const a=new P(new R(3.4,36,28),new A({color:12605695,transparent:!0,opacity:.16,blending:C,depthWrite:!1}));o.add(a);const v=new I({uniforms:{uTime:{value:0}},vertexShader:`
      uniform float uTime;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vP = normalize(position);
        float boil = 0.28 * sin(vP.x * 5.0 + uTime * 0.9) * cos(vP.y * 5.0 - uTime * 0.7) * sin(vP.z * 5.0 + uTime * 0.6);
        vec3 p = position * (1.0 + boil * 0.08);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float limb = pow(1.0 - ndv, 1.65);
        float cell = 0.5 + 0.5 * sin(vP.x * 11.0 + uTime) * cos(vP.y * 10.0 - uTime * 0.8) * sin(vP.z * 11.0 + uTime * 0.6);
        vec3 col = mix(vec3(0.72, 0.12, 0.04), vec3(1.0, 0.48, 0.12), cell * 0.75 + limb * 0.55);
        col += vec3(1.0, 0.75, 0.30) * pow(limb, 2.4) * 0.85;
        // Center stays semi-transparent so the cyan neutron-star core & beams glow right through!
        float alpha = clamp(0.18 + limb * 0.72 + cell * 0.10, 0.14, 0.88);
        gl_FragColor = vec4(col, alpha);
      }`,transparent:!0,depthWrite:!1,side:ie}),h=new P(new R(8.2,64,48),v);return o.add(h),{group:o,update(y,x){l.mat.uniforms.uTime.value=x,v.uniforms.uTime.value=x,i.rotation.y+=y*3.8,a.scale.setScalar(1+.06*Math.sin(x*2.8)),h.rotation.y+=y*.05}}}function Pe(){const o=new V,l=new se(32,32,80,80);l.rotateX(-Math.PI/2);const w=new I({uniforms:{uTime:{value:0}},vertexShader:`
      uniform float uTime;
      varying float vWarp; varying vec2 vUv;
      void main() {
        vUv = uv;
        vec3 p = position;
        float r = length(p.xz);
        // Alcubierre bubble wall derivative df/dx: contracts space ahead (+X -> blue trough), expands behind (-X -> red crest)!
        float R = 5.4;
        float wall = exp(-pow((r - R) / 1.85, 2.0));
        float warpDip = -(p.x / max(r, 0.5)) * wall * 4.4;
        float ripple = sin(r * 1.4 - uTime * 3.2) * 0.15 * exp(-r * 0.08);
        p.y += warpDip + ripple;
        vWarp = warpDip / 4.4;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`
      uniform float uTime;
      varying float vWarp; varying vec2 vUv;
      void main() {
        vec2 g = abs(fract(vUv * 26.0 - vec2(uTime * 0.28, 0.0)) - 0.5);
        float line = smoothstep(0.065, 0.015, min(g.x, g.y));
        float fade = smoothstep(0.50, 0.22, length(vUv - 0.5));
        vec3 foreCol = vec3(0.24, 0.78, 1.0);  // Blueshift contraction ahead
        vec3 aftCol  = vec3(1.0, 0.36, 0.22);  // Redshift expansion behind
        vec3 baseCol = vec3(0.45, 0.42, 0.85);
        vec3 col = vWarp < 0.0 ? mix(baseCol, foreCol, clamp(-vWarp * 1.4, 0.0, 1.0))
                               : mix(baseCol, aftCol,  clamp( vWarp * 1.4, 0.0, 1.0));
        float alpha = (0.14 + line * 0.78) * fade;
        if (alpha < 0.02) discard;
        gl_FragColor = vec4(col * (0.95 + abs(vWarp) * 0.8), alpha);
      }`,transparent:!0,depthWrite:!1,side:k}),i=new P(l,w);i.position.y=-.2,o.add(i);const r=new j({color:8542463,metalness:.78,roughness:.18,emissive:6070015,emissiveIntensity:.85}),s=new P(new W(4.4,.36,24,96),r);s.rotation.y=Math.PI/2;const d=new P(new W(4.4,.58,16,96),new A({color:5694719,transparent:!0,opacity:.24,blending:C,depthWrite:!1}));d.rotation.y=Math.PI/2,o.add(s,d);const t=new V,a=new P(new ce(.68,3.8,16),new j({color:14674168,metalness:.92,roughness:.16,emissive:2504792,emissiveIntensity:.35}));a.rotation.z=-Math.PI/2;const v=N(7137535,2.2,.9);v.position.set(1.1,.22,0),t.add(a,v),o.add(t);const h=260,y=new Float32Array(h*6),x=[];for(let e=0;e<h;e++){const n=Math.random()*Math.PI*2,f=6.2+Math.random()*10.5,z=(Math.random()-.5)*30;x.push({x:z,y:Math.cos(n)*f*.55,z:Math.sin(n)*f,len:1.2+Math.random()*2.4})}const m=new F;m.setAttribute("position",new q(y,3));const c=new L(m,new _({color:9234687,transparent:!0,opacity:.58,blending:C,depthWrite:!1}));return o.add(c),{group:o,update(e,n){w.uniforms.uTime.value=n,s.rotation.x+=e*.75,d.rotation.x-=e*.45,t.position.y=Math.sin(n*1.4)*.12;const f=m.attributes.position.array;for(let z=0;z<h;z++){const M=x[z];M.x-=e*14,M.x<-16&&(M.x=16),f[z*6]=M.x,f[z*6+1]=M.y,f[z*6+2]=M.z,f[z*6+3]=M.x+M.len,f[z*6+4]=M.y,f[z*6+5]=M.z}m.attributes.position.needsUpdate=!0}}}function ze(){const o=new V,l=new P(new R(1.75,48,36),new A({color:131848}));o.add(l);const w=new I({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vP = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      vec3 spectrum(float t) {
        return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
      }
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float rim = pow(1.0 - ndv, 2.6);
        float wave = 0.5 + 0.5 * sin(vP.x * 18.0 + uTime * 3.5) * cos(vP.y * 18.0 - uTime * 3.0) * sin(vP.z * 18.0 + uTime * 2.5);
        vec3 prism = spectrum(ndv * 0.9 + wave * 0.35 + uTime * 0.12);
        vec3 col = mix(prism, vec3(1.0, 0.96, 0.86), pow(rim, 2.0));
        gl_FragColor = vec4(col * 1.45, clamp(rim * 0.85 + wave * 0.25, 0.06, 0.92));
      }`,transparent:!0,blending:C,depthWrite:!1,side:k}),i=new P(new R(2.45,48,36),w),r=new P(new R(4.2,48,36),w);o.add(i,r);const s=new V,d=[16769126,5433599,16736936,10252031],t=[[0,1,1.618],[0,-1,1.618],[0,1,-1.618],[0,-1,-1.618],[1,1.618,0],[-1,1.618,0],[1,-1.618,0],[-1,-1.618,0],[1.618,0,1],[-1.618,0,1],[1.618,0,-1],[-1.618,0,-1]],a=new X(0,1,0);return t.forEach((v,h)=>{const y=new X(v[0],v[1],v[2]).normalize(),x=new P(new O(.055,.22,11,10,1,!0),new A({color:d[h%d.length],transparent:!0,opacity:.52,blending:C,depthWrite:!1,side:k}));x.quaternion.setFromUnitVectors(a,y),x.position.copy(y).multiplyScalar(7.2),s.add(x)}),o.add(s,N(16765562,9.5,.72)),{group:o,update(v,h){w.uniforms.uTime.value=h,i.rotation.y+=v*.55,r.rotation.y-=v*.32,s.rotation.y+=v*.14,s.rotation.x+=v*.06}}}function Te(){const o=new V,l=new I({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vP = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        float ndv = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.2);
        // Sharp crystalline strange-matter lattice + glowing crust fracture veins
        float f1 = abs(sin(vP.x * 16.0 + vP.y * 12.0) + cos(vP.z * 16.0 - vP.x * 10.0));
        float vein = smoothstep(0.14, 0.02, f1);
        float pulse = 0.65 + 0.35 * sin(uTime * 5.2 + vP.y * 10.0);
        vec3 base = mix(vec3(0.16, 0.24, 0.78), vec3(0.72, 0.16, 0.84), 0.5 + 0.5 * sin(vP.x * 6.0 + vP.z * 6.0));
        vec3 irid = mix(vec3(0.28, 0.92, 1.0), vec3(1.0, 0.76, 0.32), fres);
        vec3 col = mix(base, irid, 0.45 + 0.5 * fres) + vec3(1.0, 0.92, 0.58) * vein * pulse * 1.45;
        gl_FragColor = vec4(col * 1.15, 1.0);
      }`}),w=new P(new oe(3.85,4),l);o.add(w,N(11032831,12.5,.78));const i=new V;for(let r=0;r<8;r++){const s=r/8*Math.PI*2,d=[];for(let a=0;a<=40;a++){const v=a/40*Math.PI,h=4+5.8*Math.sin(v)*Math.sin(v);d.push(new X(h*Math.sin(v)*Math.cos(s),h*Math.cos(v),h*Math.sin(v)*Math.sin(s)))}const t=new ee(new F().setFromPoints(d),new _({color:r%2===0?5696767:16737996,transparent:!0,opacity:.48,blending:C,depthWrite:!1}));i.add(t)}return i.rotation.z=.35,o.add(i),{group:o,update(r,s){l.uniforms.uTime.value=s,w.rotation.y+=r*1.85,i.rotation.y+=r*1.85}}}function Se(){const o=new V,l=(d,t,a,v)=>{const h=new I({uniforms:{uTime:{value:0},uCol:{value:new E(a)},uPhase:{value:t},uOp:{value:v}},vertexShader:`
        uniform float uTime; uniform float uPhase;
        varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main() {
          vP = normalize(position);
          float w = 1.0 + 0.045 * sin(vP.y * 6.0 + uTime * 2.1 + uPhase) * cos(vP.x * 6.0 - uTime * 1.6);
          vec4 mv = modelViewMatrix * vec4(position * w, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uTime; uniform vec3 uCol; uniform float uPhase; uniform float uOp;
        varying vec3 vN; varying vec3 vV; varying vec3 vP;
        void main() {
          float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
          float fres = pow(1.0 - ndv, 2.1);
          float fringe = 0.5 + 0.5 * sin(ndv * 22.0 - uTime * 2.6 + uPhase);
          vec3 col = mix(uCol, vec3(0.95, 0.98, 1.0), pow(fres, 2.2) * 0.85);
          col += vec3(0.55, 0.92, 1.0) * fringe * 0.35;
          float alpha = clamp((0.12 + fres * 0.78) * uOp * (0.75 + 0.25 * fringe), 0.04, 0.88);
          gl_FragColor = vec4(col * 1.25, alpha);
        }`,transparent:!0,blending:C,depthWrite:!1,side:k});return{mesh:new P(new R(d,56,42),h),mat:h}},w=l(2.3,0,6484735,.92),i=l(4,2.1,9072383,.65),r=l(5.7,4.2,4905156,.45);o.add(w.mesh,i.mesh,r.mesh,N(6744319,13,.58));const s=new P(new W(6.8,.055,16,128),new A({color:11987199,transparent:!0,opacity:.42,blending:C,depthWrite:!1}));return o.add(s),{group:o,update(d,t){w.mat.uniforms.uTime.value=t,i.mat.uniforms.uTime.value=t,r.mat.uniforms.uTime.value=t,w.mesh.rotation.y+=d*.35,i.mesh.rotation.y-=d*.22,r.mesh.rotation.y+=d*.14,s.rotation.x=.25*Math.sin(t*.35),s.rotation.y+=d*.12}}}function Ve(){const o=document.createElement("canvas");o.width=1024,o.height=128;const l=o.getContext("2d"),w=l.createLinearGradient(0,0,0,128);w.addColorStop(0,"#102850"),w.addColorStop(.5,"#19549c"),w.addColorStop(1,"#102850"),l.fillStyle=w,l.fillRect(0,0,1024,128);for(let r=0;r<65;r++){const s=r*157.3%1024,d=20+r*41.7%88,t=14+r%5*11,a=8+r%4*6;l.fillStyle=r%3===0?"rgba(62, 148, 86, 0.85)":r%3===1?"rgba(134, 152, 76, 0.78)":"rgba(178, 142, 88, 0.72)",l.beginPath(),l.ellipse(s,d,t,a,r%7*.25,0,Math.PI*2),l.fill()}l.fillStyle="rgba(245, 250, 255, 0.32)";for(let r=0;r<90;r++){const s=r*113.1%1024,d=14+r*29.3%100;l.fillRect(s,d,22+r%5*14,3+r%3*2)}l.fillStyle="#c8a85e",l.fillRect(0,0,1024,6),l.fillRect(0,122,1024,6);const i=new fe(o);return i.wrapS=ge,i.repeat.set(3,1),i}function Ce(){const o=new V,l=K(1.85,16775388,16754744);o.add(l.mesh,N(16765562,9,.92));const w=Ve(),i=new I({uniforms:{uMap:{value:w},uShadowPhase:{value:0}},vertexShader:`
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        vUv = uv;
        vPos = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,fragmentShader:`
      uniform sampler2D uMap; uniform float uShadowPhase;
      varying vec2 vUv; varying vec3 vPos;
      void main() {
        vec3 tex = texture2D(uMap, vec2(vUv.x * 3.0, vUv.y)).rgb;
        float az = atan(vPos.z, vPos.x);
        // 20 Shadow Squares cast real alternating day/night twilight bands across the Ringworld!
        float dayWave = smoothstep(-0.18, 0.22, sin(az * 10.0 - uShadowPhase));
        vec3 nightCol = tex * vec3(0.08, 0.12, 0.24) + vec3(0.18, 0.14, 0.06) * smoothstep(0.45, 0.72, tex.g) * (1.0 - dayWave);
        vec3 dayCol = tex * 1.28;
        vec3 col = mix(nightCol, dayCol, dayWave);
        // Subtle blue atmospheric edge haze
        float rim = pow(abs(vUv.y - 0.5) * 2.0, 4.0);
        col = mix(col, vec3(0.55, 0.78, 1.0), rim * 0.35);
        gl_FragColor = vec4(col, 1.0);
      }`,side:pe}),r=new V,s=new P(new O(13.2,13.2,2.35,128,1,!0),i),d=new j({color:2896450,metalness:.88,roughness:.28,emissive:3154960,emissiveIntensity:.25,side:ie}),t=new P(new O(13.26,13.26,2.35,128,1,!0),d),a=new j({color:15122024,metalness:.9,roughness:.2,emissive:9200672,emissiveIntensity:.3}),v=new P(new W(13.23,.09,10,128),a);v.rotation.x=Math.PI/2,v.position.y=1.18;const h=new P(new W(13.23,.09,10,128),a);h.rotation.x=Math.PI/2,h.position.y=-1.18,r.add(s,t,v,h),o.add(r);const y=new V,x=new P(new W(5.6,.03,8,96),new A({color:14859362,transparent:!0,opacity:.55}));x.rotation.x=Math.PI/2,y.add(x);const m=new j({color:1449004,metalness:.85,roughness:.22,emissive:3811858,emissiveIntensity:.35});for(let c=0;c<10;c++){const e=c/10*Math.PI*2,n=new P(new re(1.55,1.35,.08),m);n.position.set(Math.cos(e)*5.6,0,Math.sin(e)*5.6),n.lookAt(0,0,0),y.add(n)}return o.add(y),o.rotation.x=.26,{group:o,update(c,e){l.mat.uniforms.uTime.value=e,r.rotation.y+=c*.14,y.rotation.y+=c*.26,i.uniforms.uShadowPhase.value=(y.rotation.y-r.rotation.y)*10}}}function Ie(){const o=new V,l=[],w=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]],i=[[1,1],[1,-1],[-1,1],[-1,-1]];w.forEach(([u,b])=>{i.forEach(([T,p])=>{const S=[0,0,0,0];S[u]=T*Math.SQRT1_2,S[b]=p*Math.SQRT1_2,l.push(S)})});const r=[];for(let u=0;u<4;u++)for(const b of[1,-1]){const T=[0,0,0,0];T[u]=b*1.18,r.push(T)}for(let u=0;u<16;u++)r.push([u&1?-.59:.59,u&2?-.59:.59,u&4?-.59:.59,u&8?-.59:.59]);const s=(u,b)=>{const T=[];for(let p=0;p<u.length;p++)for(let S=p+1;S<u.length;S++)Math.hypot(u[p][0]-u[S][0],u[p][1]-u[S][1],u[p][2]-u[S][2],u[p][3]-u[S][3])<b&&T.push([p,S]);return T},d=s(l,1.06),t=s(r,1.24),a=new Float32Array(d.length*6),v=new F;v.setAttribute("position",new q(a,3));const h=new L(v,new _({color:16765522,transparent:!0,opacity:.78})),y=new Float32Array(t.length*6),x=new F;x.setAttribute("position",new q(y,3));const m=new L(x,new _({color:3993272,transparent:!0,opacity:.58})),c=new te(.32,0),e=new Z(c,new j({color:16767076,metalness:.85,roughness:.16,emissive:14190616,emissiveIntensity:.55}),l.length),n=new Z(c,new j({color:4781260,metalness:.82,roughness:.18,emissive:1616008,emissiveIntensity:.55}),r.length);o.add(h,m,e,n,N(16765544,8.5,.55));const f=new ne,z=(u,b,T,p)=>{const S=Math.cos(b),g=Math.sin(b),G=Math.cos(T),U=Math.sin(T),D=u[0]*S-u[3]*g,B=u[0]*g+u[3]*S,Q=u[1]*G-u[2]*U,Y=u[1]*U+u[2]*G,H=Math.max(.55,2.35-B),$=p*2.1/H;return[D*$,Q*$,Y*$,.72+.38*(1/H)]},M=u=>{const b=u*.42,T=u*.27,p=l.map(g=>z(g,b,T,5.2)),S=r.map(g=>z(g,-b*.65,T*.85,6.1));for(let g=0;g<p.length;g++)f.position.set(p[g][0],p[g][1],p[g][2]),f.scale.setScalar(p[g][3]),f.rotation.set(u,u*.7,0),f.updateMatrix(),e.setMatrixAt(g,f.matrix);e.instanceMatrix.needsUpdate=!0;for(let g=0;g<d.length;g++){const G=p[d[g][0]],U=p[d[g][1]];a[g*6]=G[0],a[g*6+1]=G[1],a[g*6+2]=G[2],a[g*6+3]=U[0],a[g*6+4]=U[1],a[g*6+5]=U[2]}v.attributes.position.needsUpdate=!0;for(let g=0;g<S.length;g++)f.position.set(S[g][0],S[g][1],S[g][2]),f.scale.setScalar(S[g][3]*.92),f.rotation.set(-u*.8,u*.5,0),f.updateMatrix(),n.setMatrixAt(g,f.matrix);n.instanceMatrix.needsUpdate=!0;for(let g=0;g<t.length;g++){const G=S[t[g][0]],U=S[t[g][1]];y[g*6]=G[0],y[g*6+1]=G[1],y[g*6+2]=G[2],y[g*6+3]=U[0],y[g*6+4]=U[1],y[g*6+5]=U[2]}x.attributes.position.needsUpdate=!0};return M(0),{group:o,update(u,b){M(b)}}}function Ne(){const o=new V,l=(1+Math.sqrt(5))/2,w=1/l,i=[];for(let e=0;e<4;e++)for(const n of[1,-1]){const f=[0,0,0,0];f[e]=n,i.push(f)}for(let e=0;e<16;e++)i.push([e&1?-.5:.5,e&2?-.5:.5,e&4?-.5:.5,e&8?-.5:.5]);const r=[[0,1,2,3],[0,2,3,1],[0,3,1,2],[1,0,3,2],[1,2,0,3],[1,3,2,0],[2,0,1,3],[2,1,3,0],[2,3,0,1],[3,0,2,1],[3,1,0,2],[3,2,1,0]],s=[0,.5,w*.5,l*.5];r.forEach(e=>{for(let n=0;n<8;n++){const f=[0,0,0,0];f[e[0]]=s[0],f[e[1]]=(n&1?-1:1)*s[1],f[e[2]]=(n&2?-1:1)*s[2],f[e[3]]=(n&4?-1:1)*s[3],i.push(f)}});const d=[];for(let e=0;e<i.length;e++)for(let n=e+1;n<i.length;n++)Math.hypot(i[e][0]-i[n][0],i[e][1]-i[n][1],i[e][2]-i[n][2],i[e][3]-i[n][3])<.66&&d.push([e,n]);const t=new Float32Array(d.length*6),a=new Float32Array(d.length*6),v=[new E(16764748),new E(4644095),new E(12084991)];for(let e=0;e<d.length;e++){const n=v[e%3];a[e*6]=n.r,a[e*6+1]=n.g,a[e*6+2]=n.b,a[e*6+3]=n.r,a[e*6+4]=n.g,a[e*6+5]=n.b}const h=new F;h.setAttribute("position",new q(t,3)),h.setAttribute("color",new q(a,3));const y=new L(h,new _({vertexColors:!0,transparent:!0,opacity:.44})),x=new Z(new te(.16,0),new j({color:16777215,metalness:.78,roughness:.14,emissive:8149247,emissiveIntensity:.42}),i.length);for(let e=0;e<i.length;e++)x.setColorAt(e,v[e%3]);x.instanceColor&&(x.instanceColor.needsUpdate=!0),o.add(y,x,N(8959231,9,.5));const m=new ne,c=e=>{const n=e*.32,f=e*.32*w,z=Math.cos(n),M=Math.sin(n),u=Math.cos(f),b=Math.sin(f),T=i.map(p=>{const S=p[0]*z-p[3]*M,g=p[0]*M+p[3]*z,G=p[1]*u-p[2]*b,U=p[1]*b+p[2]*u,D=Math.max(.65,2.25-g),B=10.5/D;return[S*B,G*B,U*B,.75+.45/D]});for(let p=0;p<T.length;p++)m.position.set(T[p][0],T[p][1],T[p][2]),m.scale.setScalar(T[p][3]),m.updateMatrix(),x.setMatrixAt(p,m.matrix);x.instanceMatrix.needsUpdate=!0;for(let p=0;p<d.length;p++){const S=T[d[p][0]],g=T[d[p][1]];t[p*6]=S[0],t[p*6+1]=S[1],t[p*6+2]=S[2],t[p*6+3]=g[0],t[p*6+4]=g[1],t[p*6+5]=g[2]}h.attributes.position.needsUpdate=!0};return c(0),{group:o,update(e,n){c(n)}}}function We(){const o=new V,l=new I({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() {
        vUv = uv;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime; varying vec2 vUv; varying vec3 vN; varying vec3 vV;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.0);
        float braidA = pow(0.5 + 0.5 * sin(vUv.x * 16.0 * 6.28318 + vUv.y * 3.0 * 6.28318 - uTime * 2.2), 6.0);
        float braidB = pow(0.5 + 0.5 * sin(vUv.x * 16.0 * 6.28318 - vUv.y * 5.0 * 6.28318 + uTime * 1.6), 6.0);
        vec3 col = vec3(0.06, 0.12, 0.28)
                 + vec3(0.28, 0.82, 1.0) * braidA * 1.25
                 + vec3(1.0, 0.72, 0.24) * braidB * 1.15
                 + vec3(0.68, 0.42, 1.0) * fres * 0.85;
        float alpha = clamp(0.16 + fres * 0.48 + (braidA + braidB) * 0.45, 0.10, 0.92);
        gl_FragColor = vec4(col, alpha);
      }`,transparent:!0,depthWrite:!1,side:k}),w=new P(new W(6.2,2.15,48,128),l);w.rotation.x=Math.PI*.34,o.add(w);const i=new V;for(let s=0;s<32;s++){const d=[],t=s/32*Math.PI*2,a=s%2===0;for(let h=0;h<=96;h++){const y=h/96*Math.PI*2,x=y*3+t,m=6.2+(2.55+.35*Math.sin(y*4+t))*Math.cos(x),c=(2.55+.35*Math.sin(y*4+t))*Math.sin(x);d.push(new X(Math.cos(y)*m,c,Math.sin(y)*m))}const v=new ee(new F().setFromPoints(d),new _({color:a?16756290:4905215,transparent:!0,opacity:.45,blending:C,depthWrite:!1}));i.add(v)}i.rotation.x=Math.PI*.34,o.add(i);const r=new P(new oe(1.55,1),new j({color:16765544,metalness:.88,roughness:.14,emissive:7492351,emissiveIntensity:.62,wireframe:!0}));return o.add(r,N(8171263,9,.62)),{group:o,update(s,d){l.uniforms.uTime.value=d,w.rotation.z+=s*.12,i.rotation.z-=s*.18,r.rotation.y+=s*.65,r.rotation.x+=s*.42}}}function Ge(){const o=new V,l=5,w=new V,i=new I({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vP = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.0);
        float wave = 0.5 + 0.5 * sin(length(vP) * 1.4 - uTime * 1.8 + atan(vP.z, vP.x) * 5.0);
        vec3 colA = vec3(0.95, 0.68, 0.24);
        vec3 colB = vec3(0.56, 0.28, 0.98);
        vec3 colC = vec3(0.18, 0.86, 0.96);
        vec3 col = mix(mix(colB, colC, wave), colA, fres * 0.85);
        gl_FragColor = vec4(col * (0.95 + 0.45 * fres), 0.78);
      }`,transparent:!0,side:k}),r=new _({color:16770206,transparent:!0,opacity:.22}),s=(m,c,e)=>{const n=Math.hypot(m,c),f=Math.atan2(c,m),z=Math.pow(Math.max(n,1e-6),e);return[z*Math.cos(f*e),z*Math.sin(f*e)]},d=.45,t=14,a=14;for(let m=0;m<l;m++)for(let c=0;c<l;c++){const e=[],n=[],f=2*Math.PI*m/l,z=2*Math.PI*c/l;for(let u=0;u<=t;u++){const b=u/t*(Math.PI/2);for(let T=0;T<=a;T++){const p=(T/a*2-1)*.85,S=Math.cos(b)*Math.cosh(p),g=-Math.sin(b)*Math.sinh(p),G=Math.sin(b)*Math.cosh(p),U=Math.cos(b)*Math.sinh(p),D=s(S,g,2/l),B=s(G,U,2/l),Q=D[0]*Math.cos(f)-D[1]*Math.sin(f),Y=D[0]*Math.sin(f)+D[1]*Math.cos(f),H=B[0]*Math.cos(z)-B[1]*Math.sin(z),$=B[0]*Math.sin(z)+B[1]*Math.cos(z),me=Q*3.9,ue=H*3.9,de=(Math.cos(d)*Y+Math.sin(d)*$)*3.9;e.push(me,ue,de)}}for(let u=0;u<t;u++)for(let b=0;b<a;b++){const T=u*(a+1)+b,p=T+1,S=T+(a+1),g=S+1;n.push(T,p,S,p,g,S)}const M=new F;M.setAttribute("position",new J(e,3)),M.setIndex(n),M.computeVertexNormals(),w.add(new P(M,i)),(m+c)%2===0&&w.add(new L(new ae(M),r))}o.add(w);const v=new V,h=new P(new W(7.2,.045,10,96),new A({color:16041048,transparent:!0,opacity:.55}));h.rotation.x=Math.PI/2,v.add(h);const y=new te(.28,0),x=new j({color:16769144,metalness:.9,roughness:.14,emissive:9065215,emissiveIntensity:.65});for(let m=0;m<7;m++){const c=m/7*Math.PI*2,e=new P(y,x);e.position.set(Math.cos(c)*7.2,0,Math.sin(c)*7.2),v.add(e)}return v.rotation.set(.45,0,.25),o.add(v,N(10120447,10.5,.48)),{group:o,update(m,c){i.uniforms.uTime.value=c,w.rotation.y+=m*.24,w.rotation.x+=m*.13,v.rotation.y-=m*.18}}}function Ue(){const o=new V,l=new P(new O(.08,.08,28,16),new A({color:16777215})),w=new I({uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uTime; varying vec2 vUv;
      void main() {
        float pulse = 0.55 + 0.45 * sin(vUv.y * 42.0 - uTime * 6.0);
        float edge = 1.0 - abs(vUv.x - 0.5) * 2.0;
        vec3 col = mix(vec3(0.42, 0.26, 1.0), vec3(0.46, 0.94, 1.0), pulse);
        gl_FragColor = vec4(col * 1.45, clamp(edge * (0.45 + 0.45 * pulse), 0.0, 0.92));
      }`,transparent:!0,blending:C,depthWrite:!1,side:k}),i=new P(new O(.65,.65,28,24,1,!0),w);o.add(l,i);const r=[],s=.52,d=12,t=44;for(let m=1;m<=d;m++){const c=1.2+m*1.05;for(let e=0;e<t;e++){const n=s*.5+e/t*(Math.PI*2-s),f=s*.5+(e+1)/t*(Math.PI*2-s);if(r.push(Math.cos(n)*c,-1.5,Math.sin(n)*c,Math.cos(f)*c,-1.5,Math.sin(f)*c),m<d&&e%4===0){const z=1.2+(m+1)*1.05;r.push(Math.cos(n)*c,-1.5,Math.sin(n)*c,Math.cos(n)*z,-1.5,Math.sin(n)*z)}}}const a=new F;a.setAttribute("position",new J(r,3));const v=new L(a,new _({color:16039502,transparent:!0,opacity:.36}));o.add(v);const h=m=>{const c=new V,e=420,n=new Float32Array(e*3),f=new Float32Array(e*3);for(let M=0;M<e;M++){const u=M%2,b=Math.pow(Math.random(),.7),T=.25+b*2.4,p=u*Math.PI+b*4.2+(Math.random()-.5)*.35;n[M*3]=Math.cos(p)*T,n[M*3+1]=(Math.random()-.5)*.22,n[M*3+2]=Math.sin(p)*T;const S=new E().setHSL(.58-b*.14,.72,.62+(1-b)*.28);f[M*3]=S.r,f[M*3+1]=S.g,f[M*3+2]=S.b}const z=new F;return z.setAttribute("position",new q(n,3)),z.setAttribute("color",new q(f,3)),c.add(new ve(z,new le({size:.15,vertexColors:!0,transparent:!0,opacity:.9,blending:C,depthWrite:!1}))),c.position.set(m,1.4,-3.5),c.rotation.set(.68,.2,.3),c},y=h(-5.6),x=h(5.6);return o.add(y,x,N(6611711,11,.58)),{group:o,update(m,c){w.uniforms.uTime.value=c,y.rotation.y+=m*.35,x.rotation.y+=m*.35,v.rotation.y=Math.sin(c*.25)*.18}}}function Ae(){const o=new V,l=new V;[{eta:.55,count:12,col:4909311,op:.52},{eta:.95,count:14,col:10251519,op:.46},{eta:1.25,count:10,col:16762962,op:.42}].forEach(({eta:t,count:a,col:v,op:h})=>{const y=Math.sin(t),x=Math.cos(t);for(let m=0;m<a;m++){const c=m/a*Math.PI*2,e=[];for(let n=0;n<=72;n++){const f=n/72*Math.PI*2,z=x*Math.cos(f),M=x*Math.sin(f),u=y*Math.cos(f+c),b=y*Math.sin(f+c),p=4.6/Math.max(.28,1.38-b);e.push(new X(z*p,u*p,M*p))}l.add(new ee(new F().setFromPoints(e),new _({color:v,transparent:!0,opacity:h,blending:C,depthWrite:!1})))}}),o.add(l);const i=new I({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vN; varying vec3 vV;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime; varying vec3 vN; varying vec3 vV;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.4);
        vec3 col = mix(vec3(0.06, 0.14, 0.34), vec3(0.42, 0.90, 1.0), fres);
        gl_FragColor = vec4(col, clamp(0.14 + fres * 0.68, 0.10, 0.82));
      }`,transparent:!0,depthWrite:!1}),r=new P(new R(3.8,48,36),i),s=K(1.35,16777215,16758850),d=N(16773314,7.5,.92);return o.add(r,s.mesh,d),{group:o,update(t,a){i.uniforms.uTime.value=a,s.mat.uniforms.uTime.value=a,l.rotation.y+=t*.22,l.rotation.x+=t*.09;const v=.72+.42*Math.pow(.5+.5*Math.sin(a*2.1),2);s.mesh.scale.setScalar(v),d.scale.setScalar(6.5+3.2*v)}}}function Fe(){const o=new V,l=new I({uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        vP = position;
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vN = normalize(normalMatrix * normal);
        vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vP;
      void main() {
        float ndv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 1.9);
        float az = atan(vP.z, vP.x);
        float flow = 0.5 + 0.5 * sin(az * 10.0 - uTime * 1.4 + vP.y * 2.0);
        vec3 col = mix(vec3(0.14, 0.28, 0.68), vec3(0.68, 0.24, 0.92), flow);
        col += vec3(0.28, 0.92, 0.88) * fres * 0.95;
        gl_FragColor = vec4(col, 0.86);
      }`,transparent:!0,side:k}),w=new P(new W(6.8,.92,32,120),l);w.rotation.x=Math.PI/2,o.add(w);const i=new A({color:16765530,transparent:!0,opacity:.92}),r=new A({color:5697791,transparent:!0,opacity:.78});for(let t=0;t<10;t++){const a=t/10*Math.PI*2,v=new V;v.position.set(Math.cos(a)*6.8,0,Math.sin(a)*6.8),v.rotation.y=-a;const h=new P(new W(2.15,.56,24,56),l);h.position.x=1.65,h.rotation.y=Math.PI/2,v.add(h);const y=new P(new W(.6,.055,10,32),i);y.position.set(1.65,2.15,0),y.rotation.y=Math.PI/2;const x=new P(new W(.6,.055,10,32),i);x.position.set(1.65,-2.15,0),x.rotation.y=Math.PI/2;const m=new P(new W(.96,.055,10,32),r);m.position.set(0,0,0),m.rotation.y=Math.PI/2,v.add(y,x,m),o.add(v)}const s=[];for(let t=0;t<10;t++){const a=t/10*Math.PI*2,v=(t+3)%10/10*Math.PI*2;s.push(Math.cos(a)*6,0,Math.sin(a)*6,Math.cos(v)*6,0,Math.sin(v)*6)}const d=new F;return d.setAttribute("position",new J(s,3)),o.add(new L(d,new _({color:16765544,transparent:!0,opacity:.42}))),o.add(N(8939775,11,.45)),o.rotation.x=.32,{group:o,update(t,a){l.uniforms.uTime.value=a,o.rotation.y+=t*.18}}}function _e(o){switch(o){case"dysonsphere":return xe();case"wormhole":return ye();case"whitehole":return Me();case"thornezitkow":return be();case"alcubierre":return Pe();case"kugelblitz":return ze();case"quarkstar":return Te();case"bosonstar":return Se();case"ringworld":return Ce();case"f4cell":return Ie();case"h4cell":return Ne();case"so32dual":return We();case"calabiyau":return Ge();case"cosmicstring":return Ue();case"planckstar":return Ae();case"mirzakhani":return Fe();default:return null}}export{_e as buildTheoreticalWorld};
