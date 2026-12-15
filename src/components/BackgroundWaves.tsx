import React from 'react';

export const BackgroundWaves: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden bg-black"
      aria-hidden="true"
    >
      {/* Top-left layered organic sweeps inspired by reference border */}
      <svg
        className="absolute -top-12 -left-12 h-[48vh] w-[52vw] min-w-[360px]"
        viewBox="0 0 600 460"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveTopLeftA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff6800" stopOpacity="0.48" />
            <stop offset="55%" stopColor="#5c2400" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="waveTopLeftB" x1="0" y1="0" x2="0.9" y2="0.9">
            <stop offset="0%" stopColor="#ff6800" stopOpacity="0.82" />
            <stop offset="70%" stopColor="#b34700" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 0H540C470 110 385 160 280 185C165 212 95 295 45 420H0V0Z"
          fill="url(#waveTopLeftA)"
        />
        <path
          d="M0 0H360C325 90 255 135 165 152C85 167 42 225 0 295V0Z"
          fill="url(#waveTopLeftB)"
        />
        <circle cx="95" cy="70" r="115" stroke="#ff6800" strokeOpacity="0.18" strokeWidth="1.5" />
      </svg>

      {/* Top-right smooth contour */}
      <svg
        className="absolute -top-8 -right-8 h-[42vh] w-[46vw] min-w-[320px]"
        viewBox="0 0 540 420"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveTopRight" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff6800" stopOpacity="0.52" />
            <stop offset="55%" stopColor="#331500" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M540 0H80C155 68 245 85 335 128C430 173 482 260 540 375V0Z"
          fill="url(#waveTopRight)"
        />
        <path
          d="M540 115C465 130 415 190 422 268C428 332 478 370 540 390V115Z"
          fill="#ff6800"
          fillOpacity="0.16"
        />
      </svg>

      {/* Bottom-left deep ember sweep */}
      <svg
        className="absolute -bottom-12 -left-10 h-[44vh] w-[50vw] min-w-[340px]"
        viewBox="0 0 580 440"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveBottomLeft" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#ff6800" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#260f00" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 440V145C88 185 152 248 245 292C345 338 455 360 545 440H0Z"
          fill="url(#waveBottomLeft)"
        />
        <path
          d="M0 440V275C58 295 102 335 142 385C168 418 205 432 250 440H0Z"
          fill="#ff6800"
          fillOpacity="0.24"
        />
      </svg>

      {/* Bottom-right vibrant wave contour */}
      <svg
        className="absolute -right-10 -bottom-12 h-[46vh] w-[54vw] min-w-[360px]"
        viewBox="0 0 620 460"
        fill="none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="waveBottomRight" x1="1" y1="1" x2="0.1" y2="0.1">
            <stop offset="0%" stopColor="#ff6800" stopOpacity="0.65" />
            <stop offset="48%" stopColor="#471d00" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M620 460H120C215 385 315 368 415 315C505 267 568 188 620 85V460Z"
          fill="url(#waveBottomRight)"
        />
        <circle cx="490" cy="395" r="140" stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1" />
      </svg>
    </div>
  );
};
