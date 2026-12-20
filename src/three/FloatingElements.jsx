import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Sparkles } from '@react-three/drei';

const techBadges = [
  { label: 'React', color: '#61DAFB', dot: '#61DAFB', position: [-2.18, 1.48, 0.25] },
  { label: 'JS', color: '#F7DF1E', dot: '#F7DF1E', position: [2.25, 1.25, 0.3] },
  { label: 'HTML', color: '#E34F26', dot: '#E34F26', position: [-2.35, -0.05, 0.65] },
  { label: 'CSS', color: '#38BDF8', dot: '#38BDF8', position: [2.32, -0.25, 0.55] },
  { label: 'Node.js', color: '#68D391', dot: '#5FA04E', position: [0.15, 2.02, -0.3] },
];

/**
 * Ambient 3D geometry, glowing orbital rings, subtle particles,
 * and floating technology badges framing the laptop.
 */
export default function FloatingElements({ reducedMotion = false, compact = false }) {
  const ringRef = useRef();
  const ringTwoRef = useRef();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 0.12;
      ringRef.current.rotation.x = Math.PI * 0.42 + Math.sin(state.clock.elapsedTime * 0.4) * 0.08;
    }
    if (ringTwoRef.current) {
      ringTwoRef.current.rotation.z -= dt * 0.08;
    }
  });

  const floatSpeed = reducedMotion ? 0 : 1.5;

  return (
    <group>
      {/* Subtle ambient sparkles */}
      <Sparkles
        count={compact ? 24 : 44}
        scale={[7.5, 5.2, 4.5]}
        size={compact ? 1.8 : 2.3}
        speed={reducedMotion ? 0 : 0.28}
        opacity={0.55}
        color="#38bdf8"
      />

      {/* Orbital accent ring behind laptop */}
      <mesh ref={ringRef} position={[0, 0.45, -1.25]}>
        <torusGeometry args={[2.55, 0.012, 16, 96]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.35} />
      </mesh>

      <mesh ref={ringTwoRef} position={[0, 0.45, -1.3]} rotation={[Math.PI * 0.56, 0.24, 0]}>
        <torusGeometry args={[2.95, 0.008, 16, 96]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.22} />
      </mesh>

      {/* Geometric floating wireframe accents */}
      <Float speed={floatSpeed} rotationIntensity={0.6} floatIntensity={0.55}>
        <mesh position={[-2.55, 1.05, -0.9]}>
          <icosahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#8b5cf6"
            emissive="#8b5cf6"
            emissiveIntensity={0.55}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={floatSpeed * 0.9} rotationIntensity={0.7} floatIntensity={0.65}>
        <mesh position={[2.65, 0.68, -0.75]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.6}
            wireframe
          />
        </mesh>
      </Float>

      <Float speed={floatSpeed * 1.1} rotationIntensity={0.5} floatIntensity={0.45}>
        <mesh position={[1.75, -1.05, 0.1]}>
          <torusGeometry args={[0.16, 0.04, 12, 24]} />
          <meshStandardMaterial
            color="#3b82f6"
            emissive="#3b82f6"
            emissiveIntensity={0.45}
            metalness={0.7}
            roughness={0.25}
          />
        </mesh>
      </Float>

      {/* Floating technology badges */}
      {!compact &&
        techBadges.map((badge, index) => (
          <Float
            key={badge.label}
            speed={reducedMotion ? 0 : 1.15 + index * 0.12}
            rotationIntensity={0}
            floatIntensity={reducedMotion ? 0 : 0.42}
            position={badge.position}
          >
            <Html center distanceFactor={8} zIndexRange={[10, 0]}>
              <div
                className="pointer-events-none flex select-none items-center gap-2 rounded-full border border-white/15 bg-[#0a1024]/80 px-3 py-1.5 shadow-[0_8px_28px_rgba(0,0,0,0.55)] backdrop-blur-md"
                style={{ boxShadow: `0 0 18px ${badge.color}25` }}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{
                    backgroundColor: badge.dot,
                    boxShadow: `0 0 8px ${badge.dot}`,
                  }}
                />
                <span className="whitespace-nowrap font-mono text-[11px] font-semibold tracking-wide text-slate-100">
                  {badge.label}
                </span>
              </div>
            </Html>
          </Float>
        ))}
    </group>
  );
}
