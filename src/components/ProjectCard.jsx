import { useState } from 'react';
import { motion } from 'motion/react';
import { FaGithub } from 'react-icons/fa6';
import { HiOutlineExternalLink, HiOutlineSparkles } from 'react-icons/hi';

/**
 * Custom UI preview mockups tailored to each project so every card looks sharp
 * and cohesive without relying on generic stock photography.
 */
function ProjectPreview({ type, accent, accentSecondary }) {
  switch (type) {
    case 'events':
      return (
        <div className="relative flex h-full w-full flex-col justify-between bg-[#080e20] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-violet-300">
              EVENT HUB
            </span>
            <span className="rounded-full bg-cyan-400/15 px-2 py-0.5 font-mono text-[9px] text-cyan-300">
              + Create
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {['Tech Summit', 'Design Day', 'React Jam', 'AI Meetup'].map((name, i) => (
              <div
                key={name}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5"
              >
                <div
                  className="mb-2 h-1.5 w-8 rounded-full"
                  style={{ background: i % 2 === 0 ? accent : accentSecondary }}
                />
                <p className="text-[11px] font-semibold text-slate-200">{name}</p>
                <p className="mt-0.5 text-[9px] text-slate-400">View details →</p>
              </div>
            ))}
          </div>
        </div>
      );

    case 'jokes':
      return (
        <div className="relative flex h-full w-full flex-col items-center justify-center bg-[#071121] p-5 text-center">
          <div className="w-full rounded-2xl border border-cyan-400/25 bg-white/[0.04] p-4 backdrop-blur-sm">
            <p className="font-mono text-[10px] tracking-widest text-cyan-300">
              GET /api/random-joke
            </p>
            <p className="mt-2.5 text-xs font-medium leading-relaxed text-slate-200">
              &ldquo;Why do programmers prefer dark mode? Because light attracts bugs.&rdquo;
            </p>
            <div className="mt-3 inline-flex rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 px-3 py-1 text-[10px] font-semibold text-slate-950">
              New Joke ↻
            </div>
          </div>
        </div>
      );

    case 'tictactoe':
      return (
        <div className="flex h-full w-full items-center justify-center bg-[#0a0c20] p-4">
          <div className="grid grid-cols-3 gap-2">
            {['X', 'O', 'X', '', 'X', 'O', 'O', '', 'X'].map((cell, idx) => (
              <div
                key={idx}
                className={`flex h-11 w-11 items-center justify-center rounded-xl border font-display text-lg font-bold ${
                  cell === 'X'
                    ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300'
                    : cell === 'O'
                      ? 'border-violet-400/40 bg-violet-400/10 text-violet-300'
                      : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                {cell}
              </div>
            ))}
          </div>
        </div>
      );

    case 'food':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#140d18] p-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-bold tracking-wide text-orange-300">
              BITZEY
            </span>
            <span className="rounded-full border border-orange-400/30 bg-orange-400/10 px-2 py-0.5 text-[9px] text-orange-200">
              Menu
            </span>
          </div>
          <div className="space-y-2">
            <div className="rounded-xl border border-orange-400/20 bg-gradient-to-r from-orange-500/20 to-violet-500/10 p-3">
              <p className="font-display text-xs font-semibold text-white">
                Fresh flavours, delivered fast
              </p>
              <p className="mt-1 text-[10px] text-slate-300">
                Clean ordering interface &amp; food showcase
              </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {['Burgers', 'Pizza', 'Bowls'].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.04] py-2 text-center text-[10px] text-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'furniture':
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#080f1d] p-4">
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-semibold tracking-widest text-slate-200">
              ATELIER HOME
            </span>
            <span className="font-mono text-[9px] text-sky-300">COLLECTION</span>
          </div>
          <div className="grid grid-cols-5 items-end gap-2.5">
            <div className="col-span-3 flex h-24 flex-col justify-end rounded-xl border border-sky-400/20 bg-gradient-to-br from-sky-500/20 to-indigo-500/10 p-3">
              <span className="text-[9px] font-medium uppercase tracking-wider text-sky-300">
                Living Room
              </span>
              <span className="font-display text-xs font-semibold text-white">
                Minimal Oak Sofa
              </span>
            </div>
            <div className="col-span-2 flex h-24 flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
              <div className="h-10 w-full rounded-lg bg-gradient-to-tr from-slate-700 to-sky-400/25" />
              <span className="text-[10px] text-slate-300">Armchair</span>
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-full w-full flex-col justify-between bg-[#070d1f] p-4">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400" />
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span className="ml-2 font-mono text-[10px] text-slate-400">
              index.html
            </span>
          </div>
          <div className="rounded-xl border border-blue-400/25 bg-white/[0.03] p-3">
            <p className="font-mono text-[10px] text-cyan-300">&lt;section id=&quot;hero&quot;&gt;</p>
            <p className="mt-1 pl-3 font-display text-sm font-bold text-white">
              Developer Showcase
            </p>
            <p className="pl-3 text-[10px] text-slate-400">
              Skills • Projects • Contact
            </p>
            <p className="mt-1 font-mono text-[10px] text-cyan-300">&lt;/section&gt;</p>
          </div>
        </div>
      );
  }
}

/**
 * Interactive 3D-tilting project card with preview artwork, tech stack chips,
 * placeholder-safe action buttons, and modal trigger.
 */
export default function ProjectCard({ project, onOpenModal, onNotify }) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg)');
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 12;
    const rx = (0.5 - py) * 10;
    setTransform(`rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`);
    setGlow({ x: px * 100, y: py * 100, active: true });
  };

  const handleLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg) translateZ(0)');
    setGlow((prev) => ({ ...prev, active: false }));
  };

  const handleLinkClick = (e, url, label) => {
    e.stopPropagation();
    if (!url) {
      e.preventDefault();
      onNotify(`${label} link for "${project.title}" is a placeholder — update it in src/data/projects.js.`);
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="perspective-1200 h-full"
    >
      <article
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ transform }}
        onClick={() => onOpenModal(project)}
        className="preserve-3d group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a1123]/80 backdrop-blur-xl transition-all duration-200 ease-out hover:border-cyan-400/35 hover:shadow-[0_24px_60px_-22px_rgba(34,211,238,0.28)]"
      >
        {/* Dynamic spotlight overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: glow.active ? 1 : 0,
            background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, ${project.accent}22, transparent 58%)`,
          }}
        />

        {/* Preview area */}
        <div className="relative h-44 overflow-hidden border-b border-white/8 sm:h-48">
          <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105">
            <ProjectPreview
              type={project.previewType}
              accent={project.accent}
              accentSecondary={project.accentSecondary}
            />
          </div>

          {/* Subtle gradient fade at bottom of preview */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#0a1123] to-transparent" />

          <span className="absolute top-3 right-3 rounded-full border border-white/15 bg-[#04060d]/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-200 backdrop-blur-md">
            {project.category}
          </span>
        </div>

        {/* Content */}
        <div className="relative z-20 flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-cyan-300">
              {project.title}
            </h3>
            <HiOutlineSparkles className="mt-1 h-4 w-4 shrink-0 text-violet-400 opacity-0 transition-opacity group-hover:opacity-100" />
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            {project.description}
          </p>

          {/* Tech badges */}
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-6">
            <a
              href={project.githubUrl || '#projects'}
              target={project.githubUrl ? '_blank' : undefined}
              rel={project.githubUrl ? 'noreferrer' : undefined}
              onClick={(e) => handleLinkClick(e, project.githubUrl, 'GitHub')}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                project.githubUrl
                  ? 'border-white/15 bg-white/[0.06] text-white hover:border-cyan-400/50 hover:bg-cyan-500/15'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-violet-400/40 hover:text-violet-200'
              }`}
            >
              <FaGithub className="h-3.5 w-3.5" />
              <span>{project.githubUrl ? 'GitHub' : 'GitHub (Soon)'}</span>
            </a>

            <a
              href={project.liveUrl || '#projects'}
              target={project.liveUrl ? '_blank' : undefined}
              rel={project.liveUrl ? 'noreferrer' : undefined}
              onClick={(e) => handleLinkClick(e, project.liveUrl, 'Live Demo')}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
                project.liveUrl
                  ? 'bg-gradient-to-r from-violet-600 to-cyan-500 text-white hover:opacity-95'
                  : 'border border-cyan-400/25 bg-cyan-500/10 text-cyan-200 hover:border-cyan-400/50 hover:bg-cyan-500/20'
              }`}
            >
              <HiOutlineExternalLink className="h-3.5 w-3.5" />
              <span>{project.liveUrl ? 'Live Demo' : 'Demo (Soon)'}</span>
            </a>
          </div>
        </div>
      </article>
    </motion.div>
  );
}
