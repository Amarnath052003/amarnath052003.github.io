import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROFILE } from '../data/profile';
import { addMaskedReveal } from '../utils/maskedReveal';
import { useMagnetic } from '../hooks/useMagnetic';
import './ResumeBanner.css';

gsap.registerPlugin(ScrollTrigger);

export default function ResumeBanner({ reducedMotion }) {
  const sectionRef = useRef(null);
  const downloadRef = useRef(null);
  const viewRef = useRef(null);

  useMagnetic(downloadRef, { strength: 0.18, disabled: reducedMotion });
  useMagnetic(viewRef, { strength: 0.18, disabled: reducedMotion });

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      tl.fromTo(
        '.resume-eyebrow-reveal',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      );

      addMaskedReveal(tl, '.resume-title-reveal', 0.05, { duration: 0.78 });

      tl.fromTo(
        '.resume-stagger',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.16
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="resume"
      ref={sectionRef}
      className="resume-banner"
      aria-labelledby="resume-heading"
    >
      <div className="resume-banner__container">
        <div className="resume-banner__grid">
          <div className="resume-banner__copy">
            <p className="resume-banner__eyebrow resume-eyebrow-reveal">
              A CLOSER LOOK
            </p>
            <div className="resume-banner__mask text-mask">
              <h2
                id="resume-heading"
                className="resume-banner__heading resume-title-reveal"
              >
                More about me, on paper.
              </h2>
            </div>
            <p className="resume-banner__description resume-stagger">
              My experience, skills and professional journey in one place.
            </p>
          </div>

          <div className="resume-banner__actions resume-stagger">
            <a
              ref={downloadRef}
              href={PROFILE.resume.path}
              download={PROFILE.resume.filename}
              className="resume-btn resume-btn--primary"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M8 2.5v8" />
                <path d="M4.75 7.75 8 11l3.25-3.25" />
                <path d="M2.5 13.5h11" />
              </svg>
              <span>Download Resume</span>
            </a>

            <a
              ref={viewRef}
              href={PROFILE.resume.path}
              target="_blank"
              rel="noopener noreferrer"
              className="resume-btn resume-btn--secondary"
            >
              <span>View Resume</span>
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 11 11 5" />
                <path d="M5.5 5H11v5.5" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
