import { Suspense, lazy, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import IntroOverlay from './components/IntroOverlay';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import About from './components/About';
import Process from './components/Process';
import SkillsExperience from './components/SkillsExperience';
import ResumeBanner from './components/ResumeBanner';
import ContactOutro from './components/ContactOutro';
import { useLenis } from './hooks/useLenis';
import { useDocumentSEO } from './hooks/useDocumentSEO';
import './App.css';

const CaseStudyLayout = lazy(() => import('./components/CaseStudyLayout'));

const CASE_STUDY_SLUGS = {
  '/projects/e-filing': () =>
    import('./data/eFilingCaseStudy').then((m) => m.E_FILING_CASE_STUDY),
  '/projects/infera': () =>
    import('./data/inferaCaseStudy').then((m) => m.INFERA_CASE_STUDY),
  '/projects/redbus': () =>
    import('./data/redbusCaseStudy').then((m) => m.REDBUS_CASE_STUDY),
};

const INTRO_SESSION_KEY = 'amarnath_intro_played';

function normalizePath(path) {
  if (!path || path === '/') return '/';
  return path.replace(/\/+$/, '') || '/';
}

function getInitialReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function shouldPlayIntroInitially() {
  if (typeof window === 'undefined') return false;
  if (normalizePath(window.location.pathname) !== '/') return false;
  if (getInitialReducedMotion()) return false;
  try {
    return sessionStorage.getItem(INTRO_SESSION_KEY) !== 'true';
  } catch {
    return true;
  }
}

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [reducedMotion, setReducedMotion] = useState(getInitialReducedMotion);
  const [showIntro, setShowIntro] = useState(shouldPlayIntroInitially);
  const [introKey, setIntroKey] = useState(0);
  const [heroRevealed, setHeroRevealed] = useState(() => !shouldPlayIntroInitially());
  const [activeCaseStudy, setActiveCaseStudy] = useState(null);

  useDocumentSEO(pathname);

  useEffect(() => {
    const loader = CASE_STUDY_SLUGS[pathname];
    if (!loader) {
      setActiveCaseStudy(null);
      return;
    }

    let cancelled = false;
    loader().then((projectData) => {
      if (!cancelled) {
        setActiveCaseStudy(projectData);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  const lenisRef = useLenis({
    enabled: !showIntro,
    reducedMotion,
    routeKey: pathname,
  });

  useEffect(() => {
    const handlePopState = () => {
      const nextPath = normalizePath(window.location.pathname);
      setShowIntro(false);
      setHeroRevealed(true);
      setPathname(nextPath);
      if (nextPath !== '/') {
        lenisRef.current?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
      }
      requestAnimationFrame(() => {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [lenisRef]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, [pathname, lenisRef]);

  const navigateTo = (path) => {
    const normalized = normalizePath(path);
    if (normalized === pathname) return;
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    window.history.pushState({}, '', normalized);
    setShowIntro(false);
    setHeroRevealed(true);
    setPathname(normalized);
  };

  const scrollHomeSection = (selector) => {
    if (pathname !== '/') {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      window.history.pushState({}, '', '/');
      setShowIntro(false);
      setHeroRevealed(true);
      setPathname('/');
    }

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        lenisRef.current?.resize();
        ScrollTrigger.refresh();
        const targetEl = document.querySelector(selector);
        if (!targetEl) return;
        if (lenisRef.current && !reducedMotion) {
          lenisRef.current.scrollTo(targetEl, { duration: 0.9 });
        } else {
          targetEl.scrollIntoView({ behavior: 'auto' });
        }
      });
    });
  };

  const handleBackToWork = () => scrollHomeSection('#work');
  const handleGoToContact = () => scrollHomeSection('#contact');

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => {
      setReducedMotion(event.matches);
      if (event.matches) {
        setShowIntro(false);
        setHeroRevealed(true);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (showIntro) {
      root.classList.add('intro-locked');
      body.classList.add('intro-locked');
    } else {
      root.classList.remove('intro-locked');
      body.classList.remove('intro-locked');
    }

    return () => {
      root.classList.remove('intro-locked');
      body.classList.remove('intro-locked');
    };
  }, [showIntro]);

  const handleRevealStart = () => {
    setHeroRevealed(true);
  };

  const handleIntroComplete = () => {
    setHeroRevealed(true);
    setShowIntro(false);
  };

  const handlePrepareHomeReplay = () => {
    window.scrollTo(0, 0);
    if (reducedMotion) {
      setHeroRevealed(true);
      setShowIntro(false);
      return;
    }
    setHeroRevealed(false);
    setIntroKey((prev) => prev + 1);
    setShowIntro(true);
  };

  if (CASE_STUDY_SLUGS[pathname]) {
    if (!activeCaseStudy) {
      return null;
    }

    return (
      <Suspense fallback={null}>
        <CaseStudyLayout
          key={activeCaseStudy.slug}
          project={activeCaseStudy}
          reducedMotion={reducedMotion}
          lenisRef={lenisRef}
          onBackToWork={handleBackToWork}
          onGoToContact={handleGoToContact}
          onNavigate={navigateTo}
        />
      </Suspense>
    );
  }

  return (
    <>
      <a href="#home" className="skip-link">
        Skip to main content
      </a>
      <main id="main-content">
        <Hero readyToReveal={heroRevealed} reducedMotion={reducedMotion} />
        <SelectedWork reducedMotion={reducedMotion} onNavigate={navigateTo} />
        <About reducedMotion={reducedMotion} />
        <Process reducedMotion={reducedMotion} />
        <SkillsExperience reducedMotion={reducedMotion} />
        <ResumeBanner reducedMotion={reducedMotion} />
      </main>
      <ContactOutro
        reducedMotion={reducedMotion}
        lenisRef={lenisRef}
        isIntroPlaying={showIntro}
        onPrepareHomeReplay={handlePrepareHomeReplay}
      />
      {showIntro && (
        <IntroOverlay
          key={introKey}
          onRevealStart={handleRevealStart}
          onComplete={handleIntroComplete}
        />
      )}
    </>
  );
}
