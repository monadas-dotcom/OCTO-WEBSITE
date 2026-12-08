import { AnimatePresence, motion } from 'motion/react';
import { toggleTheme, useTheme, useThemeShortcut } from '../theme';

// A small glass switch in the bottom-right corner, with the ⌘D hint.
export function ThemeToggle() {
  useThemeShortcut();
  const theme = useTheme();
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  const next = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next} mode (${mac ? '⌘' : 'Ctrl+'}D)`}
      title={`Switch to ${next} mode`}
      className="group fixed bottom-5 right-5 z-50 flex min-h-11 items-center gap-2.5 rounded-full border border-line bg-glass py-2 pl-3 pr-3.5 text-[13px] font-medium text-ink shadow-[0_10px_30px_rgb(0_0_0/0.15)] backdrop-blur-xl transition-transform hover:scale-[1.04]"
    >
      <span className="relative h-4 w-4 overflow-hidden" aria-hidden>
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.svg
            key={theme}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="absolute inset-0 h-4 w-4"
            initial={{ y: 14, rotate: -60, opacity: 0 }}
            animate={{ y: 0, rotate: 0, opacity: 1 }}
            exit={{ y: -14, rotate: 60, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          >
            {theme === 'dark' ? (
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            ) : (
              <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
              </>
            )}
          </motion.svg>
        </AnimatePresence>
      </span>
      <kbd className="font-sans text-muted transition-colors group-hover:text-ink">{mac ? '⌘D' : 'Ctrl D'}</kbd>
    </button>
  );
}
