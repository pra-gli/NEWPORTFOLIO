import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';

const TECH_ORBIT_BADGES = [
  {
    id: 'html',
    label: 'HTML5',
    short: 'HTML',
    color:
      'text-[#FF7A2F] border-[#FF6B1A]/35 bg-[#1D0F08]/90 light:text-[#C2410C] light:border-orange-400/45 light:bg-white/90',
    position: 'top-[22%] left-[2%] sm:left-[5%]',
    tilt: '-rotate-12',
    duration: 5.6,
    delay: 0,
  },
  {
    id: 'css',
    label: 'CSS3',
    short: 'CSS',
    color:
      'text-sky-300 border-sky-400/30 bg-[#12101A]/90 light:text-sky-700 light:border-sky-500/35 light:bg-white/90',
    position: 'top-[40%] -left-[2%] sm:left-[0%]',
    tilt: 'rotate-6',
    duration: 6.4,
    delay: 0.6,
  },
  {
    id: 'js',
    label: 'JavaScript',
    short: 'JS',
    color:
      'text-amber-300 border-amber-400/35 bg-[#1D1408]/90 light:text-amber-700 light:border-amber-500/40 light:bg-white/90',
    position: 'top-[58%] left-[1%] sm:left-[3%]',
    tilt: '-rotate-6',
    duration: 6.0,
    delay: 1.1,
  },
  {
    id: 'react',
    label: 'React',
    short: 'React',
    color:
      'text-cyan-300 border-cyan-400/30 bg-[#11151B]/90 light:text-cyan-700 light:border-cyan-500/35 light:bg-white/90',
    position: 'bottom-[20%] left-[8%] sm:left-[10%]',
    tilt: 'rotate-12',
    duration: 6.8,
    delay: 0.4,
  },
  {
    id: 'node',
    label: 'Node.js & Python',
    short: 'Py / Node',
    color:
      'text-emerald-300 border-emerald-400/30 bg-[#101812]/90 light:text-emerald-700 light:border-emerald-500/35 light:bg-white/90',
    position: 'top-[16%] right-[4%] sm:right-[6%]',
    tilt: 'rotate-12',
    duration: 7.2,
    delay: 0.9,
  },
];

export default function FramelessPortrait({ src, alt }) {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const springConfig = { stiffness: 90, damping: 22, mass: 0.6 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const portraitX = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [2, -2]);

  const orbitX = useTransform(smoothX, [-0.5, 0.5], [14, -14]);
  const orbitY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);

  const handleMouseMove = (event) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1000 }}
      className="relative min-w-0 flex items-center justify-center lg:justify-end w-full select-none"
    >
      <div className="relative w-full max-w-[min(86vw,340px)] sm:max-w-[420px] md:max-w-[460px] lg:max-w-[520px] aspect-[4/4.5]">
        {/* Warm Orange Ambient Lighting & Concentric Circular Outlines */}
        <motion.div
          aria-hidden="true"
          style={prefersReducedMotion ? undefined : { x: orbitX, y: orbitY }}
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          {/* Warm Orange Luxury Halo Behind Portrait */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.07, 1], opacity: [0.7, 0.95, 0.7] }
            }
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_54%_42%,rgba(255,107,26,0.28),rgba(234,88,12,0.14)_44%,transparent_72%)] light:bg-[radial-gradient(circle_at_54%_42%,rgba(234,88,12,0.22),rgba(251,146,60,0.12)_44%,transparent_72%)] blur-3xl"
          />

          {/* Subtle Concentric Circular Outlines */}
          <div className="absolute h-[74%] w-[74%] rounded-full border border-[#FF7A2F]/[0.16] light:border-[#C2410C]/20" />
          <div className="absolute h-[94%] w-[94%] rounded-full border border-white/[0.06] light:border-orange-950/10" />
          <div className="hidden sm:block absolute h-[114%] w-[114%] rounded-full border border-[#FF6B1A]/[0.07] light:border-[#EA580C]/10" />
        </motion.div>

        {/* Subtle 3D Orange Lightning Decorative Accents */}
        <motion.svg
          viewBox="0 0 80 120"
          aria-hidden="true"
          animate={prefersReducedMotion ? undefined : { y: [0, -8, 0], rotate: [10, 14, 10] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none hidden sm:block absolute -top-2 -right-3 z-20 w-14 h-20 drop-shadow-[0_10px_24px_rgba(255,107,26,0.45)] opacity-85"
        >
          <defs>
            <linearGradient id="lightningOrange" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFB067" />
              <stop offset="55%" stopColor="#FF6B1A" />
              <stop offset="100%" stopColor="#9A3412" />
            </linearGradient>
          </defs>
          <path
            d="M46 6 L16 62 H38 L28 114 L66 52 H44 Z"
            fill="url(#lightningOrange)"
            stroke="#FED7AA"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </motion.svg>

        {/* Floating Technology Badges */}
        {TECH_ORBIT_BADGES.map((badge) => (
          <motion.div
            key={badge.id}
            title={badge.label}
            aria-hidden="true"
            animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
            transition={{
              duration: badge.duration,
              delay: badge.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`pointer-events-none absolute z-20 ${badge.position}`}
          >
            <div
              className={`flex h-8 min-w-[36px] sm:h-11 sm:min-w-[48px] px-2 sm:px-2.5 items-center justify-center rounded-xl border backdrop-blur-md shadow-[0_12px_28px_rgba(0,0,0,0.5)] light:shadow-[0_10px_24px_rgba(42,22,10,0.12)] font-mono text-[10px] sm:text-[11px] font-bold tracking-tight ${badge.tilt} ${badge.color}`}
            >
              {badge.short}
            </div>
          </motion.div>
        ))}

        {/* Transparent Cutout Portrait with Smooth Bottom Dissolve */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  x: portraitX,
                  y: portraitY,
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative z-10 h-full w-full"
        >
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="relative h-full w-full"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0) 100%)',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 76%, rgba(0,0,0,0.4) 90%, rgba(0,0,0,0) 100%)',
            }}
          >
            <img
              src={src}
              alt={alt}
              className="h-full w-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)] light:drop-shadow-[0_20px_42px_rgba(42,22,10,0.18)]"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
