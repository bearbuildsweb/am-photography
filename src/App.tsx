/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowUpRight, Heart } from 'lucide-react';
import { BackgroundWaves } from './components/BackgroundWaves';
import { MaintenanceScene } from './components/MaintenanceScene';

export default function App() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden bg-black p-4 text-white sm:p-8 lg:p-12">
      <BackgroundWaves />

      {/* Main Centered Stage Card inspired by the reference composition */}
      <main className="relative z-10 flex w-full max-w-[1080px] flex-col items-center justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] px-6 py-10 sm:px-12 sm:py-14 lg:min-h-[680px] lg:px-20 lg:py-16">
        {/* Subtle internal corner fluid accents matching the reference stage frame */}
        <svg
          className="pointer-events-none absolute top-0 left-0 h-44 w-56 opacity-80"
          viewBox="0 0 240 190"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M0 0H210C178 48 135 66 86 78C38 90 18 132 0 175V0Z"
            fill="#ff6800"
            fillOpacity="0.06"
          />
        </svg>
        <svg
          className="pointer-events-none absolute right-0 bottom-0 h-44 w-64 opacity-80"
          viewBox="0 0 260 190"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M260 190H25C72 155 128 148 175 112C218 79 238 42 260 0V190Z"
            fill="#ffffff"
            fillOpacity="0.03"
          />
        </svg>

        {/* Centerpiece Scene + Editorial Press-Release Section */}
        <div className="relative z-10 flex w-full flex-1 flex-col items-center">
          <MaintenanceScene />

          <article className="mt-10 w-full max-w-[660px] text-left sm:mt-12">
            {/* Small Uppercase Orange Announcement Kicker */}
            <p className="text-[11px] font-semibold tracking-[0.24em] text-[#ff6800] uppercase">
              Official Announcement
            </p>

            {/* Editorial Headline: Sans first line (original casing) + Lowercase Tan Pearl second line */}
            <h1 className="mt-4 text-balance text-white">
              <span className="block font-sans text-[clamp(1.65rem,3vw,2.4rem)] leading-[1.18] font-medium tracking-tight text-white/90">
                Beyond the Frame.
              </span>
              <span className="headline-pearl mt-1.5 block text-[clamp(2.35rem,4.7vw,3.65rem)] leading-[1.08] font-bold tracking-[0.01em] text-white lowercase">
                into a new chapter.
              </span>
            </h1>

            {/* Fine Editorial Hairline Divider with Subtle #ff6800 Accent */}
            <div className="my-7 flex items-center" aria-hidden="true">
              <span className="h-px w-12 bg-[#ff6800]" />
              <span className="h-px flex-1 bg-white/12" />
            </div>

            {/* Clean, Well-Spaced Editorial Reading Column */}
            <div className="max-w-[60ch] space-y-5">
              <p className="text-lg leading-[1.6] font-normal tracking-[-0.005em] text-white sm:text-[19px]">
                Every great chapter deserves an even greater next one.
              </p>

              <p className="text-[15px] leading-[1.85] text-white/75 sm:text-base">
                AM Photography is officially closing as Ang-Mari steps into a
                new role with{' '}<br/>
                <span className="marker-underline font-medium text-white">
                  BLXCK NATIVES STUDIOS
                </span>
                . She&apos;s retiring the camera, not the vision.
              </p>

              <p className="pt-1 text-[15px] leading-[1.75] font-medium text-white/95 sm:text-base">
                The work continues. The vision expands. And this is only the
                beginning.
              </p>
            </div>

            {/* Light-Background Editorial CTA Treatment */}
            <div className="mt-10 flex flex-col items-start">
              <a
                href="https://www.instagram.com/blxcknativesmedia/"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] shrink-0 items-center gap-3 rounded-sm bg-white px-6 py-3 text-xs font-extrabold tracking-[0.16em] whitespace-nowrap text-black transition-colors duration-200 hover:bg-neutral-200 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff6800]"
              >
                <span>DISCOVER BLXCK NATIVES STUDIOS</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-black transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#ff6800]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </article>
        </div>

        {/* Elegant Editorial Footer Colophon */}
        <footer className="relative z-10 mt-14 w-full max-w-[660px] border-t border-white/12 pt-6 text-left text-xs tracking-wide text-white/50">
          <p className="inline-flex flex-wrap items-center gap-2 leading-relaxed">
            <span>
              to every client who became family,{' '}
              <span className="marker-underline text-white/85">
                thank you for being part of the journey.
              </span>
            </span>
            <Heart
              className="h-3.5 w-3.5 shrink-0 text-[#ff6800]"
              fill="none"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </p>
        </footer>
      </main>
    </div>
  );
}
