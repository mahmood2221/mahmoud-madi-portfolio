import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { AvailabilityStatus } from './AvailabilityStatus';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { useLanguage } from '../hooks/useLanguage';
import { profileData } from '../data/profile';

export function Navbar() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md'
          : 'border-b border-transparent bg-[var(--bg)]/60 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[960px] items-center justify-between border-x border-[var(--border)] px-5 sm:px-8">
        <div className="flex items-center gap-4">
          <Logo />
          {profileData.available && (
            <div className="hidden sm:block">
              <AvailabilityStatus label={t('nav.available')} />
            </div>
          )}
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[var(--text-secondary)]">
          <a href="#about" className="transition-colors hover:text-[var(--text-primary)]">
            {t('nav.about')}
          </a>
          <a href="#tech" className="transition-colors hover:text-[var(--text-primary)]">
            {t('nav.stack')}
          </a>
          <a href="#projects" className="transition-colors hover:text-[var(--text-primary)]">
            {t('nav.projects')}
          </a>
          <a href="#resume" className="transition-colors hover:text-[var(--text-primary)]">
            {t('nav.resume')}
          </a>
          <a href="#contact" className="transition-colors hover:text-[var(--text-primary)]">
            {t('nav.contact')}
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
