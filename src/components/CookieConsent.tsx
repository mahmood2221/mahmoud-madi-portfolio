import { ShieldCheck, X } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { useLanguage } from '../hooks/useLanguage';

export function CookieConsent() {
  const {
    consent,
    isBannerOpen,
    acceptCookies,
    declineCookies,
    closeBanner,
    openPrivacy,
  } = useConsent();
  const { t } = useLanguage();

  if (!isBannerOpen) return null;

  return (
    <aside
      aria-label={t('consent.title')}
      className="fixed bottom-4 inset-x-4 z-40 mx-auto max-w-[680px] rounded-[16px] border border-[var(--border)] bg-[var(--bg)]/95 p-4 shadow-lg backdrop-blur-md sm:bottom-6 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--card)] text-[#22C55E]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold text-[var(--text-primary)]">
              {t('consent.title')}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
              {t('consent.description')}{' '}
              <button
                type="button"
                onClick={openPrivacy}
                className="cursor-pointer font-medium text-[var(--text-primary)] underline underline-offset-2 hover:text-[#22C55E]"
              >
                {t('consent.privacyLink')}
              </button>
            </p>
          </div>
        </div>

        {consent !== 'unset' && (
          <button
            type="button"
            onClick={closeBanner}
            aria-label={t('consent.close')}
            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[10px] text-[var(--text-secondary)] hover:bg-[var(--card)] hover:text-[var(--text-primary)]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={declineCookies}
          className="cursor-pointer rounded-[12px] border border-[var(--border)] bg-[var(--card)] px-3.5 py-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--text-secondary)]/50 hover:text-[var(--text-primary)]"
        >
          {t('consent.decline')}
        </button>
        <button
          type="button"
          onClick={acceptCookies}
          className="cursor-pointer rounded-[12px] bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:bg-[#FAFAFA] dark:text-[#111111]"
        >
          {t('consent.accept')}
        </button>
      </div>
    </aside>
  );
}
