import type { PortfolioItem } from '../content/siteContent';

type PortfolioTileProps = {
  item: PortfolioItem;
  featured?: boolean;
  revealDirection?: 'left' | 'right' | 'up';
};

export function PortfolioTile({
  item,
  featured = false,
  revealDirection = 'right',
}: PortfolioTileProps) {
  const classes = [
    'portfolio-tile',
    featured ? 'portfolio-tile--featured' : '',
  ]
    .filter(Boolean)
    .join(' ');
  const mediaStyle = {
    backgroundImage: `url(${item.imageUrl})`,
    backgroundPosition: item.imagePosition,
  };

  return (
    <article className={classes} data-reveal={revealDirection}>
      <div className="portfolio-tile__media" style={mediaStyle} aria-hidden="true" />
      <div className="portfolio-tile__overlay" aria-hidden="true" />
      <div className="portfolio-tile__body">
        <div className="portfolio-tile__badges">
          <span>до / после</span>
          <span>реальный объект</span>
        </div>
        <div className="portfolio-tile__content">
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <strong>{item.result}</strong>
        </div>
      </div>
    </article>
  );
}
