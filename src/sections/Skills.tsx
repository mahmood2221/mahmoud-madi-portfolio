import {
  Boxes,
  Database,
  Gauge,
  Layers,
  Layout,
  Lightbulb,
  Plug,
  Server,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { MotionReveal } from '../components/MotionReveal';
import { skillsData, type SkillItem } from '../data/skills';
import { useLanguage } from '../hooks/useLanguage';

function SkillIcon({ name }: { name: SkillItem['icon'] }) {
  const cls = 'h-4 w-4 text-[#22C55E]';
  switch (name) {
    case 'layout':
      return <Layout className={cls} aria-hidden="true" />;
    case 'server':
      return <Server className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'plug':
      return <Plug className={cls} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={cls} aria-hidden="true" />;
    case 'boxes':
      return <Boxes className={cls} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={cls} aria-hidden="true" />;
  }
}

export function Skills() {
  const { lang, t } = useLanguage();

  return (
    <section id="skills" className="border-b border-[var(--border)]">
      <div className="mx-auto max-w-[960px] border-x border-[var(--border)] px-5 py-16 sm:px-8 sm:py-20">
        <MotionReveal>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#22C55E]">
            {t('skills.label')}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t('skills.heading')}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {t('skills.subtitle')}
          </p>
        </MotionReveal>

        <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          {skillsData.map((skill, idx) => (
            <MotionReveal key={skill.id} delay={Math.min(idx * 0.03, 0.2)}>
              <div className="flex h-full items-start gap-3.5 rounded-[16px] border border-[var(--border)] bg-[var(--card)] p-4.5 transition-colors duration-200 hover:border-[var(--text-secondary)]/40">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--bg)]">
                  <SkillIcon name={skill.icon} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                    {skill.title[lang]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-[13px]">
                    {skill.description[lang]}
                  </p>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
