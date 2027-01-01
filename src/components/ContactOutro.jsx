import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CONTACT_DATA } from '../data/contact';
import { useMagnetic } from '../hooks/useMagnetic';
import { addMaskedReveal } from '../utils/maskedReveal';
import './ContactOutro.css';

const OutroOverlay = lazy(() => import('./OutroOverlay'));

gsap.registerPlugin(ScrollTrigger);

function ArrowUpRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17L17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

function SocialIcon({ id }) {
  if (id === 'linkedin') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }

  if (id === 'behance') {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M7.8 11.2c1.1-.5 1.7-1.4 1.7-2.6 0-2.1-1.6-3.1-4.1-3.1H1v13h4.7c2.7 0 4.4-1.3 4.4-3.7 0-1.6-.8-2.9-2.3-3.6M3.7 7.6h1.6c1.1 0 1.8.4 1.8 1.4s-.7 1.5-1.8 1.5H3.7V7.6m1.8 8.8H3.7v-3.5h1.9c1.3 0 2.1.5 2.1 1.7 0 1.3-.8 1.8-2.2 1.8M15.1 7.2h5.3V8.7h-5.3V7.2m2.7 2.5c-2.8 0-4.6 2.1-4.6 5.1 0 3.1 1.8 5 4.7 5 2.1 0 3.7-1 4.3-2.9h-2.4c-.3.7-1 1.1-1.9 1.1-1.3 0-2.1-.8-2.2-2.2h6.7c.1-3.7-1.6-6.1-4.6-6.1m-2.1 4.1c.2-1.2 1-2 2.1-2 1.2 0 1.9.8 2 2h-4.1z" />
      </svg>
    );
  }

  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export default function ContactOutro({
  reducedMotion,
  lenisRef,
  isIntroPlaying,
  onPrepareHomeReplay,
}) {
  const sectionRef = useRef(null);
  const ctaBtnRef = useRef(null);
  const backTopBtnRef = useRef(null);
  const closeTriggerRef = useRef(null);
  const copyTimerRef = useRef(null);

  const [outroOpen, setOutroOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useMagnetic(ctaBtnRef, { strength: 0.2, disabled: reducedMotion });
  useMagnetic(backTopBtnRef, { strength: 0.18, disabled: reducedMotion });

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
        '.contact-eyebrow-reveal',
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

      addMaskedReveal(tl, '.contact-title-reveal', 0.06, { duration: 0.85 });

      tl.fromTo(
        '.contact-stagger',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.2
      ).fromTo(
        '.contact-media-reveal',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.12
      );
    }, sectionRef);

    const mm = gsap.matchMedia();
    mm.add('(min-width: 961px)', () => {
      gsap.fromTo(
        '.contact__media',
        { y: -14 },
        {
          y: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom bottom',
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

  // Defer outro PNGs and video preloading until the visitor approaches the Contact section
  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const { startImage, endImage, video } = CONTACT_DATA.outro;
    let videoPreloadLink = null;
    let hasPreloaded = false;

    const preloadAssets = () => {
      if (hasPreloaded) return;
      hasPreloaded = true;

      [startImage, endImage].forEach((src) => {
        const img = new Image();
        img.src = src;
        if (typeof img.decode === 'function') {
          img.decode().catch(() => {});
        }
      });

      videoPreloadLink = document.createElement('link');
      videoPreloadLink.rel = 'prefetch';
      videoPreloadLink.as = 'video';
      videoPreloadLink.href = video;
      document.head.appendChild(videoPreloadLink);
    };

    if (typeof IntersectionObserver !== 'function') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          preloadAssets();
          observer.disconnect();
        }
      },
      { rootMargin: '800px 0px' }
    );

    observer.observe(sectionEl);

    return () => {
      observer.disconnect();
      if (videoPreloadLink?.parentNode) {
        videoPreloadLink.parentNode.removeChild(videoPreloadLink);
      }
    };
  }, []);

  // Lock background scrolling and pause Lenis while OutroOverlay is open
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (outroOpen) {
      root.classList.add('intro-locked');
      body.classList.add('intro-locked');
      lenisRef?.current?.stop();
    } else if (!isIntroPlaying) {
      root.classList.remove('intro-locked');
      body.classList.remove('intro-locked');
      lenisRef?.current?.start();
    }

    return () => {
      if (!isIntroPlaying) {
        root.classList.remove('intro-locked');
        body.classList.remove('intro-locked');
        lenisRef?.current?.start();
      }
    };
  }, [outroOpen, isIntroPlaying, lenisRef]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_DATA.email);
        copied = true;
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT_DATA.email;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        copied = document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      copied = false;
    }

    if (!copied) return;

    setEmailCopied(true);
    if (copyTimerRef.current !== null) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setEmailCopied(false);
    }, 2400);
  };

  const scrollToTop = () => {
    if (lenisRef?.current && !reducedMotion) {
      lenisRef.current.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleReopen = () => {
    setOutroOpen(false);
    requestAnimationFrame(() => {
      closeTriggerRef.current?.focus();
    });
  };

  const handleBackToHome = () => {
    setOutroOpen(false);
  };

  const {
    eyebrow,
    availability,
    headline,
    email,
    mailto,
    cta,
    socials,
    illustration,
    outro,
    copyright,
  } = CONTACT_DATA;

  return (
    <>
      <footer
        id="contact"
        ref={sectionRef}
        className="contact"
        aria-labelledby="contact-heading"
      >
        <div className="contact__container">
          <div className="contact__grid">
            <div className="contact__content">
              <div className="contact__top contact-eyebrow-reveal">
                <p className="contact__eyebrow">{eyebrow}</p>
                <span className="contact__availability">
                  <span className="contact__status-dot" aria-hidden="true" />
                  {availability}
                </span>
              </div>

              <div className="contact__title-mask text-mask">
                <h2
                  id="contact-heading"
                  className="contact__title contact-title-reveal"
                >
                  {headline}
                </h2>
              </div>

              <div className="contact__actions contact-stagger">
                <a
                  ref={ctaBtnRef}
                  href={cta.href}
                  className="btn btn--primary contact__cta"
                >
                  {cta.label}
                </a>
                <button
                  ref={closeTriggerRef}
                  type="button"
                  className="contact__curtain-trigger"
                  onClick={() => setOutroOpen(true)}
                >
                  {outro.triggerLabel}
                </button>
              </div>

              <div className="contact__channels">
                <div className="contact__email-row contact-stagger">
                  <a href={mailto} className="contact__email-link">
                    {email}
                  </a>
                  <button
                    type="button"
                    className="contact__copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address to clipboard"
                  >
                    {emailCopied ? 'Email copied' : 'Copy email'}
                  </button>
                </div>

                <ul className="contact__socials" aria-label="Social profiles">
                  {socials.map((item) => (
                    <li key={item.id} className="contact-stagger">
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact__social-link"
                        aria-label={`${item.label} (opens in a new tab)`}
                      >
                        <span className="contact__social-icon">
                          <SocialIcon id={item.id} />
                        </span>
                        <span>{item.label}</span>
                        <span
                          className="contact__social-arrow"
                          aria-hidden="true"
                        >
                          <ArrowUpRightIcon />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="contact__media">
              <div className="contact__media-frame contact-media-reveal">
                <img
                  src={illustration.src}
                  srcSet="/assets/contact-character-640w.webp 640w, /assets/contact-character.webp 1200w"
                  sizes="(max-width: 960px) 100vw, 45vw"
                  alt={illustration.alt}
                  width={1200}
                  height={800}
                  className="contact__image"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          <div className="contact__bottom">
            <p className="contact__copyright">{copyright}</p>

            <div className="contact__bottom-right">
              <nav
                className="contact__footer-links"
                aria-label="Footer professional links"
              >
                <a href={mailto} className="contact__footer-link">
                  Email
                </a>
                {socials.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact__footer-link"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <button
                ref={backTopBtnRef}
                type="button"
                className="contact__back-top"
                onClick={scrollToTop}
              >
                <span>{outro.topLabel}</span>
                <span aria-hidden="true">↑</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {outroOpen && (
        <Suspense fallback={null}>
          <OutroOverlay
            outroData={outro}
            reducedMotion={reducedMotion}
            onReopen={handleReopen}
            onPrepareHomeReplay={onPrepareHomeReplay}
            onBackToHome={handleBackToHome}
          />
        </Suspense>
      )}
    </>
  );
}
