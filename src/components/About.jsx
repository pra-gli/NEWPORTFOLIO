import { motion } from 'framer-motion';
import { Code2, Compass, Cpu } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const HIGHLIGHT_ICONS = [Compass, Cpu, Code2];

export default function About() {
  const { about, personal } = portfolioData;

  return (
    <section
      id="about"
      className="relative py-18 sm:py-24 lg:py-32 border-t border-orange-500/[0.1] light:border-orange-950/10 bg-theme-section overflow-hidden transition-[border-color] duration-300 ease-in-out"
    >
      {/* Subtle Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none transform-gpu absolute top-20 -left-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,107,26,0.12),transparent_70%)] light:bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.10),transparent_70%)] blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow={about.eyebrow} heading={about.heading} accent="orange" />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Narrative Bio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="min-w-0 lg:col-span-7 space-y-5 text-[15px] sm:text-base leading-[1.78] text-zinc-300 light:text-[#43342B]"
          >
            {about.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            {/* Quick Tech Context Strip */}
            <div className="pt-4 border-t border-orange-500/[0.12] light:border-orange-950/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-zinc-300 light:text-[#43342B]">
              <span>
                <span className="text-[#FF8A47]/80 light:text-[#C2410C]">BASE:</span> {personal.location}
              </span>
              <span>
                <span className="text-[#FF8A47]/80 light:text-[#C2410C]">DISCIPLINE:</span> {personal.studentLabel}
              </span>
              <span>
                <span className="text-[#FF8A47]/80 light:text-[#C2410C]">STACK:</span> HTML5 · CSS3 · Tailwind · PHP · Python
              </span>
            </div>
          </motion.div>

          {/* Structured Highlights */}
          <div className="min-w-0 lg:col-span-5 space-y-4">
            {about.highlights.map((item, idx) => {
              const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: 'easeOut' }}
                  className="group relative overflow-hidden rounded-3xl border border-orange-500/15 bg-theme-card light:border-orange-950/12 p-5 sm:p-6 backdrop-blur-xl shadow-[0_18px_45px_rgba(0,0,0,0.45)] light:shadow-[0_14px_34px_rgba(42,22,10,0.06)] transition-[transform,border-color,box-shadow] duration-300 ease-in-out hover:-translate-y-0.5 hover:border-[#FF7A2F]/40 light:hover:border-[#EA580C]/40 hover:shadow-[0_22px_55px_rgba(255,107,26,0.12)] light:hover:shadow-[0_18px_40px_rgba(234,88,12,0.10)]"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#FF6B1A]/35 bg-[#FF6B1A]/15 text-[#FF8A47] light:border-orange-500/30 light:bg-orange-100 light:text-[#C2410C] shadow-[0_0_20px_rgba(255,107,26,0.15)] light:shadow-none">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </span>
                    <div className="space-y-1">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-orange-200/75 light:text-[#C2410C]">
                        {item.label}
                      </p>
                      <h3 className="text-base font-semibold text-white light:text-[#1C120C] group-hover:text-orange-100 light:group-hover:text-[#9A3412] transition-colors">
                        {item.value}
                      </h3>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-zinc-400 light:text-[#5C4B40]">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
