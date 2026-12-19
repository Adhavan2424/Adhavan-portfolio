interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="section-eyebrow">
        <span className="section-eyebrow-index">{index}</span>
        <span className="section-eyebrow-line" aria-hidden="true" />
        <span>{eyebrow}</span>
      </p>
      <h2 className="section-title">{title}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}
