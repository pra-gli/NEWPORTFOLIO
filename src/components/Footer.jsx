import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { personal } = portfolioData;

  return (
    <footer className="border-t border-orange-500/[0.12] light:border-orange-950/12 bg-[#080402] light:bg-[#F3EBE1] py-10 transition-[background-color,border-color,color] duration-300 ease-in-out">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-500 light:text-[#6E5B4F]">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
          <span className="font-medium text-zinc-200 light:text-[#1C120C]">{personal.name}</span>
          <span className="hidden sm:inline text-zinc-700 light:text-[#C7B8AA]" aria-hidden="true">
            ·
          </span>
          <span>
            {personal.studentLabel} · {personal.location}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          <a href="#home" className="hover:text-orange-300 light:hover:text-[#C2410C] transition-colors">
            Home
          </a>
          <a href="#education" className="hover:text-orange-300 light:hover:text-[#C2410C] transition-colors">
            Education
          </a>
          <a href="#skills" className="hover:text-orange-300 light:hover:text-[#C2410C] transition-colors">
            Skills
          </a>
          <a href="#projects" className="hover:text-orange-300 light:hover:text-[#C2410C] transition-colors">
            Projects
          </a>
          <a href="#experience" className="hover:text-orange-300 light:hover:text-[#C2410C] transition-colors">
            Experience
          </a>
          <a href="#contact" className="hover:text-orange-300 light:hover:text-[#C2410C] transition-colors">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.09] bg-[#140B07] light:border-orange-950/15 light:bg-white text-zinc-400 light:text-[#43342B] transition-colors hover:border-[#FF6B1A]/50 hover:text-white light:hover:border-[#EA580C]/50 light:hover:text-[#C2410C]"
          >
            <GithubIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.09] bg-[#140B07] light:border-orange-950/15 light:bg-white text-zinc-400 light:text-[#43342B] transition-colors hover:border-[#FF6B1A]/50 hover:text-white light:hover:border-[#EA580C]/50 light:hover:text-[#C2410C]"
          >
            <LinkedinIcon className="w-3.5 h-3.5" />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label={`Email ${personal.email}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.09] bg-[#140B07] light:border-orange-950/15 light:bg-white text-zinc-400 light:text-[#43342B] transition-colors hover:border-[#FF6B1A]/50 hover:text-white light:hover:border-[#EA580C]/50 light:hover:text-[#C2410C]"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <span className="ml-1 font-mono text-zinc-600 light:text-[#847063]">© {CURRENT_YEAR}</span>
        </div>
      </div>
    </footer>
  );
}
