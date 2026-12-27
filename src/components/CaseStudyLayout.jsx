import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { addMaskedReveal } from '../utils/maskedReveal';
import { useMagnetic } from '../hooks/useMagnetic';
import ProjectIllustration from './ProjectIllustration';
import './CaseStudyLayout.css';

gsap.registerPlugin(ScrollTrigger);

function ZoomableFigure({ image, onOpen, centered = false, className = '' }) {
  const maxWStyle = image.maxWidth
    ? { maxWidth: `${image.maxWidth}px` }
    : undefined;

  return (
    <figure
      className={`cs-figure ${centered ? 'cs-figure--centered' : ''} ${
        image.transparent ? 'cs-figure--transparent' : ''
      } ${className}`}
      style={maxWStyle}
    >
      <button
        type="button"
        className="cs-zoom-trigger"
        onClick={(e) => onOpen(image, e.currentTarget)}
        aria-label={`Enlarge image: ${image.alt}`}
      >
        <img
          src={image.src}
          alt={image.alt}
          className="cs-image"
          loading="lazy"
        />
        <span className="cs-zoom-badge" aria-hidden="true">
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="7" cy="7" r="5" />
            <line x1="11" y1="11" x2="14.5" y2="14.5" />
            <line x1="5" y1="7" x2="9" y2="7" />
            <line x1="7" y1="5" x2="7" y2="9" />
          </svg>
        </span>
      </button>
    </figure>
  );
}

