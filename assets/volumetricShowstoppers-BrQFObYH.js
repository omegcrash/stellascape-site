import{S as L}from"./volumetricQuality-BxkhZy23.js";import{c as z,a as k}from"./gpuDiffusion-Gt2Z-wue.js";import{e as O,c as E,N as W,R as D,V as T,M as G,G as F,r as B,B as q,q as R,d as _,ac as I}from"./three.core-850zSwc6.js";import"./constants-CCnRpzce.js";const N=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    #include <logdepthbuf_vertex>
  }
`,j=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  uniform vec3 uCamLocal;
  uniform vec2 uQuality;
  uniform float uRadius;
  uniform float uTime;
  uniform float uLens;
  uniform float uOpacity;
  uniform float uCoherence;
  uniform float uLemState;
  uniform float uWavelength;
  uniform int uMode;
  uniform sampler2D uDiffTex;

  varying vec3 vLocalPos;

  float hash(vec3 p) {
    p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  vec3 hash33(vec3 p) {
    return vec3(
      hash(p + vec3(1.1, 2.3, 3.7)),
      hash(p + vec3(4.9, 1.7, 2.1)),
      hash(p + vec3(2.7, 5.3, 1.3))
    );
  }

  float noise3(vec3 p) {
    vec3 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0, a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise3(p);
      p = p * 2.08 + vec3(2.1, -1.7, 2.9);
      a *= 0.5;
    }
    return v;
  }

  float ridged(vec3 p) {
    float v = 0.0, a = 0.55;
    for (int i = 0; i < 4; i++) {
      float n = 1.0 - abs(noise3(p) * 2.0 - 1.0);
      v += a * n * n;
      p = p * 2.14 + vec3(1.8, 2.7, -2.1);
      a *= 0.48;
    }
    return v;
  }

  float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
    vec3 pa = p - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    return length(pa - ba * h) - r;
  }

  mat2 rot2(float a) {
    float c = cos(a), s = sin(a);
    return mat2(c, -s, s, c);
  }

  vec3 iptSpectrum(float t) {
    vec3 a = vec3(0.32, 0.30, 0.44);
    vec3 b = vec3(0.46, 0.44, 0.46);
    vec3 c = vec3(1.0, 1.0, 1.0);
    vec3 d = vec3(0.08, 0.36, 0.68);
    return clamp(a + b * cos(6.28318 * (c * t + d)), 0.0, 1.0);
  }

  vec2 intersectSphere(vec3 ro, vec3 rd, float R) {
    float b = dot(ro, rd);
    float c = dot(ro, ro) - R * R;
    float h = b * b - c;
    if (h < 0.0) return vec2(-1.0);
    h = sqrt(h);
    return vec2(-b - h, -b + h);
  }

  // Cellular Voronoi web ridge distance for Cosmic Web 3D dark-matter filaments!
  float cosmicWebFilament(vec3 p) {
    vec3 ip = floor(p), fp = fract(p);
    float d1 = 8.0, d2 = 8.0, d3 = 8.0;
    for (int z = -1; z <= 1; z++) {
      for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
          vec3 g = vec3(float(x), float(y), float(z));
          vec3 o = hash33(ip + g) * 0.78 + 0.11;
          float d = length(g + o - fp);
          if (d < d1) { d3 = d2; d2 = d1; d1 = d; }
          else if (d < d2) { d3 = d2; d2 = d; }
          else if (d < d3) { d3 = d; }
        }
      }
    }
    // Triple-cell intersection edges (d2 - d1 near 0 AND d3 - d1 near 0) form true 1D 3D-space filaments!
    float wall = exp(-pow((d2 - d1) / 0.12, 2.0));
    float fil = exp(-pow((d3 - d1) / 0.18, 2.0)) * wall;
    return fil;
  }

  // Dedicated Mode 1: Real-time Interactive Gravitational Lensing (Einstein Cross + Abell 2218 Arcs!)
  vec4 renderEinsteinCross(vec3 ro, vec3 rd) {
    // Project camera ray onto the lens plane passing through the origin perpendicular to view ray
    vec3 viewFwd = normalize(-ro);
    vec3 refUp = abs(viewFwd.y) < 0.92 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
    vec3 right = normalize(cross(viewFwd, refUp));
    vec3 up = normalize(cross(right, viewFwd));

    float tPlane = -dot(ro, viewFwd) / max(0.001, dot(rd, viewFwd));
    if (tPlane < 0.0) return vec4(0.0);
    vec3 hitP = (ro + rd * tPlane) / uRadius;
    vec2 theta = vec2(dot(hitP, right), dot(hitP, up));
    float b = length(theta);
    if (b > 0.96) return vec4(0.0);

    // 1. Golden Foreground Barred-Spiral Lens Galaxy (ZW 2237+030) sitting at the center!
    vec2 gPos = rot2(0.45) * theta;
    float gRad = length(gPos * vec2(1.0, 1.65));
    float bulge = exp(-gRad * gRad * 46.0) * 2.2 + exp(-gRad * 6.8) * 1.15;
    float gBar = exp(-pow(gPos.y / 0.045, 2.0)) * exp(-pow(gPos.x / 0.22, 2.0)) * 0.85;
    vec3 col = mix(vec3(1.00, 0.78, 0.42), vec3(1.00, 0.96, 0.84), exp(-gRad * 9.0)) * (bulge + gBar);

    // 2. Real Quadrupole + Isothermal Gravitational Lens Equation:
    //    beta = theta - theta_E^2 * theta / (|theta|^2 + r_c^2) - gamma * (theta.x, -theta.y)
    //    Notice how orbiting the camera slightly shifts the effective source alignment (beta0),
    //    making the 4 Einstein Cross quasar diamonds & Abell 2218 arcs dynamically stretch & merge!
    float camAz = atan(ro.x, ro.z);
    float camEl = asin(clamp(ro.y / max(1.0, length(ro)), -1.0, 1.0));
    vec2 shear = vec2(0.195 * cos(0.32), 0.195 * sin(0.32));
    float thetaE = 0.28;
    vec2 defl = (thetaE * thetaE) * theta / (dot(theta, theta) + 0.0055);
    vec2 quad = vec2(shear.x * theta.x + shear.y * theta.y, shear.y * theta.x - shear.x * theta.y);
    vec2 beta = theta - defl - quad;

    // Distant Quasar Q2237+0305 (8 Billion ly) slightly offset by orbital parallax -> iconic 4-image Einstein Cross!
    vec2 srcQ = vec2(0.014 * sin(camAz * 1.5 + uTime * 0.18), 0.012 * sin(camEl * 2.0 + 0.35));
    float dQ = length(beta - srcQ);
    float qCore = exp(-dQ * dQ / (0.013 * 0.013));
    float qHalo = exp(-dQ * dQ / (0.040 * 0.040)) * 0.42;
    // Hubble 4-point diffraction spikes on each lensed quasar diamond!
    float qSpk = (exp(-abs(beta.x - srcQ.x) / 0.0065) * exp(-abs(beta.y - srcQ.y) / 0.072)
                + exp(-abs(beta.y - srcQ.y) / 0.0065) * exp(-abs(beta.x - srcQ.x) / 0.072)) * 0.85;
    col += mix(vec3(0.45, 0.84, 1.00), vec3(1.00, 0.99, 0.95), qCore) * (qCore * 4.6 + qHalo + qSpk) * smoothstep(0.08, 0.17, b);

    // 3. Sweeping Abell 2218 Concentric Sapphire & Gold Tangential Einstein Arcs!
    float thetaE2 = 0.54;
    vec2 beta2 = theta - (thetaE2 * thetaE2) * theta / (dot(theta, theta) + 0.012) - quad * 0.55;
    vec2 srcArc1 = vec2(0.11 * cos(camAz * 0.8 + 0.7), 0.09 * sin(camEl * 1.4 - 0.5));
    vec2 srcArc2 = vec2(-0.14 * sin(camAz * 0.6 + 1.2), -0.10 * cos(camEl * 1.1 + 0.3));
    float dA1 = length(beta2 - srcArc1);
    float dA2 = length(beta2 - srcArc2);
    float arcBlue = exp(-pow(dA1 / 0.036, 2.0)) * smoothstep(0.28, 0.44, b) * smoothstep(0.84, 0.62, b);
    float arcGold = exp(-pow(dA2 / 0.030, 2.0)) * smoothstep(0.32, 0.48, b) * smoothstep(0.86, 0.64, b);
    // Faint complete outer Einstein ring shimmer tracing the critical curve
    float critRing = exp(-pow((b - thetaE2) / 0.022, 2.0)) * (0.20 + 0.16 * sin(atan(theta.y, theta.x) * 6.0 - uTime * 0.8));

    col += vec3(0.26, 0.72, 1.00) * (arcBlue * 2.15 + critRing * 0.65);
    col += vec3(1.00, 0.72, 0.34) * arcGold * 1.85;

    if (uLens > 0.005) {
      float stand = 0.5 + 0.5 * sin(b * 34.0 - uTime * 1.2 + uLemState * 3.14159);
      col = mix(col, iptSpectrum(b * 1.2 + uCoherence * 0.3) * (max(col.r, max(col.g, col.b)) * (0.85 + 0.7 * stand) + 0.18 * smoothstep(0.85, 0.2, b)), uLens * 0.85);
    }

    vec3 outCol = col / (1.0 + col * 0.52);
    float alpha = clamp(max(outCol.r, max(outCol.g, outCol.b)) * 1.35, 0.0, 1.0) * smoothstep(0.95, 0.72, b) * uOpacity;
    return vec4(outCol, alpha);
  }

  vec4 sampleShowstopper(vec3 p, float diffVal, float t) {
    float r = length(p);
    if (r > 0.99) return vec4(0.0);
    vec3 emit = vec3(0.0);
    float absorb = 0.0;
    float sphereFade = smoothstep(0.98, 0.72, r);

    // ------------------------------------------------------------------
    // MODE 0: PILLARS OF CREATION (M16 · Eagle Nebula)
    // 3 towering vertical elephant-trunk dark dust pillars + UV rims + HH jets!
    // ------------------------------------------------------------------
    if (uMode == 0) {
      float turb = fbm(p * 3.8 + vec3(0.0, -t * 0.010, 0.0));
      float detail = ridged(p * 8.2 + fbm(p * 4.2) * 1.35);
      float crag = fbm(p * 11.5 + vec3(turb * 1.8));
      // Strong billowing molecular-cloud warp so pillars read as sculpted craggy Hubble/JWST elephant trunks!
      vec3 pw = p + vec3(
        0.135 * (turb - 0.5) + 0.055 * (crag - 0.5),
        0.075 * (detail - 0.5),
        0.135 * (turb - 0.5) - 0.050 * (crag - 0.5)
      );

      // Luminous Hubble SHO turquoise-cyan [O III] upper backdrop + warm golden-amber Hα cavern
      float bgGas = exp(-pow((p.y - 0.14) / 0.72, 2.0)) * exp(-pow(p.z / 0.65, 2.0)) * (0.48 + 0.82 * turb) * sphereFade;
      vec3 colTeal = vec3(0.12, 0.64, 0.82);
      vec3 colAmber = vec3(0.96, 0.58, 0.22);
      emit += mix(colAmber, colTeal, smoothstep(-0.28, 0.42, p.y)) * bgGas * 1.45;

      // Three iconic M16 Pillars + sculpted billowing crown heads (EGGs / dust globules!)
      float d1 = sdCapsule(pw, vec3(-0.42, -0.84, 0.04), vec3(-0.18, 0.52, 0.01), 0.155 - 0.045 * smoothstep(-0.6, 0.48, pw.y));
      float h1 = length(pw - vec3(-0.20, 0.50, 0.02)) - 0.125;
      float d2 = sdCapsule(pw, vec3(-0.02, -0.86, -0.02), vec3(0.12, 0.24, 0.00), 0.132 - 0.035 * smoothstep(-0.6, 0.25, pw.y));
      float h2 = length(pw - vec3(0.11, 0.25, 0.01)) - 0.105;
      float d3 = sdCapsule(pw, vec3(0.32, -0.86, 0.05), vec3(0.42, -0.06, 0.02), 0.118 - 0.028 * smoothstep(-0.6, 0.0, pw.y));
      float h3 = length(pw - vec3(0.41, -0.05, 0.02)) - 0.090;
      float dBase = pw.y + 0.64 - 0.14 * turb;
      float dPillar = min(min(min(d1, h1), min(d2, h2)), min(min(d3, h3), dBase));
      // Carve ragged cloud wisps & evaporative clefts right into the surface SDF!
      dPillar += (crag - 0.52) * 0.075 - (detail - 0.5) * 0.045;

      // Dense cold molecular dust interior (dark sculpted Beer–Lambert silhouette in Optical -> melts translucent in JWST IR!)
      float inDust = smoothstep(0.03, -0.035, dPillar) * smoothstep(0.95, 0.68, r);
      // Blazing sunlit UV photoevaporation ionization rim hugging the crests & sunlit upper flanks!
      float rim = exp(-pow(dPillar / 0.032, 2.0)) * smoothstep(-0.55, 0.36, p.y) * (0.75 + 1.15 * detail) * sphereFade;
      // Subtle translucent edge scatter only along outer dust skin (keeps inner pillar hearts rich dark umber!)
      float dustSkin = smoothstep(0.04, -0.005, dPillar) * smoothstep(-0.045, 0.01, dPillar) * (0.45 + 0.65 * turb);

      // Iconic JWST crimson-ruby newborn Herbig-Haro protostellar jets erupting from pillar crests!
      float hh1 = exp(-pow(length(p - vec3(-0.18, 0.55, 0.03)) / 0.052, 2.0));
      float hh2 = exp(-pow(length(p - vec3(0.12, 0.28, 0.01)) / 0.046, 2.0));
      float hh3 = exp(-pow(length(p - vec3(0.42, -0.03, 0.03)) / 0.044, 2.0));
      float hhJets = (hh1 + hh2 + hh3) * (0.95 + 0.65 * detail);

      emit += mix(vec3(0.24, 0.86, 1.00), vec3(1.00, 0.88, 0.52), smoothstep(0.15, 0.65, detail)) * rim * 3.15;
      emit += vec3(0.58, 0.32, 0.14) * dustSkin * 0.85;
      emit += vec3(1.00, 0.18, 0.24) * hhJets * 5.2;
      absorb = inDust * (24.0 + 14.0 * turb);
    }

    // ------------------------------------------------------------------
    // MODE 2: SUPERNOVA 1987A (Triple Pearl-Necklace Rings · LMC)
    // Tilted equatorial shock ring with 28 blazing diamond pearls + twin outer polar rings!
    // ------------------------------------------------------------------
    else if (uMode == 2) {
      vec3 g = p;
      g.xy = rot2(0.24) * g.xy;
      // Classic 43-degree tilt of SN 1987A's equatorial ring
      float ct = 0.74, st = 0.67;
      vec3 d = vec3(g.x, g.y * ct - g.z * st, g.y * st + g.z * ct);
      float rad = length(d.xz);
      float ang = atan(d.z, d.x);
      float turb = fbm(d * 6.5 - vec3(0.0, t * 0.06, 0.0));

      // 1. Bright Inner Equatorial Ring (r = 0.44) studded with 28 blazing diamond shock pearls!
      float eqRingDist = length(vec2(rad - 0.44, d.y * 1.45));
      float eqRing = exp(-pow(eqRingDist / 0.056, 2.0));
      float pearlWave = pow(0.5 + 0.5 * cos(ang * 28.0 + 0.35 * sin(ang * 5.0)), 3.6);
      float pearlPulse = 0.78 + 0.22 * sin(uTime * 2.2 + ang * 7.0);
      float pearls = exp(-pow(eqRingDist / 0.044, 2.0)) * pearlWave * pearlPulse;

      // 2. Twin Luminous Outer Polar Hourglass Rings (iconic Hubble figure-8 rose loops!)
      float rOutN = length(vec2(length(d.xz - vec2(0.06, 0.02)) - 0.70, (d.y - 0.42) * 1.35));
      float rOutS = length(vec2(length(d.xz + vec2(0.06, 0.02)) - 0.70, (d.y + 0.42) * 1.35));
      float outerRings = (exp(-pow(rOutN / 0.056, 2.0)) + exp(-pow(rOutS / 0.056, 2.0))) * (0.68 + 0.65 * turb) * sphereFade;

      // 3. Inner Expanding Debris "Keyhole" & JWST Hidden Neutron-Star Glow
      float debris = exp(-pow(length(d * vec3(1.42, 0.78, 1.30)) / 0.24, 2.0)) * (0.62 + 0.85 * turb);
      float nsCore = exp(-dot(d, d) * 95.0) * 3.8;

      float xWLocal = clamp(uWavelength - 1.0, 0.0, 1.0);
      emit += vec3(1.00, 0.50, 0.24) * eqRing * 4.8 * (1.0 - 0.65 * xWLocal);
      emit += vec3(1.00, 0.96, 0.84) * pearls * 15.5 * (1.0 - 0.55 * xWLocal);
      emit += vec3(0.98, 0.36, 0.54) * outerRings * 3.8 * (1.0 - 0.75 * xWLocal);
      emit += mix(vec3(0.30, 0.76, 1.00), vec3(1.00, 0.72, 0.56), turb) * debris * 3.2;
      emit += vec3(0.82, 0.96, 1.00) * nsCore;
      // In Chandra X-Ray (+2), the entire equatorial shock ring blazes in electric cyan-violet X-ray fire!
      emit += vec3(0.24, 0.76, 1.00) * (eqRing * 7.2 + pearls * 14.0 + nsCore * 2.5) * xWLocal;
      absorb = 0.0;
    }

    // ------------------------------------------------------------------
    // MODE 3: OMEGA CENTAURI (NGC 5139 · Globular Cluster Substrate)
    // Soft golden Plummer unresolved core light backing 32,000 resolved GPU stars!
    // ------------------------------------------------------------------
    else if (uMode == 3) {
      float plummer = pow(1.0 + (r / 0.28) * (r / 0.28), -2.4) * smoothstep(0.96, 0.42, r);
      vec3 col = mix(vec3(1.00, 0.80, 0.50), vec3(1.00, 0.96, 0.86), exp(-r * 4.5));
      emit += col * plummer * 2.85;
      absorb = 0.0;
    }

    // ------------------------------------------------------------------
    // MODE 4: KILONOVA NEUTRON STAR MERGER (GW170817 / GRB 170817A)
    // Spiraling neutron stars, golden-violet tidal tails, off-axis GRB jet & r-process shell!
    // ------------------------------------------------------------------
    else if (uMode == 4) {
      vec3 g = p;
      g.xy = rot2(-0.34) * g.xy;
      float rad = length(g.xz);
      float ang = atan(g.z, g.x);
      float turb = fbm(g * 5.2 - vec3(0.0, t * 0.25, 0.0));
      float rays = ridged(g * 8.0 - vec3(t * 0.4, 0.0, 0.0));

      // 1. Expanding r-process Gold-Forge Kilonova Shell:
      //    Lanthanide-poor hot blue polar wind + gold-forging crimson-amber equatorial ejecta!
      float polarMask = pow(abs(g.y) / max(r, 0.001), 1.4);
      float shellR = 0.34 + 0.04 * sin(t * 0.8);
      float shell = exp(-pow((r - shellR) / 0.14, 2.0)) * (0.65 + 0.75 * turb) * sphereFade;
      vec3 kilonovaCol = mix(vec3(1.00, 0.32, 0.14), vec3(0.32, 0.74, 1.00), polarMask);
      kilonovaCol = mix(kilonovaCol, vec3(1.00, 0.80, 0.32), (1.0 - polarMask) * 0.42 * turb);

      // 2. Twin Spiraling Tidal Ejecta Tails flung out by the inspiraling neutron stars!
      float spPhase = ang * 2.0 - rad * 9.5 + t * 2.2;
      float tidalArms = pow(0.5 + 0.5 * cos(spPhase), 3.0) * exp(-pow(g.y / 0.075, 2.0))
                      * smoothstep(0.06, 0.18, rad) * smoothstep(0.86, 0.42, rad) * (0.55 + 0.9 * rays);

      // 3. Blazing Relativistic Off-Axis Gamma-Ray / X-Ray Jet (GRB 170817A) along +/- Y axis!
      float jDist = length(g.xz);
      float jW = 0.018 + 0.095 * abs(g.y);
      float jet = exp(-pow(jDist / jW, 2.0)) * smoothstep(0.04, 0.12, abs(g.y))
                * smoothstep(0.95, 0.58, abs(g.y)) * (0.65 + 0.95 * rays);

      // 4. Twin Merging Neutron-Star Hearts orbiting tightly inside the core
      float orb = t * 4.8;
      vec3 ns1 = vec3(0.055 * cos(orb), 0.0, 0.055 * sin(orb));
      vec3 ns2 = -ns1;
      float cores = (exp(-dot(g - ns1, g - ns1) * 420.0) + exp(-dot(g - ns2, g - ns2) * 420.0)) * 6.5;

      emit += kilonovaCol * shell * 2.8;
      emit += vec3(1.00, 0.66, 0.24) * tidalArms * 2.9;
      emit += mix(vec3(0.58, 0.36, 1.00), vec3(0.88, 0.97, 1.00), exp(-pow(jDist / (jW * 0.45), 2.0))) * jet * 5.2;
      emit += vec3(0.86, 0.96, 1.00) * cores;
      absorb = 0.0;
    }

    // ------------------------------------------------------------------
    // MODE 5: THE COSMIC WEB & LANIAKEA SUPERCLUSTER
    // Luminous 3D cellular dark-matter filaments converging on the Great Attractor!
    // ------------------------------------------------------------------
    else {
      float filA = cosmicWebFilament(p * 3.4 + vec3(0.4, -0.2, 0.3));
      float filB = cosmicWebFilament(p * 6.2 - vec3(1.1, 0.7, -0.5)) * 0.55;
      float web = (filA + filB) * sphereFade;
      // Luminous Great Attractor Supercluster Nexus near the center!
      float attractor = exp(-r * r * 14.0) * 1.9 + exp(-r * 3.6) * 0.55;
      vec3 colFil = mix(vec3(0.24, 0.46, 1.00), vec3(0.76, 0.54, 1.00), filA);
      vec3 colNexus = vec3(1.00, 0.80, 0.46);
      emit += mix(colFil, colNexus, clamp(attractor * 0.55, 0.0, 1.0)) * web * 2.6;
      emit += colNexus * attractor * 0.95;
      absorb = 0.0;
    }

    // Multi-Wavelength EM Spectrum physical modulation!
    float irW = exp(-pow((uWavelength + 1.0) / 0.75, 2.0));
    float xW = clamp(uWavelength - 1.0, 0.0, 1.0);
    float origAbsorb = absorb;
    absorb *= max(0.08, 1.0 - 0.88 * irW - 0.70 * xW);
    emit += vec3(1.00, 0.60, 0.20) * origAbsorb * 0.14 * irW;

    if (uLens > 0.005) {
      float stand = 0.5 + 0.5 * sin(r * 22.0 - uTime * 0.9 + diffVal * 4.5 + uLemState * 3.14159);
      vec3 iptCol = iptSpectrum(r * 0.85 + diffVal * 0.55 + uCoherence * 0.25);
      float lum = max(max(emit.r, emit.g), emit.b);
      emit = mix(emit, iptCol * (lum * (0.85 + 0.75 * stand) + 0.14 * diffVal * smoothstep(0.95, 0.2, r)), uLens * 0.85);
    }

    return vec4(emit, absorb);
  }

  void main() {
    #include <logdepthbuf_fragment>

    vec3 ro = uCamLocal;
    vec3 rd = normalize(vLocalPos - uCamLocal);

    // Mode 1 (Einstein Cross) uses exact real-time gravitational ray-deflection!
    if (uMode == 1) {
      vec4 lensCol = renderEinsteinCross(ro, rd);
      if (lensCol.a < 0.004) discard;
      gl_FragColor = lensCol;
      return;
    }

    vec2 hit = intersectSphere(ro, rd, uRadius);
    if (hit.y < 0.0) discard;

    float tStart = max(0.0, hit.x);
    float tEnd = hit.y;
    const int MAX_STEPS = 96;
    int activeSteps = int(clamp(uQuality.x, 28.0, 96.0));
    float dt = (tEnd - tStart) / float(activeSteps);
    float ds = dt / uRadius;

    float jitter = fract(sin(dot(floor(gl_FragCoord.xy), vec2(127.1, 311.7))) * 43758.5453);
    float t = tStart + dt * (0.5 + (jitter - 0.5) * uQuality.y);

    vec3 acc = vec3(0.0);
    float trans = 1.0;

    for (int i = 0; i < MAX_STEPS; i++) {
      if (i >= activeSteps) break;
      vec3 p = (ro + rd * t) / uRadius;
      float r = length(p);
      if (r < 0.99) {
        vec2 uv = vec2(atan(p.z, p.x) / 6.2831853 + 0.5, asin(clamp(p.y / max(r, 0.0001), -1.0, 1.0)) / 3.1415926 + 0.5);
        float diffVal = texture2D(uDiffTex, uv).g;
        vec4 s = sampleShowstopper(p, diffVal, uTime);
        float sigmaT = s.a + 0.15 * max(s.r, max(s.g, s.b));
        acc += trans * s.rgb * ds * 1.18;
        trans *= exp(-sigmaT * ds * 1.45);
        if (trans < 0.015) break;
      }
      t += dt;
    }

    vec3 col = acc / (1.0 + acc * 0.62);
    float alpha = clamp((1.0 - trans) + max(col.r, max(col.g, col.b)) * 0.94, 0.0, 1.0) * uOpacity;
    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, alpha);
  }
`,Q=`
  #include <common>
  #include <logdepthbuf_pars_vertex>
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aKind;
  attribute float aPhase;

  uniform float uTime;
  uniform float uDpr;
  uniform float uOpacity;
  uniform float uWavelength;

  varying vec3 vColor;
  varying float vKind;
  varying float vTwinkle;
  varying float vOpacity;

  void main() {
    vColor = aColor;
    vKind = aKind;
    vOpacity = uOpacity;
    // Hidden embedded protostars (aKind ~ 0.6) surge dramatically in JWST IR (-1)!
    float irBoost = 1.0;
    if (aKind > 0.45 && aKind < 0.72) {
      float irAmt = exp(-pow((uWavelength + 1.0) / 0.75, 2.0));
      irBoost = 0.08 + 2.75 * irAmt;
    }
    vTwinkle = (0.88 + 0.12 * sin(uTime * 1.8 + aPhase * 6.28318)) * irBoost;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float dist = max(16.0, -mvPos.z);
    gl_PointSize = clamp(aSize * (172.0 / dist) * uDpr * sqrt(irBoost), 1.15, 16.0);
    gl_Position = projectionMatrix * mvPos;
    #include <logdepthbuf_vertex>
  }
`,H=`
  precision highp float;
  #include <common>
  #include <logdepthbuf_pars_fragment>

  varying vec3 vColor;
  varying float vKind;
  varying float vTwinkle;
  varying float vOpacity;

  void main() {
    #include <logdepthbuf_fragment>
    vec2 uv = gl_PointCoord * 2.0 - 1.0;
    float r2 = dot(uv, uv);
    if (r2 > 1.0) discard;

    float core = exp(-r2 * 34.0);
    float halo = exp(-r2 * 8.5) * 0.36;
    float spikes = 0.0;
    if (vKind > 0.78) {
      float sx = exp(-abs(uv.y) * 20.0) * exp(-abs(uv.x) * 3.0);
      float sy = exp(-abs(uv.x) * 20.0) * exp(-abs(uv.y) * 3.0);
      spikes = (sx + sy) * 0.58;
    }
    float gain = vKind > 0.78 ? 0.85 : 0.48;
    float intensity = (core * 1.2 + halo + spikes) * gain * vTwinkle;
    vec3 col = mix(vColor, vec3(1.0, 0.99, 0.96), clamp(core * 0.5, 0.0, 0.6));
    float alpha = clamp(intensity, 0.0, 0.95) * vOpacity;
    if (alpha < 0.008) discard;
    gl_FragColor = vec4(col * intensity, alpha);
  }
`;function V(v){let n=v>>>0;return function(){n=n+1831565813>>>0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function K(v,n){if(v!==0&&v!==3&&v!==5)return null;const e=V(8701+v*997),x=[],P=[],y=[],C=[],f=[],b=(o,i,t,a,s,l,p,g)=>{o*o+i*i+t*t>.96*.96||(x.push(o*n,i*n,t*n),P.push(a,s,l),y.push(p),C.push(g),f.push(e()))};if(v===0){for(let i=0;i<2400;i++){const t=(e()*2-1)*.92,a=(e()*2-1)*.92,s=(e()*2-1)*.65,l=e()<.42,p=e()<.03,[g,A,S]=l?[.68,.88,1]:[1,.88,.68];b(t,a,s,g,A,S,p?3.4+e()*2.8:1+e()*1.6,p?1:0)}const o=[[-.36,-.82,-.18,.54],[0,-.84,.1,.24],[.34,-.84,.4,-.06]];for(let i=0;i<700;i++){const t=o[i%3],a=e(),s=t[0]+(t[2]-t[0])*a+(e()-.5)*.14,l=t[1]+(t[3]-t[1])*a+(e()-.5)*.08,p=(e()-.5)*.12;b(s,l,p,1,.48+e()*.35,.24,1.8+e()*2.4,.6)}}else if(v===3)for(let i=0;i<32e3;i++){const t=.02+e()*.955,a=Math.min(.94,.28/Math.sqrt(Math.pow(t,-2/3)-1)),s=e()*Math.PI*2,l=Math.acos(2*e()-1),p=a*Math.sin(l)*Math.cos(s),g=a*Math.cos(l)*.9,A=a*Math.sin(l)*Math.sin(s),S=e();let w,r,u,h,m=0;S<.07?(w=.52,r=.8,u=1,h=2+Math.pow(e(),2.2)*3,h>4&&(m=1)):S<.24?(w=1,r=.58+e()*.18,u=.28+e()*.12,h=1.7+Math.pow(e(),2.4)*3.2,h>4.2&&(m=1)):(w=1,r=.88+e()*.1,u=.68+e()*.22,h=.95+Math.pow(e(),4.2)*2.2),b(p,g,A,w,r,u,h,m)}else if(v===5){const o=[];o.push([0,0,0]);for(let t=0;t<22;t++){const a=.22+e()*.64,s=e()*Math.PI*2,l=Math.acos(2*e()-1);o.push([a*Math.sin(l)*Math.cos(s),a*Math.cos(l),a*Math.sin(l)*Math.sin(s)])}const i=[];for(let t=0;t<o.length;t++)for(let a=t+1;a<o.length;a++)Math.hypot(o[t][0]-o[a][0],o[t][1]-o[a][1],o[t][2]-o[a][2])<.56&&i.push([o[t],o[a]]);for(let t=0;t<26e3;t++){let a,s,l,p=!1;if(t<4200){const r=o[t<1400?0:t%o.length],u=Math.pow(e(),1.8)*(t<1400?.18:.11),h=e()*Math.PI*2,m=Math.acos(2*e()-1);a=r[0]+u*Math.sin(m)*Math.cos(h),s=r[1]+u*Math.cos(m),l=r[2]+u*Math.sin(m)*Math.sin(h),p=!0}else{const r=i[t%i.length],u=e(),h=Math.sin(u*Math.PI)*.06,m=.022+.032*Math.sin(u*Math.PI);a=r[0][0]+(r[1][0]-r[0][0])*u+(e()-.5)*m*2+h*(r[0][1]-r[1][1]),s=r[0][1]+(r[1][1]-r[0][1])*u+(e()-.5)*m*2+h*(r[0][2]-r[1][2]),l=r[0][2]+(r[1][2]-r[0][2])*u+(e()-.5)*m*2}const[g,A,S]=p?[1,.84,.52]:e()<.58?[.56,.78,1]:[.84,.68,1],w=p&&e()<.04;b(a,s,l,g,A,S,w?3.2+e()*2.4:.95+Math.pow(e(),3.8)*2.1,w?1:0)}}const c=new q;c.setAttribute("position",new R(x,3)),c.setAttribute("aColor",new R(P,3)),c.setAttribute("aSize",new R(y,1)),c.setAttribute("aKind",new R(C,1)),c.setAttribute("aPhase",new R(f,1));const d=new E({vertexShader:Q,fragmentShader:H,uniforms:{uTime:{value:0},uDpr:{value:Math.min(2,typeof window<"u"&&window.devicePixelRatio||1)},uOpacity:{value:.96},uWavelength:{value:0}},transparent:!0,depthWrite:!1,blending:_}),M=new I(c,d);return M.renderOrder=2,M.frustumCulled=!1,{pts:M,geo:c,mat:d}}function Z(v,n={}){const e=n.radius??70,x=n.mode??0,P=n.diffusionSize??256,y=z(v,{size:P,seed:1618+x*71}),C=new O(e,48,32),f=new E({vertexShader:N,fragmentShader:j,uniforms:{uCamLocal:{value:new T},uQuality:L,uRadius:{value:e},uTime:{value:0},uLens:{value:n.initialLens??0},uOpacity:{value:n.opacity??.96},uCoherence:{value:.72},uLemState:{value:.5},uWavelength:{value:0},uMode:{value:x},uDiffTex:{value:y.texture}},transparent:!0,depthWrite:!1,side:D,blending:W}),b=new G(C,f);b.renderOrder=1,b.frustumCulled=!1;const c=new F;c.name="Showstopper_Mode"+x,c.add(b);const d=K(x,e);d&&(d.mat.uniforms.uOpacity.value=n.opacity??.96,c.add(d.pts));const M=new B,o=new T;let i=!0;return{object3D:c,get visible(){return i},set visible(t){i=!!t,c.visible=i},setLens(t){f.uniforms.uLens.value=Math.max(0,Math.min(1,t))},setOpacity(t){const a=Math.max(0,Math.min(1,t));f.uniforms.uOpacity.value=a,d&&(d.mat.uniforms.uOpacity.value=a)},tick(t,a={}){if(!i)return;const s=Math.min(.05,Math.max(.001,t||.016));f.uniforms.uTime.value+=s,d&&(d.mat.uniforms.uTime.value=f.uniforms.uTime.value);const l=a.coherence??.72,p=a.lemState??.5;f.uniforms.uCoherence.value=l,f.uniforms.uLemState.value=p;const g=k(l);y.step(1,g),f.uniforms.uDiffTex.value=y.texture,a.camera&&(c.updateWorldMatrix(!0,!1),M.copy(c.matrixWorld).invert(),o.copy(a.camera.position).applyMatrix4(M),f.uniforms.uCamLocal.value.copy(o))},dispose(){C.dispose(),f.dispose(),d&&(d.geo.dispose(),d.mat.dispose()),y.dispose()}}}export{Z as createShowstopperScene};
