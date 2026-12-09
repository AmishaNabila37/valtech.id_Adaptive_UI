interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({ eyebrow, title, description, align = 'center' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignment}`}>
      <p className="text-[#E04F33] text-sm font-semibold uppercase tracking-[0.2em]">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold text-[var(--color-text)] sm:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-[var(--color-text-secondary)] text-lg">{description}</p>
      ) : null}
    </div>
  );
}