export default function CaseStudyLayout({
  project,
  reducedMotion,
  lenisRef,
  onBackToWork,
  onGoToContact,
  onNavigate,
}) {
  const pageRef = useRef(null);
  const progressRef = useRef(null);
  const behanceBtnRef = useRef(null);
  const lightboxCloseRef = useRef(null);
  const lightboxTriggerRef = useRef(null);

  const [lightboxImage, setLightboxImage] = useState(null);

  useMagnetic(behanceBtnRef, { strength: 0.18, disabled: reducedMotion });

  // Scroll to top when entering a case study and sync reading progress bar
  useEffect(() => {
    lenisRef?.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);

    const updateProgress = () => {
      if (!progressRef.current) return;
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        scrollHeight > 0
          ? Math.min(1, Math.max(0, window.scrollY / scrollHeight))
          : 0;
      progressRef.current.style.transform = `scaleX(${progress})`;
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [project.slug, lenisRef]);

  // Subtle GSAP hero + section heading & image reveals
  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline();
      heroTl.fromTo(
        '.cs-hero-eyebrow',
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      );

      addMaskedReveal(heroTl, '.cs-hero-title', 0.04, { duration: 0.72 });

      heroTl.fromTo(
        '.cs-hero-stagger',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.14
      );

      gsap.utils.toArray('.cs-section-heading').forEach((heading) => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: heading,
            start: 'top 88%',
            once: true,
          },
        });
        addMaskedReveal(tl, heading, 0, { duration: 0.68 });
      });

      gsap.utils.toArray('.cs-media-reveal').forEach((media) => {
        gsap.fromTo(
          media,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: media,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      const journeySteps = gsap.utils.toArray('.cs-journey-step');
      if (journeySteps.length) {
        gsap.fromTo(
          journeySteps,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: '.cs-journey-connected',
              start: 'top 86%',
              once: true,
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, [project.slug, reducedMotion]);

  // Lightbox scroll lock, Lenis pause/restore, focus management & Escape key
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (!lightboxImage) {
      root.classList.remove('intro-locked');
      body.classList.remove('intro-locked');
      lenisRef?.current?.start();
      return;
    }

    root.classList.add('intro-locked');
    body.classList.add('intro-locked');
    lenisRef?.current?.stop();

    requestAnimationFrame(() => {
      lightboxCloseRef.current?.focus();
    });

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      root.classList.remove('intro-locked');
      body.classList.remove('intro-locked');
      lenisRef?.current?.start();
    };
  }, [lightboxImage, lenisRef]);

  const openLightbox = (image, triggerEl) => {
    lightboxTriggerRef.current = triggerEl;
    setLightboxImage(image);
  };

  const closeLightbox = () => {
    setLightboxImage(null);
    requestAnimationFrame(() => {
      lightboxTriggerRef.current?.focus();
    });
  };

  const handleDisclosureToggle = () => {
    requestAnimationFrame(() => {
      lenisRef?.current?.resize();
      ScrollTrigger.refresh();
    });
  };

  const isAutomotive = project.template === 'automotive';
  const isWearable = project.template === 'wearable';

  const renderFooter = () => {
    const { closing, nextProject, behanceUrl, behanceLabel, backLabel } =
      project.footer;

    if (closing) {
      return (
        <footer className="cs-footer cs-footer--dark">
          <div className="cs-container">
            <div className="cs-closing">
              <h2 className="cs-next__title">{closing.heading}</h2>
              <div className="cs-footer__actions cs-mt-sm">
                <button
                  type="button"
                  className="cs-btn cs-btn--light"
                  onClick={onGoToContact}
                >
                  {closing.primaryLabel}
                </button>
                <button
                  type="button"
                  className="cs-btn cs-btn--outline-light"
                  onClick={onBackToWork}
                >
                  ← {closing.secondaryLabel}
                </button>
              </div>
              {behanceUrl && (
                <a
                  ref={behanceBtnRef}
                  href={behanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-closing__behance"
                >
                  {behanceLabel} ↗
                </a>
              )}
            </div>
          </div>
        </footer>
      );
    }

    const hasCover = Boolean(nextProject?.cover?.src);

    const nextContent = (
      <div className="cs-next__row">
        <div className="cs-next__info">
          <p className="cs-next__title">{nextProject.title}</p>
          <span
            className={`cs-next__status ${
              nextProject.href ? 'cs-next__status--active' : ''
            }`}
          >
            {nextProject.status}
          </span>
        </div>
        {hasCover && (
          <div className="cs-next__preview">
            <img
              src={nextProject.cover.src}
              alt={nextProject.cover.alt || nextProject.title}
              className="cs-next__preview-img"
              loading="lazy"
            />
          </div>
        )}
      </div>
    );

    return (
      <footer className="cs-footer cs-footer--dark">
        <div className="cs-container">
          <div className="cs-next">
            <span className="cs-next__eyebrow">{nextProject.label}</span>
            {nextProject.href && onNavigate ? (
              <a
                href={nextProject.href}
                className="cs-next__link"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(nextProject.href);
                }}
              >
                {nextContent}
              </a>
            ) : (
              nextContent
            )}
          </div>

          <div className="cs-footer__actions">
            <a
              ref={behanceBtnRef}
              href={behanceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cs-btn cs-btn--light"
            >
              {behanceLabel} ↗
            </a>
            <button
              type="button"
              className="cs-btn cs-btn--outline-light"
              onClick={onBackToWork}
            >
              ← {backLabel}
            </button>
          </div>
        </div>
      </footer>
    );
  };

  const renderLightbox = () =>
    lightboxImage && (
      <div
        className="cs-lightbox"
        role="dialog"
        aria-modal="true"
        aria-label={lightboxImage.alt}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <button
          ref={lightboxCloseRef}
          type="button"
          className="cs-lightbox__close"
          onClick={closeLightbox}
          aria-label="Close enlarged image"
        >
          Close ✕
        </button>
        <div className="cs-lightbox__scroll" data-lenis-prevent>
          <img
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            className="cs-lightbox__image"
          />
        </div>
      </div>
    );

  return (
    <div
      ref={pageRef}
      className={`cs-page ${isAutomotive ? 'cs-page--automotive' : ''}`}
      style={
        project.accentColor
          ? { '--cs-accent': project.accentColor }
          : undefined
      }
    >
      {/* Top Case Study Navigation & Reading Progress */}
      <header className="cs-header">
        <div className="cs-header__inner">
          <div className="cs-header__left">
            <button
              type="button"
              className="cs-back-btn"
              onClick={onBackToWork}
            >
              <span aria-hidden="true">←</span>
              <span>Back to Work</span>
            </button>
            <span className="cs-header__divider" aria-hidden="true" />
            <span className="cs-header__meta">{project.eyebrow}</span>
          </div>

          <a
            href="/"
            className="cs-brand"
            onClick={(e) => {
              e.preventDefault();
              onBackToWork();
            }}
          >
            Amarnath.
          </a>
        </div>

        <div className="cs-progress" aria-hidden="true">
          <div ref={progressRef} className="cs-progress__fill" />
        </div>
      </header>

      {isWearable ? (
        <main className="cs-main">
          {/* REDBUS HERO (Neutral background, red accents) */}
          <section
            className="cs-hero cs-hero--wearable"
            aria-labelledby="cs-hero-heading"
          >
            <div className="cs-container">
              <div className="cs-hero__auto-top cs-hero__auto-top--compact">
                <p className="cs-eyebrow cs-eyebrow--accent cs-hero-eyebrow">
                  {project.eyebrow}
                </p>
                <div className="cs-hero__title-mask text-mask">
                  <h1
                    id="cs-hero-heading"
                    className="cs-hero__title cs-hero-title"
                  >
                    {project.title}
                  </h1>
                </div>
                <p className="cs-hero__subtitle cs-hero-stagger">
                  {project.subtitle}
                </p>
                <p className="cs-hero__description cs-hero-stagger">
                  {project.description}
                </p>
                {project.conceptNote && (
                  <p className="cs-concept-note cs-hero-stagger">
                    {project.conceptNote}
                  </p>
                )}
              </div>

              <figure
                className="cs-figure cs-figure--centered cs-hero__cover cs-hero__cover--compact cs-hero-stagger"
                style={
                  project.cover.maxWidth
                    ? { maxWidth: `${project.cover.maxWidth}px` }
                    : undefined
                }
              >
                <img
                  src={project.cover.src}
                  alt={project.cover.alt}
                  className="cs-image"
                  fetchPriority="high"
                />
              </figure>

              <dl className="cs-meta-strip cs-meta-strip--5 cs-meta-strip--wearable cs-hero-stagger">
                {project.metadata.map((item) => (
                  <div key={item.label} className="cs-meta-item">
                    <dt className="cs-meta-item__label">{item.label}</dt>
                    <dd className="cs-meta-item__value">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* REDBUS PROBLEM */}
          <section
            className="cs-section cs-section--muted"
            aria-labelledby="cs-problem-heading"
          >
            <div className="cs-container">
              <div className="cs-grid-12 cs-problem-split">
                <div className="cs-col-7">
                  <span className="cs-section__eyebrow">
                    {project.problem.label}
                  </span>
                  <div className="text-mask">
                    <h2
                      id="cs-problem-heading"
                      className="cs-section__title cs-section-heading"
                    >
                      {project.problem.heading}
                    </h2>
                  </div>
                  <div className="cs-prose cs-mt-sm cs-mb-sm">
                    {project.problem.paragraphs.map((p, idx) => (
                      <p key={idx} className="cs-paragraph">
                        {p}
                      </p>
                    ))}
                  </div>

                  <ul className="cs-pain-list">
                    {project.problem.challenges.map((challenge, idx) => (
                      <li key={idx} className="cs-pain-list__item">
                        <span className="cs-pain-list__num">0{idx + 1}</span>
                        <span className="cs-pain-list__text">{challenge}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="cs-col-5">
                  <ProjectIllustration
                    src={project.problem.illustration?.src}
                    alt={project.problem.illustration?.alt}
                    size="sm"
                    align="right"
                    theme="light"
                    reducedMotion={reducedMotion}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* REDBUS SOLUTION (Dark Charcoal) */}
          <section
            className="cs-section cs-section--dark"
            aria-labelledby="cs-solution-heading"
          >
            <div className="cs-container">
              <div className="cs-grid-12 cs-approach-split cs-solution-split">
                <div className="cs-col-7">
                  <span className="cs-section__eyebrow cs-eyebrow--accent">
                    {project.solution.label}
                  </span>
                  <div className="text-mask">
                    <h2
                      id="cs-solution-heading"
                      className="cs-section__title cs-section-heading"
                    >
                      {project.solution.heading}
                    </h2>
                  </div>
                  <p className="cs-paragraph cs-mt-sm cs-mb-sm">
                    {project.solution.description}
                  </p>

                  <ul className="cs-approach-list">
                    {project.solution.features.map((feat) => (
                      <li key={feat.number} className="cs-approach-row">
                        <span className="cs-approach-row__num">
                          {feat.number}
                        </span>
                        <div className="cs-approach-row__body">
                          <div className="cs-approach-row__head">
                            <h3 className="cs-approach-row__title">
                              {feat.title}
                            </h3>
                            {feat.badge && (
                              <span className="cs-badge-dark">
                                {feat.badge}
                              </span>
                            )}
                          </div>
                          <p className="cs-approach-row__desc">
                            {feat.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="cs-col-5 cs-wearable-mockup-col">
                  <ZoomableFigure
                    image={project.solution.mockupImage}
                    onOpen={openLightbox}
                    centered
                    className="cs-figure--dark cs-media-reveal"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* REDBUS DESIGN APPROACH (White) */}
          <section
            className="cs-section"
            aria-labelledby="cs-approach-heading"
          >
            <div className="cs-container">
              <div className="cs-grid-12 cs-approach-split cs-solution-split">
                <div className="cs-col-7">
                  <span className="cs-section__eyebrow">
                    {project.approach.label}
                  </span>
                  <div className="text-mask">
                    <h2
                      id="cs-approach-heading"
                      className="cs-section__title cs-section-heading"
                    >
                      {project.approach.heading}
                    </h2>
                  </div>

                  <ul className="cs-approach-list cs-approach-list--light cs-mt-sm">
                    {project.approach.decisions.map((item) => (
                      <li
                        key={item.number}
                        className="cs-approach-row cs-approach-row--light"
                      >
                        <span className="cs-approach-row__num">
                          {item.number}
                        </span>
                        <div className="cs-approach-row__body">
                          <h3 className="cs-approach-row__title">
                            {item.title}
                          </h3>
                          <p className="cs-approach-row__desc">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="cs-col-5">
                  <ProjectIllustration
                    src={project.approach.illustration?.src}
                    alt={project.approach.illustration?.alt}
                    size="sm"
                    align="right"
                    theme="light"
                    reducedMotion={reducedMotion}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* REDBUS SPLASH SHOWCASE (Off-White) */}
          <section
            className="cs-section cs-section--muted cs-section--compact"
            aria-labelledby="cs-splash-heading"
          >
            <div className="cs-container">
              <div className="cs-section__header cs-section__header--centered">
                <span className="cs-section__eyebrow">
                  {project.splash.label}
                </span>
                <div className="text-mask">
                  <h2
                    id="cs-splash-heading"
                    className="cs-section__title cs-section-heading"
                  >
                    {project.splash.heading}
                  </h2>
                </div>
              </div>

              <div className="cs-splash-grid">
                <ZoomableFigure
                  image={project.splash.screenImage}
                  onOpen={openLightbox}
                  centered
                  className="cs-media-reveal"
                />
                <ZoomableFigure
                  image={project.splash.mockupImage}
                  onOpen={openLightbox}
                  centered
                  className="cs-media-reveal"
                />
              </div>
            </div>
          </section>

          {/* REDBUS USER JOURNEY (Primary Showcase) */}
          <section className="cs-section" aria-labelledby="cs-journey-heading">
            <div className="cs-container">
              <div className="cs-section__header cs-section__header--centered">
                <span className="cs-section__eyebrow cs-eyebrow--accent">
                  {project.journey.label}
                </span>
                <div className="text-mask">
                  <h2
                    id="cs-journey-heading"
                    className="cs-section__title cs-section-heading"
                  >
                    {project.journey.heading}
                  </h2>
                </div>
                <p className="cs-paragraph cs-mt-sm cs-mx-auto">
                  {project.journey.description}
                </p>
              </div>

              {/* Step 01: Account Sync */}
              <div className="cs-journey-sync">
                <div className="cs-journey-sync__info">
                  <span className="cs-step-num">
                    {project.journey.syncStep.number}
                  </span>
                  <h3 className="cs-subheading cs-mt-xs">
                    {project.journey.syncStep.title}
                  </h3>
                  <p className="cs-paragraph">
                    {project.journey.syncStep.description}
                  </p>
                  <ol className="cs-sync-states">
                    {project.journey.syncStep.states.map((state, idx) => (
                      <li key={state} className="cs-sync-state">
                        <span className="cs-sync-state__dot" aria-hidden="true">
                          0{idx + 1}
                        </span>
                        <span>{state}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="cs-journey-sync__media">
                  <ZoomableFigure
                    image={project.journey.syncStep.image}
                    onOpen={openLightbox}
                    centered
                    className="cs-media-reveal"
                  />
                </div>
              </div>

              {/* Steps 02–04: Connected Three-Screen Sequence */}
              <div className="cs-journey-connected">
                {project.journey.connectedSteps.map((step, index) => (
                  <article
                    key={step.number}
                    className="cs-journey-step"
                  >
                    <div className="cs-journey-step__header">
                      <span className="cs-step-num">{step.number}</span>
                      {index < project.journey.connectedSteps.length - 1 && (
                        <span
                          className="cs-step-connector"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <h3 className="cs-journey-step__title">{step.title}</h3>
                    <p className="cs-journey-step__desc">{step.description}</p>
                    <ZoomableFigure
                      image={step.image}
                      onOpen={openLightbox}
                      centered
                    />
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* REDBUS FINAL PRODUCT SHOWCASE (Dark Charcoal) */}
          <section
            className="cs-section cs-section--dark cs-section--compact"
            aria-labelledby="cs-final-heading"
          >
            <div className="cs-container">
              <div className="cs-section__header cs-section__header--centered">
                <span className="cs-section__eyebrow">
                  {project.finalProduct.label}
                </span>
                <div className="text-mask">
                  <h2
                    id="cs-final-heading"
                    className="cs-section__title cs-section-heading"
                  >
                    {project.finalProduct.heading}
                  </h2>
                </div>
                <p className="cs-paragraph cs-mt-sm cs-mx-auto">
                  {project.finalProduct.description}
                </p>
              </div>

              <ZoomableFigure
                image={project.finalProduct.image}
                onOpen={openLightbox}
                centered
                className="cs-figure--dark-transparent cs-media-reveal"
              />
            </div>
          </section>

          {/* REDBUS REFLECTION (Light) */}
          <section
            className="cs-section cs-section--compact"
            aria-labelledby="cs-reflection-heading"
          >
            <div className="cs-container">
              <div className="cs-grid-12">
                <div className="cs-col-5">
                  <span className="cs-section__eyebrow">
                    {project.reflection.label}
                  </span>
                  <div className="text-mask">
                    <h2
                      id="cs-reflection-heading"
                      className="cs-section__title cs-section-heading"
                    >
                      {project.reflection.heading}
                    </h2>
                  </div>
                </div>
                <div className="cs-col-7">
                  <p className="cs-paragraph">
                    {project.reflection.description}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      ) : isAutomotive ? (
        <main className="cs-main">
          {/* INFERA HERO (Dark Automotive) */}
          <section
            className="cs-hero cs-hero--dark"
            aria-labelledby="cs-hero-heading"
          >
            <div className="cs-container">
              <div className="cs-hero__auto-top">
                <p className="cs-eyebrow cs-eyebrow--accent cs-hero-eyebrow">
                  {project.eyebrow}
                </p>
                <div className="cs-hero__title-mask text-mask">
                  <h1
                    id="cs-hero-heading"
                    className="cs-hero__title cs-hero-title"
                  >
                    {project.title}
                  </h1>
                </div>
                <p className="cs-hero__auto-subtitle cs-hero-stagger">
                  {project.subtitle}
                </p>
                <p className="cs-hero__description cs-hero-stagger">
                  {project.description}
                </p>
              </div>

              <figure
                className="cs-figure cs-figure--centered cs-figure--dark cs-hero__cover cs-hero-stagger"
                style={
                  project.cover.maxWidth
                    ? { maxWidth: `${project.cover.maxWidth}px` }
                    : undefined
                }
              >
                <img
                  src={project.cover.src}
                  alt={project.cover.alt}
                  className="cs-image"
                  fetchPriority="high"
                />
              </figure>

              <dl className="cs-meta-strip cs-meta-strip--5 cs-hero-stagger">
                {project.metadata.map((item) => (
                  <div key={item.label} className="cs-meta-item">
                    <dt className="cs-meta-item__label">{item.label}</dt>
                    <dd className="cs-meta-item__value">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* INFERA OVERVIEW (Light) */}
          <section className="cs-section" aria-labelledby="cs-overview-heading">
            <div className="cs-container">
              <div className="cs-grid-12 cs-problem-split">
                <div className="cs-col-7">
                  <span className="cs-section__eyebrow">
                    {project.overview.label}
                  </span>
                  <div className="text-mask">
                    <h2
                      id="cs-overview-heading"
                      className="cs-section__title cs-section-heading"
                    >
                      {project.overview.heading}
                    </h2>
                  </div>
                  <p className="cs-paragraph cs-mt-sm">
                    {project.overview.description}
                  </p>
                </div>

                <div className="cs-col-5">
                  <ProjectIllustration
                    src={project.overview.illustration?.src}
                    alt={project.overview.illustration?.alt}
                    size="sm"
                    align="right"
                    theme="light"
                    reducedMotion={reducedMotion}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* INFERA DESIGN APPROACH (Dark) */}
          <section
            className="cs-section cs-section--dark"
            aria-labelledby="cs-approach-heading"
          >
            <div className="cs-container">
              <div className="cs-section__header">
                <span className="cs-section__eyebrow">
                  {project.approach.label}
                </span>
                <div className="text-mask">
                  <h2
                    id="cs-approach-heading"
                    className="cs-section__title cs-section-heading"
                  >
                    {project.approach.heading}
                  </h2>
                </div>
              </div>

              <div className="cs-grid-12 cs-approach-split cs-solution-split">
                <div className="cs-col-7">
                  <ul className="cs-approach-list">
                    {project.approach.decisions.map((item) => (
                      <li key={item.number} className="cs-approach-row">
                        <span className="cs-approach-row__num">
                          {item.number}
                        </span>
                        <div className="cs-approach-row__body">
                          <h3 className="cs-approach-row__title">
                            {item.title}
                          </h3>
                          <p className="cs-approach-row__desc">
                            {item.description}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="cs-col-5 cs-approach-illustration">
                  <ProjectIllustration
                    src={project.approach.illustration?.src}
                    alt={project.approach.illustration?.alt}
                    size="sm"
                    align="center"
                    theme="dark"
                    reducedMotion={reducedMotion}
                  />
                </div>
              </div>
            </div>
          </section>

          {/* INFERA VISUAL IDENTITY (Light) */}
          <section className="cs-section" aria-labelledby="cs-identity-heading">
            <div className="cs-container">
              <div className="cs-grid-12 cs-identity-split">
                <div className="cs-col-7">
                  <ZoomableFigure
                    image={project.identity.brandImage}
                    onOpen={openLightbox}
                    className="cs-media-reveal"
                  />
                </div>

                <div className="cs-col-5">
                  <span className="cs-section__eyebrow">
                    {project.identity.label}
                  </span>
                  <div className="text-mask">
                    <h2
                      id="cs-identity-heading"
                      className="cs-section__title cs-section-heading"
                    >
                      {project.identity.heading}
                    </h2>
                  </div>

                  <div className="cs-swatches">
                    {project.identity.swatches.map((swatch) => (
                      <div key={swatch.hex} className="cs-swatch">
                        <span
                          className="cs-swatch__chip"
                          style={{ backgroundColor: swatch.hex }}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="cs-swatch__name">{swatch.name}</p>
                          <p className="cs-swatch__hex">{swatch.hex}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="cs-type-specimen">
                    <span className="cs-meta-item__label">
                      {project.identity.typography.label}
                    </span>
                    <p className="cs-type-specimen__family">
                      {project.identity.typography.family}
                    </p>
                    <p className="cs-type-specimen__sample">
                      {project.identity.typography.specimen}
                    </p>
                    <p className="cs-type-specimen__caption">
                      {project.identity.typography.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* INFERA INTERFACE SHOWCASE (Off-White) */}
          <section
            className="cs-section cs-section--muted"
            aria-labelledby="cs-showcase-heading"
          >
            <div className="cs-container">
              <div className="cs-section__header cs-section__header--centered">
                <span className="cs-section__eyebrow">
                  {project.showcase.label}
                </span>
                <div className="text-mask">
                  <h2
                    id="cs-showcase-heading"
                    className="cs-section__title cs-section-heading"
                  >
                    {project.showcase.heading}
                  </h2>
                </div>
              </div>

              <div className="cs-screens-primary">
                {project.showcase.primaryScreens.map((screen) => (
                  <article key={screen.number} className="cs-screen-block">
                    <div className="cs-screen-block__meta">
                      <span className="cs-screen-block__num">
                        {screen.number}
                      </span>
                      <h3 className="cs-screen-block__title">
                        {screen.title}
                      </h3>
                      <p className="cs-screen-block__desc">
                        {screen.description}
                      </p>
                    </div>
                    <ZoomableFigure
                      image={screen.image}
                      onOpen={openLightbox}
                      centered
                      className="cs-media-reveal"
                    />
                  </article>
                ))}
              </div>

              <div className="cs-screens-secondary">
                {project.showcase.secondaryScreens.map((screen) => (
                  <article key={screen.number} className="cs-screen-block">
                    <div className="cs-screen-block__meta cs-screen-block__meta--compact">
                      <span className="cs-screen-block__num">
                        {screen.number}
                      </span>
                      <h3 className="cs-screen-block__title">
                        {screen.title}
                      </h3>
                      <p className="cs-screen-block__desc">
                        {screen.description}
                      </p>
                    </div>
                    <ZoomableFigure
                      image={screen.image}
                      onOpen={openLightbox}
                      className="cs-media-reveal"
                    />
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* INFERA FINAL EXPERIENCE (Dark Showcase) */}
          <section
            className="cs-section cs-section--dark"
            aria-labelledby="cs-final-heading"
          >
            <div className="cs-container">
              <div className="cs-section__header cs-section__header--centered">
                <span className="cs-section__eyebrow">
                  {project.finalExperience.label}
                </span>
                <div className="text-mask">
                  <h2
                    id="cs-final-heading"
                    className="cs-section__title cs-section-heading"
                  >
                    {project.finalExperience.heading}
                  </h2>
                </div>
              </div>

              <ZoomableFigure
                image={project.finalExperience.image}
                onOpen={openLightbox}
                centered
                className="cs-figure--dark cs-media-reveal"
              />
            </div>
          </section>

          {/* INFERA REFLECTION (Light) */}
          <section
            className="cs-section"
            aria-labelledby="cs-reflection-heading"
          >
            <div className="cs-container">
              <div className="cs-grid-12">
                <div className="cs-col-5">
                  <span className="cs-section__eyebrow">
                    {project.reflection.label}
                  </span>
                  <div className="text-mask">
                    <h2
                      id="cs-reflection-heading"
                      className="cs-section__title cs-section-heading"
                    >
                      {project.reflection.heading}
                    </h2>
                  </div>
                </div>
                <div className="cs-col-7">
                  <p className="cs-paragraph">
                    {project.reflection.description}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <main className="cs-main">
        {/* SECTION 1 — PROJECT HERO (Light) */}
        <section className="cs-hero" aria-labelledby="cs-hero-heading">
          <div className="cs-container">
            <div className="cs-hero__grid">
              <div className="cs-hero__intro">
                <p className="cs-eyebrow cs-hero-eyebrow">{project.eyebrow}</p>
                <div className="cs-hero__title-mask text-mask">
                  <h1
                    id="cs-hero-heading"
                    className="cs-hero__title cs-hero-title"
                  >
                    {project.title}
                  </h1>
                </div>
                <p className="cs-hero__description cs-hero-stagger">
                  {project.subtitle}
                </p>

                <dl className="cs-meta-strip cs-hero-stagger">
                  {project.metadata.map((item) => (
                    <div key={item.label} className="cs-meta-item">
                      <dt className="cs-meta-item__label">{item.label}</dt>
                      <dd className="cs-meta-item__value">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="cs-hero__character">
                <ProjectIllustration
                  src={project.heroIllustration?.src}
                  alt={project.heroIllustration?.alt}
                  size="lg"
                  align="right"
                  theme="light"
                  reducedMotion={reducedMotion}
                  eager
                />
              </div>
            </div>

            <figure
              className="cs-figure cs-figure--centered cs-hero__cover cs-hero-stagger"
              style={
                project.cover.maxWidth
                  ? { maxWidth: `${project.cover.maxWidth}px` }
                  : undefined
              }
            >
              <img
                src={project.cover.src}
                alt={project.cover.alt}
                className="cs-image"
                fetchPriority="high"
              />
            </figure>
          </div>
        </section>

        {/* SECTION 2 — THE PROBLEM (Light) */}
        <section className="cs-section" aria-labelledby="cs-problem-heading">
          <div className="cs-container">
            <div className="cs-grid-12 cs-problem-split">
              <div className="cs-col-5">
                <span className="cs-section__eyebrow">
                  {project.problem.label}
                </span>
                <div className="text-mask">
                  <h2
                    id="cs-problem-heading"
                    className="cs-section__title cs-section-heading"
                  >
                    {project.problem.heading}
                  </h2>
                </div>
                <p className="cs-paragraph cs-mt-sm cs-mb-sm">
                  {project.problem.description}
                </p>

                <ul className="cs-pain-list">
                  {project.problem.painPoints.map((point) => (
                    <li key={point.number} className="cs-pain-list__item">
                      <span className="cs-pain-list__num">{point.number}</span>
                      <span className="cs-pain-list__text">{point.text}</span>
                    </li>
                  ))}
                </ul>

                <ProjectIllustration
                  src={project.problem.illustration?.src}
                  alt={project.problem.illustration?.alt}
                  size="sm"
                  align="left"
                  theme="light"
                  reducedMotion={reducedMotion}
                  className="cs-illustration-inline"
                />
              </div>

              <div className="cs-col-7">
                <ZoomableFigure
                  image={project.problem.auditImage}
                  onOpen={openLightbox}
                  className="cs-media-reveal"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3 — MY DESIGN APPROACH (Dark Section) */}
        <section
          className="cs-section cs-section--dark"
          aria-labelledby="cs-approach-heading"
        >
          <div className="cs-container">
            <div className="cs-section__header">
              <span className="cs-section__eyebrow">
                {project.approach.label}
              </span>
              <div className="text-mask">
                <h2
                  id="cs-approach-heading"
                  className="cs-section__title cs-section-heading"
                >
                  {project.approach.heading}
                </h2>
              </div>
              <p className="cs-paragraph cs-mt-sm">{project.approach.intro}</p>
            </div>

            <div className="cs-grid-12 cs-approach-split">
              <div className="cs-col-7">
                <ul className="cs-approach-list">
                  {project.approach.decisions.map((item) => (
                    <li key={item.number} className="cs-approach-row">
                      <span className="cs-approach-row__num">{item.number}</span>
                      <div className="cs-approach-row__body">
                        <h3 className="cs-approach-row__title">
                          {item.title}
                        </h3>
                        <p className="cs-approach-row__desc">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="cs-col-5 cs-approach-illustration">
                <ProjectIllustration
                  src={project.approach.illustration?.src}
                  alt={project.approach.illustration?.alt}
                  size="sm"
                  align="center"
                  theme="dark"
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4 — THE REDESIGN (Light) */}
        <section
          className="cs-section"
          aria-labelledby="cs-redesign-heading"
        >
          <div className="cs-container">
            <div className="cs-section__header cs-section__header--centered">
              <span className="cs-section__eyebrow">
                {project.redesign.label}
              </span>
              <div className="text-mask">
                <h2
                  id="cs-redesign-heading"
                  className="cs-section__title cs-section-heading"
                >
                  {project.redesign.beforeAfterHeading}
                </h2>
              </div>
            </div>

            <ZoomableFigure
              image={project.redesign.comparisonImage}
              onOpen={openLightbox}
              centered
              className="cs-media-reveal cs-mb-lg"
            />

            <div className="cs-subblock">
              <div className="cs-section__header cs-section__header--centered">
                <div className="text-mask">
                  <h3 className="cs-section__title cs-section-heading">
                    {project.redesign.finalHeading}
                  </h3>
                </div>
              </div>

              <ZoomableFigure
                image={project.redesign.finalMockupsImage}
                onOpen={openLightbox}
                centered
                className="cs-media-reveal cs-mb-lg"
              />
            </div>

            <div className="cs-grid-12 cs-chatbot-split">
              <div className="cs-col-5">
                <span className="cs-concept-label">
                  {project.redesign.chatbot.badge}
                </span>
                <h3 className="cs-subheading cs-mt-xs">
                  {project.redesign.chatbot.heading}
                </h3>
                <p className="cs-paragraph">
                  {project.redesign.chatbot.description}
                </p>
              </div>
              <div className="cs-col-7 cs-chatbot-media">
                <ZoomableFigure
                  image={project.redesign.chatbot.image}
                  onOpen={openLightbox}
                  centered
                  className="cs-media-reveal"
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5 — BEHIND THE SCENES (Subtle Off-White) */}
        <section
          className="cs-section cs-section--muted"
          aria-labelledby="cs-behind-heading"
        >
          <div className="cs-container">
            <div className="cs-grid-12 cs-behind-grid">
              <div className="cs-col-7">
                <span className="cs-section__eyebrow">
                  {project.behindScenes.label}
                </span>
                <div className="text-mask">
                  <h2
                    id="cs-behind-heading"
                    className="cs-section__title cs-section-heading"
                  >
                    {project.behindScenes.heading}
                  </h2>
                </div>
                <p className="cs-paragraph cs-mt-sm">
                  {project.behindScenes.summary}
                </p>

                <dl className="cs-facts-strip">
                  {project.behindScenes.facts.map((fact) => (
                    <div key={fact.label} className="cs-fact-item">
                      <dt className="cs-meta-item__label">{fact.label}</dt>
                      <dd className="cs-meta-item__value">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="cs-col-5">
                <ProjectIllustration
                  src={project.behindScenes.illustration?.src}
                  alt={project.behindScenes.illustration?.alt}
                  size="md"
                  align="right"
                  theme="light"
                  reducedMotion={reducedMotion}
                />
              </div>
            </div>

            <details className="cs-disclosure" onToggle={handleDisclosureToggle}>
              <summary className="cs-disclosure__summary">
                <span>{project.behindScenes.expandable.label}</span>
                <span className="cs-disclosure__icon" aria-hidden="true" />
              </summary>
              <div className="cs-disclosure__body">
                {/* User Reviews & Survey */}
                <div className="cs-disclosure__block">
                  <div className="cs-gallery-2">
                    <div>
                      <h3 className="cs-subheading">
                        {project.behindScenes.expandable.reviews.title}
                      </h3>
                      <ul className="cs-simple-list cs-mb-sm">
                        {project.behindScenes.expandable.reviews.insights.map(
                          (item, idx) => (
                            <li key={idx}>{item}</li>
                          )
                        )}
                      </ul>
                      <ZoomableFigure
                        image={project.behindScenes.expandable.reviews.image}
                        onOpen={openLightbox}
                      />
                    </div>
                    <div>
                      <h3 className="cs-subheading">
                        {project.behindScenes.expandable.survey.title}
                      </h3>
                      <p className="cs-paragraph cs-mb-sm">
                        {project.behindScenes.expandable.survey.note}
                      </p>
                      <ZoomableFigure
                        image={project.behindScenes.expandable.survey.image}
                        onOpen={openLightbox}
                      />
                    </div>
                  </div>
                </div>

                {/* User Personas */}
                <div className="cs-disclosure__block">
                  <h3 className="cs-subheading">
                    {project.behindScenes.expandable.personas.title}
                  </h3>
                  <ZoomableFigure
                    image={project.behindScenes.expandable.personas.image}
                    onOpen={openLightbox}
                    centered
                    className="cs-mb-sm"
                  />
                  <div className="cs-disclosure__grid">
                    {project.behindScenes.expandable.personas.profiles.map(
                      (p) => (
                        <div key={p.name}>
                          <p className="cs-persona-notes__name">{p.name}</p>
                          <p className="cs-paragraph">{p.summary}</p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Detailed UX Audit */}
                <div className="cs-disclosure__block">
                  <h3 className="cs-subheading">Detailed UX Audit</h3>
                  <div className="cs-audit-compact">
                    {project.behindScenes.expandable.auditCategories.map(
                      (cat) => (
                        <div key={cat.number} className="cs-audit-compact__item">
                          <span className="cs-audit-compact__num">
                            {cat.number}
                          </span>
                          <p className="cs-audit-compact__title">{cat.title}</p>
                          <p className="cs-audit-compact__desc">
                            {cat.description}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Detailed Problems & Proposed Solutions */}
                <div className="cs-disclosure__block">
                  <h3 className="cs-subheading">
                    Problems & Proposed Solutions
                  </h3>
                  <div className="cs-solutions-compact">
                    {project.behindScenes.expandable.problemSolutions.map(
                      (row, idx) => (
                        <div key={idx} className="cs-solutions-compact__row">
                          <p className="cs-solutions-compact__problem">
                            {row.problem}
                          </p>
                          <p className="cs-solutions-compact__solution">
                            {row.solution}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* UX Laws & Principles */}
                <div className="cs-disclosure__block">
                  <h3 className="cs-subheading">UX Laws & Principles</h3>
                  <p className="cs-principles-inline">
                    {project.behindScenes.expandable.principles.join(' · ')}
                  </p>
                </div>
              </div>
            </details>
          </div>
        </section>
      </main>
      )}

      {renderFooter()}
      {renderLightbox()}
    </div>
  );
}
