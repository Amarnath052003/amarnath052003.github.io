import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_DATA } from '../data/process';
import { addMaskedReveal } from '../utils/maskedReveal';
import './Process.css';

gsap.registerPlugin(ScrollTrigger);

export default function Process({ reducedMotion }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const progressFillRef = useRef(null);

  useEffect(() => {
    if (reducedMotion) return;

    const sectionEl = sectionRef.current;
    const stageEl = stageRef.current;
    const trackEl = trackRef.current;
    const progressEl = progressFillRef.current;

    if (!sectionEl || !stageEl || !trackEl) return;

    const mm = gsap.matchMedia();

    // Header masked reveal (all viewports)
    const ctx = gsap.context(() => {
      const headerTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.process-header',
          start: 'top 84%',
          once: true,
        },
      });

      headerTl.fromTo(
        '.process-eyebrow-reveal',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      );
      addMaskedReveal(headerTl, '.process-title-reveal', 0.05, {
        duration: 0.85,
      });
    }, sectionRef);

    // Desktop: Pinned horizontal storytelling
    mm.add('(min-width: 961px)', () => {
      const getTravelDistance = () =>
        Math.max(0, trackEl.scrollWidth - stageEl.clientWidth);

      const horizontalTween = gsap.to(trackEl, {
        x: () => -getTravelDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionEl,
          start: 'top top',
          end: () => `+=${getTravelDistance()}`,
          pin: true,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressEl) {
              gsap.set(progressEl, { scaleX: self.progress });
            }
          },
        },
      });

      // Subtle reveal for each panel's illustration and text as it enters horizontally
      const panels = gsap.utils.toArray('.process-panel', trackEl);
      panels.forEach((panel, index) => {
        const parts = panel.querySelectorAll(
          '.process-panel__media, .process-panel__content'
        );
        if (!parts.length) return;

        if (index === 0) {
          gsap.fromTo(
            parts,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: sectionEl,
                start: 'top 78%',
                once: true,
              },
            }
          );
        } else {
          gsap.fromTo(
            parts,
            { opacity: 0.2, y: 18 },
            {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: panel,
                containerAnimation: horizontalTween,
                start: 'left 85%',
                once: true,
              },
            }
          );
        }
      });

      return () => {
        horizontalTween.kill();
      };
    });

    // Mobile & Tablet: Natural vertical layout with smooth entrance animations
    mm.add('(max-width: 960px)', () => {
      const panels = gsap.utils.toArray('.process-panel', trackEl);
      panels.forEach((panel) => {
        const inner = panel.querySelector('.process-panel__inner');
        if (!inner) return;

        gsap.fromTo(
          inner,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: panel,
              start: 'top 84%',
              once: true,
            },
          }
        );
      });
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  const { eyebrow, heading, description, stages } = PROCESS_DATA;

  return (
    <div className="process-wrapper">
      <section
        id="process"
        ref={sectionRef}
        className="process"
        aria-labelledby="process-heading"
      >
        <div className="process__shell">
          <header className="process-header">
            <div className="process-header__top">
              <p className="process-header__eyebrow process-eyebrow-reveal">
                {eyebrow}
              </p>
              <div className="process-progress" aria-hidden="true">
                <div ref={progressFillRef} className="process-progress__fill" />
              </div>
            </div>

            <div className="process-header__mask text-mask">
              <h2
                id="process-heading"
                className="process-header__title process-title-reveal"
              >
                {heading}
              </h2>
            </div>

            {description && (
              <p className="process-header__description process-eyebrow-reveal">
                {description}
              </p>
            )}
          </header>

          <div ref={stageRef} className="process-stage">
            <div ref={trackRef} className="process-track">
              {stages.map((stage) => (
                <article key={stage.number} className="process-panel">
                  <div className="process-panel__inner">
                    <div className="process-panel__media">
                      {stage.illustration.src ? (
                        <img
                          src={stage.illustration.src}
                          alt={stage.illustration.alt}
                          width={600}
                          height={600}
                          className="process-panel__image"
                          loading="lazy"
                          decoding="async"
                        />
                      ) : (
                        <div
                          className="process-panel__placeholder"
                          role="img"
                          aria-label={stage.illustration.alt}
                        >
                          <span className="process-panel__placeholder-tag">
                            {stage.number} — {stage.title}
                          </span>
                          <span className="process-panel__placeholder-label">
                            {stage.illustration.placeholderLabel}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="process-panel__content">
                      <div className="process-panel__meta">
                        <span className="process-panel__number" aria-hidden="true">
                          {stage.number}
                        </span>
                        <span className="process-panel__rule" aria-hidden="true" />
                      </div>
                      <h3 className="process-panel__title">{stage.title}</h3>
                      {stage.tagline && (
                        <p className="process-panel__tagline">{stage.tagline}</p>
                      )}
                      <p className="process-panel__description">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
