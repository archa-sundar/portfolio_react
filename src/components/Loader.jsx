/**
 * Lightweight futuristic fallback rendered while the lazy-loaded
 * 3D laptop scene initializes.
 */
export default function Loader({ label = 'Initializing 3D workspace...' }) {
  return (
    <div
      className="relative flex h-[340px] w-full flex-col items-center justify-center rounded-3xl sm:h-[420px] lg:h-[500px]"
      role="status"
      aria-live="polite"
    >
      <div className="relative h-24 w-24">
        <div className="absolute inset-0 rounded-full border border-violet-500/25" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-cyan-400 border-r-violet-500" />
        <div className="absolute inset-3 animate-spin rounded-full border border-transparent border-b-blue-400 [animation-direction:reverse] [animation-duration:2.4s]" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono text-xs font-semibold tracking-widest text-cyan-300">
            3D
          </span>
        </div>
      </div>
      <p className="mt-5 font-mono text-xs tracking-wider text-slate-400">
        {label}
      </p>
    </div>
  );
}
