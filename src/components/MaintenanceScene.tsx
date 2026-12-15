import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Film } from 'lucide-react';

type SequencePhase = 'poster' | 'video';

const POSTER_DURATION_MS = 4000;
const PORTAL_OUTLINE_PATH =
  'M98,255 C62,218 68,148 118,118 C165,90 212,92 268,54 C324,16 408,14 448,74 C488,134 484,234 422,292 C360,350 264,344 196,336 C138,329 124,282 98,255 Z';

export const MaintenanceScene: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const posterRef = useRef<HTMLImageElement | null>(null);
  const timerRef = useRef<number | null>(null);

  const [phase, setPhase] = useState<SequencePhase>('poster');
  const [posterTimerElapsed, setPosterTimerElapsed] = useState(false);
  const [posterLoaded, setPosterLoaded] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const isMediaReady =
    (posterLoaded || posterFailed) && (videoReady || videoFailed);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const schedulePosterHold = useCallback(() => {
    clearTimer();
    setPosterTimerElapsed(false);
    timerRef.current = window.setTimeout(() => {
      setPosterTimerElapsed(true);
    }, POSTER_DURATION_MS);
  }, [clearTimer]);

  // Start the initial 4-second poster hold while the assets load
  useEffect(() => {
    schedulePosterHold();
    return clearTimer;
  }, [schedulePosterHold, clearTimer]);

  // Check if poster or video is already cached/buffered on mount
  useEffect(() => {
    const imgEl = posterRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setPosterLoaded(true);
    }
    const videoEl = videoRef.current;
    if (videoEl && videoEl.readyState >= 2) {
      setVideoReady(true);
    }
  }, []);

  // Start playback once 4 seconds have elapsed and assets are ready
  useEffect(() => {
    if (
      phase !== 'poster' ||
      !posterTimerElapsed ||
      !isMediaReady ||
      videoFailed
    ) {
      return;
    }

    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.currentTime = 0;
    const playPromise = videoEl.play();
    setPhase('video');

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Fallback to poster if browser blocks playback
        setPhase('poster');
      });
    }
  }, [phase, posterTimerElapsed, isMediaReady, videoFailed]);

  const handleVideoEnded = () => {
    setPhase('poster');
    schedulePosterHold();
  };

  const showPosterOverlay = phase === 'poster' || videoFailed;

  return (
    <figure className="relative mx-auto w-full max-w-[540px] select-none">
      <div className="relative aspect-[560/400] w-full">
        {/* SVG defining the normalized organic portal clipPath + restrained #ff6800 frame glow */}
        <svg
          viewBox="0 0 560 400"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <clipPath id="portalVideoClip" clipPathUnits="objectBoundingBox">
              <path d="M0.175,0.6375 C0.1107,0.545 0.1214,0.37 0.2107,0.295 C0.2946,0.225 0.3786,0.23 0.4786,0.135 C0.5786,0.04 0.7286,0.035 0.8,0.185 C0.8714,0.335 0.8643,0.585 0.7536,0.73 C0.6429,0.875 0.4714,0.86 0.35,0.84 C0.2464,0.8225 0.2214,0.705 0.175,0.6375 Z" />
            </clipPath>
          </defs>

          {/* Offset shadow/echo blob behind main portal */}
          <path
            d="M116,274 C72,235 80,152 136,120 C188,90 232,96 290,54 C348,12 436,18 474,84 C512,150 500,256 434,316 C368,376 266,368 198,356 C140,346 142,298 116,274 Z"
            fill="#141414"
            stroke="#ffffff"
            strokeOpacity="0.08"
            strokeWidth="1"
          />

          {/* Secondary subtle orange contour halo */}
          <path
            d="M88,248 C54,210 62,140 112,110 C160,82 206,84 264,46 C322,8 408,8 448,70 C488,132 482,232 418,292 C354,352 258,346 190,336 C134,328 112,276 88,248 Z"
            fill="none"
            stroke="#ff6800"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
        </svg>

        {/* Clipped organic portal window housing the sequenced poster image, MP4, and pre-loader */}
        <div className="portal-blob-clip relative h-full w-full overflow-hidden bg-[#060606]">
          {!videoFailed && (
            <video
              ref={videoRef}
              src="/maintenance.mp4"
              poster="/maintenance_poster.png"
              preload="auto"
              muted
              playsInline
              onCanPlay={() => setVideoReady(true)}
              onLoadedData={() => setVideoReady(true)}
              onEnded={handleVideoEnded}
              onError={() => setVideoFailed(true)}
              aria-label="Animated maintenance workshop scene"
              className={`absolute top-[3%] left-[10%] h-[85%] w-[78%] object-cover transition-opacity duration-500 ${
                isMediaReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          {!posterFailed ? (
            <img
              ref={posterRef}
              src="/maintenance_poster.png"
              alt="Maintenance workshop scene"
              referrerPolicy="no-referrer"
              onLoad={() => setPosterLoaded(true)}
              onError={() => setPosterFailed(true)}
              className={`pointer-events-none absolute top-[3%] left-[10%] h-[85%] w-[78%] object-cover transition-opacity duration-500 ${
                isMediaReady && showPosterOverlay ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ) : (
            videoFailed && (
              <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-6 text-center text-white/60">
                <Film className="h-8 w-8 text-[#ff6800]" aria-hidden="true" />
                <span className="text-xs font-medium">Maintenance animation</span>
              </div>
            )
          )}

          {/* Minimalist retro-futuristic mechanical aperture pre-loader */}
          <div
            role="status"
            aria-label="Loading visual scene"
            aria-hidden={isMediaReady}
            className={`pointer-events-none absolute inset-0 flex items-center justify-center bg-[#060606] transition-opacity duration-500 ${
              isMediaReady ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <svg
              viewBox="0 0 96 96"
              className="h-20 w-20 -translate-y-[4%]"
              fill="none"
              aria-hidden="true"
            >
              {/* Outer calibrated bezel */}
              <circle
                cx="48"
                cy="48"
                r="38"
                stroke="#ff6800"
                strokeOpacity="0.2"
                strokeWidth="1"
              />

              {/* Slowly rotating segmented mechanical dial */}
              <g className="anim-dial-slow">
                <circle
                  cx="48"
                  cy="48"
                  r="31"
                  stroke="#ff6800"
                  strokeOpacity="0.65"
                  strokeWidth="1.25"
                  strokeDasharray="18 10 4 10"
                  strokeLinecap="round"
                />
                <circle cx="48" cy="17" r="2" fill="#ff6800" />
              </g>

              {/* Counter-rotating inner orbital ring */}
              <g className="anim-dial-reverse">
                <circle
                  cx="48"
                  cy="48"
                  r="21"
                  stroke="#ffffff"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                  strokeDasharray="8 12"
                />
                <circle cx="69" cy="48" r="1.5" fill="#ff6800" fillOpacity="0.85" />
                <circle cx="27" cy="48" r="1.5" fill="#ff6800" fillOpacity="0.45" />
              </g>

              {/* Refined pulsing central aperture */}
              <g className="anim-aperture-pulse">
                <circle
                  cx="48"
                  cy="48"
                  r="10"
                  stroke="#ff6800"
                  strokeWidth="1.4"
                />
                <circle cx="48" cy="48" r="2.75" fill="#ff6800" />
              </g>
            </svg>
          </div>
        </div>

        {/* Thin, softly animated #ff6800 travelling light border along the frame edge */}
        <svg
          viewBox="0 0 560 400"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <filter
              id="subtlePortalGlow"
              x="-15%"
              y="-15%"
              width="130%"
              height="130%"
            >
              <feGaussianBlur stdDeviation="2.8" result="blur" />
            </filter>
          </defs>
          {/* Base fine hairline */}
          <path
            d={PORTAL_OUTLINE_PATH}
            fill="none"
            stroke="#ff6800"
            strokeOpacity="0.22"
            strokeWidth="1.15"
          />

          {/* Soft diffused travelling light trail */}
          <path
            d={PORTAL_OUTLINE_PATH}
            pathLength={100}
            fill="none"
            stroke="#ff6800"
            strokeOpacity="0.28"
            strokeWidth="3.5"
            strokeDasharray="15 85"
            strokeLinecap="round"
            filter="url(#subtlePortalGlow)"
            className="anim-border-travel"
          />

          {/* Crisp thin travelling light filament */}
          <path
            d={PORTAL_OUTLINE_PATH}
            pathLength={100}
            fill="none"
            stroke="#ff6800"
            strokeOpacity="0.82"
            strokeWidth="1.5"
            strokeDasharray="15 85"
            strokeLinecap="round"
            className="anim-border-travel"
          />
        </svg>
      </div>
    </figure>
  );
};
