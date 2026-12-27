import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROJECTS } from '../data/projects';
import { addMaskedReveal } from '../utils/maskedReveal';
import './SelectedWork.css';

gsap.registerPlugin(ScrollTrigger);

function SketchArrow({ reversed }) {
  return (
    <svg
      className={`work-sketch-arrow ${
        reversed ? 'work-sketch-arrow--reversed' : ''
      }`}
      viewBox="0 0 72 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 14 C 22 6, 44 6, 66 13"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeDasharray="3 3"
      />
      <path
        d="M60 8 L 68 13.5 L 59.5 17.5"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SelectedWork({ reducedMotion, onNavigate }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    let ctx;
    const mm = gsap.matchMedia();

    try {
      ctx = gsap.context(() => {
        const headerTl = gsap.timeline({
          scrollTrigger: {
            trigger: '.work-header',
            start: 'top 90%',
            once: true,
          },
        });

        headerTl.fromTo(
          '.work-header-eyebrow-reveal',
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0
        );

        addMaskedReveal(headerTl, '.work-header-title-reveal', 0.05, {
          duration: 0.72,
          ease: 'power2.out',
        });

        headerTl.fromTo(
          '.work-header-desc-reveal',
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0.12
        );

        const rows = gsap.utils.toArray('.work-row');
        rows.forEach((row) => {
          const textTargets = row.querySelectorAll(
            '.work-row__top, .work-row__title, .work-row__description, .work-row__cta-wrap'
          );
          const arrow = row.querySelector('.work-sketch-arrow');
          const media = row.querySelector('.work-row__media');

          const rowTl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: 'top 92%',
              once: true,
            },
          });

          if (textTargets.length) {
            rowTl.fromTo(
              textTargets,
              { opacity: 0, y: 22 },
              {
                opacity: 1,
                y: 0,
                duration: 0.65,
                stagger: 0.07,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
              0
            );
          }

          if (arrow) {
            rowTl.fromTo(
              arrow,
              { opacity: 0, x: -10 },
              {
                opacity: 1,
                x: 0,
                duration: 0.5,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
              0.18
            );
          }

          if (media) {
            rowTl.fromTo(
              media,
              { opacity: 0, y: 26 },
              {
                opacity: 1,
                y: 0,
                duration: 0.72,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              },
              0.08
            );
          }
        });
      }, sectionRef);

      mm.add('(min-width: 901px)', () => {
        const rows = gsap.utils.toArray('.work-row', sectionRef.current);
        rows.forEach((row) => {
          const img = row.querySelector('.work-row__image');
          if (!img) return;
          gsap.fromTo(
            img,
            { y: -14 },
            {
              y: 14,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      });
    } catch {
      // Leave content visible at default opacity if animation setup fails
    }

    return () => {
      mm.revert();
      ctx?.revert();
    };
  }, [reducedMotion]);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="selected-work"
      aria-labelledby="selected-work-heading"
    >
      <div className="selected-work__container">
        <header className="work-header">
          <p className="work-header__eyebrow work-header-eyebrow-reveal">
            SELECTED WORK
          </p>
          <div className="work-header__mask text-mask">
            <h2
              id="selected-work-heading"
              className="work-header__title work-header-title-reveal"
            >
              Ideas brought to life.
            </h2>
          </div>
          <p className="work-header__description work-header-desc-reveal">
            A collection of problems I&apos;ve explored and experiences
            I&apos;ve designed.
          </p>
        </header>

        <div className="work-rows">
          {PROJECTS.map((project, index) => {
            const displayNumber = String(index + 1).padStart(2, '0');
            const isReversed = index % 2 === 1;
            const isInternalRoute = project.href.startsWith('/');

            const handleNavigate = (event) => {
              if (isInternalRoute && onNavigate) {
                event.preventDefault();
                event.stopPropagation();
                onNavigate(project.href);
              }
            };

            return (
              <article
                key={project.href || displayNumber}
                className={`work-row ${
                  isReversed ? 'work-row--reversed' : ''
                }`}
              >
                <div className="work-row__info">
                  <div className="work-row__meta">
                    <div className="work-row__top">
                      <span className="work-row__number" aria-hidden="true">
                        {displayNumber}
                      </span>
                      <span className="work-row__category">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="work-row__title">
                      <a
                        href={project.href}
                        className="work-row__title-link"
                        onClick={handleNavigate}
                      >
                        {project.title}
                      </a>
                    </h3>

                    <p className="work-row__description">
                      {project.description}
                    </p>
                  </div>

                  <div className="work-row__cta-wrap">
                    <SketchArrow reversed={isReversed} />
                    <a
                      href={project.href}
                      className="work-row__cta"
                      onClick={handleNavigate}
                    >
                      <span>View Case Study</span>
                      <span className="work-row__arrow" aria-hidden="true">
                        →
                      </span>
                    </a>
                  </div>
                </div>

                <a
                  href={project.href}
                  className="work-row__media"
                  aria-label={`View case study for ${project.title}`}
                  onClick={handleNavigate}
                >
                  <img
                    src={project.image}
                    srcSet={project.imageSrcSet}
                    sizes={project.imageSizes}
                    alt={project.alt}
                    width={project.width}
                    height={project.height}
                    loading="lazy"
                    decoding="async"
                    className="work-row__image"
                  />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
