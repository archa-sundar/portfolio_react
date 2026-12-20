import { useState } from 'react';
import { HiOutlineAcademicCap, HiOutlineCode, HiOutlineSparkles } from 'react-icons/hi';
import { profile } from '../data/profile';

/**
 * About Me section featuring Archa Sundar's portrait inside a CSS 3D rotating frame,
 * floating glassmorphism info cards, and background narrative.
 */
export default function About() {
  const [frameTilt, setFrameTilt] = useState(null);

  const handleFrameMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setFrameTilt({
      rx: -py * 14,
      ry: px * 16,
    });
  };

  return (
    <section
      id="about"
      className="section-reveal relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      {/* Subtle decorative glow */}
      <div
        className="pointer-events-none absolute top-1/2 right-[-120px] h-[380px] w-[380px] -translate-y-1/2 rounded-full blur-[130px]"
        style={{ background: 'rgba(139, 92, 246, 0.16)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col items-start gap-3">
          <div className="flex items-center gap-3">
            <span className="section-heading-line" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
              01 / Profile
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            About <span className="text-gradient-accent">Me</span>
          </h2>
        </div>

        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left: 3D Rotating Portrait Frame + Floating Badges */}
          <div className="relative mx-auto flex w-full max-w-[380px] justify-center lg:col-span-5">
            <div
              className="perspective-1200 relative w-full"
              onMouseMove={handleFrameMove}
              onMouseLeave={() => setFrameTilt(null)}
            >
              {/* Spinning halo ring */}
              <div className="animate-orbit-spin pointer-events-none absolute -inset-4 rounded-[2.2rem] border border-dashed border-cyan-400/20" />

              <div
                style={
                  frameTilt
                    ? { transform: `rotateX(${frameTilt.rx}deg) rotateY(${frameTilt.ry}deg)` }
                    : undefined
                }
                className={`preserve-3d relative rounded-[2rem] bg-gradient-to-br from-violet-500/60 via-blue-500/40 to-cyan-400/60 p-[2px] shadow-[0_30px_80px_-24px_rgba(34,211,238,0.35)] transition-transform duration-200 ease-out animate-shimmer-border ${
                  frameTilt ? '' : 'animate-frame-tilt'
                }`}
              >
                <div className="relative overflow-hidden rounded-[calc(2rem-2px)] bg-[#080d1d] p-2.5">
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.45rem] bg-[#0c1224]">
                    <img
                      src={profile.profileImage}
                      alt={`${profile.name} — ${profile.shortTitle}`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#060914]/90 via-[#060914]/35 to-transparent" />
                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                      <div>
                        <p className="font-display text-sm font-bold text-white">
                          {profile.name}
                        </p>
                        <p className="font-mono text-[11px] text-cyan-300">
                          {profile.shortTitle}
                        </p>
                      </div>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-cyan-400/40 bg-[#050814]/80 text-cyan-300 backdrop-blur-md">
                        <HiOutlineCode className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating info chip - top left */}
              <div className="animate-float-slow glass-panel pointer-events-none absolute -top-5 -left-3 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-left-6 sm:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500/20 text-violet-300">
                  <HiOutlineAcademicCap className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Degree
                  </p>
                  <p className="text-xs font-semibold text-white">B.Tech CSE</p>
                </div>
              </div>

              {/* Floating info chip - bottom right */}
              <div className="animate-float-reverse glass-panel pointer-events-none absolute -right-3 -bottom-5 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 sm:-right-6 sm:flex">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-300">
                  <HiOutlineSparkles className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Currently Learning
                  </p>
                  <p className="text-xs font-semibold text-white">MERN Stack</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Bio + Info Cards */}
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Structured Highlight Cards */}
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="glass-card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/15 text-violet-300">
                  <HiOutlineAcademicCap className="h-5 w-5" />
                </div>
                <p className="font-mono text-[11px] font-medium tracking-wider text-violet-300 uppercase">
                  Education
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-white">
                  {profile.education.degree}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {profile.education.institution}
                </p>
              </div>

              <div className="glass-card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/15 text-cyan-300">
                  <HiOutlineCode className="h-5 w-5" />
                </div>
                <p className="font-mono text-[11px] font-medium tracking-wider text-cyan-300 uppercase">
                  Current Learning
                </p>
                <h3 className="mt-1.5 font-display text-base font-bold text-white">
                  {profile.currentLearning.program}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {profile.currentLearning.institution}
                </p>
              </div>
            </div>

            {/* Development Focus Banner */}
            <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-white/10 bg-gradient-to-r from-violet-500/[0.08] via-blue-500/[0.06] to-cyan-500/[0.08] p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-mono text-[11px] tracking-wider text-cyan-300 uppercase">
                  Focus Areas
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  Responsive Frontend Engineering • Interactive UI/UX • MERN Stack Applications
                </p>
              </div>
              <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-xs text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {profile.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
