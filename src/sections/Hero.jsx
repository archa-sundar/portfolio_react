import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { HiOutlineArrowRight, HiOutlineDownload, HiOutlineMail } from 'react-icons/hi';
import { profile } from '../data/profile';
import Loader from '../components/Loader';

// Lazy-load the WebGL 3D laptop scene so initial page load stays fast.
const LaptopScene = lazy(() => import('../three/LaptopScene'));

/**
 * Full-screen immersive Hero section pairing crisp typography & CTAs
 * with the interactive 3D developer laptop scene.
 */
export default function Hero({ onNavigate, onResumeClick, onNotify }) {
  const handleSocial = (e, key) => {
    const info = profile.socials[key];
    if (!info?.url) {
      e.preventDefault();
      onNotify(`${info.label} link not added yet — ${info.placeholderNote}.`);
    }
  };

  const handleEmail = (e) => {
    if (profile.emailIsPlaceholder) {
      e.preventDefault();
      onNotify('Placeholder email active — update your email in src/data/profile.js.');
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 lg:pt-20 lg:pb-12"
    >
      {/* Ambient lighting & subtle grid */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
      <div
        className="animate-pulse-glow pointer-events-none absolute -top-24 -left-24 h-[420px] w-[420px] rounded-full blur-[130px]"
        style={{ background: 'rgba(139, 92, 246, 0.25)' }}
      />
      <div
        className="animate-pulse-glow pointer-events-none absolute right-[-60px] bottom-[-60px] h-[420px] w-[420px] rounded-full blur-[130px]"
        style={{ background: 'rgba(34, 211, 238, 0.18)', animationDelay: '2.5s' }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left column: Typography & Actions */}
        <div className="lg:col-span-6">
          <div className="hero-reveal inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-400/[0.07] px-3.5 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
            <span className="font-mono text-xs font-medium tracking-wide text-cyan-200">
              {profile.fullTitle}
            </span>
          </div>

          <p className="hero-reveal mt-7 font-mono text-sm font-medium tracking-[0.22em] text-violet-300 uppercase sm:text-base">
            Hello, I&apos;m
          </p>

          <h1 className="hero-reveal mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl xl:text-[68px] xl:leading-[1.03]">
            <span className="text-gradient">ARCHA SUNDAR</span>
          </h1>

          <h2 className="hero-reveal mt-3 font-display text-xl font-medium text-slate-200 sm:text-2xl lg:text-[26px]">
            {profile.shortTitle}
          </h2>

          <p className="hero-reveal mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            &ldquo;{profile.tagline}&rdquo;
          </p>

          {/* CTA Buttons */}
          <div className="hero-reveal mt-8 flex flex-wrap items-center gap-4">
            <motion.a
              href="#projects"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('projects');
              }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_36px_-10px_rgba(59,130,246,0.65)] transition-shadow hover:shadow-[0_16px_44px_-8px_rgba(34,211,238,0.6)]"
            >
              <span>Explore My Work</span>
              <HiOutlineArrowRight className="h-4.5 w-4.5 transition-transform group-hover:translate-x-1" />
            </motion.a>

            <motion.button
              type="button"
              onClick={onResumeClick}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors hover:border-cyan-400/45 hover:bg-cyan-400/10 hover:text-cyan-100"
            >
              <HiOutlineDownload className="h-4.5 w-4.5 text-cyan-300" />
              <span>Download Resume</span>
            </motion.button>
          </div>

          {/* Social Links */}
          <div className="hero-reveal mt-9 flex items-center gap-3">
            <span className="mr-1 font-mono text-xs tracking-wider text-slate-500 uppercase">
              Connect
            </span>
            <span className="h-px w-6 bg-white/15" />

            <motion.a
              whileHover={{ y: -3 }}
              href={profile.socials.github.url || '#contact'}
              target={profile.socials.github.url ? '_blank' : undefined}
              rel={profile.socials.github.url ? 'noreferrer' : undefined}
              onClick={(e) => handleSocial(e, 'github')}
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-violet-400/50 hover:text-white hover:shadow-[0_0_18px_rgba(139,92,246,0.35)]"
            >
              <FaGithub className="h-4.5 w-4.5" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3 }}
              href={profile.socials.linkedin.url || '#contact'}
              target={profile.socials.linkedin.url ? '_blank' : undefined}
              rel={profile.socials.linkedin.url ? 'noreferrer' : undefined}
              onClick={(e) => handleSocial(e, 'linkedin')}
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 hover:shadow-[0_0_18px_rgba(34,211,238,0.35)]"
            >
              <FaLinkedinIn className="h-4.5 w-4.5" />
            </motion.a>

            <motion.a
              whileHover={{ y: -3 }}
              href={`mailto:${profile.email}`}
              onClick={handleEmail}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-blue-200 hover:shadow-[0_0_18px_rgba(59,130,246,0.35)]"
            >
              <HiOutlineMail className="h-5 w-5" />
            </motion.a>
          </div>
        </div>

        {/* Right column: Interactive 3D Laptop Scene */}
        <div className="hero-scene-reveal relative lg:col-span-6">
          <Suspense fallback={<Loader />}>
            <LaptopScene />
          </Suspense>
          <p className="pointer-events-none mt-1 text-center font-mono text-[11px] tracking-wider text-slate-500">
            Move cursor to tilt interactive 3D workspace
          </p>
        </div>
      </div>

      {/* Subtle scroll indicator */}
      <button
        type="button"
        onClick={() => onNavigate('about')}
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-500 transition-colors hover:text-cyan-300 lg:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <span className="h-7 w-px bg-gradient-to-b from-cyan-400/80 to-transparent" />
      </button>
    </section>
  );
}
