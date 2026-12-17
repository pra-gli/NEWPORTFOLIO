import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/useTheme';

export default function ThemeToggle({ compact = false }) {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === 'light';

  const slotSize = compact ? 'h-8 w-8' : 'h-7 w-7';
  const translateClass = isLight
    ? 'translate-x-0'
    : compact
    ? 'translate-x-[2.125rem]'
    : 'translate-x-[2rem]';

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      onClick={toggleTheme}
      aria-label={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
      title={isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
      className={`group relative touch-manipulation cursor-pointer select-none inline-flex items-center rounded-full border p-1 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ease-in-out motion-reduce:transition-none border-white/15 bg-[#1B100A]/90 hover:border-[#FF6B1A]/45 light:border-orange-950/15 light:bg-white/85 light:hover:border-orange-500/45 light:shadow-[0_4px_14px_rgba(42,22,10,0.08)] ${
        compact ? 'gap-0.5' : 'gap-1'
      }`}
    >
      {/* Pure GPU-composited sliding pill indicator */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1 left-1 rounded-full border transition-[transform,background-color,border-color] duration-300 ease-in-out motion-reduce:transition-none ${slotSize} ${translateClass} ${
          isLight
            ? 'bg-orange-100 border-orange-400/45'
            : 'bg-[#FF6B1A]/20 border-[#FF6B1A]/40'
        }`}
      />

      {/* Sun icon slot (non-interactive so entire button triggers one clean click) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none relative z-10 inline-flex items-center justify-center rounded-full transition-colors duration-300 ease-in-out motion-reduce:transition-none ${slotSize} ${
          isLight
            ? 'text-[#C2410C]'
            : 'text-zinc-400 group-hover:text-zinc-200'
        }`}
      >
        <Sun
          className={`w-3.5 h-3.5 transition-[transform,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
            isLight ? 'rotate-0 scale-100 opacity-100' : '-rotate-45 scale-90 opacity-75'
          }`}
        />
      </span>

      {/* Moon icon slot (non-interactive so entire button triggers one clean click) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none relative z-10 inline-flex items-center justify-center rounded-full transition-colors duration-300 ease-in-out motion-reduce:transition-none ${slotSize} ${
          !isLight
            ? 'text-[#FF8A47]'
            : 'text-stone-500 group-hover:text-stone-900'
        }`}
      >
        <Moon
          className={`w-3.5 h-3.5 transition-[transform,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
            !isLight ? 'rotate-0 scale-100 opacity-100' : 'rotate-45 scale-90 opacity-75'
          }`}
        />
      </span>
    </button>
  );
}
