import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const REVEAL_LEAD_SECONDS = 0.3;

export default function IntroOverlay({ onRevealStart, onComplete }) {
  const overlayRef = useRef(null);
  const videoRef = useRef(null);
  const isTransitioningRef = useRef(false);
  const rafIdRef = useRef(null);
  const [videoReady, setVideoReady] = useState(false);

  const beginSeamlessTransition = (fadeDuration = REVEAL_LEAD_SECONDS) => {
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;

    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    try {
      sessionStorage.setItem('amarnath_intro_played', 'true');
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }

    if (onRevealStart) {
      onRevealStart();
    }

    const overlayEl = overlayRef.current;
    if (!overlayEl) {
      onComplete();
      return;
    }

    gsap.to(overlayEl, {
      opacity: 0,
      duration: fadeDuration,
      ease: 'power2.out',
      onComplete: () => {
        onComplete();
      },
    });
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Preload and decode scene-end.png so the final frame swap has zero flicker
    const endImg = new Image();
    endImg.src = '/assets/scene-end.webp';
    if (typeof endImg.decode === 'function') {
      endImg.decode().catch(() => {});
    }

    let cancelled = false;
    const stallTimerId = window.setTimeout(() => {
      if (!cancelled && !isTransitioningRef.current && video.readyState < 2) {
        beginSeamlessTransition(0.28);
      }
    }, 5000);

    const monitorPlayback = () => {
      if (cancelled || isTransitioningRef.current) return;

      if (
        Number.isFinite(video.duration) &&
        video.duration > 0 &&
        video.duration - video.currentTime <= REVEAL_LEAD_SECONDS
      ) {
        const remaining = Math.max(0.18, video.duration - video.currentTime);
        beginSeamlessTransition(remaining);
        return;
      }

      if (!video.paused && !video.ended) {
        rafIdRef.current = requestAnimationFrame(monitorPlayback);
      }
    };

    const attemptPlay = async () => {
      window.clearTimeout(stallTimerId);
      try {
        await video.play();
        if (!cancelled) {
          setVideoReady(true);
          rafIdRef.current = requestAnimationFrame(monitorPlayback);
        }
      } catch {
        // Autoplay blocked or failed: reveal hero immediately without locking the user
        if (!cancelled) {
          beginSeamlessTransition(0.25);
        }
      }
    };

    if (video.readyState >= 2) {
      attemptPlay();
    } else {
      const handleCanPlay = () => {
        attemptPlay();
      };
      video.addEventListener('canplay', handleCanPlay, { once: true });
      return () => {
        cancelled = true;
        window.clearTimeout(stallTimerId);
        if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
        video.removeEventListener('canplay', handleCanPlay);
      };
    }

    return () => {
      cancelled = true;
      window.clearTimeout(stallTimerId);
      if (rafIdRef.current !== null) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  const handleSkip = () => {
    const video = videoRef.current;
    if (video && !video.paused) {
      video.pause();
    }
    beginSeamlessTransition(0.16);
  };

  return (
    <div
      ref={overlayRef}
      className="intro-overlay"
      role="region"
      aria-label="Portfolio introduction animation"
    >
      <img
        src="/assets/scene-start.webp"
        srcSet="/assets/scene-start-960w.webp 960w, /assets/scene-start.webp 1672w"
        sizes="100vw"
        alt=""
        width={1672}
        height={941}
        className={`stage-media intro-overlay__layer intro-overlay__poster ${
          videoReady ? 'intro-overlay__poster--hidden' : ''
        }`}
        fetchPriority="high"
        draggable="false"
      />

      <video
        ref={videoRef}
        src="/assets/intro-opt.mp4"
        className={`stage-media intro-overlay__layer intro-overlay__video ${
          videoReady ? 'intro-overlay__video--ready' : ''
        }`}
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onPlaying={() => setVideoReady(true)}
        onEnded={() => beginSeamlessTransition(0.18)}
        onError={() => beginSeamlessTransition(0.2)}
      />

      <button
        type="button"
        className="intro-skip"
        onClick={handleSkip}
        aria-label="Skip introduction animation"
      >
        Skip Intro
      </button>
    </div>
  );
}
