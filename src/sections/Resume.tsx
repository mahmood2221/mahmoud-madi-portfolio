import { FileDown } from 'lucide-react';
import { MotionReveal } from '../components/MotionReveal';
import { profileData } from '../data/profile';
import { resumeData, type ResumeSectionKey } from '../data/resume';
import { useLanguage } from '../hooks/useLanguage';
import { trackEvent } from '../utils/analytics';

const SECTION_ORDER: ResumeSectionKey[] = [
  'experience',
  'education',
  'courses',
  'certificates',
  'milestones',
  'projects',
];

export function Resume() {
  const { lang, t } = useLanguage();

  const visibleSections = SECTION_ORDER.filter(
    (key) => resumeData[key] && resumeData[key].length > 0
  );

  if (visibleSections.length === 0 && !profileData.cvUrl) {
    return null;
  }

  return (
    <section id="resume" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-[960px] border-x border-[var(--border)] px-5 py-16 sm:px-8 sm:py-20">
        <MotionReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#22C55E]">
                {t('resume.label')}
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                {t('resume.heading')}
              </h2>
            </div>

            {profileData.cvUrl && (
              <a
                href={profileData.cvUrl}
                download
                onClick={() => trackEvent('cv_download', { location: 'resume' })}
                className="inline-flex items-center gap-2 rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[#22C55E]/60"
              >
                <FileDown className="h-4 w-4 text-[#22C55E]" aria-hidden="true" />
                <span>{t('resume.downloadCv')}</span>
              </a>
            )}
          </div>
        </MotionReveal>

        <div className="mt-10 space-y-10">
          {visibleSections.map((sectionKey) => {
            const entries = resumeData[sectionKey];
            return (
              <MotionReveal key={sectionKey}>
                <div>
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {t(`resume.sections.${sectionKey}`)}
                  </h3>

                  <div className="relative space-y-5 border-s border-[var(--border)] ps-6">
                    {entries.map((entry) => (
                      <div key={entry.id} className="relative">
                        <span
                          aria-hidden="true"
                          className="absolute -start-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[var(--bg)] bg-[#22C55E]"
                        />
                        <div className="rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                              {entry.title[lang]}
                            </h4>
                            <span className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                              {entry.period[lang]}
                            </span>
                          </div>
                          {entry.organization && (
                            <p className="mt-1 text-xs font-medium text-[#22C55E]">
                              {entry.organization[lang]}
                            </p>
                          )}
                          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {entry.description[lang]}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
