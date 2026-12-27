import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useLenis({ enabled, reducedMotion, routeKey }) {
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!enabled || reducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      wheelMultiplier: 0.9,
      smoothWheel: true,
      syncTouch: false,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    lenisRef.current = lenis;
    lenis.scrollTo(0, { immediate: true, force: true });

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    lenis.on('scroll', handleScroll);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once the homepage layout is visible and settled
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    // Smooth anchor navigation via Lenis
    const handleAnchorClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetEl = document.querySelector(href);
      if (!targetEl) return;

      event.preventDefault();
      lenis.scrollTo(targetEl, {
        offset: 0,
        duration: 1.2,
      });
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(onTick);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [enabled, reducedMotion, routeKey]);

  return lenisRef;
}
