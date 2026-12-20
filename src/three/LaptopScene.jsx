import { Component, Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import LaptopModel from './LaptopModel';
import FloatingElements from './FloatingElements';
import Loader from '../components/Loader';

/**
 * Checks whether the current browser supports WebGL rendering.
 */
function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Error boundary so any unexpected WebGL error falls back gracefully to CSS 3D.
 */
class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Sleek CSS-based 3D laptop fallback for devices without WebGL
 * or when WebGL context creation fails.
 */
function CssLaptopFallback() {
  const [tilt, setTilt] = useState({ rx: 10, ry: -18 });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: 10 - py * 12, ry: -18 + px * 20 });
  };

  return (
    <div
      className="css-laptop-wrapper relative flex h-[340px] w-full items-center justify-center sm:h-[420px] lg:h-[500px]"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 10, ry: -18 })}
      aria-label="Interactive 3D developer laptop preview"
    >
      {/* Floating tech badges */}
      <div className="animate-float-slow pointer-events-none absolute top-10 left-2 z-20 hidden items-center gap-2 rounded-full border border-cyan-400/25 bg-[#0a1024]/85 px-3 py-1.5 font-mono text-xs text-cyan-200 shadow-lg backdrop-blur-md sm:flex">
        <span className="h-2 w-2 rounded-full bg-cyan-400" />
        React
      </div>
      <div className="animate-float-reverse pointer-events-none absolute top-16 right-4 z-20 hidden items-center gap-2 rounded-full border border-yellow-300/25 bg-[#0a1024]/85 px-3 py-1.5 font-mono text-xs text-yellow-200 shadow-lg backdrop-blur-md sm:flex">
        <span className="h-2 w-2 rounded-full bg-yellow-300" />
        JavaScript
      </div>
      <div className="animate-float-reverse pointer-events-none absolute bottom-16 left-4 z-20 hidden items-center gap-2 rounded-full border border-orange-400/25 bg-[#0a1024]/85 px-3 py-1.5 font-mono text-xs text-orange-200 shadow-lg backdrop-blur-md sm:flex">
        <span className="h-2 w-2 rounded-full bg-orange-400" />
        HTML / CSS
      </div>
      <div className="animate-float-slow pointer-events-none absolute right-6 bottom-20 z-20 hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-[#0a1024]/85 px-3 py-1.5 font-mono text-xs text-emerald-200 shadow-lg backdrop-blur-md sm:flex">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        Node.js
      </div>

      {/* 3D CSS Laptop */}
      <div
        className="css-laptop-body relative w-[290px] sm:w-[390px]"
        style={{ transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)` }}
      >
        <div className="css-laptop-screen relative rounded-t-2xl border-[6px] border-slate-700/90 bg-[#060a16] p-3 shadow-[0_24px_80px_rgba(34,211,238,0.18)]">
          <div className="mb-2 flex items-center gap-1.5 border-b border-white/10 pb-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="ml-2 font-mono text-[10px] text-slate-400">
              ArchaPortfolio.jsx
            </span>
          </div>
          <pre className="font-mono text-[10px] leading-relaxed text-slate-300 sm:text-[12px]">
            <span className="text-violet-400">const</span>{' '}
            <span className="text-cyan-300">dev</span> = {'{\n'}
            {'  '}name: <span className="text-emerald-300">&quot;Archa Sundar&quot;</span>,{'\n'}
            {'  '}role: <span className="text-emerald-300">&quot;Creative Web Dev&quot;</span>,{'\n'}
            {'  '}stack: [<span className="text-yellow-300">&quot;React&quot;</span>,{' '}
            <span className="text-yellow-300">&quot;MERN&quot;</span>],{'\n'}
            {'};'}
          </pre>
          <div className="mt-3 flex items-center justify-between rounded-lg border border-violet-500/25 bg-violet-500/10 px-2.5 py-1.5 font-mono text-[10px]">
            <span className="text-cyan-300">❯ npm run dev</span>
            <span className="text-emerald-300">● ready</span>
          </div>
        </div>
        <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-gradient-to-b from-slate-600 to-slate-800 shadow-[0_18px_36px_rgba(0,0,0,0.65)]" />
      </div>
    </div>
  );
}

/**
 * Dedicated React Three Fiber 3D scene for the Hero section.
 * Uses local Lightformers (no external HDR network calls) and automatically
 * degrades to CssLaptopFallback when WebGL is unavailable.
 */
export default function LaptopScene() {
  const [webglReady] = useState(() => supportsWebGL());
  const [contextLost, setContextLost] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280
  );

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onMotionChange);

    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      mq.removeEventListener('change', onMotionChange);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  if (!webglReady || contextLost) {
    return <CssLaptopFallback />;
  }

  const isCompact = viewportWidth < 640;
  const laptopScale = isCompact ? 0.72 : viewportWidth < 1024 ? 0.85 : 0.96;

  return (
    <SceneErrorBoundary fallback={<CssLaptopFallback />}>
      <div className="relative h-[340px] w-full sm:h-[430px] lg:h-[520px]">
        {/* Ambient radial glow backing behind 3D canvas */}
        <div
          className="animate-pulse-glow pointer-events-none absolute top-1/2 left-1/2 h-[72%] w-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px]"
          style={{
            background:
              'radial-gradient(circle, rgba(139,92,246,0.38) 0%, rgba(34,211,238,0.22) 50%, transparent 72%)',
          }}
        />

        <Suspense fallback={<Loader />}>
          <Canvas
            shadows
            dpr={[1, 1.75]}
            camera={{ position: [0, 1.05, 6.4], fov: 36 }}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              const onLost = (e) => {
                e.preventDefault();
                setContextLost(true);
              };
              canvas.addEventListener('webglcontextlost', onLost, false);
            }}
          >
            {/* Studio-style lighting with zero external asset fetches */}
            <ambientLight intensity={0.45} />
            <directionalLight
              position={[4.5, 6, 4.5]}
              intensity={1.55}
              color="#f8fafc"
              castShadow
              shadow-mapSize={[1024, 1024]}
            />
            <pointLight position={[-4, 2.5, 2]} intensity={2.2} color="#8b5cf6" />
            <pointLight position={[4, 1.5, 2.5]} intensity={2.0} color="#22d3ee" />
            <pointLight position={[0, -2, 3]} intensity={0.65} color="#3b82f6" />

            <Environment resolution={256} frames={1}>
              <Lightformer
                form="rect"
                intensity={2.2}
                color="#c4b5fd"
                position={[-5, 3, 2]}
                scale={[6, 4, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="rect"
                intensity={2}
                color="#67e8f9"
                position={[5, 2, 3]}
                scale={[6, 3, 1]}
                target={[0, 0, 0]}
              />
              <Lightformer
                form="ring"
                intensity={1.2}
                color="#e2e8f0"
                position={[0, 6, 0]}
                rotation={[Math.PI / 2, 0, 0]}
                scale={8}
              />
            </Environment>

            <LaptopModel reducedMotion={reducedMotion} scale={laptopScale} />
            <FloatingElements reducedMotion={reducedMotion} compact={isCompact} />

            <ContactShadows
              position={[0, -1.25, 0]}
              opacity={0.42}
              scale={8}
              blur={2.4}
              far={4}
              color="#020617"
            />
          </Canvas>
        </Suspense>
      </div>
    </SceneErrorBoundary>
  );
}
