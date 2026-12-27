/**
 * Shared GSAP masked text reveal helper.
 * Restores overflow: hidden before replay and removes clipping (overflow: visible)
 * after completion so descenders (g, y, p, q, j) are never clipped.
 */
export function addMaskedReveal(
  timeline,
  target,
  position = 0,
  { duration = 0.85, ease = 'power4.out', yPercent = 105 } = {}
) {
  const resolveElements = () => {
    if (!target) return [];
    if (typeof target === 'string') {
      return Array.from(document.querySelectorAll(target));
    }
    return [target];
  };

  return timeline.fromTo(
    target,
    { yPercent, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration,
      ease,
      clearProps: 'transform',
      onStart: () => {
        resolveElements().forEach((el) => {
          const mask = el?.closest('.text-mask');
          if (mask) mask.classList.remove('text-mask--revealed');
        });
      },
      onComplete: () => {
        resolveElements().forEach((el) => {
          const mask = el?.closest('.text-mask');
          if (mask) mask.classList.add('text-mask--revealed');
        });
      },
    },
    position
  );
}
