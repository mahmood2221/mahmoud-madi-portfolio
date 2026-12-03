import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useLanguage } from '../hooks/useLanguage';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t('nav.toggleTheme')}
      title={t('nav.toggleTheme')}
      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--card)] text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--text-secondary)]/50 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
    >
      {theme === 'dark' ? (
        <Sun className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4" aria-hidden="true" />
      )}
    </button>
  );
}
