import { motion } from 'framer-motion';

export default function SectionHeader({ eyebrow, heading, subtitle, accent = 'blue' }) {
  const eyebrowColor =
    accent === 'orange'
      ? 'text-[#FF7A2F] light:text-[#C2410C]'
      : 'text-blue-400 light:text-[#C2410C]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="max-w-2xl space-y-3"
    >
      <p className={`font-mono text-xs uppercase tracking-[0.18em] ${eyebrowColor}`}>
        {eyebrow}
      </p>
      <h2 className="text-[clamp(1.6rem,4.5vw,2.25rem)] font-semibold tracking-[-0.025em] leading-[1.15] text-white light:text-[#1C120C]">
        {heading}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base leading-relaxed text-zinc-400 light:text-[#5C4B40]">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
