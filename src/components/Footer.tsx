import { ArrowUp } from 'lucide-react';
import { Logo } from './Logo';
import { SocialIcon } from './SocialIcon';
import { profileData } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';
import { useConsent } from '../context/ConsentContext';
import { trackEvent } from '../utils/analytics';

export function Footer() {
  const { t } = useLanguage();
  const { openBanner, openPrivacy } = useConsent();
  const currentYear = new Date().getFullYear();
  const activeSocials = profileData.socials.filter((s) => Boolean(s.url));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[var(--border)]">
      <div className="mx-auto flex max-w-[960px] flex-col gap-6 border-x border-[var(--border)] px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3.5">
          <Logo />
          <div>
            <p className="text-sm font-medium text-[var(--text-primary)]">
              {t('footer.role')}
            </p>
            <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-secondary)]">
              <span>
                © {currentYear} {profileData.name.en}. {t('footer.rights')}
              </span>
              <button
                type="button"
                onClick={openPrivacy}
                className="cursor-pointer underline-offset-2 hover:text-[var(--text-primary)] hover:underline"
              >
                {t('footer.privacy')}
              </button>
              <button
                type="button"
                onClick={openBanner}
                className="cursor-pointer underline-offset-2 hover:text-[var(--text-primary)] hover:underline"
              >
                {t('footer.cookieSettings')}
              </button>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <div className="flex items-center gap-2">
            {activeSocials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                title={social.label}
                onClick={() =>
                  trackEvent('social_click', { platform: social.id, location: 'footer' })
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--text-secondary)]/50 hover:text-[var(--text-primary)]"
              >
                <SocialIcon id={social.id} />
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-[12px] border border-[var(--border)] bg-[var(--card)] px-3 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-[var(--text-secondary)]/50 hover:text-[var(--text-primary)]"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('footer.backToTop')}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
