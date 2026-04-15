import type { ServiceItem } from '../content/siteContent';

type ServiceCardProps = {
  service: ServiceItem;
  index: number;
};

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <article className="service-card" data-reveal>
      <div className="service-card__top">
        <span className="service-card__index">{index.toString().padStart(2, '0')}</span>
        <span className="service-card__accent">{service.accent}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </article>
  );
}
