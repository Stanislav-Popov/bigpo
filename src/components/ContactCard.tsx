import type { ContactAction } from '../content/siteContent';
import { Button } from './Button';

type ContactCardProps = {
  title: string;
  description: string;
  actions: ContactAction[];
  revealDirection?: 'left' | 'right' | 'up';
};

export function ContactCard({
  title,
  description,
  actions,
  revealDirection = 'right',
}: ContactCardProps) {
  return (
    <div className="contact-card" data-reveal={revealDirection}>
      <p className="contact-card__eyebrow">Быстрый контакт</p>
      <h3>{title}</h3>
      <p className="contact-card__description">{description}</p>
      <div className="contact-card__list">
        {actions.map((action) => (
          <a
            key={action.label}
            className="contact-card__item"
            href={action.href}
            target={action.href.startsWith('http') ? '_blank' : undefined}
            rel={action.href.startsWith('http') ? 'noreferrer' : undefined}
          >
            <div>
              <span className="contact-card__label">{action.label}</span>
              <strong>{action.value}</strong>
            </div>
            <span className="contact-card__note">{action.note}</span>
          </a>
        ))}
      </div>
      <Button href={actions[0]?.href ?? '#'} className="contact-card__button">
        Позвонить сейчас
      </Button>
    </div>
  );
}
