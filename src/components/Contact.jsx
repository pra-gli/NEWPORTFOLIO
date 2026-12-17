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
      className="relative py-18 sm:py-24 lg:py-32 border-t border-orange-500/[0.1] light:border-orange-950/10 bg-theme-section-contact overflow-hidden transition-[border-color] duration-300 ease-in-out"
    >
      {/* Warm Ambient Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none transform-gpu absolute bottom-0 right-[-5%] h-[460px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,26,0.16),rgba(180,68,14,0.06)_50%,transparent_72%)] light:bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.12),rgba(251,146,60,0.05)_50%,transparent_72%)] blur-3xl"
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
            <div className="rounded-3xl border border-orange-500/20 bg-theme-card light:border-orange-950/12 p-5 sm:p-6 backdrop-blur-xl shadow-[0_16px_42px_rgba(0,0,0,0.4)] light:shadow-[0_14px_34px_rgba(42,22,10,0.06)] transition-[border-color,box-shadow] duration-300 ease-in-out">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#FF7A2F] light:text-[#C2410C]">
                Direct Contact
              </p>
              <p className="mt-1 text-base font-semibold tracking-tight text-white light:text-[#1C120C]">
                {personal.name}
              </p>
              <p className="mt-1 text-xs text-zinc-400 light:text-[#5C4B40]">
                {personal.title}
              </p>
            </div>

            {/* Email Card */}
            <div className="rounded-3xl border border-orange-500/15 bg-theme-card light:border-orange-950/12 p-5 backdrop-blur-xl flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 transition-[border-color,box-shadow] duration-300 ease-in-out hover:border-[#FF7A2F]/40 light:hover:border-[#EA580C]/40 light:shadow-[0_12px_30px_rgba(42,22,10,0.05)]">
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF6B1A]/35 bg-[#FF6B1A]/15 text-[#FF8A47] light:border-orange-500/30 light:bg-orange-100 light:text-[#C2410C]">
                  <Mail className="w-4.5 h-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 light:text-[#6E5B4F]">
                    Email
                  </p>
                  <a
                    href={`mailto:${personal.email}`}
                    className="block text-sm font-medium text-white light:text-[#1C120C] hover:text-orange-200 light:hover:text-[#C2410C] truncate transition-colors"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#140B07] light:border-orange-950/15 light:bg-[#FAF2E8] px-3.5 py-1.5 font-mono text-[11px] text-zinc-200 light:text-[#1C120C] hover:border-[#FF6B1A]/50 hover:text-white light:hover:border-[#EA580C]/45 light:hover:bg-orange-100 transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 light:text-emerald-600" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#FF7A2F] light:text-[#C2410C]" />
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
              className="rounded-3xl border border-orange-500/15 bg-theme-card light:border-orange-950/12 p-5 backdrop-blur-xl flex items-center justify-between gap-3 transition-[transform,border-color,box-shadow] duration-300 ease-in-out hover:border-[#FF7A2F]/40 light:hover:border-[#EA580C]/40 light:shadow-[0_12px_30px_rgba(42,22,10,0.05)] hover:-translate-y-0.5 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] light:border-orange-950/12 light:bg-[#FAF2E8] text-zinc-200 light:text-[#43342B] group-hover:border-[#FF6B1A]/35 group-hover:text-[#FF8A47] light:group-hover:text-[#C2410C] transition-colors">
                  <LinkedinIcon className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 light:text-[#6E5B4F]">
                    LinkedIn
                  </p>
                  <p className="text-sm font-medium text-white light:text-[#1C120C] truncate">{personal.linkedin}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-500 light:text-[#6E5B4F] group-hover:text-[#FF7A2F] light:group-hover:text-[#C2410C] shrink-0 transition-colors" aria-hidden="true" />
            </a>

            {/* GitHub Card */}
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-3xl border border-orange-500/15 bg-theme-card light:border-orange-950/12 p-5 backdrop-blur-xl flex items-center justify-between gap-3 transition-[transform,border-color,box-shadow] duration-300 ease-in-out hover:border-[#FF7A2F]/40 light:hover:border-[#EA580C]/40 light:shadow-[0_12px_30px_rgba(42,22,10,0.05)] hover:-translate-y-0.5 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] light:border-orange-950/12 light:bg-[#FAF2E8] text-zinc-200 light:text-[#43342B] group-hover:border-[#FF6B1A]/35 group-hover:text-[#FF8A47] light:group-hover:text-[#C2410C] transition-colors">
                  <GithubIcon className="w-4.5 h-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 light:text-[#6E5B4F]">
                    GitHub
                  </p>
                  <p className="text-sm font-medium text-white light:text-[#1C120C] truncate">{personal.github}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-zinc-500 light:text-[#6E5B4F] group-hover:text-[#FF7A2F] light:group-hover:text-[#C2410C] shrink-0 transition-colors" aria-hidden="true" />
            </a>

            {/* Location Card */}
            <div className="rounded-3xl border border-orange-500/15 bg-theme-card light:border-orange-950/12 p-5 backdrop-blur-xl flex items-center gap-3.5 light:shadow-[0_12px_30px_rgba(42,22,10,0.05)] transition-[border-color,box-shadow] duration-300 ease-in-out">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/12 text-amber-300 light:border-amber-500/35 light:bg-amber-100 light:text-amber-800">
                <MapPin className="w-4.5 h-4.5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 light:text-[#6E5B4F]">
                  Location
                </p>
                <p className="text-sm font-medium text-white light:text-[#1C120C]">{personal.location}</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Frontend-Only Contact Composer */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="min-w-0 lg:col-span-7 rounded-3xl border border-orange-500/15 bg-theme-card light:border-orange-950/12 p-5 sm:p-8 backdrop-blur-xl shadow-[0_24px_60px_rgba(0,0,0,0.5)] light:shadow-[0_20px_50px_rgba(42,22,10,0.08)] transition-[border-color,box-shadow] duration-300 ease-in-out"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-200 light:text-[#2D211A] mb-2">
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
                    className={`w-full rounded-xl border bg-[#0C0604] light:bg-[#FAF4EC] px-4 py-3 text-sm text-white light:text-[#1C120C] placeholder:text-zinc-600 light:placeholder:text-[#9A8577] transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-white/10 light:border-orange-950/15 focus:border-[#FF7A2F]/70 light:focus:border-[#C2410C]'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400 light:text-rose-600">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-200 light:text-[#2D211A] mb-2">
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
                    className={`w-full rounded-xl border bg-[#0C0604] light:bg-[#FAF4EC] px-4 py-3 text-sm text-white light:text-[#1C120C] placeholder:text-zinc-600 light:placeholder:text-[#9A8577] transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-white/10 light:border-orange-950/15 focus:border-[#FF7A2F]/70 light:focus:border-[#C2410C]'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400 light:text-rose-600">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-200 light:text-[#2D211A] mb-2">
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
                  className={`w-full rounded-xl border bg-[#0C0604] light:bg-[#FAF4EC] px-4 py-3 text-sm text-white light:text-[#1C120C] placeholder:text-zinc-600 light:placeholder:text-[#9A8577] transition-colors focus:outline-none ${
                    errors.subject
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 light:border-orange-950/15 focus:border-[#FF7A2F]/70 light:focus:border-[#C2410C]'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-400 light:text-rose-600">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-200 light:text-[#2D211A] mb-2">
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
                  className={`w-full rounded-xl border bg-[#0C0604] light:bg-[#FAF4EC] px-4 py-3 text-sm text-white light:text-[#1C120C] placeholder:text-zinc-600 light:placeholder:text-[#9A8577] transition-colors resize-y focus:outline-none ${
                    errors.message
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/10 light:border-orange-950/15 focus:border-[#FF7A2F]/70 light:focus:border-[#C2410C]'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400 light:text-rose-600">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <span className="font-mono text-[11px] text-zinc-500 light:text-[#6E5B4F]">
                  Client-side validation · Opens mailto: draft
                </span>
                <button
                  type="submit"
                  className="touch-manipulation w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF7A2F] to-[#EA580C] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(255,107,26,0.32)] transition-[transform,filter,box-shadow] duration-300 ease-in-out hover:brightness-110 hover:-translate-y-0.5"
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
                className="mt-6 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] light:border-emerald-600/30 light:bg-emerald-50 p-4 space-y-3"
              >
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-emerald-300 light:text-emerald-800">
                    Email draft prepared for your mail app (no backend submission used).
                  </p>
                  <p className="text-xs text-zinc-300 light:text-emerald-900/80">
                    If your browser did not open a mail client automatically, use the direct link or
                    copy your formatted message below:
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={preparedMailto.mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/35 light:bg-emerald-600 light:border-emerald-600 px-3.5 py-1.5 text-xs font-medium text-emerald-200 light:text-white hover:bg-emerald-500/30 light:hover:bg-emerald-700 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Open Email Client
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyPreparedMessage}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-[#0C0604] light:border-emerald-700/25 light:bg-white px-3.5 py-1.5 text-xs font-medium text-zinc-200 light:text-emerald-900 hover:border-white/25 light:hover:bg-emerald-50 transition-colors"
                  >
                    {copiedMessage ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400 light:text-emerald-600" />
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
