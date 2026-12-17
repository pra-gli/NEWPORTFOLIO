import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

export default function Journey() {
  const { journey } = portfolioData;

  return (
    <section
      id="experience"
      className="relative py-18 sm:py-24 lg:py-32 border-t border-orange-500/[0.1] light:border-orange-950/10 bg-theme-section overflow-hidden transition-[border-color] duration-300 ease-in-out"
    >
      {/* Warm Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none transform-gpu absolute bottom-10 -left-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,107,26,0.12),transparent_70%)] light:bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.10),transparent_70%)] blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={journey.eyebrow}
          heading={journey.heading}
          subtitle={journey.subtitle}
          accent="orange"
        />

        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {journey.milestones.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: 'easeOut' }}
              className="min-w-0 group relative overflow-hidden rounded-3xl border border-orange-500/15 bg-theme-card light:border-orange-950/12 p-5 sm:p-8 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] light:shadow-[0_16px_40px_rgba(42,22,10,0.07)] flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-300 ease-in-out hover:-translate-y-1 hover:border-[#FF7A2F]/45 light:hover:border-[#EA580C]/45 hover:shadow-[0_24px_60px_rgba(255,107,26,0.14)] light:hover:shadow-[0_20px_48px_rgba(234,88,12,0.10)]"
            >
              {/* Subtle Corner Glow on Hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[radial-gradient(circle,rgba(255,107,26,0.18),transparent_70%)] light:bg-[radial-gradient(circle,rgba(234,88,12,0.12),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#FF6B1A]/35 bg-[#FF6B1A]/15 font-mono text-xs font-semibold text-[#FF8A47] light:border-orange-500/30 light:bg-orange-100 light:text-[#C2410C]">
                    {item.index}
                  </span>
                  <span className="rounded-full border border-orange-500/20 bg-[#140A06] light:border-orange-950/12 light:bg-[#FAF2E8] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-orange-200/80 light:text-[#9A3412]">
                    {item.tag}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-semibold text-white light:text-[#1C120C] tracking-tight group-hover:text-orange-100 light:group-hover:text-[#9A3412] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300/85 light:text-[#4A3B31]">
                  {item.description}
                </p>
              </div>

              <div className="relative mt-5 pt-4 border-t border-white/[0.07] light:border-orange-950/10 flex flex-wrap gap-2">
                {item.focusTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.08] bg-[#0D0704]/90 light:border-orange-950/12 light:bg-[#FAF2E8] px-3 py-1 font-mono text-[11px] text-zinc-300 light:text-[#43342B]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
