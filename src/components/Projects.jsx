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
      className="relative py-18 sm:py-24 lg:py-32 border-t border-orange-500/[0.1] bg-gradient-to-b from-[#07080C] via-[#130905] to-[#07080C] overflow-hidden"
    >
      {/* Warm Ambient Top-Right Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -right-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,107,26,0.13),transparent_70%)] blur-3xl"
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
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-white/15 bg-[#1B100A]/90 px-5 py-2.5 text-xs font-medium text-zinc-100 backdrop-blur-md transition-all hover:border-[#FF6B1A]/60 hover:bg-[#FF6B1A]/15 hover:text-orange-200 hover:-translate-y-0.5"
          >
            <GithubIcon className="w-4 h-4 text-[#FF7A2F]" />
            View GitHub Profile
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400" aria-hidden="true" />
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
                className={`touch-manipulation min-h-[38px] rounded-full px-4 py-1.5 text-xs sm:text-[13px] font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#FF7A2F] to-[#EA580C] text-white shadow-[0_8px_24px_rgba(255,107,26,0.28)]'
                    : 'border border-white/[0.09] bg-[#140B07]/85 text-zinc-300 hover:border-[#FF6B1A]/40 hover:text-white'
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
                className="min-w-0 group rounded-3xl border border-orange-500/15 bg-gradient-to-br from-[#1C0E08]/75 via-[#120905]/80 to-[#0A0604]/90 backdrop-blur-xl overflow-hidden flex flex-col h-full shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF7A2F]/45 hover:shadow-[0_24px_60px_rgba(255,107,26,0.14)]"
              >
                {/* Thumbnail */}
                <div className="relative h-44 border-b border-orange-500/10 overflow-hidden shrink-0">
                  <ProjectThumbnail
                    visualType={project.visualType}
                    title={project.title}
                    image={project.image}
                  />
                  <div className="absolute top-3 left-3 flex items-center">
                    <span className="rounded-full border border-[#FF6B1A]/35 bg-[#120804]/85 backdrop-blur-md px-3 py-0.5 font-mono text-[10px] uppercase tracking-wider text-orange-200">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <h3 className="text-base sm:text-[17px] font-semibold text-white tracking-tight group-hover:text-orange-200 transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-[13px] leading-relaxed text-zinc-300/85 flex-1">
                    {project.description}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.08] bg-[#0E0704]/90 px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 hover:text-orange-200 transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5 text-[#FF7A2F]" />
                      GitHub Repo
                      <ArrowUpRight className="w-3 h-3 text-zinc-500 group-hover:text-[#FF7A2F] transition-colors" aria-hidden="true" />
                    </a>

                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FF8A47] hover:text-orange-200 transition-colors"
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
