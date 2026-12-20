import { useState } from 'react';
import { motion } from 'motion/react';
import { skillCategories } from '../data/skills';
import SkillCard from '../components/SkillCard';

/**
 * Technical Skills section with categorised 3D perspective skill cards
 * and optional interactive category filter.
 */
export default function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? skillCategories
      : skillCategories.filter((cat) => cat.id === selectedCategory);

  return (
    <section
      id="skills"
      className="section-reveal relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute top-10 left-[-120px] h-[360px] w-[360px] rounded-full blur-[130px]"
        style={{ background: 'rgba(34, 211, 238, 0.14)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="section-heading-line" />
              <span className="font-mono text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
                02 / Stack
              </span>
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Technologies I <span className="text-gradient-accent">Work With</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
              Hover over any card to explore its 3D depth. Organised across frontend, backend, database, and development tools.
            </p>
          </div>

          {/* Filter pills */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1">
            {[{ id: 'all', label: 'All' }, ...skillCategories].map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeSkillFilter"
                      className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.28)]"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    />
                  )}
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Categorised Skill Grids */}
        <div className="mt-14 space-y-12">
          {visibleCategories.map((category) => (
            <div key={category.id}>
              <div className="mb-5 flex flex-col justify-between gap-2 border-b border-white/8 pb-3 sm:flex-row sm:items-end">
                <div className="flex items-center gap-3">
                  <span
                    className={`h-2.5 w-2.5 rounded-full bg-gradient-to-r ${category.accent}`}
                  />
                  <h3 className="font-display text-xl font-bold text-white">
                    {category.label}
                  </h3>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
                    {category.skills.length}
                  </span>
                </div>
                <p className="text-xs text-slate-400 sm:text-sm">
                  {category.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {category.skills.map((skill, idx) => (
                  <SkillCard key={skill.name} skill={skill} index={idx} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
