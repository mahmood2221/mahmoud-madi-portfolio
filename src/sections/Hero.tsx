import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, FileDown } from 'lucide-react';
import { AvailabilityStatus } from '../components/AvailabilityStatus';
import { SocialIcon } from '../components/SocialIcon';
import { MotionReveal } from '../components/MotionReveal';
import { profileData } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';
import { trackEvent } from '../utils/analytics';

export function Hero() {
  const { lang, isRTL, t } = useLanguage();
  const [cvNotice, setCvNotice] = useState(false);

  const activeSocials = profileData.socials.filter((s) => Boolean(s.url));
  const DirectionArrow = isRTL ? ArrowLeft : ArrowRight;

  const handleCvClick = () => {
    if (!profileData.cvUrl) {
      setCvNotice(true);
      setTimeout(() => setCvNotice(false), 3500);
    }
  };

  return (
    <section id="top" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-[960px] border-x border-[var(--border)] px-5 py-16 sm:px-8 sm:py-24">
        <MotionReveal>
          {profileData.available && (
            <div className="mb-6">
              <AvailabilityStatus label={t('hero.badge')} variant="badge" />
            </div>
          )}

          <p className="mb-2 text-sm font-medium text-[var(--text-secondary)]">
            {t('hero.greeting')}
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
            {profileData.name[lang]}
          </h1>

          <p className="mt-2 text-lg font-medium text-[var(--text-secondary)] sm:text-xl">
            {profileData.title}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
            {t('hero.bio')}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-[14px] bg-[#111111] px-5 py-3 text-sm font-medium text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] dark:bg-[#FAFAFA] dark:text-[#111111]"
            >
              <span>{t('hero.viewProjects')}</span>
              <DirectionArrow className="h-4 w-4" aria-hidden="true" />
            </a>

            {profileData.cvUrl ? (
              <a
                href={profileData.cvUrl}
                download
                onClick={() => trackEvent('cv_download', { location: 'hero' })}
                className="inline-flex items-center gap-2 rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--text-secondary)]/50 active:scale-[0.98]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>{t('hero.downloadCv')}</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCvClick}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm font-medium text-[var(--text-primary)] transition-all duration-200 hover:border-[var(--text-secondary)]/50 active:scale-[0.98]"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>{t('hero.downloadCv')}</span>
              </button>
            )}
          </div>

          {cvNotice && (
            <p
              role="status"
              className="mt-3 text-xs text-[var(--text-secondary)]"
            >
              {t('hero.cvUnavailable')}
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-[var(--border)] pt-6">
            {activeSocials.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                onClick={() =>
                  trackEvent('social_click', { platform: social.id, location: 'hero' })
                }
                className="inline-flex items-center gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-medium text-[#666666] transition-colors duration-200 hover:border-[var(--text-secondary)]/50 hover:text-[var(--text-primary)] dark:text-[var(--text-secondary)]"
              >
                <SocialIcon id={social.id} className="h-3.5 w-3.5" />
                <span>{social.label}</span>
              </a>
            ))}

            {profileData.email && (
              <a
                href={`mailto:${profileData.email}`}
                aria-label={profileData.email}
                className="inline-flex items-center gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--card)] px-3 py-2 text-xs font-medium text-[#666666] transition-colors duration-200 hover:border-[var(--text-secondary)]/50 hover:text-[var(--text-primary)] dark:text-[var(--text-secondary)]"
              >
                <SocialIcon id="email" className="h-3.5 w-3.5" />
                <span>{profileData.email}</span>
              </a>
            )}

            <a
              href="#about"
              aria-label={t('nav.about')}
              className="ms-auto hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
