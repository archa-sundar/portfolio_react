import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { projectCategories, projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import ProjectModal from '../components/ProjectModal';

/**
 * Featured Projects showcase with category filtering, 3D tilt cards,
 * and an animated project details modal.
 */
export default function Projects({ onNotify }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="section-reveal relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute right-[-140px] bottom-16 h-[420px] w-[420px] rounded-full blur-[140px]"
        style={{ background: 'rgba(59, 130, 246, 0.16)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading + Filter */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="section-heading-line" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
                03 / Work
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Featured <span className="text-gradient-accent">Projects</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
              Selected web development projects crafted with React, JavaScript, Tailwind CSS, HTML, and CSS. Click any card for highlights.
            </p>
          </div>

          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {projectCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.28)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenModal={setSelectedProject}
                onNotify={onNotify}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Honest placeholder links note */}
        <p className="mt-10 text-center font-mono text-xs text-slate-500">
          Repository and live demo links are currently marked as placeholders until published in{' '}
          <span className="text-slate-400">src/data/projects.js</span>.
        </p>
      </div>

      {/* Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNotify={onNotify}
      />
    </section>
  );
}
