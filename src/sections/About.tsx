import { FileDown } from 'lucide-react';
import { MotionReveal } from '../components/MotionReveal';
import { profileData } from '../data/profile';
import { useLanguage } from '../hooks/useLanguage';
import { trackEvent } from '../utils/analytics';

const ABOUT_CARDS = ['specialization', 'interests', 'methodology', 'goals'] as const;

export function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-[960px] border-x border-[var(--border)] px-5 py-16 sm:px-8 sm:py-20">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#22C55E]">
            {t('about.label')}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t('about.heading')}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            {t('about.summary')}
          </p>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ABOUT_CARDS.map((key, index) => (
            <MotionReveal key={key} delay={index * 0.05}>
              <div className="h-full rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-5 transition-colors duration-200 hover:border-[var(--text-secondary)]/40">
                <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                  {t(`about.cards.${key}.title`)}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t(`about.cards.${key}.body`)}
                </p>
              </div>
            </MotionReveal>
          ))}
        </div>

        <MotionReveal delay={0.1}>
          <div className="mt-4 flex flex-col justify-between gap-4 rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                {t('about.educationTitle')}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {t('about.educationBody')}
              </p>
            </div>

            {profileData.cvUrl && (
              <a
                href={profileData.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cv_download', { location: 'about' })}
                className="inline-flex shrink-0 items-center gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[#22C55E]/60"
              >
                <FileDown className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <span>{t('about.viewCv')}</span>
              </a>
            )}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
