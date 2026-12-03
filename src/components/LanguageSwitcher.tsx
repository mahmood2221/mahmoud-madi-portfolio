import { useLanguage } from '../hooks/useLanguage';

export function LanguageSwitcher() {
  const { lang, toggleLanguage, t } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t('nav.switchLanguage')}
      title={t('nav.switchLanguage')}
      className="inline-flex h-9 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--card)] px-3 text-xs font-semibold tracking-wider text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--text-secondary)]/50 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E]"
    >
      <span aria-hidden="true">{lang === 'ar' ? 'EN' : 'AR'}</span>
    </button>
  );
}
