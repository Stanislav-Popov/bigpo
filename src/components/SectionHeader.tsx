type SectionHeaderProps = {
  label: string;
  title: string;
  description: string;
  align?: 'left' | 'split';
  light?: boolean;
  revealDirection?: 'left' | 'right' | 'up';
};

export function SectionHeader({
  label,
  title,
  description,
  align = 'split',
  light = false,
  revealDirection = 'left',
}: SectionHeaderProps) {
  const classes = [
    'section-header',
    align === 'left' ? 'section-header--left' : '',
    light ? 'section-header--light' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes} data-reveal={revealDirection}>
      <div>
        <p className="section-header__label">{label}</p>
        <h2 className="section-header__title">{title}</h2>
      </div>
      <p className="section-header__description">{description}</p>
    </div>
  );
}
