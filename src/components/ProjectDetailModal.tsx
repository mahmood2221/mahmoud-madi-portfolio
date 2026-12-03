import { useEffect } from 'react';
import { ArrowUpLeft, ArrowUpRight, X } from 'lucide-react';
import { SocialIcon } from './SocialIcon';
import type { ProjectItem } from '../data/projects';
import { useLanguage } from '../hooks/useLanguage';
import { ProjectPreview } from './ProjectPreview';
import { trackEvent } from '../utils/analytics';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { lang, isRTL, t } = useLanguage();
  const ExternalArrow = isRTL ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[18px] border border-[var(--border)] bg-[var(--bg)] p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              <span>{project.category}</span>
              <span>·</span>
              <span className="font-medium text-[#22C55E]">
                {project.statusLabel[lang]}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-1 text-2xl font-bold tracking-tight text-[var(--text-primary)]"
            >
              {project.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('projects.modal.close')}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5">
          <ProjectPreview project={project} />
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {t('projects.modal.overview')}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.overview[lang]}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {t('projects.modal.features')}
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-secondary)]">
              {project.features[lang].map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {t('projects.modal.challenges')}
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm text-[var(--text-secondary)]">
              {project.challenges[lang].map((challenge) => (
                <li key={challenge} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--text-secondary)]" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              {t('projects.modal.stack')}
            </h4>
            <div className="mt-2 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-[10px] border border-[var(--border)] bg-[var(--card)] px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--border)] pt-5">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('project_demo_click', {
                    project_name: project.name,
                    location: 'modal',
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#111111] px-4 py-2.5 text-xs font-medium text-white transition-opacity hover:opacity-90 dark:bg-[#FAFAFA] dark:text-[#111111]"
              >
                <span>{t('projects.liveDemo')}</span>
                <ExternalArrow className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[12px] border border-[var(--border)] bg-[var(--card)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-secondary)]/50"
              >
                <SocialIcon id="github" className="h-3.5 w-3.5" />
                <span>{t('projects.github')}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
