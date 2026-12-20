import { useState } from 'react';
import { motion } from 'motion/react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import {
  HiOutlineCheckCircle,
  HiOutlineClipboardCopy,
  HiOutlineDownload,
  HiOutlineInformationCircle,
  HiOutlineMail,
  HiOutlinePaperAirplane,
} from 'react-icons/hi';
import { profile } from '../data/profile';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

/**
 * Contact section with direct links, resume download, and a validated form.
 * Honestly communicates that no backend email service is connected yet and
 * offers copy-message & mailto draft actions instead of pretending to send.
 */
export default function Contact({ onResumeClick, onNotify }) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedDraft, setSubmittedDraft] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!formData.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (formData.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmittedDraft({ ...formData });
    setFormData(initialForm);
    setErrors({});
    onNotify('Message validated! Connect a backend or email service to send directly.');
  };

  const handleCopyDraft = async () => {
    if (!submittedDraft) return;
    const text = `Name: ${submittedDraft.name}\nEmail: ${submittedDraft.email}\nSubject: ${submittedDraft.subject}\n\n${submittedDraft.message}`;
    try {
      await navigator.clipboard.writeText(text);
      onNotify('Message details copied to clipboard.');
    } catch {
      onNotify('Could not access clipboard — please copy the message manually.');
    }
  };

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

  const mailtoHref = submittedDraft
    ? `mailto:${profile.email}?subject=${encodeURIComponent(
        submittedDraft.subject
      )}&body=${encodeURIComponent(
        `From: ${submittedDraft.name} (${submittedDraft.email})\n\n${submittedDraft.message}`
      )}`
    : `mailto:${profile.email}`;

  return (
    <section
      id="contact"
      className="section-reveal relative overflow-hidden py-24 sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute right-[-120px] bottom-[-40px] h-[420px] w-[420px] rounded-full blur-[140px]"
        style={{ background: 'rgba(34, 211, 238, 0.16)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <div className="mb-14">
          <div className="flex items-center gap-3">
            <span className="section-heading-line" />
            <span className="font-mono text-xs font-semibold tracking-[0.22em] text-cyan-300 uppercase">
              05 / Contact
            </span>
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Let&apos;s Build Something{' '}
            <span className="text-gradient-accent">Together</span>
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-slate-400 sm:text-base">
            Have an opportunity, collaboration idea, or question about my work? Reach out via the links below or draft a message.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Information Panel */}
          <div className="space-y-4 lg:col-span-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Always glad to connect with recruiters, fellow developers, and teams building thoughtful web experiences.
              </p>

              <div className="mt-7 space-y-3.5">
                <a
                  href={`mailto:${profile.email}`}
                  onClick={handleEmail}
                  className="glass-card flex items-center gap-4 rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:border-cyan-400/35"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-400/10 text-cyan-300">
                    <HiOutlineMail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Email {profile.emailIsPlaceholder ? '(Placeholder)' : ''}
                    </p>
                    <p className="truncate text-sm font-semibold text-white">
                      {profile.email}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.socials.github.url || '#contact'}
                  target={profile.socials.github.url ? '_blank' : undefined}
                  rel={profile.socials.github.url ? 'noreferrer' : undefined}
                  onClick={(e) => handleSocial(e, 'github')}
                  className="glass-card flex items-center gap-4 rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:border-violet-400/35"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                    <FaGithub className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      GitHub
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {profile.socials.github.url ? 'View repositories' : 'Add link in profile.js'}
                    </p>
                  </div>
                </a>

                <a
                  href={profile.socials.linkedin.url || '#contact'}
                  target={profile.socials.linkedin.url ? '_blank' : undefined}
                  rel={profile.socials.linkedin.url ? 'noreferrer' : undefined}
                  onClick={(e) => handleSocial(e, 'linkedin')}
                  className="glass-card flex items-center gap-4 rounded-2xl p-4 transition-all hover:-translate-y-0.5 hover:border-blue-400/35"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <FaLinkedinIn className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-white">
                      {profile.socials.linkedin.url ? 'Connect on LinkedIn' : 'Add link in profile.js'}
                    </p>
                  </div>
                </a>
              </div>

              <button
                type="button"
                onClick={onResumeClick}
                className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-200 transition-all hover:border-cyan-300 hover:bg-cyan-400/20 hover:shadow-[0_0_24px_rgba(34,211,238,0.22)]"
              >
                <HiOutlineDownload className="h-4.5 w-4.5" />
                <span>Download Resume</span>
              </button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              {submittedDraft ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-start py-6"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                    <HiOutlineCheckCircle className="h-6 w-6" />
                  </span>

                  <h3 className="mt-5 font-display text-2xl font-bold text-white">
                    Message Ready to Send
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-300">
                    Your form passed validation. Because no backend or email API (like EmailJS or Formspree) is connected yet, nothing was automatically sent. You can copy your message or open it in your email app below.
                  </p>

                  <div className="mt-6 w-full rounded-2xl border border-white/10 bg-[#050916]/80 p-4 font-mono text-xs text-slate-300">
                    <p>
                      <span className="text-slate-500">From:</span> {submittedDraft.name} ({submittedDraft.email})
                    </p>
                    <p className="mt-1">
                      <span className="text-slate-500">Subject:</span> {submittedDraft.subject}
                    </p>
                    <p className="mt-3 whitespace-pre-wrap text-slate-200">
                      {submittedDraft.message}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-cyan-400/40"
                    >
                      <HiOutlineClipboardCopy className="h-4.5 w-4.5 text-cyan-300" />
                      Copy Message
                    </button>

                    <a
                      href={mailtoHref}
                      onClick={handleEmail}
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95"
                    >
                      <HiOutlineMail className="h-4.5 w-4.5" />
                      Open Email Draft
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedDraft(null)}
                      className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:text-white"
                    >
                      Write Another
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-start gap-2.5 rounded-2xl border border-blue-400/20 bg-blue-500/[0.07] px-4 py-3 text-xs text-blue-200/90">
                    <HiOutlineInformationCircle className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                    <p>
                      Demo form: validates input and prepares a copyable draft. Connect an email service or backend API to enable live delivery.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block font-mono text-xs font-medium tracking-wider text-slate-300 uppercase"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        className={`w-full rounded-xl border bg-[#060a17]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15 ${
                          errors.name ? 'border-rose-400/70' : 'border-white/12'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block font-mono text-xs font-medium tracking-wider text-slate-300 uppercase"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={`w-full rounded-xl border bg-[#060a17]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15 ${
                          errors.email ? 'border-rose-400/70' : 'border-white/12'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-rose-300">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block font-mono text-xs font-medium tracking-wider text-slate-300 uppercase"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Project inquiry / Opportunity"
                      className={`w-full rounded-xl border bg-[#060a17]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15 ${
                        errors.subject ? 'border-rose-400/70' : 'border-white/12'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block font-mono text-xs font-medium tracking-wider text-slate-300 uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about what you'd like to build..."
                      className={`w-full resize-none rounded-xl border bg-[#060a17]/80 px-4 py-3 text-sm text-white placeholder-slate-500 transition-colors outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/15 ${
                        errors.message ? 'border-rose-400/70' : 'border-white/12'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-rose-300">{errors.message}</p>
                    )}
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.015, y: -1 }}
                    whileTap={{ scale: 0.985 }}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 via-blue-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_14px_38px_-10px_rgba(59,130,246,0.6)] transition-shadow hover:shadow-[0_18px_46px_-8px_rgba(34,211,238,0.58)] sm:w-auto"
                  >
                    <HiOutlinePaperAirplane className="h-4.5 w-4.5 rotate-90" />
                    <span>Prepare Message</span>
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
