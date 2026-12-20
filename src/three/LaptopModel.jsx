import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Generates a high-resolution developer-themed IDE screen texture on an offscreen canvas.
 * This keeps the 3D laptop completely self-contained with zero external image dependencies.
 */
function createScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  // Deep editor background
  const bgGrad = ctx.createLinearGradient(0, 0, 1024, 640);
  bgGrad.addColorStop(0, '#070b18');
  bgGrad.addColorStop(0.55, '#0b1022');
  bgGrad.addColorStop(1, '#091329');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 640);

  // Subtle ambient glow inside screen
  const glowA = ctx.createRadialGradient(840, 120, 20, 840, 120, 380);
  glowA.addColorStop(0, 'rgba(34, 211, 238, 0.22)');
  glowA.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = glowA;
  ctx.fillRect(0, 0, 1024, 640);

  const glowB = ctx.createRadialGradient(220, 500, 20, 220, 500, 360);
  glowB.addColorStop(0, 'rgba(139, 92, 246, 0.22)');
  glowB.addColorStop(1, 'rgba(139, 92, 246, 0)');
  ctx.fillStyle = glowB;
  ctx.fillRect(0, 0, 1024, 640);

  // Top title bar
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 1024, 42);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
  ctx.fillRect(0, 42, 1024, 1);

  // Window traffic dots
  const dots = ['#fb7185', '#fbbf24', '#34d399'];
  dots.forEach((c, i) => {
    ctx.beginPath();
    ctx.fillStyle = c;
    ctx.arc(28 + i * 24, 21, 6.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Active tab
  ctx.fillStyle = '#141e36';
  ctx.fillRect(118, 8, 220, 34);
  ctx.fillStyle = '#22d3ee';
  ctx.fillRect(118, 8, 220, 2.5);
  ctx.font = '600 15px "JetBrains Mono", monospace';
  ctx.fillStyle = '#e2e8f0';
  ctx.fillText('ArchaPortfolio.jsx', 138, 30);

  // Secondary tab
  ctx.font = '500 14px "JetBrains Mono", monospace';
  ctx.fillStyle = '#64748b';
  ctx.fillText('LaptopScene.jsx', 362, 30);

  // Explorer sidebar
  ctx.fillStyle = 'rgba(10, 15, 30, 0.85)';
  ctx.fillRect(0, 43, 210, 597);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.fillRect(210, 43, 1, 597);

  ctx.font = '600 12px "Inter", sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText('EXPLORER', 22, 78);

  const files = [
    { name: 'src/', indent: 0, color: '#94a3b8' },
    { name: 'components/', indent: 1, color: '#94a3b8' },
    { name: 'Navbar.jsx', indent: 2, color: '#cbd5e1' },
    { name: 'ProjectCard.jsx', indent: 2, color: '#cbd5e1' },
    { name: 'three/', indent: 1, color: '#94a3b8' },
    { name: 'LaptopScene.jsx', indent: 2, color: '#22d3ee' },
    { name: 'sections/', indent: 1, color: '#94a3b8' },
    { name: 'Hero.jsx', indent: 2, color: '#a78bfa' },
    { name: 'Projects.jsx', indent: 2, color: '#cbd5e1' },
    { name: 'data/', indent: 1, color: '#94a3b8' },
    { name: 'skills.js', indent: 2, color: '#fde047' },
    { name: 'projects.js', indent: 2, color: '#fde047' },
    { name: 'package.json', indent: 0, color: '#86efac' },
  ];

  ctx.font = '500 14px "JetBrains Mono", monospace';
  files.forEach((file, idx) => {
    const y = 112 + idx * 31;
    if (file.name === 'LaptopScene.jsx') {
      ctx.fillStyle = 'rgba(34, 211, 238, 0.12)';
      ctx.fillRect(10, y - 18, 190, 26);
    }
    ctx.fillStyle = file.color;
    ctx.fillText(file.name, 22 + file.indent * 18, y);
  });

  // Code lines with syntax highlighting
  const codeLines = [
    [
      { text: 'const ', color: '#c084fc' },
      { text: 'developer', color: '#38bdf8' },
      { text: ' = {', color: '#e2e8f0' },
    ],
    [
      { text: '  name', color: '#93c5fd' },
      { text: ': ', color: '#e2e8f0' },
      { text: '"Archa Sundar"', color: '#6ee7b7' },
      { text: ',', color: '#94a3b8' },
    ],
    [
      { text: '  role', color: '#93c5fd' },
      { text: ': ', color: '#e2e8f0' },
      { text: '"Creative Web Developer"', color: '#6ee7b7' },
      { text: ',', color: '#94a3b8' },
    ],
    [
      { text: '  stack', color: '#93c5fd' },
      { text: ': [', color: '#e2e8f0' },
      { text: '"React"', color: '#fde047' },
      { text: ', ', color: '#94a3b8' },
      { text: '"Node.js"', color: '#fde047' },
      { text: ', ', color: '#94a3b8' },
      { text: '"MongoDB"', color: '#fde047' },
      { text: '],', color: '#e2e8f0' },
    ],
    [
      { text: '  focus', color: '#93c5fd' },
      { text: ': ', color: '#e2e8f0' },
      { text: '"Interactive UI & 3D Web"', color: '#6ee7b7' },
    ],
    [{ text: '};', color: '#e2e8f0' }],
    [],
    [
      { text: 'export function ', color: '#c084fc' },
      { text: 'BuildExperience', color: '#22d3ee' },
      { text: '() {', color: '#e2e8f0' },
    ],
    [
      { text: '  return (', color: '#c084fc' },
    ],
    [
      { text: '    <Portfolio ', color: '#60a5fa' },
      { text: 'theme', color: '#a78bfa' },
      { text: '=', color: '#e2e8f0' },
      { text: '"futuristic"', color: '#6ee7b7' },
      { text: '>', color: '#60a5fa' },
    ],
    [
      { text: '      <Hero ', color: '#60a5fa' },
      { text: 'interactive3D', color: '#a78bfa' },
      { text: ' />', color: '#60a5fa' },
    ],
    [
      { text: '      <Projects ', color: '#60a5fa' },
      { text: 'motion', color: '#a78bfa' },
      { text: '={', color: '#e2e8f0' },
      { text: 'true', color: '#fb923c' },
      { text: '} />', color: '#60a5fa' },
    ],
    [
      { text: '    </Portfolio>', color: '#60a5fa' },
    ],
    [{ text: '  );', color: '#e2e8f0' }],
    [{ text: '}', color: '#e2e8f0' }],
  ];

  ctx.font = '500 18px "JetBrains Mono", monospace';
  codeLines.forEach((tokens, lineIdx) => {
    const y = 92 + lineIdx * 28;
    // Line number
    ctx.fillStyle = '#475569';
    ctx.fillText(String(lineIdx + 1).padStart(2, ' '), 232, y);

    let x = 278;
    tokens.forEach((token) => {
      ctx.fillStyle = token.color;
      ctx.fillText(token.text, x, y);
      x += ctx.measureText(token.text).width;
    });
  });

  // Blinking-style cursor bar
  ctx.fillStyle = '#22d3ee';
  ctx.fillRect(298, 464, 3, 22);

  // Subtle glowing mini terminal panel at bottom right
  ctx.fillStyle = 'rgba(5, 8, 20, 0.92)';
  ctx.fillRect(211, 520, 813, 120);
  ctx.fillStyle = 'rgba(139, 92, 246, 0.45)';
  ctx.fillRect(211, 520, 813, 2);

  ctx.font = '600 13px "JetBrains Mono", monospace';
  ctx.fillStyle = '#94a3b8';
  ctx.fillText('TERMINAL', 238, 548);
  ctx.fillStyle = '#22d3ee';
  ctx.fillText('❯ npm run dev', 238, 578);
  ctx.fillStyle = '#34d399';
  ctx.fillText('✓ VITE ready  •  Portfolio live at localhost:5173', 238, 608);

  // Right-side status badge inside screen
  ctx.fillStyle = 'rgba(139, 92, 246, 0.16)';
  ctx.strokeStyle = 'rgba(167, 139, 250, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(790, 62, 205, 86, 14);
  ctx.fill();
  ctx.stroke();
  ctx.font = '600 12px "JetBrains Mono", monospace';
  ctx.fillStyle = '#a78bfa';
  ctx.fillText('LIVE STATUS', 812, 88);
  ctx.font = '700 18px "Space Grotesk", sans-serif';
  ctx.fillStyle = '#f8fafc';
  ctx.fillText('MERN + 3D UI', 812, 114);
  ctx.font = '500 12px "Inter", sans-serif';
  ctx.fillStyle = '#34d399';
  ctx.fillText('● Open to opportunities', 812, 135);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Interactive 3D laptop model built with sleek Three.js primitives and RoundedBox.
 * To swap in a custom .glb model later, place it inside public/models/ and load it
 * with useGLTF('/models/your-laptop.glb') from @react-three/drei.
 */
export default function LaptopModel({ reducedMotion = false, scale = 1 }) {
  const groupRef = useRef();
  const keyMeshRef = useRef();
  const screenTexture = useMemo(() => createScreenTexture(), []);

  // Build keyboard key positions once for crisp instanced rendering (single draw call!)
  const keyTransforms = useMemo(() => {
    const items = [];
    const rows = [
      { count: 14, width: 0.165, z: -0.68 },
      { count: 13, width: 0.175, z: -0.49 },
      { count: 12, width: 0.188, z: -0.3 },
      { count: 11, width: 0.205, z: -0.11 },
    ];

    rows.forEach((row) => {
      const gap = 0.032;
      const totalWidth = row.count * row.width + (row.count - 1) * gap;
      const startX = -totalWidth / 2 + row.width / 2;
      for (let i = 0; i < row.count; i += 1) {
        items.push({
          x: startX + i * (row.width + gap),
          z: row.z,
          sx: row.width,
          sz: 0.145,
        });
      }
    });

    // Bottom row including spacebar
    items.push({ x: -1.12, z: 0.08, sx: 0.26, sz: 0.145 });
    items.push({ x: -0.78, z: 0.08, sx: 0.28, sz: 0.145 });
    items.push({ x: 0, z: 0.08, sx: 1.15, sz: 0.145 });
    items.push({ x: 0.78, z: 0.08, sx: 0.28, sz: 0.145 });
    items.push({ x: 1.12, z: 0.08, sx: 0.26, sz: 0.145 });

    return items;
  }, []);

  useEffect(() => {
    if (!keyMeshRef.current) return;
    const dummy = new THREE.Object3D();
    keyTransforms.forEach((key, index) => {
      dummy.position.set(key.x, 0.095, key.z);
      dummy.scale.set(key.sx, 0.032, key.sz);
      dummy.updateMatrix();
      keyMeshRef.current.setMatrixAt(index, dummy.matrix);
    });
    keyMeshRef.current.instanceMatrix.needsUpdate = true;
  }, [keyTransforms]);

  useEffect(() => {
    return () => {
      screenTexture.dispose();
    };
  }, [screenTexture]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    const baseRotX = 0.22;
    const baseRotY = -0.34;

    if (reducedMotion) {
      groupRef.current.rotation.x = baseRotX;
      groupRef.current.rotation.y = baseRotY;
      groupRef.current.position.y = -0.35;
      return;
    }

    // Subtle pointer-following tilt combined with gentle floating
    const targetRotY = baseRotY + state.pointer.x * 0.28;
    const targetRotX = baseRotX - state.pointer.y * 0.14;
    const targetRotZ = -state.pointer.x * 0.04;

    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      dt * 4
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      dt * 4
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRotZ,
      dt * 4
    );
    groupRef.current.position.y = -0.35 + Math.sin(t * 1.15) * 0.1;
  });

  return (
    <group
      ref={groupRef}
      scale={scale}
      position={[0, -0.35, 0]}
      rotation={[0.22, -0.34, 0]}
    >
      {/* ===== Base / Unibody Deck ===== */}
      <RoundedBox
        args={[3.45, 0.14, 2.28]}
        radius={0.05}
        smoothness={4}
        position={[0, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#1e293b"
          metalness={0.82}
          roughness={0.28}
        />
      </RoundedBox>

      {/* Recessed keyboard well */}
      <RoundedBox
        args={[3.04, 0.02, 1.06]}
        radius={0.01}
        smoothness={2}
        position={[0, 0.072, -0.3]}
      >
        <meshStandardMaterial color="#0b1120" metalness={0.4} roughness={0.65} />
      </RoundedBox>

      {/* Instanced backlit-style keyboard keys */}
      <instancedMesh
        ref={keyMeshRef}
        args={[undefined, undefined, keyTransforms.length]}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#172033"
          metalness={0.25}
          roughness={0.48}
          emissive="#4c1d95"
          emissiveIntensity={0.18}
        />
      </instancedMesh>

      {/* Trackpad */}
      <RoundedBox
        args={[1.05, 0.012, 0.62]}
        radius={0.008}
        smoothness={2}
        position={[0, 0.073, 0.62]}
      >
        <meshStandardMaterial color="#111a2e" metalness={0.75} roughness={0.2} />
      </RoundedBox>

      {/* Side accent USB-C ports */}
      {[-0.65, -0.38].map((zPos) => (
        <mesh key={zPos} position={[-1.728, 0.0, zPos]}>
          <boxGeometry args={[0.015, 0.032, 0.14]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.7}
          />
        </mesh>
      ))}

      {/* Subtle front edge notch */}
      <mesh position={[0, 0.055, 1.135]}>
        <boxGeometry args={[0.52, 0.02, 0.03]} />
        <meshStandardMaterial color="#0b1120" metalness={0.6} roughness={0.35} />
      </mesh>

      {/* Glowing hinge bar */}
      <mesh position={[0, 0.09, -1.04]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.055, 0.055, 2.85, 24]} />
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.85}
          roughness={0.25}
          emissive="#7c3aed"
          emissiveIntensity={0.32}
        />
      </mesh>

      {/* ===== Screen Lid Assembly (pivots from hinge) ===== */}
      <group position={[0, 0.09, -1.04]} rotation={[-0.18, 0, 0]}>
        {/* Outer metallic shell */}
        <RoundedBox
          args={[3.45, 2.22, 0.085]}
          radius={0.04}
          smoothness={4}
          position={[0, 1.12, 0]}
          castShadow
        >
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.85}
            roughness={0.25}
          />
        </RoundedBox>

        {/* Dark glass front bezel */}
        <mesh position={[0, 1.12, 0.044]}>
          <planeGeometry args={[3.32, 2.1]} />
          <meshStandardMaterial
            color="#060913"
            metalness={0.5}
            roughness={0.18}
          />
        </mesh>

        {/* Glowing rim strip along bottom bezel */}
        <mesh position={[0, 0.145, 0.046]}>
          <planeGeometry args={[2.9, 0.012]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.75} />
        </mesh>

        {/* High-res code editor display */}
        <mesh position={[0, 1.135, 0.047]}>
          <planeGeometry args={[3.14, 1.92]} />
          <meshStandardMaterial
            map={screenTexture}
            emissive="#ffffff"
            emissiveMap={screenTexture}
            emissiveIntensity={0.52}
            roughness={0.22}
            metalness={0.05}
          />
        </mesh>

        {/* Tiny camera dot */}
        <mesh position={[0, 2.135, 0.047]}>
          <circleGeometry args={[0.022, 16]} />
          <meshBasicMaterial color="#38bdf8" />
        </mesh>

        {/* Subtle glowing emblem on back of lid */}
        <mesh position={[0, 1.15, -0.046]} rotation={[0, Math.PI, 0]}>
          <ringGeometry args={[0.2, 0.235, 32]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.8} />
        </mesh>
      </group>
    </group>
  );
}
