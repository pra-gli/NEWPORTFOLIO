import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ThemeContext } from './themeContextValue';

const STORAGE_KEY = 'portfolio-theme';

function getInitialTheme() {
  if (typeof document !== 'undefined') {
    const preset = document.documentElement.dataset.theme;
    if (preset === 'light' || preset === 'dark') return preset;
  }
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Storage unavailable
    }
  }
  return 'dark';
}

function syncDocumentTheme(nextTheme, metaEl) {
  const root = document.documentElement;
  if (root.dataset.theme === nextTheme && root.classList.contains(nextTheme)) {
    return;
  }
  root.classList.remove('dark', 'light');
  root.classList.add(nextTheme);
  root.dataset.theme = nextTheme;

  if (metaEl) {
    metaEl.setAttribute('content', nextTheme === 'light' ? '#FAF6F1' : '#07080C');
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getInitialTheme);
  const themeRef = useRef(theme);
  const metaRef = useRef(null);
  const activeTransitionRef = useRef(null);
  const fallbackTimerRef = useRef(0);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    metaRef.current = document.querySelector('meta[name="theme-color"]');
    syncDocumentTheme(themeRef.current, metaRef.current);

    return () => {
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      if (activeTransitionRef.current) {
        try {
          activeTransitionRef.current.skipTransition();
        } catch {
          // Transition already settled
        }
      }
    };
  }, []);

  const applyTheme = useCallback((nextValue) => {
    const prev = themeRef.current;
    const next = typeof nextValue === 'function' ? nextValue(prev) : nextValue;
    if ((next !== 'light' && next !== 'dark') || next === prev) {
      return;
    }

    themeRef.current = next;

    // Persist asynchronously so storage I/O never blocks the animation frame
    queueMicrotask(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage unavailable
      }
    });

    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduceMotion && typeof document.startViewTransition === 'function') {
      if (activeTransitionRef.current) {
        try {
          activeTransitionRef.current.skipTransition();
        } catch {
          // Already finished
        }
      }

      const transition = document.startViewTransition(() => {
        flushSync(() => {
          syncDocumentTheme(next, metaRef.current);
          setThemeState(next);
        });
      });

      activeTransitionRef.current = transition;
      transition.ready.catch(() => {});
      transition.finished
        .catch(() => {})
        .finally(() => {
          if (activeTransitionRef.current === transition) {
            activeTransitionRef.current = null;
          }
        });
      return;
    }

    // Lightweight CSS fallback for browsers without View Transitions or reduced motion
    const root = document.documentElement;
    if (!reduceMotion) {
      root.classList.add('theme-fallback-switching');
      if (fallbackTimerRef.current) {
        window.clearTimeout(fallbackTimerRef.current);
      }
      fallbackTimerRef.current = window.setTimeout(() => {
        root.classList.remove('theme-fallback-switching');
        fallbackTimerRef.current = 0;
      }, 300);
    }

    syncDocumentTheme(next, metaRef.current);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    applyTheme(themeRef.current === 'dark' ? 'light' : 'dark');
  }, [applyTheme]);

  const contextValue = useMemo(
    () => ({ theme, setTheme: applyTheme, toggleTheme }),
    [theme, applyTheme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
}
