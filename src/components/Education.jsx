import { motion } from 'framer-motion';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section
      id="education"
      className="relative py-18 sm:py-24 lg:py-32 border-t border-orange-500/[0.1] light:border-orange-950/10 bg-theme-section-edu overflow-hidden transition-[border-color] duration-300 ease-in-out"
    >
      {/* Subtle Warm Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none transform-gpu absolute top-1/2 -right-24 -translate-y-1/2 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,107,26,0.12),transparent_70%)] light:bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.10),transparent_70%)] blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={education.eyebrow}
          heading={education.heading}
          subtitle={education.subtitle}
          accent="orange"
        />

        {/* Educational Timeline */}
        <div className="mt-10 sm:mt-12 relative pl-6 sm:pl-10 border-l border-[#FF7A2F]/30 light:border-[#C2410C]/30 space-y-8">
          {education.entries.map((entry, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="group relative rounded-3xl border border-orange-500/15 bg-theme-card light:border-orange-950/12 p-5 sm:p-8 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] light:shadow-[0_16px_40px_rgba(42,22,10,0.07)] transition-[transform,border-color,box-shadow] duration-300 ease-in-out hover:-translate-y-0.5 hover:border-[#FF7A2F]/40 light:hover:border-[#EA580C]/40 hover:shadow-[0_24px_60px_rgba(255,107,26,0.14)] light:hover:shadow-[0_20px_45px_rgba(234,88,12,0.10)]"
            >
              {/* Subtle Corner Warm Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top_right,rgba(255,122,47,0.09),transparent_55%)] light:bg-[radial-gradient(circle_at_top_right,rgba(234,88,12,0.07),transparent_55%)] opacity-80 group-hover:opacity-100 transition-opacity"
              />

              {/* Timeline Node Marker */}
              <span
                className="absolute -left-[34.5px] sm:-left-[50.5px] top-7 flex h-5 w-5 items-center justify-center rounded-full border border-[#FF7A2F]/70 bg-[#1A0B04] light:border-[#C2410C]/70 light:bg-[#FAF6F1] shadow-[0_0_16px_rgba(255,107,26,0.45)] light:shadow-[0_0_12px_rgba(194,65,12,0.25)]"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-[#FF7A2F] light:bg-[#C2410C]" />
              </span>

              <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <span className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FF6B1A]/35 bg-[#FF6B1A]/15 text-[#FF8A47] light:border-orange-500/30 light:bg-orange-100 light:text-[#C2410C] shadow-[0_0_24px_rgba(255,107,26,0.18)] light:shadow-none">
                    <GraduationCap className="w-6 h-6" aria-hidden="true" />
                  </span>

                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#FF6B1A]/35 bg-[#FF6B1A]/15 light:border-orange-400/40 light:bg-orange-100/80 px-3 py-1 font-mono text-[11px] text-orange-200 light:text-[#9A3412]">
                      <GraduationCap className="w-3.5 h-3.5 sm:hidden text-[#FF7A2F] light:text-[#C2410C]" aria-hidden="true" />
                      {entry.status}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white light:text-[#1C120C] tracking-tight">
                      {entry.degree}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-zinc-300 light:text-[#43342B]">
                      {entry.institution}
                    </p>
                  </div>
                </div>

                <div className="flex flex-row md:flex-col md:items-end flex-wrap gap-3 md:gap-2 font-mono text-xs text-zinc-300 light:text-[#43342B] pt-2 md:pt-0 border-t md:border-t-0 border-white/[0.07] light:border-orange-950/10">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/20 bg-[#110804]/90 light:border-orange-950/15 light:bg-[#FAF2E8] px-3.5 py-1.5 text-orange-100 light:text-[#1C120C]">
                    <Calendar className="w-3.5 h-3.5 text-[#FF7A2F] light:text-[#C2410C]" aria-hidden="true" />
                    {entry.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-1 text-zinc-400 light:text-[#6E5B4F]">
                    <MapPin className="w-3.5 h-3.5 text-[#FF7A2F]/80 light:text-[#C2410C]" aria-hidden="true" />
                    {entry.location}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
