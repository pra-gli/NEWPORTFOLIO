import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, FileText, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function CVModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const { personal, education, skills } = portfolioData;

  const handleDownloadTemplateText = () => {
    const practiced = skills.items
      .filter((s) => s.stage === 'practiced')
      .map((s) => s.name)
      .join(', ');
    const familiar = skills.items
      .filter((s) => s.stage === 'familiar')
      .map((s) => s.name)
      .join(', ');
    const learning = skills.items
      .filter((s) => s.stage === 'learning')
      .map((s) => s.name)
      .join(', ');

    const edu = education.entries[0];
    const content = [
      `${personal.name}`,
      `${personal.title}`,
      `${personal.studentLabel} | ${personal.location}`,
      `Email: ${personal.email} | LinkedIn: ${personal.linkedin} | GitHub: ${personal.github}`,
      '',
      'NOTE: Replace this editable CV template with your finalized resume PDF (`public/resume.pdf`).',
      '',
      'EDUCATION',
      `${edu.degree}`,
      `${edu.institution} (${edu.period})`,
      ...(edu.coursework?.length ? [`Relevant Coursework: ${edu.coursework.join(', ')}`] : []),
      '',
      'TECHNICAL SKILLS',
      `Practiced: ${practiced}`,
      `Familiar With: ${familiar}`,
      `Currently Learning: ${learning}`,
      '',
      'INTERESTS',
      `${personal.interests.join(', ')}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV-Template-Replace-With-Your-Resume.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cv-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 light:bg-[#1C120C]/45 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-3xl border border-orange-500/20 bg-[#140B07] light:border-orange-950/15 light:bg-[#FAF6F1] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] light:border-orange-950/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#FF6B1A]/35 bg-[#FF6B1A]/15 text-[#FF8A47] light:border-orange-500/30 light:bg-orange-100 light:text-[#C2410C]">
                  <FileText className="w-5 h-5" />
                </span>
                <div>
                  <h2 id="cv-modal-title" className="text-base font-semibold text-white light:text-[#1C120C]">
                    Curriculum Vitae (Editable Template)
                  </h2>
                  <p className="text-xs text-zinc-400 light:text-[#6E5B4F]">
                    No static PDF linked yet—previewing details from your portfolio config.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="rounded-lg p-1.5 text-zinc-400 light:text-[#6E5B4F] hover:bg-white/[0.06] light:hover:bg-orange-950/[0.06] hover:text-white light:hover:text-[#1C120C] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-zinc-300 light:text-[#43342B]">
              <div className="rounded-2xl border border-white/[0.08] bg-[#0C0604] light:border-orange-950/12 light:bg-white p-4 space-y-2">
                <p className="font-semibold text-white light:text-[#1C120C]">{personal.name}</p>
                <p className="text-xs text-[#FF8A47] light:text-[#C2410C]">{personal.title}</p>
                <p className="text-xs text-zinc-400 light:text-[#6E5B4F]">
                  {personal.studentLabel} · {personal.location} · {personal.email}
                </p>
              </div>

              <div className="rounded-2xl border border-[#FF6B1A]/25 bg-[#FF6B1A]/[0.08] light:border-orange-500/25 light:bg-orange-50 p-3.5 text-xs text-zinc-300 light:text-[#43342B] leading-relaxed">
                <strong className="text-[#FF8A47] light:text-[#C2410C]">How to link your real PDF:</strong> Place your
                resume file inside <code className="text-orange-200 light:text-[#9A3412]">public/resume.pdf</code> and set{' '}
                <code className="text-orange-200 light:text-[#9A3412]">cvUrl: &apos;/resume.pdf&apos;</code> inside{' '}
                <code className="text-orange-200 light:text-[#9A3412]">src/data/portfolioData.js</code>. Clicking
                &ldquo;Download CV&rdquo; will then download your PDF directly.
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] light:border-orange-950/15 light:bg-white px-4 py-2.5 text-xs font-medium text-zinc-200 light:text-[#1C120C] hover:bg-white/[0.1] light:hover:bg-orange-50 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Portfolio Page
              </button>
              <button
                type="button"
                onClick={handleDownloadTemplateText}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF7A2F] to-[#EA580C] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-110 transition-[filter,transform] duration-200 ease-in-out"
              >
                <Download className="w-3.5 h-3.5" />
                Download Editable Summary (.txt)
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
