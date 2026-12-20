import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HiOutlineInformationCircle, HiX } from 'react-icons/hi';

import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Journey from '../sections/Journey';
import Contact from '../sections/Contact';
import { navLinks, profile } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

/**
 * Main single-page portfolio orchestrating navigation, GSAP ScrollTrigger
 * animations, resume handling, and subtle status notifications.
 */
export default function Home() {
  const pageRef = useRef(null);
  const toastTimerRef = useRef(null);

  const [activeSection, setActiveSection] = useState('home');
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 4500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleNavigate = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId);
  }, []);

  const handleResumeClick = useCallback(async () => {
    try {
      const response = await fetch(profile.resumeUrl, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && !contentType.includes('text/html')) {
        const link = document.createElement('a');
        link.href = profile.resumeUrl;
        link.download = 'Archa-Sundar-Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast('Downloading resume...');
        return;
      }
    } catch {
      // Fallback toast below when file is absent
    }
    showToast('Resume file not uploaded yet — place your PDF at public/resume.pdf.');
  }, [showToast]);

  // Active section spy via IntersectionObserver
  useEffect(() => {
    const sectionIds = navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-30% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // GSAP entrance & ScrollTrigger animations (respects prefers-reduced-motion)
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Hero entrance stagger
        gsap.from('.hero-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('.hero-scene-reveal', {
          scale: 0.94,
          opacity: 0,
          duration: 1.05,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        // Subtle section reveals
        gsap.utils.toArray('.section-reveal').forEach((section) => {
          gsap.from(section, {
            y: 36,
            opacity: 0,
            duration: 0.8,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: section,
              start: 'top 84%',
              once: true,
            },
          });
        });

        // Journey progress line draw on scroll
        const progressLine = document.querySelector('.journey-progress-line');
        const timeline = document.querySelector('.journey-timeline');
        if (progressLine && timeline) {
          gsap.fromTo(
            progressLine,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: timeline,
                start: 'top 76%',
                end: 'bottom 68%',
                scrub: 0.5,
              },
            }
          );
        }

        // Individual timeline items stagger in
        gsap.utils.toArray('.journey-item').forEach((item, index) => {
          gsap.from(item, {
            x: index % 2 === 0 ? -24 : 24,
            opacity: 0,
            duration: 0.68,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: item,
              start: 'top 86%',
              once: true,
            },
          });
        });
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen bg-[#04060d] text-slate-100">
      {/* Global subtle ambient top highlight */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px] opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 70% 55% at 50% -10%, rgba(99, 102, 241, 0.25), transparent 70%)',
        }}
      />

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="relative z-10">
        <Hero
          onNavigate={handleNavigate}
          onResumeClick={handleResumeClick}
          onNotify={showToast}
        />
        <About />
        <Skills />
        <Projects onNotify={showToast} />
        <Journey />
        <Contact onResumeClick={handleResumeClick} onNotify={showToast} />
      </main>

      <Footer onNavigate={handleNavigate} onNotify={showToast} />

      {/* Polished status toast for placeholder links & resume notices */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="glass-panel fixed right-4 bottom-5 left-4 z-[80] mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-cyan-400/30 px-4 py-3 text-sm text-slate-100 shadow-[0_16px_50px_rgba(0,0,0,0.75)] sm:right-6 sm:left-auto"
          >
            <HiOutlineInformationCircle className="h-5 w-5 shrink-0 text-cyan-300" />
            <span className="flex-1 text-xs leading-relaxed sm:text-[13px]">
              {toast}
            </span>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <HiX className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
