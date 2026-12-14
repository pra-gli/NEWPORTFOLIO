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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl border border-white/12 bg-[#0D1017] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <FileText className="w-5 h-5" />
                </span>
                <div>
                  <h2 id="cv-modal-title" className="text-base font-semibold text-white">
                    Curriculum Vitae (Editable Template)
                  </h2>
                  <p className="text-xs text-zinc-400">
                    No static PDF linked yet—previewing details from your portfolio config.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="rounded-lg p-1.5 text-zinc-400 hover:bg-white/[0.06] hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-zinc-300">
              <div className="rounded-xl border border-white/[0.08] bg-[#07090E] p-4 space-y-2">
                <p className="font-semibold text-white">{personal.name}</p>
                <p className="text-xs text-blue-300">{personal.title}</p>
                <p className="text-xs text-zinc-400">
                  {personal.studentLabel} · {personal.location} · {personal.email}
                </p>
              </div>

              <div className="rounded-xl border border-blue-500/20 bg-blue-500/[0.06] p-3.5 text-xs text-zinc-300 leading-relaxed">
                <strong className="text-blue-300">How to link your real PDF:</strong> Place your
                resume file inside <code className="text-blue-200">public/resume.pdf</code> and set{' '}
                <code className="text-blue-200">cvUrl: &apos;/resume.pdf&apos;</code> inside{' '}
                <code className="text-blue-200">src/data/portfolioData.js</code>. Clicking
                &ldquo;Download CV&rdquo; will then download your PDF directly.
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.08] transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                Print Portfolio Page
              </button>
              <button
                type="button"
                onClick={handleDownloadTemplateText}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-medium text-white hover:bg-blue-500 transition-colors"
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
