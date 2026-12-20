import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { HiOutlineMail, HiOutlineArrowUp } from 'react-icons/hi';
import { navLinks, profile } from '../data/profile';

/**
 * Clean minimal footer with brand, quick navigation, social links,
 * and back-to-top button.
 */
export default function Footer({ onNavigate, onNotify }) {
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (e, platform) => {
    const info = profile.socials[platform];
    if (!info?.url) {
      e.preventDefault();
      onNotify(`${info.label} link not added yet — ${info.placeholderNote}.`);
    }
  };

  const handleEmailClick = (e) => {
    if (profile.emailIsPlaceholder) {
      e.preventDefault();
      onNotify('Placeholder email active — update your email in src/data/profile.js.');
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#03050a]/90">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/45 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-3 md:items-center">
          {/* Identity */}
          <div>
            <p className="font-display text-lg font-bold tracking-tight text-white">
              {profile.name.toUpperCase()}
            </p>
            <p className="mt-1 text-sm text-slate-400">{profile.shortTitle}</p>
          </div>

          {/* Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-5 gap-y-2 md:justify-center"
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-sm text-slate-400 transition-colors hover:text-cyan-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back to top */}
          <div className="flex items-center gap-3 md:justify-end">
            <a
              href={profile.socials.github.url || '#contact'}
              target={profile.socials.github.url ? '_blank' : undefined}
              rel={profile.socials.github.url ? 'noreferrer' : undefined}
              onClick={(e) => handleSocialClick(e, 'github')}
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <FaGithub className="h-4 w-4" />
            </a>
            <a
              href={profile.socials.linkedin.url || '#contact'}
              target={profile.socials.linkedin.url ? '_blank' : undefined}
              rel={profile.socials.linkedin.url ? 'noreferrer' : undefined}
              onClick={(e) => handleSocialClick(e, 'linkedin')}
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <FaLinkedinIn className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              onClick={handleEmailClick}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <HiOutlineMail className="h-4.5 w-4.5" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Back to top"
              className="ml-2 flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-200 transition-all hover:border-cyan-400/50 hover:bg-cyan-500/15 hover:text-cyan-200"
            >
              <HiOutlineArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">
            Built with React, Tailwind CSS, Three.js &amp; GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}
