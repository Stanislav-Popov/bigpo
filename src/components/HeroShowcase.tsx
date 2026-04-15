import { useEffect, useRef } from 'react';
import type { HeroSlide } from '../content/siteContent';
import { company, heroPillars, heroSlides } from '../content/siteContent';
import { Button } from './Button';

type HeroShowcaseProps = {
  id?: string;
  slide?: HeroSlide;
  pillars?: string[];
};

export function HeroShowcase({
  id = 'hero',
  slide = heroSlides[0],
  pillars = heroPillars,
}: HeroShowcaseProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const image = new Image();
    image.src = slide.imageUrl;
  }, [slide.imageUrl]);

  useEffect(() => {
    const frame = frameRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (!frame || reduceMotion.matches) {
      return;
    }

    let frameId = 0;

    const updateScrollState = () => {
      const rect = frame.getBoundingClientRect();
      const progress = Math.max(
        0,
        Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight * 1.35)),
      );
      const lift = Math.max(
        0,
        Math.min(1, -rect.top / (window.innerHeight * 0.92)),
      );

      frame.style.setProperty('--hero-scroll-shift', `${lift * -54}px`);
      frame.style.setProperty('--hero-copy-shift', `${lift * -34}px`);
      frame.style.setProperty('--hero-copy-opacity', `${1 - lift * 0.16}`);
      frame.style.setProperty(
        '--hero-overlay-opacity',
        `${0.94 + progress * 0.06}`,
      );
    };

    const onScroll = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const imageStyle = {
    backgroundImage: `url(${slide.imageUrl})`,
    backgroundPosition: slide.imagePosition,
  };

  return (
    <section className="hero-showcase" id={id}>
      <div
        ref={frameRef}
        className="hero-showcase__frame"
        aria-label="Фоновая фотография интерьера и готового ремонта"
      >
        <div className="hero-showcase__backdrop" aria-hidden="true">
          <div
            className="hero-showcase__image hero-showcase__image--static"
            style={imageStyle}
          />
          <div className="hero-showcase__shade" />
          <div className="hero-showcase__texture" />
        </div>

        <div className="hero-showcase__architecture" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="hero-showcase__inner container">
          <div className="hero-showcase__copy-stack">
            <div className="hero-showcase__copy-layer hero-showcase__copy-layer--static">
              <p className="hero-showcase__eyebrow">{slide.label}</p>
              <h1 className="hero-showcase__title">{slide.title}</h1>
              <p className="hero-showcase__description">{slide.description}</p>
              <div className="hero-showcase__actions">
                <Button href="#contacts">Запросить консультацию</Button>
                <Button href={company.phoneHref} variant="ghost">
                  Позвонить
                </Button>
              </div>
            </div>
          </div>

          <div className="hero-showcase__footer">
            <ul className="hero-showcase__pillars">
              {pillars.map((pillar) => (
                <li key={pillar}>{pillar}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
