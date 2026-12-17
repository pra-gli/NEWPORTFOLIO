import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';
import SectionHeader from './SectionHeader';
import ProjectThumbnail from './ProjectThumbnail';

export default function Projects() {
  const { projects, personal } = portfolioData;
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') return projects.items;
    return projects.items.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects.items]);

  return (
    <section
      id="projects"
      className="relative py-18 sm:py-24 lg:py-32 border-t border-orange-500/[0.1] light:border-orange-950/10 bg-theme-section-alt overflow-hidden transition-[border-color] duration-300 ease-in-out"
    >
      {/* Warm Ambient Top-Right Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none transform-gpu absolute top-16 -right-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,107,26,0.13),transparent_70%)] light:bg-[radial-gradient(circle_at_center,rgba(234,88,12,0.10),transparent_70%)] blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeader
            eyebrow={projects.eyebrow}
            heading={projects.heading}
            subtitle={projects.subtitle}
            accent="orange"
          />

          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-white/15 bg-[#1B100A]/90 light:border-orange-950/15 light:bg-white/90 light:shadow-[0_6px_18px_rgba(42,22,10,0.06)] px-5 py-2.5 text-xs font-medium text-zinc-100 light:text-[#1C120C] backdrop-blur-md transition-[background-color,border-color,color,transform] duration-300 ease-in-out hover:border-[#FF6B1A]/60 hover:bg-[#FF6B1A]/15 hover:text-orange-200 light:hover:border-orange-500/45 light:hover:bg-orange-50 light:hover:text-[#C2410C] hover:-translate-y-0.5"
          >
            <GithubIcon className="w-4 h-4 text-[#FF7A2F] light:text-[#C2410C]" />
            View GitHub Profile
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 light:text-[#6E5B4F]" aria-hidden="true" />
          </a>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 sm:mt-10 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {projects.categories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`touch-manipulation min-h-[38px] rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-medium transition-[background-color,border-color,color,box-shadow] duration-300 ease-in-out ${
                  active
                    ? 'bg-gradient-to-r from-[#FF7A2F] to-[#EA580C] text-white shadow-[0_8px_24px_rgba(255,107,26,0.28)]'
                    : 'border border-white/[0.09] bg-[#140B07]/85 light:border-orange-950/15 light:bg-white/85 text-zinc-300 light:text-[#43342B] hover:border-[#FF6B1A]/40 hover:text-white light:hover:border-[#EA580C]/45 light:hover:text-[#1C120C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div layout className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.97, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="min-w-0 group rounded-3xl border border-orange-500/15 bg-theme-card light:border-orange-950/12 backdrop-blur-xl overflow-hidden flex flex-col h-full shadow-[0_20px_50px_rgba(0,0,0,0.45)] light:shadow-[0_16px_40px_rgba(42,22,10,0.07)] transition-[transform,border-color,box-shadow] duration-300 ease-in-out hover:-translate-y-1.5 hover:border-[#FF7A2F]/45 light:hover:border-[#EA580C]/45 hover:shadow-[0_24px_60px_rgba(255,107,26,0.14)] light:hover:shadow-[0_20px_48px_rgba(234,88,12,0.12)]"
              >
                {/* Thumbnail */}
                <div className="relative h-44 border-b border-orange-500/10 light:border-orange-950/10 overflow-hidden shrink-0">
                  <ProjectThumbnail
                    visualType={project.visualType}
                    title={project.title}
                    image={project.image}
                  />
                  <div className="absolute top-3 left-3 flex items-center">
                    <span className="rounded-full border border-[#FF6B1A]/35 bg-[#120804]/85 light:border-orange-500/35 light:bg-white/90 backdrop-blur-md px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-orange-200 light:text-[#C2410C]">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="text-base sm:text-[17px] font-semibold text-white light:text-[#1C120C] tracking-tight group-hover:text-orange-200 light:group-hover:text-[#9A3412] transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-zinc-300/85 light:text-[#4A3B31] flex-1">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.08] bg-[#0E0704]/90 light:border-orange-950/12 light:bg-[#FAF2E8] px-2.5 py-0.5 font-mono text-[10px] text-zinc-300 light:text-[#43342B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-5 pt-4 border-t border-white/[0.07] light:border-orange-950/10 flex items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 light:text-[#1C120C] hover:text-orange-200 light:hover:text-[#C2410C] transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5 text-[#FF7A2F] light:text-[#C2410C]" />
                      GitHub Repo
                      <ArrowUpRight className="w-3 h-3 text-zinc-500 light:text-[#6E5B4F] group-hover:text-[#FF7A2F] light:group-hover:text-[#C2410C] transition-colors" aria-hidden="true" />
                    </a>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF8A47] light:text-[#C2410C] hover:text-orange-200 light:hover:text-[#9A3412] transition-colors"
                      >
                        Live Demo
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
