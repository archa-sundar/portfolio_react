import { useState } from 'react';
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
} from 'react-icons/fa6';
import { SiTailwindcss, SiExpress, SiMongodb } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

const iconMap = {
  html5: FaHtml5,
  css3: FaCss3Alt,
  javascript: FaJs,
  react: FaReact,
  bootstrap: FaBootstrap,
  tailwind: SiTailwindcss,
  node: FaNodeJs,
  express: SiExpress,
  mongodb: SiMongodb,
  git: FaGitAlt,
  github: FaGithub,
  vscode: VscVscode,
};

/**
 * Interactive CSS 3D tilt skill card with subtle perspective rotation,
 * accent glow tracking and crisp technology iconography.
 */
export default function SkillCard({ skill, index = 0 }) {
  const [transform, setTransform] = useState('rotateX(0deg) rotateY(0deg)');
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, visible: false });

  const Icon = iconMap[skill.icon] || FaReact;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 20;
    const rotateX = (0.5 - py) * 20;

    setTransform(`rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`);
    setGlowPos({ x: px * 100, y: py * 100, visible: true });
  };

  const handleMouseLeave = () => {
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowPos((prev) => ({ ...prev, visible: false }));
  };

  const floatClass = index % 2 === 0 ? 'animate-float-slow' : 'animate-float-reverse';

  return (
    <div className="perspective-1000">
      <div
        className={`${floatClass}`}
        style={{ animationDelay: `${(index % 5) * 0.4}s` }}
      >
        <div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ transform }}
          className="preserve-3d group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b1224]/75 px-4 py-6 text-center backdrop-blur-xl transition-transform duration-200 ease-out hover:border-cyan-400/35"
        >
          {/* Mouse-following specular glow */}
          <div
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: glowPos.visible ? 1 : 0,
              background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${skill.color}28, transparent 62%)`,
            }}
          />

          {/* Top subtle neon hairline */}
          <div
            className="pointer-events-none absolute inset-x-6 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background: `linear-gradient(90deg, transparent, ${skill.color}, transparent)`,
            }}
          />

          <div
            className="translate-z-20 relative mb-3.5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition-all duration-300 group-hover:scale-110"
            style={{
              boxShadow: `0 8px 26px -8px ${skill.color}55`,
            }}
          >
            <Icon className="h-7 w-7" style={{ color: skill.color }} />
          </div>

          <h4 className="translate-z-20 relative font-display text-sm font-semibold tracking-wide text-slate-100 sm:text-[15px]">
            {skill.name}
          </h4>

          <p className="relative mt-1 text-xs text-slate-400">{skill.note}</p>
        </div>
      </div>
    </div>
  );
}
