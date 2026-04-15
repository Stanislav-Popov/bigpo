import { useEffect, useState } from 'react';
import { Button } from './components/Button';
import { ContactCard } from './components/ContactCard';
import { HeroShowcase } from './components/HeroShowcase';
import { PortfolioTile } from './components/PortfolioTile';
import { SectionHeader } from './components/SectionHeader';
import { ServiceCard } from './components/ServiceCard';
import {
  benefits,
  company,
  contactActions,
  navLinks,
  portfolioItems,
  services,
  socialLinks,
} from './content/siteContent';
import { useLandingMotion } from './hooks/useLandingMotion';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useLandingMotion();

  useEffect(() => {
    document.body.classList.toggle('has-menu-open', menuOpen);

    return () => {
      document.body.classList.remove('has-menu-open');
    };
  }, [menuOpen]);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 961px)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const year = new Date().getFullYear();

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="container site-header__inner">
          <a className="brand" href="#hero" onClick={closeMenu}>
            <span className="brand__mark">{company.mark}</span>
            <span className="brand__copy">
              <strong>{company.name}</strong>
              <small>{company.tagline}</small>
            </span>
          </a>

          <nav
            className={`site-nav ${menuOpen ? 'is-open' : ''}`}
            aria-label="Основная навигация"
          >
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={closeMenu}>
                {link.label}
              </a>
            ))}
            <div className="site-nav__mobile-cta">
              <a
                className="site-header__phone"
                href={company.phoneHref}
                onClick={closeMenu}
              >
                {company.phoneLabel}
              </a>
              <Button href="#contacts" onClick={closeMenu}>
                Получить смету
              </Button>
            </div>
          </nav>

          <div className="site-header__actions">
            <a className="site-header__phone" href={company.phoneHref}>
              {company.phoneLabel}
            </a>
            <Button className="site-header__button" href="#contacts">
              Получить смету
            </Button>
            <button
              className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
              type="button"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main>
        <HeroShowcase />

        <section className="section" id="services">
          <div className="container">
            <SectionHeader
              label="Услуги"
              title="Основные направления ремонта для квартир, домов и частных интерьеров."
              description="Берем на себя полный цикл работ: от базовой подготовки и инженерии до чистовой отделки и сдачи объекта."
            />

            <div className="services-grid">
              {services.map((service, index) => (
                <ServiceCard
                  key={service.title}
                  service={service}
                  index={index + 1}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="advantages">
          <div className="container advantages">
            <div className="advantages__intro" data-reveal="left">
              <p className="section-header__label">
                Почему выбирают нас
              </p>
              <h2>
                Работаем так, чтобы заказчик понимал процесс без постоянного
                контроля.
              </h2>
              <p>
                Основной акцент не на громких обещаниях, а на дисциплине:
                понятная смета, аккуратная команда и нормальная коммуникация по
                ходу ремонта.
              </p>
            </div>

            <div className="advantages__list">
              {benefits.map((benefit, index) => (
                <article
                  className="advantage-card"
                  key={benefit.title}
                  data-reveal={index % 2 === 0 ? 'left' : 'right'}
                >
                  <span className="advantage-card__index">{index + 1}</span>
                  <div>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="portfolio">
          <div className="container">
            <SectionHeader
              label="Проекты"
              title="Примеры работ с аккуратной отделкой и вниманием к деталям."
              description="Квартиры, частные дома и локальные зоны, где важны чистая геометрия, качественные материалы и спокойная подача интерьера."
            />

            <div className="portfolio-grid">
              {portfolioItems.map((item, index) => (
                <PortfolioTile
                  key={item.title}
                  item={item}
                  featured={index === 0}
                  revealDirection={index % 2 === 0 ? 'left' : 'right'}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="section section--cta" id="contacts">
          <div className="container">
            <div className="cta-panel">
              <div className="cta-layout">
                <div className="cta-copy" data-reveal="left">
                  <p className="section-header__label section-header__label--light">
                    Контакты
                  </p>
                  <h2>Если нужен спокойный и понятный ремонт, начнем с короткой консультации.</h2>
                  <p>
                    Можно сразу позвонить или отправить планировку в мессенджер.
                    Подскажем по формату работ, срокам и стартовой смете без
                    лишних обещаний.
                  </p>
                  <div className="cta-copy__actions">
                    <Button href={company.phoneHref}>Позвонить</Button>
                    <Button href={company.telegramHref} variant="ghost">
                      Написать в Telegram
                    </Button>
                  </div>
                </div>

                <ContactCard
                  title="Связаться с нами"
                  description="Позвоните или напишите в удобный мессенджер. Обсудим задачу, сроки и ориентир по стартовой смете."
                  actions={contactActions}
                  revealDirection="right"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <div>
            <strong>
              {company.name} <span>{company.tagline}</span>
            </strong>
            <p>Ремонт квартир, домов и интерьеров с аккуратной подачей и понятной коммуникацией.</p>
          </div>

          <div className="site-footer__meta">
            <a href={company.phoneHref}>{company.phoneLabel}</a>
            <div className="site-footer__socials">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <span>{year} © Все права защищены</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
