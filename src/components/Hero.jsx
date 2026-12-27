import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMagnetic } from '../hooks/useMagnetic';
import { addMaskedReveal } from '../utils/maskedReveal';
import { PROFILE } from '../data/profile';

gsap.registerPlugin(ScrollTrigger);

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
  { label: 'Resume', href: PROFILE.resume.path, external: true },
];

const DARK_SECTION_SELECTORS = ['#process', '#resume'];

export default function Hero({ readyToReveal, reducedMotion }) {
  const heroRef = useRef(null);
  const headerRef = useRef(null);
  const primaryBtnRef = useRef(null);
  const secondaryBtnRef = useRef(null);
  const navListRef = useRef(null);
  const indicatorRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const mobileMenuTriggerRef = useRef(null);
  const mobileMenuCloseRef = useRef(null);
  const hasAnimatedRef = useRef(false);
  const wasAwaitingRevealRef = useRef(!readyToReveal);
  const [activeHref, setActiveHref] = useState('#home');
  const [navTheme, setNavTheme] = useState('light');
  const [isNavHidden, setIsNavHidden] = useState(false);
  const [isFocusWithin, setIsFocusWithin] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useMagnetic(primaryBtnRef, {
    strength: 0.2,
    disabled: reducedMotion || !readyToReveal,
  });
  useMagnetic(secondaryBtnRef, {
    strength: 0.2,
    disabled: reducedMotion || !readyToReveal,
  });

  useEffect(() => {
    if (!readyToReveal) {
      hasAnimatedRef.current = false;
      wasAwaitingRevealRef.current = true;
      return;
    }
    if (reducedMotion || hasAnimatedRef.current || !wasAwaitingRevealRef.current) {
      return;
    }
    hasAnimatedRef.current = true;

    let ctx;
    try {
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

        tl.fromTo(
          '.hero-nav-reveal',
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
          },
          0
        );

        addMaskedReveal(tl, '.hero-mask-eyebrow', 0, {
          duration: 0.4,
          ease: 'power2.out',
          yPercent: 40,
        });
        addMaskedReveal(tl, '.hero-mask-title', 0.1, {
          duration: 0.42,
          ease: 'power2.out',
          yPercent: 32,
        });

        tl.fromTo(
          '.hero-stagger',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'opacity,transform',
          },
          0.2
        );
      }, heroRef);
    } catch {
      // Keep hero content visible if animation initialization fails
    }

    return () => ctx?.revert();
  }, [readyToReveal, reducedMotion]);

  // Subtle scroll-linked parallax on hero background (desktop only)
  useEffect(() => {
    if (!readyToReveal || reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px)', () => {
      gsap.fromTo(
        '.hero__background',
        { y: 0 },
        {
          y: 28,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, [readyToReveal, reducedMotion]);

  // Synchronize active navigation link, light/dark theme, and smart auto-hide state with Lenis/native scroll
  useEffect(() => {
    if (!readyToReveal) return;

    const TOP_REVEAL_OFFSET = 24;
    const DIRECTION_THRESHOLD = 10;
    const inPageItems = NAV_ITEMS.filter((item) => !item.external);
    let lastScrollY = window.scrollY;
    let accumulatedDelta = 0;
    let rafId = null;

    const darkEls = DARK_SECTION_SELECTORS.map((s) => document.querySelector(s));
    const navSectionEls = inPageItems.map((item) => ({
      href: item.href,
      el: document.querySelector(item.href),
    }));

    const syncNavigationState = () => {
      rafId = null;
      const currentScrollY = Math.max(0, window.scrollY);
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (currentScrollY <= TOP_REVEAL_OFFSET) {
        accumulatedDelta = 0;
        setIsNavHidden(false);
      } else if (delta !== 0) {
        if ((delta > 0 && accumulatedDelta < 0) || (delta < 0 && accumulatedDelta > 0)) {
          accumulatedDelta = delta;
        } else {
          accumulatedDelta += delta;
        }

        if (accumulatedDelta > DIRECTION_THRESHOLD) {
          accumulatedDelta = 0;
          setIsNavHidden(true);
        } else if (accumulatedDelta < -DIRECTION_THRESHOLD) {
          accumulatedDelta = 0;
          setIsNavHidden(false);
        }
      }

      const headerHeight = headerRef.current?.offsetHeight || 80;
      const navProbeY = headerHeight * 0.5;

      const isOverDarkSection = darkEls.some((el) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= navProbeY && rect.bottom > navProbeY;
      });

      setNavTheme(isOverDarkSection ? 'dark' : 'light');

      const sectionProbeY = window.innerHeight * 0.42;
      let nextActive = inPageItems[0].href;

      if (
        window.innerHeight + currentScrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        nextActive = inPageItems[inPageItems.length - 1].href;
      } else {
        for (const item of navSectionEls) {
          if (!item.el) continue;
          const rect = item.el.getBoundingClientRect();
          if (rect.top <= sectionProbeY) {
            nextActive = item.href;
          }
        }
      }

      setActiveHref(nextActive);
    };

    const scheduleSync = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(syncNavigationState);
    };

    syncNavigationState();

    window.addEventListener('scroll', scheduleSync, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });
    ScrollTrigger.addEventListener('refresh', scheduleSync);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleSync);
      window.removeEventListener('resize', scheduleSync);
      ScrollTrigger.removeEventListener('refresh', scheduleSync);
    };
  }, [readyToReveal]);

  // Animate the single active underline indicator to the active link
  useEffect(() => {
    const listEl = navListRef.current;
    const indicatorEl = indicatorRef.current;
    if (!listEl || !indicatorEl) return;

    let rafId = null;

    const updateIndicator = (instant = false) => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const activeLink = listEl.querySelector(`a[href="${activeHref}"]`);
        if (!activeLink) return;

        const listRect = listEl.getBoundingClientRect();
        const linkRect = activeLink.getBoundingClientRect();
        const x = linkRect.left - listRect.left;
        const width = linkRect.width;

        if (instant || reducedMotion) {
          gsap.set(indicatorEl, { x, width, opacity: 1 });
        } else {
          gsap.to(indicatorEl, {
            x,
            width,
            opacity: 1,
            duration: 0.45,
            ease: 'power3.out',
          });
        }
      });
    };

    updateIndicator(false);

    const handleResize = () => updateIndicator(true);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
    };
  }, [activeHref, readyToReveal, reducedMotion]);

  // Mobile menu scroll lock, Escape handling, focus management, and breakpoint cleanup
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (isMobileMenuOpen) {
      root.classList.add('mobile-menu-locked');
      body.classList.add('mobile-menu-locked');
      const rafId = requestAnimationFrame(() => {
        mobileMenuCloseRef.current?.focus();
      });

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          setIsMobileMenuOpen(false);
          requestAnimationFrame(() => {
            mobileMenuTriggerRef.current?.focus();
          });
          return;
        }

        if (event.key === 'Tab' && mobileDrawerRef.current) {
          const focusables = mobileDrawerRef.current.querySelectorAll(
            'a[href], button:not([disabled])'
          );
          if (!focusables.length) return;
          const first = focusables[0];
          const last = focusables[focusables.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      const handleResize = () => {
        if (window.innerWidth > 640) {
          setIsMobileMenuOpen(false);
        }
      };

      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('resize', handleResize);

      return () => {
        cancelAnimationFrame(rafId);
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('resize', handleResize);
        root.classList.remove('mobile-menu-locked');
        body.classList.remove('mobile-menu-locked');
      };
    }

    root.classList.remove('mobile-menu-locked');
    body.classList.remove('mobile-menu-locked');
    return undefined;
  }, [isMobileMenuOpen]);

  const closeMobileMenu = ({ restoreFocus = false } = {}) => {
    document.documentElement.classList.remove('mobile-menu-locked');
    document.body.classList.remove('mobile-menu-locked');
    setIsMobileMenuOpen(false);
    if (restoreFocus) {
      requestAnimationFrame(() => {
        mobileMenuTriggerRef.current?.focus();
      });
    }
  };

  const awaitingReveal = !readyToReveal && !reducedMotion;
  const shouldHideHeader = isNavHidden && !isFocusWithin && !isMobileMenuOpen;

  return (
    <div
      ref={heroRef}
      className={`hero ${awaitingReveal ? 'hero--awaiting-reveal' : ''}`}
    >
      <div className="hero__background" aria-hidden="true">
        <img
          src="/assets/scene-end.webp"
          srcSet="/assets/scene-end-960w.webp 960w, /assets/scene-end.webp 1670w"
          sizes="100vw"
          alt=""
          width={1670}
          height={942}
          className="stage-media"
          fetchPriority="high"
          decoding="async"
          draggable="false"
        />
      </div>

      <header
        ref={headerRef}
        className={`site-header site-header--${navTheme}${
          shouldHideHeader ? ' site-header--hidden' : ''
        }`}
        onFocus={() => setIsFocusWithin(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setIsFocusWithin(false);
          }
        }}
      >
        <a href="#home" className="site-header__brand hero-nav-reveal">
          Amarnath.
        </a>

        <button
          ref={mobileMenuTriggerRef}
          type="button"
          className="site-header__menu-btn hero-nav-reveal"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label="Open navigation menu"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <span className="site-header__menu-icon" aria-hidden="true">
            <span />
            <span />
          </span>
        </button>

        <nav className="site-nav hero-nav-reveal" aria-label="Primary navigation">
          <ul ref={navListRef} className="site-nav__list">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.external && activeHref === item.href;
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className={`site-nav__link ${
                      isActive ? 'site-nav__link--active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={
                      item.external
                        ? undefined
                        : () => setActiveHref(item.href)
                    }
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <span
              ref={indicatorRef}
              className="site-nav__indicator"
              aria-hidden="true"
            />
          </ul>
        </nav>
      </header>

      <div
        ref={mobileDrawerRef}
        id="mobile-nav-drawer"
        className={`mobile-nav ${isMobileMenuOpen ? 'mobile-nav--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-nav__header">
          <a
            href="#home"
            className="mobile-nav__brand"
            tabIndex={isMobileMenuOpen ? 0 : -1}
            onClick={() => {
              setActiveHref('#home');
              closeMobileMenu({ restoreFocus: false });
            }}
          >
            Amarnath.
          </a>
          <button
            ref={mobileMenuCloseRef}
            type="button"
            className="mobile-nav__close"
            aria-label="Close navigation menu"
            tabIndex={isMobileMenuOpen ? 0 : -1}
            onClick={() => closeMobileMenu({ restoreFocus: true })}
          >
            ×
          </button>
        </div>

        <nav className="mobile-nav__nav" aria-label="Mobile primary navigation">
          <ul className="mobile-nav__list">
            {NAV_ITEMS.map((item) => {
              const isActive = !item.external && activeHref === item.href;
              return (
                <li key={item.label} className="mobile-nav__item">
                  <a
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className={`mobile-nav__link ${
                      isActive ? 'mobile-nav__link--active' : ''
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    tabIndex={isMobileMenuOpen ? 0 : -1}
                    onClick={() => {
                      if (!item.external) {
                        setActiveHref(item.href);
                      }
                      closeMobileMenu({ restoreFocus: false });
                    }}
                  >
                    <span>{item.label}</span>
                    {item.external && (
                      <span className="mobile-nav__ext" aria-hidden="true">
                        ↗
                      </span>
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div id="home" className="hero__stage">
        <section className="hero__content" aria-labelledby="hero-heading">
          <div className="hero__mask text-mask">
            <p className="hero__eyebrow hero-mask-eyebrow">Hi, I&apos;m</p>
          </div>
          <div className="hero__mask hero__mask--title text-mask">
            <h1 id="hero-heading" className="hero__title hero-mask-title">
              Amarnath.
            </h1>
          </div>
          <p className="hero__subtitle hero-stagger">
            UI/UX Designer crafting intuitive digital experiences.
          </p>
          <div className="hero__actions hero-stagger">
            <a ref={primaryBtnRef} href="#work" className="btn btn--primary">
              View My Work
            </a>
            <a ref={secondaryBtnRef} href="#contact" className="btn btn--secondary">
              Let&apos;s Talk
            </a>
          </div>
        </section>

        <div className="scroll-indicator hero-stagger" aria-hidden="true">
          <span className="scroll-indicator__label">Scroll to explore</span>
          <span className="scroll-indicator__line" />
        </div>
      </div>
    </div>
  );
}
