import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail, MapPin, Quote } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';
import CVModal from './CVModal';
import FramelessPortrait from './FramelessPortrait';

export default function Hero() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const { personal } = portfolioData;

  const handleCVClick = () => {
    if (personal.cvUrl) {
      const link = document.createElement('a');
      link.href = personal.cvUrl;
      link.download = 'CV.pdf';
      link.target = '_blank';
      link.rel = 'noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();
    } else {
      setCvModalOpen(true);
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-22 pb-14 sm:pt-28 sm:pb-20 overflow-hidden bg-theme-hero"
    >
      {/* Warm Orange Luxury Ambient Lighting */}
      <div
        className="pointer-events-none transform-gpu absolute -top-24 right-[-6%] h-[560px] w-[680px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,26,0.24),rgba(234,88,12,0.09)_46%,transparent_72%)] light:bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.16),rgba(251,146,60,0.08)_46%,transparent_72%)] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none transform-gpu absolute bottom-10 -left-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(180,68,14,0.16),transparent_70%)] light:bg-[radial-gradient(ellipse_at_center,rgba(234,88,12,0.10),transparent_70%)] blur-3xl"
        aria-hidden="true"
      />

      {/* Seamless Bottom Transition Into Next Section */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#07080C] light:to-[#FAF6F1] transition-colors duration-300 ease-in-out"
        aria-hidden="true"
      />

      {/* Subtle Bottom-Left Decorative Orange Lightning Accent */}
      <svg
        viewBox="0 0 80 120"
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute bottom-12 -left-4 w-16 h-24 opacity-40 light:opacity-25 -rotate-12 drop-shadow-[0_12px_28px_rgba(255,107,26,0.35)]"
      >
        <path
          d="M46 6 L16 62 H38 L28 114 L66 52 H44 Z"
          fill="#FF6B1A"
        />
      </svg>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-8 items-center">
          {/* Left Column: Introduction, Headings, CTAs & Glass Statement Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 space-y-5 sm:space-y-6"
          >
            {/* Small Introduction & Main Heading */}
            <div className="space-y-2.5">
              <p className="text-sm sm:text-lg font-medium text-zinc-200 light:text-[#43342B]">
                Hello, I&apos;m{' '}
                <span className="font-semibold tracking-wide text-[#FF7A2F] light:text-[#C2410C]">
                  {personal.name}
                </span>
              </p>

              <h1 className="text-[clamp(2.25rem,8vw,3.75rem)] font-bold tracking-[-0.03em] leading-[1.05] text-white light:text-[#1C120C]">
                Web Developer
              </h1>

              <p className="text-xs sm:text-base font-medium text-orange-200/80 light:text-[#9A3412] pt-0.5 leading-relaxed">
                {personal.title}
              </p>

              <p className="max-w-lg text-sm sm:text-[15px] leading-relaxed text-zinc-300/90 light:text-[#4A3B31] pt-1">
                {personal.heroDescription}
              </p>
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <a
                href="#contact"
                className="touch-manipulation group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF7A2F] to-[#EA580C] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(255,107,26,0.35)] light:shadow-[0_12px_28px_rgba(234,88,12,0.28)] transition-[transform,filter,box-shadow] duration-300 ease-in-out hover:brightness-110 hover:-translate-y-0.5"
              >
                Hire Me
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCVClick}
                className="touch-manipulation inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-[#1B100A]/80 light:border-orange-950/15 light:bg-white/85 light:shadow-[0_6px_18px_rgba(42,22,10,0.06)] px-6 py-3 text-sm font-medium text-zinc-100 light:text-[#1C120C] backdrop-blur-md transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-in-out hover:border-[#FF6B1A]/50 hover:bg-[#FF6B1A]/15 light:hover:border-orange-500/45 light:hover:bg-orange-50 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-[#FF7A2F] light:text-[#C2410C]" aria-hidden="true" />
                Download Resume
              </button>
            </div>

            {/* Social Links & Location */}
            <div className="flex flex-wrap items-center gap-2.5" aria-label="Social Links">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="touch-manipulation inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/12 bg-[#160D08]/80 light:border-orange-950/15 light:bg-white/90 text-zinc-300 light:text-[#43342B] transition-[background-color,border-color,color,transform] duration-300 ease-in-out hover:border-[#FF6B1A]/55 hover:text-white light:hover:border-orange-500/50 light:hover:text-[#C2410C] hover:-translate-y-0.5"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="touch-manipulation inline-flex h-10 w-10 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-white/12 bg-[#160D08]/80 light:border-orange-950/15 light:bg-white/90 text-zinc-300 light:text-[#43342B] transition-[background-color,border-color,color,transform] duration-300 ease-in-out hover:border-[#FF6B1A]/55 hover:text-white light:hover:border-orange-500/50 light:hover:text-[#C2410C] hover:-translate-y-0.5"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personal.email}`}
                title={`Email ${personal.email}`}
                aria-label={`Email ${personal.email}`}
                className="touch-manipulation inline-flex max-w-full min-w-0 h-10 sm:h-9 items-center gap-2 rounded-full border border-white/12 bg-[#160D08]/80 light:border-orange-950/15 light:bg-white/90 px-3.5 text-xs font-medium text-zinc-200 light:text-[#2D211A] transition-[background-color,border-color,color,transform] duration-300 ease-in-out hover:border-[#FF6B1A]/55 hover:text-white light:hover:border-orange-500/50 light:hover:text-[#C2410C] hover:-translate-y-0.5"
              >
                <Mail className="w-3.5 h-3.5 text-[#FF7A2F] light:text-[#C2410C] shrink-0" aria-hidden="true" />
                <span className="truncate">{personal.email}</span>
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 light:text-[#6E5B4F] transition-colors duration-300 ease-in-out">
                <MapPin className="w-3.5 h-3.5 text-[#FF7A2F] light:text-[#C2410C]" aria-hidden="true" />
                {personal.location}
              </span>
            </div>

            {/* Glass Introduction Card (matching reference composition) */}
            <div className="pt-2">
              <div className="max-w-md rounded-3xl border border-orange-500/15 bg-theme-quote light:border-orange-950/12 p-4 sm:p-5 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] light:shadow-[0_18px_42px_rgba(42,22,10,0.07)] transition-[border-color,box-shadow] duration-300 ease-in-out">
                <Quote className="w-5 h-5 text-[#FF7A2F] light:text-[#C2410C] mb-2.5" aria-hidden="true" />
                <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-300 light:text-[#43342B]">
                  Turning Curiosity Into Intelligent Solutions—combining web foundations with
                  Python, Data Science, and Machine Learning exploration.
                </p>

                <div className="mt-4 pt-3.5 border-t border-white/[0.08] light:border-orange-950/10 flex items-center gap-3">
                  <img
                    src={personal.profileImage || '/profile-cutout.png'}
                    alt=""
                    aria-hidden="true"
                    className="h-8 w-8 rounded-full object-cover object-top bg-[#1C0D06] light:bg-[#F3E5D5] border border-orange-400/30 light:border-orange-500/35"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white light:text-[#1C120C] truncate">
                      {personal.name}
                    </p>
                    <p className="font-mono text-[10px] text-zinc-400 light:text-[#6E5B4F] truncate">
                      BIT Student · Himalayan Whitehouse International College
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Transparent Cutout Portrait with Warm Orange Glow & Floating Tech Icons */}
          <FramelessPortrait
            src={personal.profileImage || '/profile-cutout.png'}
            alt={`${personal.name} — ${personal.title}`}
          />
        </div>
      </div>

      <CVModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </section>
  );
}
