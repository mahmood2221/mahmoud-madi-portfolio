import { lazy, Suspense, useMemo, useState } from 'react';
import { MotionReveal } from '../components/MotionReveal';
import { ProjectCard } from '../components/ProjectCard';
import { projectsData, type ProjectCategory, type ProjectItem } from '../data/projects';
import { useLanguage } from '../hooks/useLanguage';
import { trackEvent } from '../utils/analytics';

const ProjectDetailModal = lazy(() => import('../components/ProjectDetailModal'));

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = ['All', 'Full Stack', 'Frontend', 'Backend', 'Mobile'];

export function Projects() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return projectsData;
    return projectsData.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const handleSelectProject = (project: ProjectItem) => {
    setSelectedProject(project);
    trackEvent('project_view', {
      project_name: project.name,
      project_category: project.category,
    });
  };

  return (
    <section id="projects" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-[960px] border-x border-[var(--border)] px-5 py-16 sm:px-8 sm:py-20">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#22C55E]">
            {t('projects.label')}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t('projects.heading')}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {t('projects.subtitle')}
          </p>

          <div
            role="tablist"
            aria-label={t('projects.label')}
            className="mt-8 flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`cursor-pointer rounded-[12px] border px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                    active
                      ? 'border-[#111111] bg-[#111111] text-white dark:border-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#111111]'
                      : 'border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] hover:border-[var(--text-secondary)]/40 hover:text-[var(--text-primary)]'
                  }`}
                >
                  {t(`projects.filters.${filter}`)}
                </button>
              );
            })}
          </div>
        </MotionReveal>

        {filteredProjects.length === 0 ? (
          <div className="mt-8 rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-8 text-center text-sm text-[var(--text-secondary)]">
            {t('projects.empty')}
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <MotionReveal key={project.id} delay={index * 0.05}>
                <ProjectCard project={project} onSelect={handleSelectProject} />
              </MotionReveal>
            ))}
          </div>
        )}
      </div>

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </Suspense>
    </section>
  );
}
