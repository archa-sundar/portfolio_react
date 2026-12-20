import {
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineCodeBracket,
  HiOutlineCpuChip,
  HiOutlineHeart,
  HiOutlineTrophy,
} from 'react-icons/hi2';
import { journeyItems } from '../data/journey';

const iconMap = {
  code: HiOutlineCodeBracket,
  graduation: HiOutlineAcademicCap,
  cpu: HiOutlineCpuChip,
  briefcase: HiOutlineBriefcase,
  award: HiOutlineTrophy,
  heart: HiOutlineHeart,
};

/**
 * Animated vertical timeline showcasing education, training, internships
 * and achievements with GSAP ScrollTrigger progress line and card entrances.
 */
export default function Journey() {
  return (
    <section
      id="journey"
      className="section-reveal relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute top-1/3 left-[-140px] h-[380px] w-[380px] rounded-full blur-[130px]"
        style={{ background: 'rgba(139, 92, 246, 0.16)' }}
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-3">
            <span className="section-heading-line" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
              04 / Timeline
            </span>
            <span className="section-heading-line" />
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            My <span className="text-gradient-accent">Journey</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Academic foundation, hands-on internships, full-stack training, and community achievements shaping my path in web development.
          </p>
        </div>

        {/* Timeline Wrapper */}
        <div className="journey-timeline relative">
          {/* Base vertical line */}
          <div className="absolute top-0 bottom-0 left-5 w-px bg-white/10 md:left-1/2 md:-translate-x-1/2" />
          {/* Scroll-animated glowing progress line */}
          <div className="journey-progress-line absolute top-0 bottom-0 left-5 w-[2px] origin-top bg-gradient-to-b from-violet-500 via-blue-400 to-cyan-400 shadow-[0_0_16px_rgba(34,211,238,0.65)] md:left-1/2 md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-12">
            {journeyItems.map((item, idx) => {
              const Icon = iconMap[item.icon] || HiOutlineCodeBracket;
              const isLeft = idx % 2 === 0;

              return (
                <div
                  key={item.id}
                  className="journey-item relative grid items-center pl-14 md:grid-cols-2 md:pl-0"
                >
                  {/* Glowing timeline node */}
                  <div
                    className="absolute top-6 left-5 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-[#04060d] md:top-1/2 md:left-1/2 md:-translate-y-1/2"
                    style={{
                      borderColor: item.accent,
                      boxShadow: `0 0 18px ${item.accent}99`,
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.accent }}
                    />
                  </div>

                  {/* Card positioned alternating left/right on desktop */}
                  <div
                    className={`md:w-full ${
                      isLeft
                        ? 'md:col-start-1 md:pr-10'
                        : 'md:col-start-2 md:pl-10'
                    }`}
                  >
                    <article className="glass-card group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(34,211,238,0.22)]">
                      {/* Accent top hairline */}
                      <div
                        className="absolute inset-x-0 top-0 h-[2px] opacity-60 transition-opacity group-hover:opacity-100"
                        style={{
                          background: `linear-gradient(90deg, ${item.accent}, transparent)`,
                        }}
                      />

                      <div className="flex items-start gap-4">
                        <span
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                          style={{
                            color: item.accent,
                            boxShadow: `0 6px 20px -8px ${item.accent}88`,
                          }}
                        >
                          <Icon className="h-5 w-5" />
                        </span>

                        <div>
                          <span
                            className="inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase"
                            style={{
                              borderColor: `${item.accent}44`,
                              color: item.accent,
                              backgroundColor: `${item.accent}12`,
                            }}
                          >
                            {item.type}
                          </span>
                          <h3 className="mt-2 font-display text-lg font-bold text-white">
                            {item.title}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-slate-300">
                            {item.organisation}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
