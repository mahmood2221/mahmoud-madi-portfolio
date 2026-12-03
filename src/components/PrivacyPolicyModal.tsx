import { useEffect } from 'react';
import { X } from 'lucide-react';
import { useConsent } from '../context/ConsentContext';
import { useLanguage } from '../hooks/useLanguage';

export default function PrivacyPolicyModal() {
  const { isPrivacyOpen, closePrivacy, openBanner } = useConsent();
  const { t } = useLanguage();

  useEffect(() => {
    if (!isPrivacyOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePrivacy();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isPrivacyOpen, closePrivacy]);

  if (!isPrivacyOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={closePrivacy}
    >
      <div
        className="max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-[18px] border border-[var(--border)] bg-[var(--bg)] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h3
            id="privacy-modal-title"
            className="text-xl font-bold tracking-tight text-[var(--text-primary)]"
          >
            {t('privacy.title')}
          </h3>
          <button
            type="button"
            onClick={closePrivacy}
            aria-label={t('consent.close')}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {t('privacy.intro')}
        </p>

        <div className="mt-5 space-y-4">
          {(['analytics', 'contact', 'storage', 'rights'] as const).map((key) => (
            <div
              key={key}
              className="rounded-[14px] border border-[var(--border)] bg-[var(--card)] p-4"
            >
              <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                {t(`privacy.sections.${key}.title`)}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {t(`privacy.sections.${key}.body`)}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <button
            type="button"
            onClick={() => {
              closePrivacy();
              openBanner();
            }}
            className="cursor-pointer rounded-[12px] border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-secondary)]/50"
          >
            {t('privacy.manageConsent')}
          </button>
          <button
            type="button"
            onClick={closePrivacy}
            className="cursor-pointer rounded-[12px] bg-[#111111] px-4 py-2 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:bg-[#FAFAFA] dark:text-[#111111]"
          >
            {t('consent.close')}
          </button>
        </div>
      </div>
    </div>
  );
}
