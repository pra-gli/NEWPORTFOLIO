import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-orange-500/25 bg-[#160D08]/90 light:border-orange-950/15 light:bg-white/95 text-zinc-200 light:text-[#1C120C] shadow-[0_10px_30px_rgba(0,0,0,0.5)] light:shadow-[0_10px_28px_rgba(42,22,10,0.14)] backdrop-blur-md transition-[background-color,border-color,color,box-shadow] duration-300 ease-in-out hover:border-[#FF7A2F]/70 hover:text-orange-200 light:hover:border-[#EA580C]/60 light:hover:text-[#C2410C]"
        >
          <ArrowUp className="w-4 h-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
