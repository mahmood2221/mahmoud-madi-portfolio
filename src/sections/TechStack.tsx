import { useState } from 'react';
import { MotionReveal } from '../components/MotionReveal';
import { TechIcon } from '../components/TechIcon';
import { techStackData, type TechGroupKey, type TechItem } from '../data/techStack';
import { useLanguage } from '../hooks/useLanguage';

const GROUP_ORDER: TechGroupKey[] = ['frontend', 'backend', 'database', 'tools'];

function TechCard({ item }: { item: TechItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group flex items-center gap-3 rounded-[14px] border border-[var(--border)] bg-[var(--card)] px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--text-secondary)]/40"
    >
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] transition-colors duration-200"
        style={hovered ? { color: item.brandColor } : undefined}
      >
        <TechIcon id={item.id} className="h-4 w-4" />
      </span>
      <span className="text-sm font-medium text-[var(--text-primary)]">
        {item.name}
      </span>
    </div>
  );
}

export function TechStack() {
  const { t } = useLanguage();

  return (
    <section id="tech" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-[960px] border-x border-[var(--border)] px-5 py-16 sm:px-8 sm:py-20">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#22C55E]">
            {t('tech.label')}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t('tech.heading')}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {t('tech.subtitle')}
          </p>
        </MotionReveal>

        <div className="mt-10 space-y-8">
          {GROUP_ORDER.map((groupKey) => {
            const items = techStackData.filter((item) => item.group === groupKey);
            if (items.length === 0) return null;

            return (
              <MotionReveal key={groupKey}>
                <div>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    {t(`tech.groups.${groupKey}`)}
                  </h3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
                    {items.map((item) => (
                      <TechCard key={item.id} item={item} />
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
