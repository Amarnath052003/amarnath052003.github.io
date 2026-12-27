import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ProjectIllustration.css';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectIllustration({
  src,
  alt = '',
  size = 'md',
  align = 'center',
  theme = 'light',
  reducedMotion = false,
  eager = false,
  className = '',
}) {
  const wrapRef = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || reducedMotion || !src || failed) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        }
      );
    }, wrapRef);

    return () => ctx.revert();
  }, [src, reducedMotion, failed]);

  if (!src || failed) return null;

  const experienceSrcSet =
    src === '/assets/illustrations/experience-character.webp'
      ? '/assets/illustrations/experience-character-640w.webp 640w, /assets/illustrations/experience-character.webp 1200w'
      : undefined;

  return (
    <div
      ref={wrapRef}
      className={`project-illustration project-illustration--${size} project-illustration--${align} project-illustration--${theme} ${className}`}
    >
      <img
        src={src}
        srcSet={experienceSrcSet}
        sizes={experienceSrcSet ? '(max-width: 960px) 100vw, 45vw' : undefined}
        alt={alt}
        width={1200}
        height={800}
        className="project-illustration__img"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable="false"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
