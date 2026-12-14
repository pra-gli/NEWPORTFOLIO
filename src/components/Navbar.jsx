import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import CVModal from './CVModal';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const navBarRef = useRef(null);
  const scrollLockUntilRef = useRef(0);
  const { personal } = portfolioData;

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      setScrolled(window.scrollY > 24);

      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }

      if (Date.now() < scrollLockUntilRef.current) {
        return;
      }

      // Highlight Contact reliably when scrolled to the bottom of the page
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 40) {
        setActiveSection('contact');
        return;
      }

      const navHeight = navBarRef.current?.getBoundingClientRect().height || 68;
      const activationLine = navHeight + 80;
      let currentId = 'home';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= activationLine) {
          currentId = link.id;
        }
      }

      setActiveSection(currentId);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    const headerOffset = navBarRef.current?.getBoundingClientRect().height || 68;

    setIsOpen(false);
    setActiveSection(targetId);
    scrollLockUntilRef.current = Date.now() + 850;

    requestAnimationFrame(() => {
      if (targetId === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.history.replaceState(null, '', '#home');
        return;
      }

      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
        window.history.replaceState(null, '', `#${targetId}`);
      }
    });
  };

  const handleResumeClick = () => {
    setIsOpen(false);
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
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || isOpen
            ? 'bg-[#0C0705]/92 backdrop-blur-xl border-b border-orange-500/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <nav
          ref={navBarRef}
          aria-label="Primary Navigation"
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3"
        >
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white min-w-0 shrink"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF7A2F] to-[#EA580C] font-mono text-[11px] font-bold text-white shadow-[0_0_20px_rgba(255,107,26,0.35)]">
              {personal.initials}
            </span>
            <span className="text-[13px] sm:text-sm font-semibold tracking-wide text-zinc-100 group-hover:text-orange-300 transition-colors truncate">
              {personal.name}
            </span>
          </a>

          {/* Centered Rounded Navigation Bar (Desktop / Laptop >= 1024px) */}
          <ul className="hidden lg:flex items-center gap-1 rounded-full border border-white/[0.09] bg-[#160D08]/80 px-2 py-1.5 backdrop-blur-xl shadow-[0_8px_24px_rgba(0,0,0,0.3)] shrink-0">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative block px-3.5 py-1.5 text-[13px] font-medium rounded-full transition-colors duration-200 ${
                      isActive
                        ? 'text-[#FF8A47]'
                        : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#FF6B1A]/15 border border-[#FF6B1A]/35 -z-10"
                      />
                    )}
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Action: Download Resume Button */}
          <div className="hidden lg:flex items-center shrink-0">
            <button
              type="button"
              onClick={handleResumeClick}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#1B100A]/90 px-4 py-2 text-xs font-medium text-zinc-100 transition-all hover:border-[#FF6B1A]/60 hover:bg-[#FF6B1A]/15 hover:text-orange-200"
            >
              <Download className="w-3.5 h-3.5 text-[#FF7A2F]" aria-hidden="true" />
              Download Resume
            </button>
          </div>

          {/* Mobile / Tablet Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden shrink-0 touch-manipulation inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-[#160D08]/95 text-zinc-100 hover:text-white hover:border-orange-400/50 transition-colors"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile / Tablet Drawer + Backdrop */}
        <AnimatePresence>
          {isOpen && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setIsOpen(false)}
                className="lg:hidden fixed inset-x-0 top-16 sm:top-18 bottom-0 bg-black/60 backdrop-blur-[2px] -z-10"
              />
              <motion.div
                id="mobile-navigation"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-orange-500/20 bg-[#0F0805]/98 backdrop-blur-xl shadow-[0_24px_50px_rgba(0,0,0,0.65)]"
              >
                <div className="px-4 sm:px-6 py-4 space-y-1.5">
                  {NAV_LINKS.map((link) => {
                    const isActive = activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.id)}
                        className={`touch-manipulation flex min-h-[44px] items-center justify-between rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#FF6B1A]/15 text-[#FF8A47] border border-[#FF6B1A]/35'
                            : 'text-zinc-200 hover:bg-white/[0.05] hover:text-white border border-transparent'
                        }`}
                      >
                        <span>{link.label}</span>
                        {isActive && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF7A2F]">
                            Active
                          </span>
                        )}
                      </a>
                    );
                  })}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleResumeClick}
                      className="touch-manipulation w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#FF6B1A]/40 bg-[#FF6B1A]/15 px-4 py-3 text-sm font-medium text-orange-200 hover:bg-[#FF6B1A]/25 transition-colors"
                    >
                      <Download className="w-4 h-4 text-[#FF7A2F]" aria-hidden="true" />
                      Download Resume
                    </button>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>

      <CVModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </>
  );
}
