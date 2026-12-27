import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { addMaskedReveal } from '../utils/maskedReveal';
import { useMagnetic } from '../hooks/useMagnetic';
import './OutroOverlay.css';

// Measured from actual frames of public/assets/outro.mp4 (4.0s, 1920x1080)
const CURTAIN_KEYFRAMES = [
  [0.0, 34],
  [1.25, 34],
  [1.5, 43],
  [1.75, 56],
  [2.0, 69],
  [2.25, 82],
  [2.5, 90],
  [2.75, 96],
  [2.95, 100],
];

const CURTAIN_HOLD_SECONDS = 0.5;
const OUTRO_PLAYBACK_RATE = 1.25;

function getCurtainEdgePercent(currentTime) {
  if (currentTime <= CURTAIN_KEYFRAMES[0][0]) {
    return CURTAIN_KEYFRAMES[0][1];
  }
  const last = CURTAIN_KEYFRAMES[CURTAIN_KEYFRAMES.length - 1];
  if (currentTime >= last[0]) {
    return last[1];
  }

  for (let i = 0; i < CURTAIN_KEYFRAMES.length - 1; i += 1) {
    const [t0, x0] = CURTAIN_KEYFRAMES[i];
    const [t1, x1] = CURTAIN_KEYFRAMES[i + 1];
    if (currentTime >= t0 && currentTime <= t1) {
      const progress = (currentTime - t0) / (t1 - t0);
      return x0 + (x1 - x0) * progress;
    }
  }

  return 100;
}

