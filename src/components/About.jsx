import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ABOUT_DATA } from '../data/about';
import { useMagnetic } from '../hooks/useMagnetic';
import { addMaskedReveal } from '../utils/maskedReveal';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export default function About({ reducedMotion }) {
  const sectionRef = useRef(null);
  const resumeBtnRef = useRef(null);

  useMagnetic(resumeBtnRef, {
    strength: 0.2,
    disabled: reducedMotion,
  });

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      tl.fromTo(
        '.about-media-reveal',
        { clipPath: 'inset(12% 0% 0% 0%)', opacity: 0 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'clipPath',
        },
        0
      )
        .fromTo(
          '.about-eyebrow-reveal',
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.08
        );

      addMaskedReveal(tl, '.about-title-reveal', 0.12, { duration: 0.85 });

      tl.fromTo(
        '.about-stagger',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.26
      );
    }, sectionRef);

    const mm = gsap.matchMedia();
    mm.add('(min-width: 961px)', () => {
      gsap.fromTo(
        '.about-illustration-parallax',
        { yPercent: -4 },
        {
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.about__media',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [reducedMotion]);

  const { eyebrow, heading, paragraphs, resume, illustration } = ABOUT_DATA;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="about"
      aria-labelledby="about-heading"
    >
      <div className="about__container">
        <div className="about__grid">
          <div className="about__media">
            <div className="about__media-frame about-media-reveal">
              <div className="about__media-parallax about-illustration-parallax">
                {illustration.src ? (
                  <img
                    src={illustration.src}
                    srcSet="/assets/about-character-640w.webp 640w, /assets/about-character.webp 1200w"
                    sizes="(max-width: 960px) 100vw, 45vw"
                    alt={illustration.alt}
                    width={1200}
                    height={1200}
                    className="about__image"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div
                    className="about__placeholder"
                    role="img"
                    aria-label={illustration.alt}
                  >
                    <span className="about__placeholder-index">04 / ABOUT</span>
                    <div className="about__placeholder-center">
                      <p className="about__placeholder-title">
                        {illustration.placeholderTitle}
                      </p>
                      <p className="about__placeholder-caption">
                        {illustration.placeholderCaption}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="about__content">
            <div className="about__eyebrow-row about-eyebrow-reveal">
              <p className="about__eyebrow">{eyebrow}</p>
            </div>

            <div className="about__title-mask text-mask">
              <h2 id="about-heading" className="about__title about-title-reveal">
                {heading}
              </h2>
            </div>

            <div className="about__bio">
              {paragraphs.map((text, index) => (
                <p key={index} className="about__paragraph about-stagger">
                  {text}
                </p>
              ))}
            </div>

            <div className="about__footer about-stagger">
              <a
                ref={resumeBtnRef}
                href={resume.href}
                className="btn btn--primary about__resume-btn"
              >
                {resume.label}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
