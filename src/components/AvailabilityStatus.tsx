interface AvailabilityStatusProps {
  label: string;
  variant?: 'inline' | 'badge';
}

export function AvailabilityStatus({ label, variant = 'inline' }: AvailabilityStatusProps) {
  const dot = (
    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-75" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
    </span>
  );

  if (variant === 'badge') {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-[#22C55E]/30 bg-[#22C55E]/10 px-3.5 py-1.5 text-xs font-medium text-[#16A34A] dark:text-[#4ADE80]">
        {dot}
        <span>{label}</span>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
      {dot}
      <span>{label}</span>
    </div>
  );
}
