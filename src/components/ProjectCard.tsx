import { ArrowUpLeft, ArrowUpRight, Eye } from 'lucide-react';
import { SocialIcon } from './SocialIcon';
import type { ProjectItem } from '../data/projects';
import { useLanguage } from '../hooks/useLanguage';
import { ProjectPreview } from './ProjectPreview';
import { trackEvent } from '../utils/analytics';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  const { lang, isRTL, t } = useLanguage();
  const ExternalArrow = isRTL ? ArrowUpLeft : ArrowUpRight;

  const statusColors: Record<ProjectItem['status'], string> = {
    in_development: 'border-[#22C55E]/30 bg-[#22C55E]/10 text-[#16A34A] dark:text-[#4ADE80]',
    planned: 'border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)]',
    completed: 'border-[#22C55E]/40 bg-[#22C55E]/15 text-[#16A34A] dark:text-[#4ADE80]',
  };

  return (
    <article className="group flex h-full flex-col justify-between rounded-[18px] border border-[var(--border)] bg-[var(--card)] p-5 transition-all duration-200 hover:border-[var(--text-secondary)]/40">
      <div>
        <ProjectPreview project={project} />

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[var(--text-secondary)]">
            {project.category}
          </span>
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusColors[project.status]}`}
          >
            {project.statusLabel[lang]}
          </span>
        </div>

        <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[var(--text-primary)]">
          {project.name}
        </h3>

        <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.shortDescription[lang]}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-[10px] border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--border)] pt-4">
        <button
          type="button"
          onClick={() => onSelect(project)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[12px] bg-[#111111] px-3.5 py-2 text-xs font-medium text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] dark:bg-[#FAFAFA] dark:text-[#111111]"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t('projects.details')}</span>
        </button>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('project_demo_click', {
                project_name: project.name,
                location: 'card',
              })
            }
            className="inline-flex items-center gap-1 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-secondary)]/50"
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
            className="inline-flex items-center gap-1.5 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--text-secondary)]/50"
          >
            <SocialIcon id="github" className="h-3.5 w-3.5" />
            <span>{t('projects.github')}</span>
          </a>
        )}
      </div>
    </article>
  );
}
