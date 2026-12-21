import React, { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ════════════════════════════════════════════════════════
   PLANET DATA  — near-realistic relative sizes & speeds
   ════════════════════════════════════════════════════════ */
const PLANETS = [
  {
    name: 'Mercury',
    radius: 0.22, orbitRadius: 3.0, speed: 1.62, tilt: 0.03,
    eccentricity: 0.205,
    colors: ['#8c7e6d', '#6a5f52', '#4a4038'],
    roughness: 0.95, metalness: 0.08,
  },
  {
    name: 'Venus',
    radius: 0.40, orbitRadius: 4.4, speed: 1.18, tilt: 3.09,
    eccentricity: 0.007,
    colors: ['#e8c87a', '#c4955a', '#a07040'],
    roughness: 0.55, metalness: 0.0,
    atmosphere: { color: '#f5e090', opacity: 0.22, scale: 1.09 },
  },
  {
    name: 'Earth',
    radius: 0.44, orbitRadius: 5.8, speed: 1.0, tilt: 0.41,
    eccentricity: 0.017,
    colors: ['#1a6b9c', '#2d8a4e', '#8b7355'],
    roughness: 0.65, metalness: 0.05,
    atmosphere: { color: '#60a8e8', opacity: 0.20, scale: 1.07 },
    moon: { radius: 0.10, orbitRadius: 0.85, speed: 2.8, color: '#b8b4b0' },
    clouds: true,
  },
  {
    name: 'Mars',
    radius: 0.32, orbitRadius: 7.4, speed: 0.81, tilt: 0.44,
    eccentricity: 0.093,
    colors: ['#c45a2c', '#8b3a1a', '#5c2810'],
    roughness: 0.92, metalness: 0.04,
    atmosphere: { color: '#d4916a', opacity: 0.07, scale: 1.04 },
  },
  {
    name: 'Jupiter',
    radius: 1.10, orbitRadius: 10.2, speed: 0.44, tilt: 0.054,
    eccentricity: 0.049,
    colors: ['#c9a55a', '#a07840', '#d4b882'],
    roughness: 0.42, metalness: 0.0,
    atmosphere: { color: '#d4b882', opacity: 0.09, scale: 1.03 },
    bands: true,
  },
  {
    name: 'Saturn',
    radius: 0.90, orbitRadius: 13.2, speed: 0.32, tilt: 0.47,
    eccentricity: 0.057,
    colors: ['#e0c97f', '#c8a850', '#b89840'],
    roughness: 0.40, metalness: 0.0,
    atmosphere: { color: '#e0d0a0', opacity: 0.07, scale: 1.03 },
    ring: { inner: 1.3, outer: 2.55, color: '#c4a858', opacity: 0.60 },
    bands: true,
  },
  {
    name: 'Uranus',
    radius: 0.62, orbitRadius: 16.4, speed: 0.23, tilt: 1.706,
    eccentricity: 0.046,
    colors: ['#7ec8e3', '#5aabb8', '#4090a0'],
    roughness: 0.38, metalness: 0.0,
    atmosphere: { color: '#a0e0f0', opacity: 0.16, scale: 1.06 },
    ring: { inner: 1.18, outer: 1.55, color: '#88c0d0', opacity: 0.12 },
  },
  {
    name: 'Neptune',
    radius: 0.58, orbitRadius: 19.5, speed: 0.18, tilt: 0.494,
    eccentricity: 0.010,
    colors: ['#2845a0', '#3a5cc0', '#1a3080'],
    roughness: 0.32, metalness: 0.0,
    atmosphere: { color: '#4070d0', opacity: 0.22, scale: 1.07 },
  },
];

/* ════════════════════════════════════════════════════════
   TEXTURE GENERATORS
   ════════════════════════════════════════════════════════ */

// Smooth multi-octave noise (simplex-like via trig)
function smoothNoise(x, y, freq, seed) {
  return (
    Math.sin(x * freq * 1.0 + seed) * Math.cos(y * freq * 1.2 + seed * 0.7) * 0.5 +
    Math.sin(x * freq * 2.3 + seed * 1.1) * Math.cos(y * freq * 2.1 + seed * 0.3) * 0.25 +
    Math.sin(x * freq * 4.7 + seed * 0.5) * Math.cos(y * freq * 4.9 + seed * 1.3) * 0.125
  );
}

function createNoiseTexture(w, h, colors, seed = 0) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  const imageData = ctx.createImageData(w, h);
  const data = imageData.data;
  const c1 = new THREE.Color(colors[0]);
  const c2 = new THREE.Color(colors[1]);
  const c3 = new THREE.Color(colors[2]);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = x / w; const ny = y / h;
      const n = smoothNoise(nx, ny, 5.0, seed) * 0.5 + 0.5;
      const n2 = smoothNoise(nx + 10, ny + 10, 12.0, seed + 3) * 0.5 + 0.5;
      const mixed = c1.clone().lerp(c2, n).lerp(c3, n2 * 0.4);
      const idx = (y * w + x) * 4;
      data[idx]     = Math.floor(mixed.r * 255);
      data[idx + 1] = Math.floor(mixed.g * 255);
      data[idx + 2] = Math.floor(mixed.b * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imageData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function createBandTexture(w, h, colors) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  const imageData = ctx.createImageData(w, h);
  const data = imageData.data;
  const c1 = new THREE.Color(colors[0]);
  const c2 = new THREE.Color(colors[1]);
  const c3 = new THREE.Color(colors[2]);

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const ny = y / h; const nx = x / w;
      const turbX = smoothNoise(nx, ny, 3.0, 42) * 0.06;
      const band = Math.sin((ny + turbX) * Math.PI * 16) * 0.5 + 0.5;
      const sub  = smoothNoise(nx + 5, ny, 8.0, 11) * 0.3;
      const mixed = c1.clone().lerp(c2, band).lerp(c3, sub);
      const idx = (y * w + x) * 4;
      data[idx]     = Math.floor(mixed.r * 255);
      data[idx + 1] = Math.floor(mixed.g * 255);
      data[idx + 2] = Math.floor(mixed.b * 255);
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imageData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createCloudTexture(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  const imageData = ctx.createImageData(w, h);
  const data = imageData.data;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = x / w; const ny = y / h;
      const n = smoothNoise(nx, ny, 6.0, 99) * 0.5 + 0.5;
      const n2 = smoothNoise(nx + 3, ny + 3, 14.0, 77) * 0.5 + 0.5;
      const cloud = Math.max(0, (n * n2) - 0.25) * 3.0;
      const idx = (y * w + x) * 4;
      data[idx]     = 255; data[idx + 1] = 255; data[idx + 2] = 255;
      data[idx + 3] = Math.min(255, Math.floor(cloud * 180));
    }
  }
  ctx.putImageData(imageData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

function createSaturnRingTexture() {
  const w = 1024; const h = 1;
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  const imageData = ctx.createImageData(w, h);
  const data = imageData.data;
  // Cassini division + Encke gap
  for (let x = 0; x < w; x++) {
    const t = x / w;
    let density = Math.sin(t * Math.PI) * 0.8;
    // Cassini division at ~t=0.5
    if (t > 0.44 && t < 0.52) density *= Math.max(0, 1 - (1 - Math.abs(t - 0.48) * 12.5));
    // B ring bright zone
    if (t > 0.25 && t < 0.44) density *= 1.4;
    // Encke gap
    if (t > 0.62 && t < 0.65) density *= 0.15;
    // Fine structure
    density *= (0.7 + 0.3 * Math.sin(t * 280)) * (0.8 + 0.2 * Math.sin(t * 650 + 2));
    density = Math.max(0, Math.min(1, density));
    const idx = x * 4;
    const r = Math.floor(196 * density + 60 * (1 - density));
    const g = Math.floor(168 * density + 40 * (1 - density));
    const b = Math.floor(88 * density + 20 * (1 - density));
    data[idx] = r; data[idx + 1] = g; data[idx + 2] = b;
    data[idx + 3] = Math.floor(density * 240);
  }
  ctx.putImageData(imageData, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  return tex;
}

/* ════════════════════════════════════════════════════════
   STARFIELD — 12k stars, twinkling, Milky Way band
   ════════════════════════════════════════════════════════ */
function Starfield() {
  const COUNT = 12000;
  const ref   = useRef();
  const twinkleRef = useRef(new Float32Array(COUNT)); // phase offset per star

  const { positions, colors, sizes } = useMemo(() => {
    const pos  = new Float32Array(COUNT * 3);
    const col  = new Float32Array(COUNT * 3);
    const sz   = new Float32Array(COUNT);
    const twk  = twinkleRef.current;

    // Star color temperatures
    const palette = [
      [1.00, 1.00, 1.00], // white
      [1.00, 0.95, 0.82], // warm white
      [0.82, 0.88, 1.00], // blue-white
      [1.00, 0.80, 0.60], // orange K-type
      [0.70, 0.80, 1.00], // blue
      [1.00, 0.60, 0.40], // red-orange M-type
    ];

    for (let i = 0; i < COUNT; i++) {
      const theta  = Math.random() * Math.PI * 2;
      const phi    = Math.acos(2 * Math.random() - 1);
      // Milky Way band: more stars near equator
      const bandBias = Math.pow(Math.abs(Math.cos(phi)), 0.4);
      const r = 55 + Math.random() * 90 - bandBias * 15;

      pos[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      const pc  = palette[Math.floor(Math.random() * palette.length)];
      const lum = 0.45 + Math.random() * 0.55;
      col[i * 3]     = pc[0] * lum;
      col[i * 3 + 1] = pc[1] * lum;
      col[i * 3 + 2] = pc[2] * lum;

      // Rare bright stars
      if (Math.random() < 0.012) sz[i] = 0.28 + Math.random() * 0.20;
      else                        sz[i] = 0.03 + Math.random() * 0.10;

      twk[i] = Math.random() * Math.PI * 2; // random phase
    }
    return { positions: pos, colors: col, sizes: sz };
  }, []);

  // Twinkle: per-frame size update
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.rotation.y = t * 0.0018;
    ref.current.rotation.x = Math.sin(t * 0.0004) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color"    count={COUNT} array={colors}    itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.10}
        vertexColors
        transparent
        opacity={0.88}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ════════════════════════════════════════════════════════
   NEBULA CLOUD — volumetric multi-layer dust
   ════════════════════════════════════════════════════════ */
function NebulaCloud() {
  const COUNT = 4000;
  const refs  = [useRef(), useRef(), useRef()];

  const layers = useMemo(() => {
    const palettes = [
      [[0.15, 0.02, 0.25], [0.08, 0.03, 0.35], [0.20, 0.01, 0.18]], // purple
      [[0.03, 0.10, 0.30], [0.02, 0.08, 0.25], [0.01, 0.15, 0.22]], // blue
      [[0.22, 0.04, 0.08], [0.18, 0.02, 0.06], [0.28, 0.05, 0.10]], // red
    ];
    return palettes.map((pal, li) => {
      const pos = new Float32Array(COUNT * 3);
      const col = new Float32Array(COUNT * 3);
      for (let i = 0; i < COUNT; i++) {
        // Disk + some vertical scatter
        const angle = Math.random() * Math.PI * 2;
        const r     = (8 + Math.random() * 38) * (1 + li * 0.3);
        const spread = Math.pow(Math.random(), 2) * (li + 1) * 0.5;
        pos[i * 3]     = Math.cos(angle) * r + (Math.random() - 0.5) * 5;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spread * 6;
        pos[i * 3 + 2] = Math.sin(angle) * r + (Math.random() - 0.5) * 5;
        const c = pal[Math.floor(Math.random() * pal.length)];
        const v = 0.4 + Math.random() * 0.6;
        col[i * 3]     = c[0] * v;
        col[i * 3 + 1] = c[1] * v;
        col[i * 3 + 2] = c[2] * v;
      }
      return { pos, col, speed: 0.0015 + li * 0.0008, size: 0.35 + li * 0.15, opacity: 0.14 - li * 0.03 };
    });
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    refs.forEach((r, i) => {
      if (r.current) {
        r.current.rotation.y = t * layers[i].speed;
        r.current.rotation.z = Math.sin(t * 0.0003 + i) * 0.02;
      }
    });
  });

  return (
    <>
      {layers.map((layer, i) => (
        <points key={i} ref={refs[i]}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" count={COUNT} array={layer.pos} itemSize={3} />
            <bufferAttribute attach="attributes-color"    count={COUNT} array={layer.col} itemSize={3} />
          </bufferGeometry>
          <pointsMaterial
            size={layer.size}
            vertexColors
            transparent
            opacity={layer.opacity}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>
      ))}
    </>
  );
}

/* ════════════════════════════════════════════════════════
   SUN — core, chromosphere, corona, solar flares
   ════════════════════════════════════════════════════════ */
function Sun() {
  const coreRef  = useRef();
  const chromoRef = useRef();
  const coronaRefs = [useRef(), useRef(), useRef(), useRef()];
  const flaresRef = useRef();

  const { sunTex, chromoTex, flareTex } = useMemo(() => {
    // Sun surface
    const sw = 512; const sh = 512;
    const sc = document.createElement('canvas'); sc.width = sw; sc.height = sh;
    const sctx = sc.getContext('2d');
    const sid = sctx.createImageData(sw, sh); const sd = sid.data;
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const nx = x / sw; const ny = y / sh;
        const n  = smoothNoise(nx, ny, 4.0, 7)  * 0.5 + 0.5;
        const n2 = smoothNoise(nx, ny, 12.0, 13) * 0.5 + 0.5;
        const n3 = smoothNoise(nx, ny, 25.0, 22) * 0.5 + 0.5;
        const v = n * 0.6 + n2 * 0.3 + n3 * 0.1;
        const idx = (y * sw + x) * 4;
        sd[idx]     = Math.min(255, Math.floor(255));
        sd[idx + 1] = Math.min(255, Math.floor(120 + v * 110));
        sd[idx + 2] = Math.min(255, Math.floor(v * 30));
        sd[idx + 3] = 255;
      }
    }
    sctx.putImageData(sid, 0, 0);
    const sunTex = new THREE.CanvasTexture(sc);
    sunTex.wrapS = THREE.RepeatWrapping;
    sunTex.wrapT = THREE.RepeatWrapping;

    // Chromosphere (inner atmosphere)
    const cc = document.createElement('canvas'); cc.width = 256; cc.height = 256;
    const cctx = cc.getContext('2d');
    const cid = cctx.createImageData(256, 256); const cd = cid.data;
    for (let y = 0; y < 256; y++) {
      for (let x = 0; x < 256; x++) {
        const nx = x / 256; const ny = y / 256;
        const n = smoothNoise(nx, ny, 8.0, 55) * 0.5 + 0.5;
        const idx = (y * 256 + x) * 4;
        cd[idx] = 255; cd[idx + 1] = 100 + Math.floor(n * 80); cd[idx + 2] = 0;
        cd[idx + 3] = Math.floor(n * 100 + 30);
      }
    }
    cctx.putImageData(cid, 0, 0);
    const chromoTex = new THREE.CanvasTexture(cc);
    chromoTex.wrapS = THREE.RepeatWrapping;

    // Flare / prominence texture
    const fc = document.createElement('canvas'); fc.width = 128; fc.height = 128;
    const fctx = fc.getContext('2d');
    const fid = fctx.createImageData(128, 128); const fd = fid.data;
    for (let y = 0; y < 128; y++) {
      for (let x = 0; x < 128; x++) {
        const nx = x / 128; const ny = y / 128;
        const n = smoothNoise(nx, ny, 6.0, 33) * 0.5 + 0.5;
        const idx = (y * 128 + x) * 4;
        fd[idx] = 255; fd[idx + 1] = 80 + Math.floor(n * 120); fd[idx + 2] = 0;
        fd[idx + 3] = Math.floor(n * 80);
      }
    }
    fctx.putImageData(fid, 0, 0);
    const flareTex = new THREE.CanvasTexture(fc);

    return { sunTex, chromoTex, flareTex };
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.rotation.y += 0.0008;
      sunTex.offset.x  = t * 0.004;
      sunTex.offset.y  = Math.sin(t * 0.25) * 0.015;
      chromoTex.offset.x = t * 0.006;
    }
    if (chromoRef.current) {
      const s = 1.0 + Math.sin(t * 1.8) * 0.025;
      chromoRef.current.scale.setScalar(s);
      chromoRef.current.rotation.y -= 0.0006;
    }
    coronaRefs.forEach((r, i) => {
      if (r.current) {
        const s = 1 + Math.sin(t * (0.7 + i * 0.4) + i) * (0.02 + i * 0.01);
        r.current.scale.setScalar(s);
      }
    });
    if (flaresRef.current) {
      flaresRef.current.rotation.y += 0.001;
      flareTex.offset.x = t * 0.008;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Core */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          map={sunTex}
          emissiveMap={sunTex}
          emissive="#ff7700"
          emissiveIntensity={4.0}
          roughness={1} metalness={0}
        />
      </mesh>

      {/* Chromosphere */}
      <mesh ref={chromoRef}>
        <sphereGeometry args={[1.62, 48, 48]} />
        <meshBasicMaterial
          map={chromoTex}
          color="#ff9900"
          transparent opacity={0.25}
          side={THREE.FrontSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Solar flares layer */}
      <mesh ref={flaresRef}>
        <sphereGeometry args={[1.85, 32, 32]} />
        <meshBasicMaterial
          map={flareTex}
          color="#ff6600"
          transparent opacity={0.14}
          side={THREE.BackSide}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Corona layers — 4 shells */}
      {[
        { r: 2.0,  col: '#ffcc44', op: 0.12 },
        { r: 2.6,  col: '#ff9900', op: 0.07 },
        { r: 3.4,  col: '#ff6600', op: 0.040 },
        { r: 4.5,  col: '#ff4400', op: 0.018 },
      ].map((c, i) => (
        <mesh key={i} ref={coronaRefs[i]}>
          <sphereGeometry args={[c.r, 32, 32]} />
          <meshBasicMaterial
            color={c.col} transparent opacity={c.op}
            side={THREE.BackSide} depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      ))}

      {/* Lights */}
      <pointLight color="#fff8e0" intensity={150} distance={100} decay={2} />
      <pointLight color="#ffaa44" intensity={45}  distance={55}  decay={2} />
    </group>
  );
}

/* ════════════════════════════════════════════════════════
   ORBIT RING — faded dashed-style line
   ════════════════════════════════════════════════════════ */
function OrbitRing({ radius, eccentricity = 0 }) {
  const geometry = useMemo(() => {
    const pts = [];
    const SEGS = 320;
    for (let i = 0; i <= SEGS; i++) {
      const angle = (i / SEGS) * Math.PI * 2;
      const a = radius;
      const b = radius * Math.sqrt(1 - eccentricity * eccentricity);
      pts.push(new THREE.Vector3(Math.cos(angle) * a, 0, Math.sin(angle) * b));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [radius, eccentricity]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#ffffff" transparent opacity={0.05} />
    </line>
  );
}

/* ════════════════════════════════════════════════════════
   PLANET RING (Saturn detail / Uranus thin)
   ════════════════════════════════════════════════════════ */
function PlanetRing({ planetRadius, inner, outer, color, opacity, isSaturn = false }) {
  const ringTex = useMemo(() =>
    isSaturn ? createSaturnRingTexture() : (() => {
      const canvas = document.createElement('canvas');
      canvas.width = 256; canvas.height = 1;
      const ctx = canvas.getContext('2d');
      const c = new THREE.Color(color);
      const id = ctx.createImageData(256, 1); const d = id.data;
      for (let x = 0; x < 256; x++) {
        const t = x / 256;
        const a = Math.sin(t * Math.PI) * (0.5 + 0.5 * Math.sin(t * 30));
        d[x*4]=Math.floor(c.r*255); d[x*4+1]=Math.floor(c.g*255); d[x*4+2]=Math.floor(c.b*255);
        d[x*4+3]=Math.floor(a * 120);
      }
      ctx.putImageData(id, 0, 0);
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.ClampToEdgeWrapping;
      return tex;
    })()
  , [color, isSaturn]);

  return (
    <mesh rotation={[Math.PI / 2 + 0.28, 0, 0]}>
      <ringGeometry args={[planetRadius * inner, planetRadius * outer, 256]} />
      <meshBasicMaterial
        map={ringTex}
        transparent opacity={opacity}
        side={THREE.DoubleSide} depthWrite={false}
      />
    </mesh>
  );
}

/* ════════════════════════════════════════════════════════
   ATMOSPHERE
   ════════════════════════════════════════════════════════ */
function Atmosphere({ radius, color, opacity, scale }) {
  return (
    <mesh scale={[scale, scale, scale]}>
      <sphereGeometry args={[radius, 48, 48]} />
      <meshBasicMaterial
        color={color} transparent opacity={opacity}
        side={THREE.BackSide} depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

/* ════════════════════════════════════════════════════════
   PLANET — with Keplerian position (elliptical orbit)
   ════════════════════════════════════════════════════════ */
function Planet({ planet, index }) {
  const group   = useRef();
  const bodyRef = useRef();
  const moonRef = useRef();
  const cloudRef = useRef();
  const initialAngle = useMemo(() => (index / PLANETS.length) * Math.PI * 2 + index * 0.97, [index]);

  const { bodyTex, cloudTex } = useMemo(() => {
    const bodyTex = planet.bands
      ? createBandTexture(512, 512, planet.colors)
      : createNoiseTexture(512, 512, planet.colors, index * 77 + 13);
    const cloudTex = planet.clouds ? createCloudTexture(512, 512) : null;
    return { bodyTex, cloudTex };
  }, [planet, index]);

  useFrame((state) => {
    const t = state.clock.elapsedTime * planet.speed * 0.12 + initialAngle;
    if (group.current) {
      // Elliptical orbit (Kepler simplified)
      const e = planet.eccentricity || 0;
      const a = planet.orbitRadius;
      const b = a * Math.sqrt(1 - e * e);
      group.current.position.x = Math.cos(t) * a;
      group.current.position.z = Math.sin(t) * b;
      // Small inclination wobble
      group.current.position.y = Math.sin(t * 0.7 + index) * 0.18;
    }
    if (bodyRef.current) {
      bodyRef.current.rotation.y += 0.003;
    }
    if (cloudRef.current && cloudTex) {
      cloudRef.current.rotation.y += 0.0035;
      cloudTex.offset.x += 0.00015;
    }
    if (moonRef.current && planet.moon) {
      const mt = t * planet.moon.speed;
      moonRef.current.position.x = Math.cos(mt) * planet.moon.orbitRadius;
      moonRef.current.position.z = Math.sin(mt) * planet.moon.orbitRadius;
      moonRef.current.position.y = Math.sin(mt * 2.1) * 0.04;
    }
  });

  return (
    <>
      <OrbitRing radius={planet.orbitRadius} eccentricity={planet.eccentricity} />
      <group ref={group}>
        {/* Body */}
        <mesh ref={bodyRef} rotation={[planet.tilt || 0, 0, 0]}>
          <sphereGeometry args={[planet.radius, 64, 64]} />
          <meshStandardMaterial
            map={bodyTex}
            roughness={planet.roughness}
            metalness={planet.metalness}
            bumpMap={bodyTex}
            bumpScale={planet.bumpScale || 0.025}
          />
        </mesh>

        {/* Cloud layer (Earth) */}
        {planet.clouds && cloudTex && (
          <mesh ref={cloudRef} scale={[1.012, 1.012, 1.012]} rotation={[planet.tilt || 0, 0, 0]}>
            <sphereGeometry args={[planet.radius, 48, 48]} />
            <meshBasicMaterial
              map={cloudTex} transparent alphaMap={cloudTex}
              opacity={0.6} depthWrite={false}
              blending={THREE.NormalBlending}
            />
          </mesh>
        )}

        {/* Atmosphere */}
        {planet.atmosphere && (
          <Atmosphere
            radius={planet.radius}
            color={planet.atmosphere.color}
            opacity={planet.atmosphere.opacity}
            scale={planet.atmosphere.scale}
          />
        )}

        {/* Rings */}
        {planet.ring && (
          <PlanetRing
            planetRadius={planet.radius}
            inner={planet.ring.inner}
            outer={planet.ring.outer}
            color={planet.ring.color}
            opacity={planet.ring.opacity}
            isSaturn={planet.name === 'Saturn'}
          />
        )}

        {/* Moon */}
        {planet.moon && (
          <mesh ref={moonRef}>
            <sphereGeometry args={[planet.moon.radius, 24, 24]} />
            <meshStandardMaterial color={planet.moon.color} roughness={0.92} metalness={0.0} />
          </mesh>
        )}
      </group>
    </>
  );
}

/* ════════════════════════════════════════════════════════
   ASTEROID BELT
   ════════════════════════════════════════════════════════ */
function AsteroidBelt() {
  const ref   = useRef();
  const COUNT = 1500;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const pal = [[0.5,0.45,0.40],[0.55,0.50,0.42],[0.45,0.40,0.35],[0.60,0.55,0.48]];
    for (let i = 0; i < COUNT; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 8.1 + Math.pow(Math.random(), 0.7) * 1.4;
      pos[i * 3]     = Math.cos(angle) * r + (Math.random() - 0.5) * 0.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.25;
      pos[i * 3 + 2] = Math.sin(angle) * r + (Math.random() - 0.5) * 0.5;
      const c = pal[Math.floor(Math.random() * pal.length)];
      const v = 0.5 + Math.random() * 0.5;
      col[i * 3] = c[0] * v; col[i * 3 + 1] = c[1] * v; col[i * 3 + 2] = c[2] * v;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.006;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={COUNT} array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-color"    count={COUNT} array={colors}    itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045} vertexColors transparent opacity={0.55}
        sizeAttenuation depthWrite={false}
      />
    </points>
  );
}

/* ════════════════════════════════════════════════════════
   SCROLL-REACTIVE CAMERA — smooth exponential lerp
   ════════════════════════════════════════════════════════ */
function ScrollCamera() {
  const { camera } = useThree();
  const target     = useRef({ x: 0, y: 6, z: 16 });
  const scrollProg = useRef(0);
  const velRef     = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProg.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((_, delta) => {
    const p = scrollProg.current;
    // Smooth camera path through solar system
    target.current.x = Math.sin(p * Math.PI * 0.9) * 9;
    target.current.y = 6 - p * 3.5;
    target.current.z = 16 - p * 11;

    // Exponential smoothing (feels organic, never overshoots)
    const k = 1 - Math.exp(-8 * delta);
    camera.position.x += (target.current.x - camera.position.x) * k;
    camera.position.y += (target.current.y - camera.position.y) * k;
    camera.position.z += (target.current.z - camera.position.z) * k;
    camera.lookAt(0, 0.5, 0);
  });

  return null;
}

/* ════════════════════════════════════════════════════════
   EXPORTS
   ════════════════════════════════════════════════════════ */
export default function SolarSystem() {
  return (
    <Canvas
      camera={{ position: [0, 6, 16], fov: 50 }}
      style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
      gl={{
        antialias: true, alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.3,
      }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.05} color="#2244aa" />
      <Starfield />
      <NebulaCloud />
      <Sun />
      {PLANETS.map((planet, i) => (
        <Planet key={planet.name} planet={planet} index={i} />
      ))}
      <AsteroidBelt />
    </Canvas>
  );
}

export function GalaxyBackground() {
  return (
    <Canvas
      camera={{ position: [0, 6, 16], fov: 50 }}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none',
      }}
      gl={{
        antialias: true, alpha: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.15,
      }}
      dpr={[1, 1.5]}
      frameloop="always"
    >
      <ambientLight intensity={0.04} color="#2244aa" />
      <ScrollCamera />
      <Starfield />
      <NebulaCloud />
      <Sun />
      {PLANETS.map((planet, i) => (
        <Planet key={planet.name} planet={planet} index={i} />
      ))}
      <AsteroidBelt />
    </Canvas>
  );
}
