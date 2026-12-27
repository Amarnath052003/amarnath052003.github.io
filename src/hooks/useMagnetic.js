import { useEffect } from 'react';
import gsap from 'gsap';

export function useMagnetic(ref, { strength = 0.22, disabled = false } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el || disabled) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(pointer: coarse)').matches
    ) {
      return;
    }

    const xTo = gsap.quickTo(el, 'x', {
      duration: 0.45,
      ease: 'power3.out',
    });
    const yTo = gsap.quickTo(el, 'y', {
      duration: 0.45,
      ease: 'power3.out',
    });

    let cachedRect = null;

    const handlePointerEnter = () => {
      cachedRect = el.getBoundingClientRect();
    };

    const handlePointerMove = (event) => {
      if (!cachedRect) {
        cachedRect = el.getBoundingClientRect();
      }
      const relX = event.clientX - (cachedRect.left + cachedRect.width / 2);
      const relY = event.clientY - (cachedRect.top + cachedRect.height / 2);
      xTo(relX * strength);
      yTo(relY * strength);
    };

    const handlePointerLeave = () => {
      cachedRect = null;
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointerenter', handlePointerEnter);
    el.addEventListener('pointermove', handlePointerMove);
    el.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      el.removeEventListener('pointerenter', handlePointerEnter);
      el.removeEventListener('pointermove', handlePointerMove);
      el.removeEventListener('pointerleave', handlePointerLeave);
      gsap.set(el, { clearProps: 'x,y' });
    };
  }, [ref, strength, disabled]);
}
