import{G as $,V as x,B as re,l as P,c as q,d as R,ac as ye,F as De,M as ce,e as ke,C as ie,ab as Ue,h as xe,f as ze,r as Le,Q as Ie,L as Ae,aa as Pe,al as ge,am as we,g as Ve,a9 as Re,i as Be}from"./three.core-CaEsN4Mu.js";const Oe=Math.PI*2;function Se(I){let H=I>>>0||1337;return()=>(H=H*1664525+1013904223>>>0,H/4294967296)}function me(I={}){const{innerR:H=1.6,outerR:g=12,ehR:N=1.25,colInner:G=16777215,colMid:y=5421311,colOuter:A=1719976,dopplerStrength:k=.72,swirlSpeed:S=2.4,intensity:E=1.25,archStrength:h=.95,arms:n=3,tiltX:d=0,tiltZ:r=0}=I,t=new $;t.rotation.set(d,0,r);const u={uTime:{value:0},uInnerR:{value:H},uOuterR:{value:g},uColInner:{value:new ie(G)},uColMid:{value:new ie(y)},uColOuter:{value:new ie(A)},uDoppler:{value:k},uSwirl:{value:S},uIntensity:{value:E},uArms:{value:n},uOpacity:{value:1}},l=new Ue(H*.92,g,128,12);l.rotateX(-Math.PI/2);const o=new q({uniforms:u,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vLocal;
      varying vec3 vWorld;
      varying vec3 vTanWorld;
      void main() {
        vLocal = position;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        vec3 tanLocal = normalize(vec3(-position.z, 0.0, position.x) + vec3(1e-5));
        vTanWorld = normalize((modelMatrix * vec4(tanLocal, 0.0)).xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime;
      uniform float uInnerR;
      uniform float uOuterR;
      uniform vec3 uColInner;
      uniform vec3 uColMid;
      uniform vec3 uColOuter;
      uniform float uDoppler;
      uniform float uSwirl;
      uniform float uIntensity;
      uniform float uArms;
      uniform float uOpacity;
      varying vec3 vLocal;
      varying vec3 vWorld;
      varying vec3 vTanWorld;

      void main() {
        #include <logdepthbuf_fragment>
        float r = length(vLocal.xz);
        float t = clamp((r - uInnerR) / max(0.001, uOuterR - uInnerR), 0.0, 1.0);
        if (r < uInnerR * 0.93 || t >= 1.0) discard;

        float az = atan(vLocal.z, vLocal.x);
        float logR = log(max(r / max(uInnerR, 0.1), 0.12));

        // Differential Keplerian spiral plasma bands (inner orbits whip faster than outer!)
        float omega = uSwirl / pow(0.35 + t * 2.2, 0.75);
        float s1 = 0.5 + 0.5 * sin(az * uArms - logR * 7.5 + uTime * omega);
        float s2 = 0.5 + 0.5 * cos(az * (uArms * 2.0 + 1.0) - logR * 13.0 + uTime * omega * 1.45);
        float s3 = 0.5 + 0.5 * sin(az * 1.0 - logR * 19.0 + uTime * omega * 0.85);
        float filaments = 0.44 + 0.32 * s1 + 0.16 * s2 + 0.12 * pow(s3, 2.0);
        float rings = 0.80 + 0.20 * sin(t * 34.0 - uTime * 1.6 + s1 * 2.4);

        // Relativistic Doppler beaming against live camera view ray
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float betaCos = clamp(dot(normalize(vTanWorld), viewDir), -0.95, 0.95);
        float doppler = pow(clamp(1.0 + uDoppler * betaCos, 0.30, 2.25), 1.55);

        // Radial envelope: blazing ISCO inner wall -> luminous outer taper
        float innerEdge = smoothstep(uInnerR * 0.93, uInnerR * 1.12, r);
        float outerFade = pow(max(1e-4, 1.0 - clamp(t, 0.0, 1.0)), 1.45);
        float iscoFlare = exp(-pow(t / 0.16, 2.0)) * 1.05;

        vec3 baseCol = mix(uColInner, uColMid, smoothstep(0.0, 0.36, t));
        baseCol = mix(baseCol, uColOuter, smoothstep(0.30, 0.92, t));
        vec3 shiftCol = mix(baseCol * vec3(1.15, 0.72, 0.55), mix(baseCol, vec3(0.92, 0.97, 1.0), 0.36), clamp(betaCos * 0.5 + 0.5, 0.0, 1.0));

        float alpha = innerEdge * outerFade * (filaments * rings + iscoFlare * 0.60) * uOpacity;
        vec3 col = shiftCol * (filaments * rings + iscoFlare) * doppler * uIntensity;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
      }
    `,transparent:!0,side:xe,depthWrite:!1,blending:R}),p=new ce(l,o);p.frustumCulled=!1,p.renderOrder=6,t.add(p);const i={uTime:{value:0},uEhR:{value:N},uOuterR:{value:g*.62},uColInner:{value:new ie(G)},uColMid:{value:new ie(y)},uColOuter:{value:new ie(A)},uEdgeFactor:{value:.85},uDoppler:{value:k},uIntensity:{value:E*h},uOpacity:{value:1}},c=g*1.48,m=new q({uniforms:i,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec2 vXY;
      void main() {
        vXY = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime;
      uniform float uEhR;
      uniform float uOuterR;
      uniform vec3 uColInner;
      uniform vec3 uColMid;
      uniform vec3 uColOuter;
      uniform float uEdgeFactor;
      uniform float uDoppler;
      uniform float uIntensity;
      uniform float uOpacity;
      varying vec2 vXY;

      void main() {
        #include <logdepthbuf_fragment>
        float r = length(vXY);
        float minR = uEhR * 1.02;
        if (r < minR || r > uOuterR || uEdgeFactor < 0.04) discard;

        float t = clamp((r - minR) / max(0.001, uOuterR - minR), 0.0, 1.0);
        float ang = atan(vXY.y, vXY.x);
        // Stronger above and below the shadow (Einstein-lensed back-side light!), softly bridging into the equator
        float archMask = pow(abs(sin(ang)), 1.15);
        // Primary bright photon-ring arch + wider luminous Einstein-bent back-side halo!
        float innerArch = exp(-pow((r - minR * 1.24) / max(0.45, uEhR * 0.65), 2.0)) * 1.45;
        float outerArch = pow(max(1e-4, 1.0 - clamp(t, 0.0, 1.0)), 1.75) * (0.58 + 0.42 * sin(t * 16.0 - uTime * 2.2 + ang * 2.0));
        float asym = pow(clamp(1.0 - uDoppler * 0.72 * (vXY.x / max(r, 0.001)), 0.35, 1.95), 1.45);
        float swirl = 0.78 + 0.22 * sin(ang * 4.0 - log(max(r, 0.2)) * 8.0 + uTime * 2.6);

        vec3 col = mix(uColInner, uColMid, smoothstep(0.0, 0.35, t));
        col = mix(col, uColOuter, smoothstep(0.32, 0.92, t));

        float energy = (innerArch + outerArch * 0.88) * archMask * swirl * uEdgeFactor;
        float alpha = energy * uOpacity * 0.85;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(col * energy * asym * uIntensity, clamp(alpha, 0.0, 0.92));
      }
    `,transparent:!0,side:xe,depthWrite:!1,blending:R}),v=new ce(new ze(c,c),m);v.frustumCulled=!1,v.renderOrder=6,t.add(v);const f=new x,a=new x,w=new x,e=new x,C=new x,_=new Le,b=new Ie,V=new Ie;return{object3D:t,diskUniforms:u,archUniforms:i,setOpacity(X){u.uOpacity.value=X,i.uOpacity.value=X},setIntensity(X){u.uIntensity.value=X,i.uIntensity.value=X*h},update(X,W){if(u.uTime.value=X,i.uTime.value=X,W){t.getWorldPosition(f),w.copy(W.position).sub(f).normalize(),t.getWorldQuaternion(V),a.set(0,1,0).applyQuaternion(V).normalize();const T=Math.abs(a.dot(w));i.uEdgeFactor.value=Math.max(0,Math.min(1,(1-T*.88)*1.15)),e.crossVectors(a,w),e.lengthSq()<1e-6?e.set(1,0,0):e.normalize(),C.crossVectors(w,e).normalize(),_.makeBasis(e,C,w),b.copy(V).invert(),v.quaternion.setFromRotationMatrix(_).premultiply(b)}}}}function We(I,H={}){const{count:g=420,seed:N=1974}=H,G=Se(N),y=new $,A=Math.floor(g/2),k=A*2,S=new Float32Array(k*3),E=new Float32Array(k),h=new Float32Array(k),n=new Float32Array(k),d=new Float32Array(k*3),r=new x,t=new x,u=new x(0,1,0);for(let v=0;v<A;v++){const f=G()*2-1,a=G()*Oe,w=Math.sqrt(Math.max(0,1-f*f));r.set(w*Math.cos(a),f,w*Math.sin(a)).normalize(),t.crossVectors(r,Math.abs(r.y)>.9?new x(1,0,0):u).normalize();const e=G(),C=.28+G()*.34;for(let _=0;_<2;_++){const b=v*2+_;S[b*3]=r.x,S[b*3+1]=r.y,S[b*3+2]=r.z,d[b*3]=t.x*(_===0?1:-1),d[b*3+1]=t.y*(_===0?1:-1),d[b*3+2]=t.z*(_===0?1:-1),E[b]=e,h[b]=_===0?1:-1,n[b]=C}}const l=new re;l.setAttribute("position",new P(S,3)),l.setAttribute("aTan",new P(d,3)),l.setAttribute("aPhase",new P(E,1)),l.setAttribute("aSign",new P(h,1)),l.setAttribute("aSpeed",new P(n,1));const o={uTime:{value:0},uEhR:{value:I},uPx:{value:1},uOpacity:{value:1}},p=new q({uniforms:o,vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      attribute vec3 aTan;
      attribute float aPhase;
      attribute float aSign;
      attribute float aSpeed;
      uniform float uTime;
      uniform float uEhR;
      uniform float uPx;
      varying float vSign;
      varying float vLife;
      void main() {
        float life = fract(aPhase + uTime * aSpeed);
        vLife = life;
        vSign = aSign;
        // Virtual pair materializes right on r = 1.06 * ehR; positive escapes outward, negative plunges in!
        float r = aSign > 0.0
          ? uEhR * (1.08 + pow(life, 0.80) * 3.45)
          : uEhR * (1.16 - life * 0.42);
        // Gentle lateral quantum separation right at birth
        float sep = sin(min(life * 4.0, 1.0) * 1.5708) * uEhR * 0.28 * (1.0 + life * 0.9);
        vec3 pos = normalize(position) * r + aTan * sep;
        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        float baseSz = aSign > 0.0 ? 85.0 : 58.0;
        gl_PointSize = clamp(uPx * uEhR * baseSz / max(2.0, -mv.z), 3.8, 16.0);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uOpacity;
      varying float vSign;
      varying float vLife;
      void main() {
        #include <logdepthbuf_fragment>
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float core = exp(-d * d * 3.2);
        float env = smoothstep(0.0, 0.10, vLife) * (1.0 - smoothstep(0.55, 1.0, vLife));
        // Escaping Hawking quantum: blazing pearlescent cyan-gold; infalling partner: vivid ultraviolet-magenta
        vec3 escCol = mix(vec3(0.36, 0.98, 1.0), vec3(1.0, 0.92, 0.65), vLife * 0.65);
        vec3 fallCol = vec3(0.76, 0.34, 1.0);
        vec3 col = vSign > 0.0 ? escCol * 1.85 : fallCol * 1.45;
        float alpha = core * env * uOpacity * (vSign > 0.0 ? 1.0 : 0.88);
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.98));
      }
    `,transparent:!0,depthWrite:!1,blending:R}),i=new ye(l,p);i.frustumCulled=!1,i.renderOrder=9,y.add(i);const c=new q({uniforms:{uTime:o.uTime,uOpacity:o.uOpacity},vertexShader:`
      #include <common>
      #include <logdepthbuf_pars_vertex>
      varying vec3 vNorm;
      varying vec3 vView;
      varying vec3 vPos;
      void main() {
        vPos = normalize(position);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vNorm = normalize(normalMatrix * normal);
        vView = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
        #include <logdepthbuf_vertex>
      }
    `,fragmentShader:`
      precision highp float;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      uniform float uTime;
      uniform float uOpacity;
      varying vec3 vNorm;
      varying vec3 vView;
      varying vec3 vPos;
      void main() {
        #include <logdepthbuf_fragment>
        float ndv = abs(dot(normalize(vNorm), normalize(vView)));
        float rim = pow(max(1e-4, 1.0 - clamp(ndv, 0.0, 1.0)), 3.2);
        float foam = 0.55 + 0.45 * sin(vPos.x * 24.0 + uTime * 4.0) * cos(vPos.y * 22.0 - uTime * 3.2) * sin(vPos.z * 26.0 + uTime * 2.7);
        vec3 col = mix(vec3(0.45, 0.35, 1.0), vec3(0.55, 0.96, 1.0), foam);
        float alpha = rim * (0.28 + 0.35 * foam) * uOpacity;
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col * 1.15, alpha);
      }
    `,transparent:!0,side:De,depthWrite:!1,blending:R}),m=new ce(new ke(I*1.07,36,24),c);return m.renderOrder=8,y.add(m),{object3D:y,uniforms:o,update(v,f){o.uTime.value=v,o.uPx.value=f||1}}}function Fe(I={}){const{length:H=44,baseR:g=.42,tipR:N=3.8,colCore:G=16777215,colMid:y=5028095,colOuter:A=2767064,axis:k=new x(0,1,0),approachBoost:S=1,recedeDim:E=.95,knotSpeed:h=5.5,opacity:n=.92}=I,d=new $,r=k.clone().normalize();d.quaternion.setFromUnitVectors(new x(0,1,0),r);const t=(o,p)=>{const i=new Be(N,g,H,32,16,!0),c=new q({uniforms:{uTime:{value:0},uColCore:{value:new ie(G)},uColMid:{value:new ie(y)},uColOuter:{value:new ie(A)},uKnotSpeed:{value:h},uScale:{value:p*n}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        varying vec2 vUv;
        varying vec3 vNorm;
        varying vec3 vView;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vNorm = normalize(normalMatrix * normal);
          vView = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }
      `,fragmentShader:`
        precision highp float;
        #include <common>
        #include <logdepthbuf_pars_fragment>
        uniform float uTime;
        uniform vec3 uColCore;
        uniform vec3 uColMid;
        uniform vec3 uColOuter;
        uniform float uKnotSpeed;
        uniform float uScale;
        varying vec2 vUv;
        varying vec3 vNorm;
        varying vec3 vView;
        void main() {
          #include <logdepthbuf_fragment>
          float along = clamp(vUv.y, 0.0, 1.0); // 0 at base near BH, 1 at far tip
          vec3 nV = length(vNorm) > 1e-4 ? normalize(vNorm) : vec3(0.0, 0.0, 1.0);
          vec3 eV = length(vView) > 1e-4 ? normalize(vView) : vec3(0.0, 0.0, 1.0);
          float edge = pow(clamp(abs(dot(nV, eV)), 1e-4, 1.0), 1.75);
          float lenFade = smoothstep(0.0, 0.06, along) * pow(max(1e-4, 1.0 - along), 1.55) * smoothstep(1.0, 0.92, along);
          float knots = 0.65 + 0.35 * sin(along * 22.0 - uTime * uKnotSpeed + vUv.x * 6.28318 * 2.0);
          float shock = 0.72 + 0.28 * sin(along * 42.0 - uTime * uKnotSpeed * 1.6);
          float core = pow(max(1e-4, edge), 2.4) * (1.0 - along * 0.6);
          vec3 col = mix(uColOuter, uColMid, edge);
          col = mix(col, uColCore, core);
          float alpha = lenFade * edge * knots * shock * uScale;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(col * (1.15 + 0.7 * core) * knots, clamp(alpha, 0.0, 0.92));
        }
      `,transparent:!0,side:xe,depthWrite:!1,blending:R}),m=new ce(i,c);return m.position.y=o*(H*.5+.8),o<0&&(m.rotation.x=Math.PI),m.frustumCulled=!1,m.renderOrder=7,d.add(m),c},u=t(1,S),l=t(-1,E);return{object3D:d,update(o){u.uniforms.uTime.value=o,l.uniforms.uTime.value=o}}}function He(I,H={}){const{ehR:g=1.6,glowMap:N=null}=H,G=new $;G.name="relativistic-bh-fx-"+I;const y=new $;G.add(y);const A=[];let k=0,S=null,E=null;if(I==="ton618"){const h=me({innerR:g*1.18,outerR:26.5,ehR:g,colInner:16777215,colMid:5028095,colOuter:14193720,dopplerStrength:.78,swirlSpeed:2.8,intensity:1.55,archStrength:1.25,arms:4,tiltX:.1,tiltZ:-.06});y.add(h.object3D),A.push((a,w,e)=>h.update(a,e.camera));const n=new x(.06,.99,.1).normalize(),d=Fe({length:56,baseR:g*.24,tipR:2.9,colCore:16777215,colMid:6083327,colOuter:3885296,axis:n,approachBoost:1.15,recedeDim:1.05,knotSpeed:6.5,opacity:.95}),r=Fe({length:48,baseR:g*.65,tipR:14.5,colCore:10284287,colMid:2918120,colOuter:8530104,axis:n,approachBoost:.32,recedeDim:.28,knotSpeed:2.2,opacity:.45});y.add(d.object3D,r.object3D),A.push(a=>{d.update(a),r.update(a)});const t=900,u=Se(6180),l=new Float32Array(t),o=new Float32Array(t),p=new Float32Array(t),i=new Float32Array(t),c=new Float32Array(t*3);for(let a=0;a<t;a++)l[a]=g*1.45+Math.pow(u(),.72)*27,o[a]=u()*Oe,p[a]=(u()-.5)*2.4*(l[a]/24),i[a]=.18+u()*.45;const m=new re;m.setAttribute("position",new P(c,3)),m.setAttribute("aRad",new P(l,1)),m.setAttribute("aAng",new P(o,1)),m.setAttribute("aH",new P(p,1)),m.setAttribute("aSp",new P(i,1));const v=new q({uniforms:{uTime:{value:0},uEhR:{value:g},uPx:{value:1}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        attribute float aRad; attribute float aAng; attribute float aH; attribute float aSp;
        uniform float uTime; uniform float uEhR; uniform float uPx;
        varying float vHeat;
        void main() {
          float prog = fract(aSp + uTime * 0.055);
          float r = mix(aRad, uEhR * 1.25, prog);
          float ang = aAng + uTime * (1.8 / pow(max(r * 0.12, 0.25), 1.15)) + prog * 3.8;
          vHeat = 1.0 - clamp((r - uEhR * 1.25) / 24.0, 0.0, 1.0);
          vec3 pos = vec3(cos(ang) * r, aH * (1.0 - prog * 0.8), sin(ang) * r);
          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = clamp(uPx * (14.0 + 18.0 * vHeat) / max(3.0, -mv.z) * 4.5, 1.8, 7.5);
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }
      `,fragmentShader:`
        precision highp float;
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying float vHeat;
        void main() {
          #include <logdepthbuf_fragment>
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          vec3 col = mix(vec3(0.28, 0.72, 1.0), vec3(1.0, 0.96, 0.88), pow(vHeat, 1.4));
          gl_FragColor = vec4(col * 1.2, exp(-d * d * 3.6) * (0.45 + 0.50 * vHeat));
        }
      `,transparent:!0,depthWrite:!1,blending:R}),f=new ye(m,v);f.frustumCulled=!1,f.renderOrder=7,y.add(f),A.push((a,w,e)=>{v.uniforms.uTime.value=a,v.uniforms.uPx.value=e.pxRatio||1})}else if(I==="m87"){const h=new x(.88,.42,-.22).normalize(),n=new $;n.quaternion.setFromUnitVectors(new x(0,1,0),h),y.add(n);const d=me({innerR:g*1.15,outerR:15.5,ehR:g,colInner:16773304,colMid:16742424,colOuter:10360836,dopplerStrength:.92,swirlSpeed:2.2,intensity:1.45,archStrength:1.25,arms:3});n.add(d.object3D),A.push((o,p,i)=>d.update(o,i.camera));const r=new $;for(let o=0;o<14;o++){const p=o/14*Oe,i=[];for(let f=0;f<=44;f++){const a=f/44,w=a<.45?Re.lerp(11.5,g*1.22,a/.45):g*(1.22+Math.pow((a-.45)/.55,1.35)*4.5),e=a<.45?(o%2===0?1:-1)*.6*Math.sin(a/.45*Math.PI):(o%2===0?1:-1)*Math.pow((a-.45)/.55,1.25)*28,C=p+a*5.8;i.push(new x(Math.cos(C)*w,e,Math.sin(C)*w))}const c=new re().setFromPoints(i),m=new Ae({color:o%2===0?16758876:5425407,transparent:!0,opacity:.34,blending:R,depthWrite:!1}),v=new Pe(c,m);v.renderOrder=7,r.add(v)}n.add(r),A.push(o=>{r.rotation.y=o*.42});const t=Fe({length:58,baseR:g*.22,tipR:3.4,colCore:16055551,colMid:3315967,colOuter:1458872,axis:new x(0,1,0),approachBoost:1.25,recedeDim:.28,knotSpeed:7.2,opacity:.92});n.add(t.object3D),A.push(o=>t.update(o));const u=new ge(new we({map:N,color:14219519,transparent:!0,opacity:.98,depthWrite:!1,blending:R}));u.scale.setScalar(6.5),u.renderOrder=9;const l=new ge(new we({map:N,color:3978495,transparent:!0,opacity:.65,depthWrite:!1,blending:R}));l.scale.setScalar(13.5),l.renderOrder=8,n.add(u,l),A.push(o=>{const p=o*.14%1,i=6+p*44,c=Math.sin(p*Math.PI);u.position.set(0,i,0),l.position.set(0,i,0),u.scale.setScalar(4.2+3.5*c),l.scale.setScalar(9+7.5*c),u.material.opacity=.25+.75*c,l.material.opacity=.15+.55*c})}else if(I==="oj287"){const h=me({innerR:g*1.18,outerR:18.5,ehR:g,colInner:16774348,colMid:16747042,colOuter:10887174,dopplerStrength:.78,swirlSpeed:2.1,intensity:1.42,archStrength:1.12,arms:3});y.add(h.object3D),A.push((u,l,o)=>h.update(u,o.camera));const n=[];for(let u=0;u<2;u++){const l=new $,o=new q({uniforms:{uAge:{value:1}},vertexShader:`
          #include <common>
          #include <logdepthbuf_pars_vertex>
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            #include <logdepthbuf_vertex>
          }
        `,fragmentShader:`
          precision highp float;
          #include <common>
          #include <logdepthbuf_pars_fragment>
          uniform float uAge;
          varying vec2 vUv;
          void main() {
            #include <logdepthbuf_fragment>
            if (uAge >= 0.999) discard;
            vec2 p = (vUv - 0.5) * 2.0;
            float r = length(p);
            if (r > 1.0) discard;
            float ringR = 0.12 + uAge * 0.82;
            float ring = exp(-pow((r - ringR) * 11.0, 2.0)) * (1.0 - uAge);
            float core = exp(-r * r * (6.0 + uAge * 14.0)) * pow(1.0 - uAge, 1.4);
            vec3 col = mix(vec3(1.0, 0.76, 0.24), vec3(1.0, 0.98, 0.90), clamp(core + ring * 0.6, 0.0, 1.0));
            float alpha = clamp((ring * 1.15 + core * 1.35) * (1.0 - smoothstep(0.75, 1.0, r)), 0.0, 0.98);
            if (alpha < 0.004) discard;
            gl_FragColor = vec4(col * 1.85, alpha);
          }
        `,transparent:!0,side:xe,depthWrite:!1,blending:R}),p=new ce(new ze(16,16),o);p.rotation.x=-Math.PI/2,p.renderOrder=9,l.add(p);const i=new ge(new we({map:N,color:16774344,transparent:!0,opacity:0,depthWrite:!1,blending:R}));i.scale.setScalar(12),i.renderOrder=10,l.add(i);const c=new Ve({color:16765560,transparent:!0,opacity:0,blending:R,depthWrite:!1}),m=new ce(new ke(1,24,16),c);m.renderOrder=8,l.add(m),l.visible=!1,y.add(l),n.push({grp:l,shockMat:o,flash:i,bubble:m,bubbleMat:c,age:1,active:!1})}let d=null,r=0,t=99;A.push((u,l,o)=>{t+=l;const p=o.posA;if(p){const i=p.y,c=d!==null&&(d>=0&&i<0||d<=0&&i>0),m=Math.abs(i)<1.35&&t>3.2;if((c||m)&&p.length()<26){const v=n[r];r=(r+1)%n.length,v.grp.position.set(p.x,.08,p.z),v.grp.visible=!0,v.age=0,v.active=!0,t=0}d=i}for(let i=0;i<n.length;i++){const c=n[i];if(!c.active)continue;c.age=Math.min(1,c.age+l*.24),c.shockMat.uniforms.uAge.value=c.age;const m=Math.pow(1-c.age,1.5);c.flash.material.opacity=m*.98,c.flash.scale.setScalar(5.5+c.age*16),c.bubble.scale.setScalar(.8+c.age*4.8),c.bubbleMat.opacity=m*.42,c.age>=1&&(c.active=!1,c.grp.visible=!1)}})}else if(I==="cygx1"){const h=new $;y.add(h);const n=me({innerR:g*1.06,outerR:9.8,ehR:g,colInner:16777215,colMid:4114175,colOuter:1458872,dopplerStrength:.85,swirlSpeed:4.8,intensity:1.55,archStrength:1.15,arms:4,tiltX:.14});h.add(n.object3D);const d=520,r=Se(2268),t=new Float32Array(d),u=new Float32Array(d*3),l=new Float32Array(d),o=new Float32Array(d*3);for(let a=0;a<d;a++)t[a]=r(),u[a*3]=(r()-.5)*2,u[a*3+1]=(r()-.5)*1.4,u[a*3+2]=(r()-.5)*2,l[a]=.24+r()*.22;const p=new re;p.setAttribute("position",new P(o,3)),p.setAttribute("aU",new P(t,1)),p.setAttribute("aOff",new P(u,3)),p.setAttribute("aSp",new P(l,1));const i={uTime:{value:0},uStart:{value:new x(8,0,0)},uMid:{value:new x(0,.5,4)},uEnd:{value:new x(-8,0,0)},uPx:{value:1}},c=new q({uniforms:i,vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        attribute float aU;
        attribute vec3 aOff;
        attribute float aSp;
        uniform float uTime;
        uniform vec3 uStart;
        uniform vec3 uMid;
        uniform vec3 uEnd;
        uniform float uPx;
        varying float vU;
        void main() {
          float u = fract(aU + uTime * aSp);
          vU = u;
          float om = 1.0 - u;
          vec3 p = om * om * uStart + 2.0 * om * u * uMid + u * u * uEnd;
          // Stream narrows & funnels tightly as it dives into Cygnus X-1's Kerr accretion disk!
          float spread = mix(1.35, 0.24, smoothstep(0.0, 0.92, u));
          // Slight spiral whip near the black hole end
          float swirlAng = u * u * 5.2 + uTime * 3.5;
          vec3 jitter = vec3(aOff.x * cos(swirlAng) - aOff.z * sin(swirlAng), aOff.y, aOff.x * sin(swirlAng) + aOff.z * cos(swirlAng)) * spread;
          p += jitter;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = clamp(uPx * mix(16.0, 26.0, u) / max(3.0, -mv.z) * 5.5, 2.2, 11.0);
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }
      `,fragmentShader:`
        precision highp float;
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying float vU;
        void main() {
          #include <logdepthbuf_fragment>
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          // O-supergiant sapphire -> golden-white shock -> blistering X-ray UV-white at Kerr disk!
          vec3 col = mix(vec3(0.42, 0.78, 1.0), vec3(1.0, 0.86, 0.58), smoothstep(0.2, 0.65, vU));
          col = mix(col, vec3(0.86, 0.98, 1.0), smoothstep(0.65, 1.0, vU));
          float alpha = exp(-d * d * 3.2) * smoothstep(0.0, 0.08, vU) * (1.0 - smoothstep(0.92, 1.0, vU)) * 0.88;
          gl_FragColor = vec4(col * 1.45, alpha);
        }
      `,transparent:!0,depthWrite:!1,blending:R}),m=new ye(p,c);m.frustumCulled=!1,m.renderOrder=8,y.add(m);const v=new x,f=new x;A.push((a,w,e)=>{e.posA&&h.position.copy(e.posA),n.update(a,e.camera),i.uTime.value=a,i.uPx.value=e.pxRatio||1,e.posA&&e.posB&&(v.copy(e.posA).sub(e.posB),f.set(-v.z,0,v.x).normalize(),i.uStart.value.copy(e.posB).addScaledVector(v,.06),i.uEnd.value.copy(e.posA).addScaledVector(f,1.4),i.uMid.value.copy(e.posB).add(e.posA).multiplyScalar(.5).addScaledVector(f,v.length()*.24))})}else if(I==="ss433"){const h=new $;y.add(h);const n=new $,d=me({innerR:g*1.15,outerR:7.2,ehR:g,colInner:16777215,colMid:16755268,colOuter:4364543,dopplerStrength:.78,swirlSpeed:4.2,intensity:1.45,archStrength:.85,arms:3});n.add(d.object3D),h.add(n);const r=new x(.86,.42,.28).normalize(),t=new x().crossVectors(r,new x(0,1,0)).normalize(),u=new x().crossVectors(r,t).normalize(),l=Math.tan(19.85*Math.PI/180),o=960,p=Se(4330),i=new Float32Array(o),c=new Float32Array(o),m=new Float32Array(o*3),v=new Float32Array(o*3);for(let T=0;T<o;T++)i[T]=T<o/2?1:-1,c[T]=T%(o/2)/(o/2),m[T*3]=(p()-.5)*.9,m[T*3+1]=(p()-.5)*.9,m[T*3+2]=(p()-.5)*.9;const f=new re;f.setAttribute("position",new P(v,3)),f.setAttribute("aSide",new P(i,1)),f.setAttribute("aPhase",new P(c,1)),f.setAttribute("aJit",new P(m,3));const a={uTime:{value:0},uAxis:{value:r},uU:{value:t},uV:{value:u},uTanCone:{value:l},uMaxZ:{value:42},uPx:{value:1}},w=new q({uniforms:a,vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        attribute float aSide;
        attribute float aPhase;
        attribute vec3 aJit;
        uniform float uTime;
        uniform vec3 uAxis;
        uniform vec3 uU;
        uniform vec3 uV;
        uniform float uTanCone;
        uniform float uMaxZ;
        uniform float uPx;
        varying float vAlong;
        varying float vDoppler;
        void main() {
          // Ballistic parcel launched at retarded time t_ret = uTime - z / v_jet -> true helical corkscrew!
          float along = fract(aPhase + uTime * 0.16);
          vAlong = along;
          float z = 1.4 + along * uMaxZ;
          float precPhase = (uTime - along * 5.2) * 2.15 + (aSide < 0.0 ? 3.14159265 : 0.0);
          float rCone = z * uTanCone;
          vec3 radial = uU * cos(precPhase) + uV * sin(precPhase);
          vec3 pos = uAxis * (aSide * z) + radial * rCone + aJit * (0.32 + along * 1.45);

          // Live SR Doppler beaming against camera sightline!
          vec3 velDir = normalize(uAxis * aSide + radial * uTanCone);
          vec3 worldPos = (modelMatrix * vec4(pos, 1.0)).xyz;
          vec3 toCam = normalize(cameraPosition - worldPos);
          float cosTh = dot(velDir, toCam);
          vDoppler = clamp(0.5 + 0.65 * cosTh, 0.0, 1.0);

          vec4 mv = modelViewMatrix * vec4(pos, 1.0);
          float sz = mix(18.0, 38.0, along) * (0.75 + 0.55 * vDoppler);
          gl_PointSize = clamp(uPx * sz / max(3.0, -mv.z) * 5.0, 2.5, 16.0);
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }
      `,fragmentShader:`
        precision highp float;
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying float vAlong;
        varying float vDoppler;
        void main() {
          #include <logdepthbuf_fragment>
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          // Approaching corkscrew blazes electric cyan-white; receding corkscrew glows deep crimson-amber!
          vec3 recCol = vec3(1.0, 0.24, 0.14);
          vec3 appCol = vec3(0.42, 0.94, 1.0);
          vec3 col = mix(recCol, appCol, vDoppler);
          col = mix(col, vec3(1.0, 0.98, 0.95), exp(-d * d * 5.5) * 0.55);
          float env = smoothstep(0.0, 0.05, vAlong) * pow(1.0 - vAlong, 0.85);
          float alpha = exp(-d * d * 2.8) * env * (0.55 + 0.45 * vDoppler);
          gl_FragColor = vec4(col * (1.2 + 0.85 * vDoppler), clamp(alpha, 0.0, 0.96));
        }
      `,transparent:!0,depthWrite:!1,blending:R}),e=new ye(f,w);e.frustumCulled=!1,e.renderOrder=8,h.add(e);const C=T=>{const ee=new Float32Array(540),D=new Float32Array(540),U=new re;U.setAttribute("position",new P(ee,3)),U.setAttribute("color",new P(D,3));const M=new Pe(U,new Ae({vertexColors:!0,transparent:!0,opacity:.92,blending:R,depthWrite:!1}));return M.frustumCulled=!1,M.renderOrder=9,h.add(M),{geo:U,side:T,NSEG:180}},_=[C(1),C(-1)],b=new x,V=new x,X=new x,W=new x;A.push((T,Ce,ee)=>{ee.posA&&h.position.copy(ee.posA);const D=T*2.15;W.copy(r).addScaledVector(t,Math.cos(D)*l).addScaledVector(u,Math.sin(D)*l).normalize(),n.quaternion.setFromUnitVectors(new x(0,1,0),W),d.update(T,ee.camera),a.uTime.value=T,a.uPx.value=ee.pxRatio||1;for(let U=0;U<_.length;U++){const M=_[U],ue=M.geo.attributes.position.array,F=M.geo.attributes.color.array;for(let z=0;z<M.NSEG;z++){const be=z/(M.NSEG-1),te=1.4+be*42,B=(T-be*5.2)*2.15+(M.side<0?Math.PI:0),K=te*l,Z=t.x*Math.cos(B)+u.x*Math.sin(B),se=t.y*Math.cos(B)+u.y*Math.sin(B),ae=t.z*Math.cos(B)+u.z*Math.sin(B),Me=r.x*M.side*te+Z*K,oe=r.y*M.side*te+se*K,ne=r.z*M.side*te+ae*K;ue[z*3]=Me,ue[z*3+1]=oe,ue[z*3+2]=ne;let Q=M.side>0?.85:.18;ee.camera&&(b.set(Me,oe,ne).add(h.position),X.copy(ee.camera.position).sub(b).normalize(),V.set(r.x*M.side+Z*l,r.y*M.side+se*l,r.z*M.side+ae*l).normalize(),Q=Math.max(0,Math.min(1,.5+.65*V.dot(X))));const le=Math.pow(1-be,.75);F[z*3]=(1*(1-Q)+.55*Q)*le,F[z*3+1]=(.28*(1-Q)+.94*Q)*le,F[z*3+2]=(.16*(1-Q)+1*Q)*le}M.geo.attributes.position.needsUpdate=!0,M.geo.attributes.color.needsUpdate=!0}})}else if(I==="gw150914"){S={cycleSec:26,u:0,phaseLabel:"Inspiral",sepUnits:12,freqHz:35,merged:!1,ringdown:0,burstAge:1};const n={uTime:{value:0},uOrbPhase:{value:0},uChirpK:{value:.28},uStrainAmp:{value:1},uBurstR:{value:-10},uBurstAmp:{value:0},uSep:{value:12}},d=new ce(new ze(118,118,1,1),new q({uniforms:n,vertexShader:`
          #include <common>
          #include <logdepthbuf_pars_vertex>
          varying vec2 vXZ;
          void main() {
            vXZ = position.xy;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            #include <logdepthbuf_vertex>
          }
        `,fragmentShader:`
          precision highp float;
          #include <common>
          #include <logdepthbuf_pars_fragment>
          uniform float uOrbPhase;
          uniform float uChirpK;
          uniform float uStrainAmp;
          uniform float uBurstR;
          uniform float uBurstAmp;
          uniform float uSep;
          varying vec2 vXZ;
          void main() {
            #include <logdepthbuf_fragment>
            float r = length(vXZ);
            if (r > 58.0) discard;
            float az = atan(vXZ.y, vXZ.x);
            // Quadrupole l=2, m=2 outgoing spiral wave: phase = 2*(az - uOrbPhase) + k*r
            float ph = 2.0 * (az + uOrbPhase) + r * uChirpK;
            float hPlus = pow(max(0.0, 0.5 + 0.5 * cos(ph)), 3.5);
            float hCross = pow(max(0.0, 0.5 + 0.5 * sin(ph)), 4.5);
            // Crisp contour ripples + soft gravitational strain envelope (1/r)
            float radial = smoothstep(max(2.0, uSep * 0.42), max(5.5, uSep * 0.95), r) * (1.0 - smoothstep(26.0, 57.0, r));
            float invR = 12.0 / (r + 8.0);
            float wave = (hPlus * 0.85 + hCross * 0.48) * radial * invR * uStrainAmp;

            // Expanding 3.1 M_sun c^2 coalescence shockwave ring blasting outward at merger!
            float burstRing = 0.0;
            if (uBurstAmp > 0.005) {
              float dB = r - uBurstR;
              float quadMod = 0.65 + 0.35 * cos(2.0 * (az + uOrbPhase));
              burstRing = exp(-pow(dB / 2.0, 2.0)) * uBurstAmp * quadMod * 1.15
                        + exp(-pow((dB + 4.2) / 1.8, 2.0)) * uBurstAmp * 0.52;
            }

            vec3 col = mix(vec3(0.14, 0.56, 1.0), vec3(0.32, 0.98, 1.0), hPlus) * (hPlus * radial * invR * uStrainAmp * 1.35);
            col += vec3(0.62, 0.34, 1.0) * (hCross * radial * invR * uStrainAmp * 0.95);
            col += mix(vec3(0.28, 0.88, 1.0), vec3(0.88, 0.76, 1.0), clamp(burstRing * 0.65, 0.0, 1.0)) * burstRing * 1.18;
            float alpha = clamp(wave * 0.95 + burstRing * 0.88, 0.0, 0.92);
            if (alpha < 0.005) discard;
            gl_FragColor = vec4(col, alpha);
          }
        `,transparent:!0,side:xe,depthWrite:!1,blending:R}));d.rotation.x=-Math.PI/2,d.position.y=-.15,d.frustumCulled=!1,d.renderOrder=4,y.add(d);const r=new ge(new we({map:N,color:10941695,transparent:!0,opacity:0,depthWrite:!1,blending:R}));r.scale.setScalar(18),r.renderOrder=10,y.add(r);let t=0;A.push((u,l,o)=>{const p=Math.min(l,.05);k=(k+p)%26;const i=k/26;S.u=i;const c=15.5,m=1.65,v=30.6/66.2,f=35.6/66.2,a=o.bodies&&o.bodies.gwA,w=o.bodies&&o.bodies.earth;if(i<.64){const e=Math.max(.001,1-i/.64),C=m+(c-m)*Math.pow(e,.28),_=1.65+7.2*Math.pow(1-e,2.2);t+=_*p,S.phaseLabel="Inspiral Chirp",S.sepUnits=C,S.freqHz=Math.round(35+215*Math.pow(1-e,2.6)),S.merged=!1,S.ringdown=0,a&&a.mesh&&(a.mesh.visible=!0,a.mesh.position.set(Math.cos(t)*C*v,0,-Math.sin(t)*C*v),a.mesh.scale.set(1,1,1)),w&&w.mesh&&(w.mesh.visible=!0,w.mesh.position.set(-Math.cos(t)*C*f,0,Math.sin(t)*C*f),w.mesh.scale.set(1,1,1)),n.uOrbPhase.value=t,n.uChirpK.value=.22+.44*Math.pow(1-e,1.5),n.uStrainAmp.value=.55+.95*Math.pow(1-e,1.2),n.uBurstAmp.value=0,n.uSep.value=C,r.material.opacity=0}else if(i<.74){const e=(i-.64)/.1,C=m*Math.pow(1-e,1.8);if(t+=(9+3*e)*p,S.phaseLabel="Coalescence (3.1 M☉c² Burst)",S.sepUnits=C,S.freqHz=250,S.merged=e>.55,a&&a.mesh){a.mesh.visible=!0,a.mesh.position.set(Math.cos(t)*C*v,0,-Math.sin(t)*C*v);const _=1+.38*Math.pow(e,1.4);a.mesh.scale.set(_*(1+.22*Math.sin(e*Math.PI)),_,_*(1-.14*Math.sin(e*Math.PI)))}if(w&&w.mesh){w.mesh.visible=e<.65,w.mesh.position.set(-Math.cos(t)*C*f,0,Math.sin(t)*C*f);const _=Math.max(.05,1-e*1.4);w.mesh.scale.setScalar(_)}n.uOrbPhase.value=t,n.uChirpK.value=.68,n.uStrainAmp.value=1.55*(1-e*.45),n.uBurstR.value=2.5+e*16,n.uBurstAmp.value=Math.sin(e*Math.PI*.85)*1.35,n.uSep.value=2,r.material.opacity=Math.sin(e*Math.PI)*.92,r.scale.setScalar(9+e*20)}else{const e=(i-.74)/.26;S.phaseLabel=e<.78?"Kerr Ringdown (63.1 M☉)":"Next Inspiral Cycle",S.sepUnits=0,S.freqHz=Math.round(250*Math.exp(-e*1.4)),S.merged=!0,S.ringdown=Math.exp(-e*4.5);const C=Math.exp(-e*5.2),_=.22*C*Math.cos(e*28);if(a&&a.mesh){a.mesh.visible=!0,a.mesh.position.set(0,0,0);const b=e>.86?(e-.86)/.14:0,V=Re.lerp(1.38,1,b);a.mesh.scale.set(V*(1+_),V*(1-_*.35),V*(1-_)),b>0&&a.mesh.position.set(Math.cos(t)*c*v*b,0,-Math.sin(t)*c*v*b)}if(w&&w.mesh){const b=e>.86?(e-.86)/.14:0;w.mesh.visible=b>.02,b>.02&&(w.mesh.position.set(-Math.cos(t)*c*f*b,0,Math.sin(t)*c*f*b),w.mesh.scale.setScalar(b))}n.uOrbPhase.value=t+e*2.5,n.uStrainAmp.value=Math.max(.12,C*1.1),n.uBurstR.value=18.5+e*46,n.uBurstAmp.value=Math.max(0,(1-e*1.15)*1.15),n.uSep.value=2,r.material.opacity=Math.max(0,(1-e*3.8)*.55)}})}else if(I==="tde"){E={cycleSec:34,u:0,phaseLabel:"Plunge Toward Hills Radius",stretch:1,feeding:0};const n=11.5,d=[];for(let D=0;D<=128;D++){const U=D/128*Oe;d.push(new x(Math.cos(U)*n,-.1,Math.sin(U)*n))}const r=new Pe(new re().setFromPoints(d),new Ae({color:16749160,transparent:!0,opacity:.24,blending:R,depthWrite:!1}));r.renderOrder=4,y.add(r);const t=me({innerR:g*1.15,outerR:11.5,ehR:g,colInner:10025215,colMid:16747560,colOuter:13115938,dopplerStrength:.72,swirlSpeed:3.4,intensity:1.45,archStrength:1,arms:3});t.setOpacity(0),y.add(t.object3D);const u=new ge(new we({map:N,color:12121855,transparent:!0,opacity:0,depthWrite:!1,blending:R}));u.scale.setScalar(11),u.renderOrder=10;const l=new ge(new we({map:N,color:16732872,transparent:!0,opacity:0,depthWrite:!1,blending:R}));l.scale.setScalar(18),l.renderOrder=9,y.add(u,l);const o=2400,p=Se(1414),i=new Float32Array(o*3),c=new Float32Array(o*3),m=new Float32Array(o),v=[];for(let D=0;D<o;D++){const U=D<o*.56,M=p();v.push({bound:U,s:M,offR:(p()-.5)*1.25,offY:(p()-.5)*.65,releaseU:.26+M*.34,heatJit:p()})}const f=new re;f.setAttribute("position",new P(i,3)),f.setAttribute("color",new P(c,3)),f.setAttribute("aSize",new P(m,1));const a=new q({uniforms:{uPx:{value:1}},vertexShader:`
        #include <common>
        #include <logdepthbuf_pars_vertex>
        attribute float aSize;
        uniform float uPx;
        varying vec3 vCol;
        void main() {
          vCol = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(uPx * aSize / max(3.0, -mv.z) * 44.0, 0.0, 20.0);
          gl_Position = projectionMatrix * mv;
          #include <logdepthbuf_vertex>
        }
      `,fragmentShader:`
        precision highp float;
        #include <common>
        #include <logdepthbuf_pars_fragment>
        varying vec3 vCol;
        void main() {
          #include <logdepthbuf_fragment>
          float d = length(gl_PointCoord - 0.5) * 2.0;
          if (d > 1.0) discard;
          float g = exp(-d * d * 2.4);
          gl_FragColor = vec4(vCol * (1.45 + 0.85 * g), g * 0.96);
        }
      `,vertexColors:!0,transparent:!0,depthWrite:!1,blending:R}),w=new ye(f,a);w.frustumCulled=!1,w.renderOrder=8,y.add(w);const e=160,C=new Float32Array(e*3),_=new Float32Array(e*3),b=new re;b.setAttribute("position",new P(C,3)),b.setAttribute("color",new P(_,3));const V=new Pe(b,new Ae({vertexColors:!0,transparent:!0,opacity:.85,blending:R,depthWrite:!1}));V.frustumCulled=!1,V.renderOrder=8,y.add(V);const X=(D,U)=>{const M=-2.18+D*4.55,ue=4.9,F=.82,z=Math.min(34,ue*(1+F)/Math.max(.14,1+F*Math.cos(M)));return U.set(Math.cos(M)*z,Math.sin(M*.5)*.45,Math.sin(M)*z)},W=new x,T=new x,Ce=new Ie,ee=new x(1,0,0);A.push((D,U,M)=>{const ue=Math.min(U,.05);k=(k+ue)%34;const F=k/34;E.u=F,a.uniforms.uPx.value=M.pxRatio||1;const z=M.bodies&&M.bodies.earth,be=Math.min(1,F/.94);X(be,W);const te=W.length();let B=1,K=1,Z=0,se=0,ae=0;if(F<.22)E.phaseLabel="Plunge Toward Hills Radius",B=1+.35*Math.pow(F/.22,2),K=1,Z=0;else if(F<.44){const s=(F-.22)/.22;E.phaseLabel="Tidal Deformation Inside Hills Radius",B=1.35+4.4*Math.pow(s,1.35),K=1-.14*s,Z=Math.pow(s,1.6)*.42}else if(F<.74){const s=(F-.44)/.3;E.phaseLabel="Spaghettification & Core Ejection",B=5.75-1.6*s,K=Math.max(.18,.86*(1-s*.78)),Z=.42+.58*s,se=Math.pow(Math.max(0,(s-.25)/.75),1.4)*.78,ae=Math.pow(Math.max(0,(s-.45)/.55),1.3)*.85}else{const s=(F-.74)/.26;E.phaseLabel=s<.8?"Self-Intersection Shock & BH Feeding":"Next Star Plunge",B=Math.max(1.2,4.15*(1-s*.7)),K=Math.max(0,.18*(1-s*1.4)),Z=1-Math.max(0,(s-.72)/.28),se=Math.sin(Math.min(1,s/.92)*Math.PI)*1.05,ae=Math.sin(Math.min(1,s/.85)*Math.PI)*1.15}if(E.stretch=B,E.feeding=se,z&&z.mesh){z.mesh.position.copy(W);const s=K>.04;if(z.mesh.visible=s,s){T.copy(W).normalize(),Ce.setFromUnitVectors(ee,T),z.mesh.quaternion.copy(Ce);const L=K/Math.sqrt(B);if(z.mesh.scale.set(K*B,L*.95,L*1.08),z.mesh.material&&z.mesh.material.color){const O=Math.min(1,(B-1)/3.5);z.mesh.material.color.setRGB(1,.66+.32*O,.24+.62*O)}}}t.setOpacity(se*.96),t.setIntensity(1.15+se*.65),t.update(D,M.camera);const Me=new x(-5.8,.2,3.6);u.position.copy(Me),l.position.copy(Me),u.material.opacity=ae*.96,l.material.opacity=ae*.65,u.scale.setScalar(5.5+ae*9.5+Math.sin(D*9)*.8),l.scale.setScalar(11+ae*14);const oe=f.attributes.position.array,ne=f.attributes.color.array,Q=f.attributes.aSize.array,le=Math.atan2(W.z,W.x);for(let s=0;s<o;s++){const L=v[s],O=Math.max(0,Math.min(1,(Z-L.s*.45)/.55));if(O<=.005||F>.95){Q[s]=0;continue}const j=F>.82?Math.max(0,1-(F-.82)/.14):1;if(L.bound){const Y=O*(2.6+L.s*4.4),de=le+Y*1.15,_e=Math.max(4.6,te*.88),Te=g*1.45+(1-L.s)*4.2+Math.sin(de+.8)*1.1,J=Re.lerp(_e,Te,Math.pow(O,.72))+L.offR*(.28+.55*(1-O)),Ee=L.offY*(.35+.35*Math.sin(de*2));oe[s*3]=Math.cos(de)*J,oe[s*3+1]=Ee,oe[s*3+2]=Math.sin(de)*J;const fe=Math.max(0,Math.min(1,1-(J-g*1.4)/11));ne[s*3]=(1*(1-fe)+.36*fe)*j,ne[s*3+1]=(.58*(1-fe)+.95*fe)*j,ne[s*3+2]=(.16*(1-fe)+1*fe)*j,Q[s]=(.85+.75*fe)*j}else{const Y=O*(.35+L.s*1),de=le+.12-Y*.55,_e=te+1.6+Y*26+L.offR*(.4+Y*1.8),Te=W.y+L.offY*(.45+Y*1.5);oe[s*3]=Math.cos(de)*_e,oe[s*3+1]=Te,oe[s*3+2]=Math.sin(de)*_e;const J=Math.min(1,Y*1.1);ne[s*3]=(1*(1-J)+.88*J)*j,ne[s*3+1]=(.72*(1-J)+.22*J)*j,ne[s*3+2]=(.24*(1-J)+.14*J)*j,Q[s]=(.95-.35*J)*j}}f.attributes.position.needsUpdate=!0,f.attributes.color.needsUpdate=!0,f.attributes.aSize.needsUpdate=!0;const he=b.attributes.position.array,ve=b.attributes.color.array,pe=Z*(F>.84?Math.max(0,1-(F-.84)/.12):1);for(let s=0;s<e;s++){const L=s/(e-1);if(L<.38){const O=(.38-L)/.38*Z,j=le-O*.5,Y=te+O*22;he[s*3]=Math.cos(j)*Y,he[s*3+1]=W.y*(1-O*.2),he[s*3+2]=Math.sin(j)*Y,ve[s*3]=.95*pe,ve[s*3+1]=(.68-.42*O)*pe,ve[s*3+2]=.18*pe}else{const O=(L-.38)/.62*Z,j=le+O*6.4,Y=Re.lerp(Math.max(4.6,te),g*1.45,Math.pow(O,.72));he[s*3]=Math.cos(j)*Y,he[s*3+1]=.08*Math.sin(j*2),he[s*3+2]=Math.sin(j)*Y,ve[s*3]=(1*(1-O)+.42*O)*pe,ve[s*3+1]=(.76*(1-O)+.96*O)*pe,ve[s*3+2]=(.24*(1-O)+1*O)*pe}}b.attributes.position.needsUpdate=!0,b.attributes.color.needsUpdate=!0,V.visible=pe>.02})}else if(I==="gaiabh3"){const h={uTime:{value:0},uLens:{value:0},uEhR:{value:g}},n=new ce(new ze(g*9.5,g*9.5),new q({uniforms:h,vertexShader:`
          #include <common>
          #include <logdepthbuf_pars_vertex>
          varying vec2 vXY;
          void main() {
            vXY = position.xy;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            #include <logdepthbuf_vertex>
          }
        `,fragmentShader:`
          precision highp float;
          #include <common>
          #include <logdepthbuf_pars_fragment>
          uniform float uTime;
          uniform float uLens;
          uniform float uEhR;
          varying vec2 vXY;
          void main() {
            #include <logdepthbuf_fragment>
            float r = length(vXY);
            float ang = atan(vXY.y, vXY.x);
            // Crisp silver Einstein lensing ring around the silent dark horizon + subtle arcs!
            float ringR = uEhR * 1.42;
            float ring = exp(-pow((r - ringR) / (uEhR * 0.14), 2.0));
            float outerArc = exp(-pow((r - uEhR * 2.35) / (uEhR * 0.24), 2.0)) * (0.4 + 0.6 * pow(0.5 + 0.5 * sin(ang * 2.0 + uTime * 0.35), 2.0));
            float shimmer = 0.80 + 0.20 * sin(ang * 5.0 - uTime * 1.4);
            vec3 empCol = vec3(0.76, 0.88, 1.0);
            vec3 iptCol = mix(vec3(0.24, 0.96, 0.74), vec3(0.76, 0.42, 1.0), 0.5 + 0.5 * sin(ang * 3.0 - uTime));
            vec3 col = mix(empCol, iptCol, uLens * 0.90);
            float alpha = (ring * (0.48 + 0.42 * uLens) + outerArc * (0.22 + 0.36 * uLens)) * shimmer;
            if (alpha < 0.004) discard;
            gl_FragColor = vec4(col * 1.25, clamp(alpha, 0.0, 0.92));
          }
        `,transparent:!0,side:xe,depthWrite:!1,blending:R}));n.frustumCulled=!1,n.renderOrder=6,y.add(n),A.push((d,r,t)=>{h.uTime.value=d,h.uLens.value=t.nebulaLens||0,t.camera&&n.quaternion.copy(t.camera.quaternion)})}else if(I==="sgr"){const h=me({innerR:g*1.15,outerR:g*4.4,ehR:g,colInner:16773316,colMid:16747560,colOuter:9184264,dopplerStrength:.75,swirlSpeed:2.6,intensity:1.25,archStrength:1.05,arms:3,tiltX:.12});y.add(h.object3D),A.push((n,d,r)=>h.update(n,r.camera))}return{object3D:G,diskGroup:y,getGWState:()=>S,getTDEState:()=>E,setCyclePhase(h){S&&(k=Math.max(0,Math.min(.999,h))*S.cycleSec),E&&(k=Math.max(0,Math.min(.999,h))*E.cycleSec)},setDiskVisible(h){y.visible=!!h},update(h,n,d={}){for(let r=0;r<A.length;r++)A[r](h,n,d)}}}export{We as createHawkingQuantumRim,me as createRelativisticAccretionDisk,He as createRelativisticBlackHoleFX};
