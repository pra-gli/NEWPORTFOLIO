import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const { personal, contact } = portfolioData;
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState(null);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildMailtoDetails = () => {
    const subjectText = form.subject.trim();
    const bodyText = [
      `Hi ${personal.name},`,
      '',
      form.message.trim(),
      '',
      '---',
      `From: ${form.name.trim()} (${form.email.trim()})`,
    ].join('\n');

    const mailtoHref = `mailto:${encodeURIComponent(personal.email)}?subject=${encodeURIComponent(
      subjectText
    )}&body=${encodeURIComponent(bodyText)}`;

    return { subjectText, bodyText, mailtoHref };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const details = buildMailtoDetails();
    setPreparedMailto(details);
    // Open user's default mail client via mailto: fallback
    window.location.href = details.mailtoHref;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleCopyPreparedMessage = async () => {
    if (!preparedMailto) return;
    try {
      await navigator.clipboard.writeText(
        `To: ${personal.email}\nSubject: ${preparedMailto.subjectText}\n\n${preparedMailto.bodyText}`
      );
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative py-18 sm:py-24 lg:py-32 border-t border-orange-500/[0.1] bg-gradient-to-b from-[#07080C] via-[#120804] to-[#060504] overflow-hidden"
    >
      {/* Warm Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-[-5%] h-[460px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,26,0.16),rgba(180,68,14,0.06)_50%,transparent_72%)] blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={contact.eyebrow}
          heading={contact.heading}
          subtitle={contact.subtitle}
          accent="orange"
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45 }}
            className="min-w-0 lg:col-span-5 space-y-4"
          >
            {/* Owner Identity Strip */}
            <div className="rounded-3xl border border-orange-500/20 bg-gradient-to-br from-[#1E0F08]/85 via-[#130905]/85 to-[#0B0604]/90 p-5 sm:p-6 backdrop-blur-xl shadow-[0_16px_42px_rgba(0,0,0,0.4)]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF7A2F]">
                Direct Contact
              </p>
              <p className="mt-1 text-base font-semibold tracking-tight text-white">
                {personal.name}
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                {personal.title}
              </p>
            </div>

            {/* Email Card */}
            <div className="rounded-3xl border border-orange-500/15 bg-gradient-to-br from-[#1C0E08]/75 via-[#120905]/80 to-[#0A0604]/90 p-5 backdrop-blur-xl flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-all hover:border-[#FF7A2F]/40">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF6B1A]/35 bg-[#FF6B1A]/15 text-[#FF8A47]">
                  <Mail className="w-4.5 h-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    Email
                  </p>
                  <a
                    href={`mailto:${personal.email}`}
                    className="block text-sm font-medium text-white hover:text-orange-200 truncate transition-colors"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#140B07] px-3.5 py-1.5 font-mono text-[11px] text-zinc-200 hover:border-[#FF6B1A]/50 hover:text-white transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#FF7A2F]" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-orange-500/15 bg-gradient-to-br from-[#1C0E08]/75 via-[#120905]/80 to-[#0A0604]/90 p-5 backdrop-blur-xl flex items-center justify-between gap-3 transition-all hover:border-[#FF7A2F]/40 hover:-translate-y-0.5 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 group-hover:border-[#FF6B1A]/35 group-hover:text-[#FF8A47] transition-colors">
                  <LinkedinIcon className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-white truncate">{personal.linkedin}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-[#FF7A2F] shrink-0 transition-colors" aria-hidden="true" />
            </a>

            {/* GitHub Card */}
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-orange-500/15 bg-gradient-to-br from-[#1C0E08]/75 via-[#120905]/80 to-[#0A0604]/90 p-5 backdrop-blur-xl flex items-center justify-between gap-3 transition-all hover:border-[#FF7A2F]/40 hover:-translate-y-0.5 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 group-hover:border-[#FF6B1A]/35 group-hover:text-[#FF8A47] transition-colors">
                  <GithubIcon className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-white truncate">{personal.github}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-[#FF7A2F] shrink-0 transition-colors" aria-hidden="true" />
            </a>

            {/* Location Card */}
            <div className="rounded-3xl border border-orange-500/15 bg-gradient-to-br from-[#1C0E08]/75 via-[#120905]/80 to-[#0A0604]/90 p-5 backdrop-blur-xl flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/12 text-amber-300">
                <MapPin className="w-4.5 h-4.5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                  Location
                </p>
                <p className="text-sm font-medium text-white">{personal.location}</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Frontend-Only Contact Composer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="min-w-0 lg:col-span-7 rounded-3xl border border-orange-500/15 bg-gradient-to-br from-[#1C0E08]/80 via-[#120905]/85 to-[#0A0604]/90 p-5 sm:p-8 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-200 mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={handleChange('name')}
                    placeholder="Jane Doe"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full rounded-xl border bg-[#0C0604] px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-white/10 focus:border-[#FF7A2F]/70'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-200 mb-2">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={handleChange('email')}
                    placeholder="jane@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full rounded-xl border bg-[#0C0604] px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-white/10 focus:border-[#FF7A2F]/70'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-200 mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Collaboration, project feedback, or question"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full rounded-xl border bg-[#0C0604] px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors focus:outline-none ${
                    errors.subject
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 focus:border-[#FF7A2F]/70'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-200 mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full rounded-xl border bg-[#0C0604] px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors resize-y focus:outline-none ${
                    errors.message
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 focus:border-[#FF7A2F]/70'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="font-mono text-[11px] text-zinc-500">
                  Client-side validation · Opens mailto: draft
                </span>
                <button
                  type="submit"
                  className="touch-manipulation w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF7A2F] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(255,107,26,0.32)] transition-all hover:brightness-110 hover:-translate-y-0.5"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Compose Email
                </button>
              </div>
            </form>

            {/* Mailto Fallback Preview & Copy Helper */}
            {preparedMailto && (
              <div
                role="status"
                className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] p-4 space-y-3"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-emerald-300">
                    Email draft prepared for your mail app (no backend submission used).
                  </p>
                  <p className="text-xs text-zinc-300">
                    If your browser did not open a mail client automatically, use the direct link or
                    copy your formatted message below:
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={preparedMailto.mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/35 px-3.5 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-500/30 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open Email Client
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPreparedMessage}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0C0604] px-3.5 py-1.5 text-xs font-medium text-zinc-200 hover:border-white/25 transition-colors"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copied Draft
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy Formatted Message
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
