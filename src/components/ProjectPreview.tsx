import type { ProjectItem } from '../data/projects';

export function ProjectPreview({ project }: { project: ProjectItem }) {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-4">
      <div className="flex h-full flex-col justify-between">
        {/* Minimalist browser bar */}
        <div className="flex items-center justify-between border-b border-[var(--border)] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
            <span className="h-2 w-2 rounded-full bg-[var(--border)]" />
          </div>
          <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
            {project.category}
          </span>
        </div>

        {/* Project wireframe preview */}
        <div className="my-auto grid grid-cols-3 gap-2.5 py-3">
          <div className="col-span-2 space-y-2">
            <div
              className="h-3 w-2/3 rounded-full opacity-80"
              style={{ backgroundColor: project.accentColor }}
            />
            <div className="h-2 w-full rounded-full bg-[var(--border)]" />
            <div className="h-2 w-4/5 rounded-full bg-[var(--border)]" />
          </div>
          <div className="flex items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--card)] p-2">
            <span
              className="h-5 w-5 rounded-full opacity-75"
              style={{ backgroundColor: project.accentColor }}
            />
          </div>
        </div>

        {/* Bottom tech pills preview */}
        <div className="flex items-center gap-1.5">
          {project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-[var(--card)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
