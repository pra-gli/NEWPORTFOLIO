import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';

const STAGE_STYLES = {
  practiced: {
    badge: 'border-[#FF6B1A]/35 bg-[#FF6B1A]/15 text-orange-200',
    pipActive: 'bg-[#FF7A2F]',
    pipCount: 3,
    dot: 'bg-[#FF7A2F]',
    topBar: 'from-[#FF7A2F] via-[#EA580C] to-transparent',
  },
  familiar: {
    badge: 'border-amber-400/35 bg-amber-500/12 text-amber-200',
    pipActive: 'bg-amber-400',
    pipCount: 2,
    dot: 'bg-amber-400',
    topBar: 'from-amber-400 via-orange-400/60 to-transparent',
  },
  learning: {
    badge: 'border-orange-300/30 bg-orange-400/10 text-orange-100',
    pipActive: 'bg-orange-300',
    pipCount: 1,
    dot: 'bg-orange-300',
    topBar: 'from-orange-300/80 via-orange-500/35 to-transparent',
  },
};

function StageIndicator({ stage }) {
  const style = STAGE_STYLES[stage] || STAGE_STYLES.familiar;
  const label =
    stage === 'practiced'
      ? 'Practiced'
      : stage === 'familiar'
      ? 'Familiar With'
      : 'Currently Learning';

  return (
    <div
      className="flex items-center gap-1.5"
      title={`Stage: ${label}`}
      aria-label={`Stage: ${label}`}
    >
      {[1, 2, 3].map((step) => (
        <span
          key={step}
          className={`h-1.5 w-3.5 rounded-full transition-colors ${
            step <= style.pipCount ? style.pipActive : 'bg-white/[0.08]'
          }`}
        />
      ))}
    </div>
  );
}

export default function Skills() {
  const { skills } = portfolioData;
  const [selectedDomain, setSelectedDomain] = useState('All Domains');

  const filteredItems = useMemo(() => {
    if (selectedDomain === 'All Domains') return skills.items;
    return skills.items.filter((item) => item.domain === selectedDomain);
  }, [selectedDomain, skills.items]);

  const groupedByStage = useMemo(() => {
    return skills.stages.map((stage) => ({
      ...stage,
      skills: filteredItems.filter((item) => item.stage === stage.id),
    }));
  }, [filteredItems, skills.stages]);

  return (
    <section
      id="skills"
      className="relative py-18 sm:py-24 lg:py-32 border-t border-orange-500/[0.1] bg-gradient-to-b from-[#07080C] via-[#130905] to-[#07080C] overflow-hidden"
    >
      {/* Subtle Warm Ambient Halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-1/2 -translate-x-1/2 h-[340px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,107,26,0.10),transparent_70%)] blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow={skills.eyebrow}
            heading={skills.heading}
            subtitle={skills.subtitle}
            accent="orange"
          />

          {/* Stage Legend */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl sm:rounded-full border border-orange-500/15 bg-[#160D08]/85 px-4 py-2.5 text-xs text-zinc-300 backdrop-blur-md">
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#FF7A2F]" aria-hidden="true" />
              Practiced (3/3)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
              Familiar With (2/3)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-orange-300" aria-hidden="true" />
              Currently Learning (1/3)
            </span>
          </div>
        </div>

        {/* Interactive Domain Filter Pills */}
        <div
          className="mt-8 sm:mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter skills by domain"
        >
          {skills.domains.map((domain) => {
            const active = selectedDomain === domain;
            return (
              <button
                key={domain}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDomain(domain)}
                className={`touch-manipulation min-h-[38px] rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#FF7A2F] to-[#EA580C] text-white shadow-[0_8px_24px_rgba(255,107,26,0.28)]'
                    : 'border border-white/[0.09] bg-[#140B07]/85 text-zinc-300 hover:border-[#FF6B1A]/40 hover:text-white'
                }`}
              >
                {domain}
              </button>
            );
          })}
        </div>

        {/* Three-Tier Stage Columns */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {groupedByStage.map((group, groupIdx) => {
            const style = STAGE_STYLES[group.id];
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: groupIdx * 0.08 }}
                className="min-w-0 relative overflow-hidden rounded-3xl border border-orange-500/15 bg-gradient-to-br from-[#1C0E08]/75 via-[#120905]/80 to-[#0A0604]/90 p-5 sm:p-6 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.45)] flex flex-col transition-colors hover:border-[#FF7A2F]/35"
              >
                {/* Top Warm Edge Accent */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${style.topBar} opacity-75`}
                />

                {/* Stage Header */}
                <div className="pb-4 border-b border-white/[0.08] space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${style.badge}`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
                      {group.label}
                    </span>
                    <span className="font-mono text-xs text-zinc-400">
                      {group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-zinc-400">{group.description}</p>
                </div>

                {/* Skill Rows */}
                <div className="mt-4 space-y-3 flex-1">
                  {group.skills.length === 0 ? (
                    <p className="py-6 text-center font-mono text-xs text-zinc-500">
                      No skills listed in this stage for &ldquo;{selectedDomain}&rdquo;.
                    </p>
                  ) : (
                    group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group rounded-2xl border border-white/[0.06] bg-[#0D0704]/85 p-3.5 transition-all hover:border-[#FF6B1A]/35 hover:bg-[#190D07] hover:-translate-y-0.5"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <h3 className="text-sm font-medium text-zinc-100 group-hover:text-white">
                            {skill.name}
                          </h3>
                          <StageIndicator stage={skill.stage} />
                        </div>
                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          <p className="text-xs text-zinc-400 leading-snug">{skill.note}</p>
                        </div>
                        <span className="mt-2 inline-block font-mono text-[10px] uppercase tracking-wider text-[#FF8A47]/75">
                          {skill.domain}
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
