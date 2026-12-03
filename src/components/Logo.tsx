import { profileData } from '../data/profile';

interface LogoProps {
  className?: string;
}

export function Logo({ className = '' }: LogoProps) {
  return (
    <a
      href="#top"
      aria-label={profileData.name.en}
      className={`group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#22C55E] rounded-[12px] ${className}`}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-9 w-9 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--card)] text-xs font-bold tracking-tight text-[var(--text-primary)] transition-colors duration-200 group-hover:border-[#22C55E]/60"
      >
        {profileData.initials}
      </span>
    </a>
  );
}