export default function OutroOverlay({
  outroData,
  reducedMotion,
  onReopen,
  onPrepareHomeReplay,
  onBackToHome,
}) {
  const overlayRef = useRef(null);
  const videoRef = useRef(null);
  const endImgRef = useRef(null);
  const whiteTextRef = useRef(null);
  const closedActionsRef = useRef(null);
  const homeBtnRef = useRef(null);
  const reopenBtnRef = useRef(null);

  const isClosingRef = useRef(false);
  const hasEndedRef = useRef(false);
  const rafIdRef = useRef(null);

  const [videoReady, setVideoReady] = useState(false);
  const [curtainClosed, setCurtainClosed] = useState(reducedMotion);
  const [isReopening, setIsReopening] = useState(false);

  useMagnetic(homeBtnRef, {
    strength: 0.18,
    disabled: reducedMotion || !curtainClosed,
  });
  useMagnetic(reopenBtnRef, {
    strength: 0.18,
    disabled: reducedMotion || !curtainClosed,
  });

  // Escape-to-reopen and focus management when closed curtain buttons appear
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleReopenClick();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  });

  useEffect(() => {
    if (curtainClosed) {
      const rafId = requestAnimationFrame(() => {
        homeBtnRef.current?.focus();
      });
      return () => cancelAnimationFrame(rafId);
    }
    return undefined;
  }, [curtainClosed]);

  const finishToClosedCurtain = () => {
    if (hasEndedRef.current) return;
    hasEndedRef.current = true;

    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }

    if (whiteTextRef.current) {
      gsap.set(whiteTextRef.current, {
        clipPath: 'inset(0px 0px 0px 100%)',
      });
    }

    setCurtainClosed(true);
  };

  // Step 1–5: Open immediately -> 0.3s text reveal -> 0.5s hold -> play outro.mp4 at 1.25x + synced mask
  useEffect(() => {
    const overlayEl = overlayRef.current;
    const videoEl = videoRef.current;
    const whiteTextEl = whiteTextRef.current;

    if (reducedMotion) {
      finishToClosedCurtain();
      return;
    }

    let cancelled = false;

    const syncMaskToVideo = () => {
      if (cancelled || hasEndedRef.current || !videoEl || !whiteTextEl) return;

      const edgePercent = getCurtainEdgePercent(videoEl.currentTime);
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const isPortraitOrMobile = vw <= 767 || vw <= vh;

      if (isPortraitOrMobile) {
        gsap.set(whiteTextEl, {
          clipPath: `inset(0% 0% 0% ${edgePercent}%)`,
        });
      } else {
        const renderedVideoWidth = Math.max(vw, vh * (16 / 9));
        const clipPx = (edgePercent / 100) * renderedVideoWidth;
        gsap.set(whiteTextEl, {
          clipPath: `inset(0px 0px 0px ${clipPx}px)`,
        });
      }

      if (!videoEl.paused && !videoEl.ended) {
        rafIdRef.current = requestAnimationFrame(syncMaskToVideo);
      }
    };

    const startVideoPlayback = async () => {
      if (cancelled || hasEndedRef.current || !videoEl) return;
      videoEl.currentTime = 0;
      videoEl.playbackRate = OUTRO_PLAYBACK_RATE;

      try {
        await videoEl.play();
        if (!cancelled && !hasEndedRef.current) {
          videoEl.playbackRate = OUTRO_PLAYBACK_RATE;
          setVideoReady(true);
          rafIdRef.current = requestAnimationFrame(syncMaskToVideo);
        }
      } catch {
        if (!cancelled) {
          finishToClosedCurtain();
        }
      }
    };

    const ctx = gsap.context(() => {
      if (overlayEl) {
        gsap.set(overlayEl, { opacity: 1 });
      }

      const revealTl = gsap.timeline();

      revealTl.fromTo(
        '.outro-white-eyebrow',
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.22,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0
      );

      addMaskedReveal(revealTl, '.outro-white-heading', 0.02, {
        duration: 0.28,
      });

      revealTl
        .fromTo(
          '.outro-white-subtitle',
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.24,
            ease: 'power3.out',
            clearProps: 'transform',
          },
          0.06
        )
        .call(startVideoPlayback, null, `+=${CURTAIN_HOLD_SECONDS}`);
    }, overlayRef);

    return () => {
      cancelled = true;
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      ctx.revert();
    };
  }, [reducedMotion]);

  // Step 7: Reveal Back to Home and Reopen Curtain buttons within 0.2s on closed curtain
  useEffect(() => {
    if (!curtainClosed) return;

    if (reducedMotion) {
      homeBtnRef.current?.focus();
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.outro-closed-reveal',
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.18,
          stagger: 0.03,
          ease: 'power3.out',
          clearProps: 'transform',
          onComplete: () => {
            homeBtnRef.current?.focus();
          },
        }
      );
    }, closedActionsRef);

    return () => ctx.revert();
  }, [curtainClosed, reducedMotion]);

  // Escape key dismisses overlay
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleReopenClick();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [curtainClosed, reducedMotion, onReopen]);

  const stopPendingVideo = () => {
    if (rafIdRef.current !== null) {
      cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    const videoEl = videoRef.current;
    if (videoEl && !videoEl.paused) {
      videoEl.pause();
    }
  };

  const handleSkip = () => {
    stopPendingVideo();
    finishToClosedCurtain();
  };

  const handleReopenClick = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    stopPendingVideo();

    const overlayEl = overlayRef.current;
    const endImgEl = endImgRef.current;
    const closedEl = closedActionsRef.current;

    if (reducedMotion || !overlayEl) {
      onReopen();
      return;
    }

    if (curtainClosed && endImgEl) {
      setIsReopening(true);
      const tl = gsap.timeline({
        onComplete: () => {
          onReopen();
        },
      });

      if (closedEl) {
        tl.to(closedEl, { opacity: 0, duration: 0.15, ease: 'power2.in' }, 0);
      }

      tl.fromTo(
        endImgEl,
        { clipPath: 'inset(0% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 100% 0% 0%)',
          duration: 0.65,
          ease: 'power4.inOut',
        },
        0.04
      );
      return;
    }

    gsap.to(overlayEl, {
      opacity: 0,
      duration: 0.22,
      ease: 'power2.out',
      onComplete: () => {
        onReopen();
      },
    });
  };

  const handleBackToHomeClick = () => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    stopPendingVideo();

    if (onPrepareHomeReplay) {
      onPrepareHomeReplay();
    }

    const overlayEl = overlayRef.current;
    if (reducedMotion || !overlayEl) {
      onBackToHome();
      return;
    }

    requestAnimationFrame(() => {
      gsap.to(overlayEl, {
        opacity: 0,
        duration: 0.22,
        ease: 'power2.out',
        onComplete: () => {
          onBackToHome();
        },
      });
    });
  };

  return (
    <div
      ref={overlayRef}
      className={`outro-overlay ${
        curtainClosed ? 'outro-overlay--closed' : ''
      } ${isReopening ? 'outro-overlay--reopening' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="outro-heading"
    >
      {/* Layer 1: Start frame */}
      <img
        src={outroData.startImage}
        alt=""
        className={`outro-stage-media outro-overlay__layer outro-overlay__start ${
          videoReady || curtainClosed ? 'outro-overlay__layer--hidden' : ''
        }`}
        draggable="false"
      />

      {/* Layer 2: Closing curtain video */}
      {!reducedMotion && (
        <video
          ref={videoRef}
          src={outroData.video}
          className={`outro-stage-media outro-overlay__layer outro-overlay__video ${
            videoReady && !curtainClosed ? 'outro-overlay__layer--visible' : ''
          }`}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          onPlaying={() => setVideoReady(true)}
          onEnded={finishToClosedCurtain}
          onError={finishToClosedCurtain}
        />
      )}

      {/* Layer 3: Stationary farewell text in the open white area, masked by curtain movement */}
      {!curtainClosed && (
        <div ref={whiteTextRef} className="outro-farewell-white">
          <div className="outro-farewell-white__stage">
            <div className="outro-farewell-white__content">
              <p className="outro-farewell-white__eyebrow outro-white-eyebrow">
                {outroData.eyebrow}
              </p>

              <div className="outro-farewell-white__mask text-mask">
                <h2
                  id="outro-heading"
                  className="outro-farewell-white__heading outro-white-heading"
                >
                  {outroData.heading}
                </h2>
              </div>

              <p className="outro-farewell-white__subtitle outro-white-subtitle">
                {outroData.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Layer 4: Closed curtain end frame */}
      <img
        ref={endImgRef}
        src={outroData.endImage}
        alt=""
        className={`outro-stage-media outro-overlay__layer outro-overlay__end ${
          curtainClosed ? 'outro-overlay__layer--visible' : ''
        }`}
        draggable="false"
      />

      {/* Skip Animation while open/closing */}
      {!curtainClosed && (
        <button
          type="button"
          className="outro-skip"
          onClick={handleSkip}
          aria-label="Skip closing animation"
        >
          {outroData.skipLabel}
        </button>
      )}

      {/* Layer 5: Final buttons on closed curtain */}
      {curtainClosed && (
        <div ref={closedActionsRef} className="outro-closed">
          <h2 id="outro-heading" className="outro-sr-only">
            {outroData.heading}
          </h2>
          <div className="outro-closed__actions">
            <button
              ref={homeBtnRef}
              type="button"
              className="outro-btn outro-btn--primary outro-closed-reveal"
              onClick={handleBackToHomeClick}
            >
              {outroData.homeLabel}
            </button>
            <button
              ref={reopenBtnRef}
              type="button"
              className="outro-btn outro-btn--secondary outro-closed-reveal"
              onClick={handleReopenClick}
            >
              {outroData.reopenLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
