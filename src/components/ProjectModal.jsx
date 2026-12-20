import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FaGithub } from 'react-icons/fa6';
import { HiX, HiOutlineExternalLink, HiOutlineCheckCircle } from 'react-icons/hi';

/**
 * Animated project details modal opened from ProjectCard.
 */
export default function ProjectModal({ project, onClose, onNotify }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#02040a]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 14 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/15 p-6 sm:p-8"
          >
            {/* Accent top bar */}
            <div
              className="absolute inset-x-0 top-0 h-1"
              style={{
                background: `linear-gradient(90deg, ${project.accent}, ${project.accentSecondary})`,
              }}
            />

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
            >
              <HiX className="h-5 w-5" />
            </button>

            <span className="inline-flex rounded-full border border-cyan-400/25 bg-cyan-400/10 px-3 py-1 font-mono text-xs text-cyan-200">
              {project.category}
            </span>

            <h3
              id="project-modal-title"
              className="mt-4 pr-8 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.description}
            </p>

            {/* Highlights */}
            <div className="mt-6">
              <p className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Key Highlights
              </p>
              <ul className="mt-3 space-y-2.5">
                {project.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <HiOutlineCheckCircle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6">
              <p className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                Technologies Used
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/12 bg-white/[0.05] px-3 py-1 font-mono text-xs text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Notice when links are placeholders */}
            {(!project.githubUrl || !project.liveUrl) && (
              <p className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/5 px-3.5 py-2.5 text-xs text-amber-200/90">
                Placeholder links are active for this project. Add real GitHub and Live Demo URLs in{' '}
                <code className="font-mono text-amber-100">src/data/projects.js</code>.
              </p>
            )}

            {/* Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                href={project.githubUrl || '#projects'}
                target={project.githubUrl ? '_blank' : undefined}
                rel={project.githubUrl ? 'noreferrer' : undefined}
                onClick={(e) => {
                  if (!project.githubUrl) {
                    e.preventDefault();
                    onNotify(`Add the GitHub repository link for "${project.title}" in src/data/projects.js.`);
                  }
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/40 hover:bg-white/[0.1]"
              >
                <FaGithub className="h-4 w-4" />
                {project.githubUrl ? 'View Source' : 'GitHub Link Pending'}
              </a>

              <a
                href={project.liveUrl || '#projects'}
                target={project.liveUrl ? '_blank' : undefined}
                rel={project.liveUrl ? 'noreferrer' : undefined}
                onClick={(e) => {
                  if (!project.liveUrl) {
                    e.preventDefault();
                    onNotify(`Add the live demo URL for "${project.title}" in src/data/projects.js.`);
                  }
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <HiOutlineExternalLink className="h-4 w-4" />
                {project.liveUrl ? 'Open Live Demo' : 'Live Demo Pending'}
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
