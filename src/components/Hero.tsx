import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { STUDIO } from '../data/portfolioData';

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(Math.min(window.scrollY, window.innerHeight * 1.1));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const parallaxOffset = scrollY * 0.2;
  const contentOpacity = Math.max(0, 1 - scrollY / 620);

  return (
    <section
      id="top"
      aria-label={`${STUDIO.name} showcase cover`}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0A0A09] text-[#F8F5EF]"
    >
      {/* Full-bleed photograph with gentle compositor-only parallax */}
      <div
        style={{ transform: `translate3d(0, ${parallaxOffset}px, 0) scale(1.05)` }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={STUDIO.heroImage}
          alt={STUDIO.heroImageAlt}
          loading="eager"
          decoding="sync"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[center_36%]"
        />
      </div>

      {/* Layered architectural scrim for deep magazine-cover legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0A0A09]/85 via-[#0A0A09]/25 to-[#0A0A09]/45"
      />

      {/* Magazine-cover bottom-anchored lockup */}
      <div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 pt-32 will-change-[opacity] md:px-12 md:pb-14"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#F8F5EF]/20 pb-4 text-[11px] uppercase tracking-[0.22em] text-[#F8F5EF]/80">
          <span>{STUDIO.issueLabel}</span>
          <span className="hidden sm:inline">{STUDIO.locationLine}</span>
        </div>

        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Oversized sweeping masthead */}
          <div className="lg:col-span-8">
            <h1 className="font-editorial text-[clamp(3.4rem,9.8vw,7.6rem)] font-light leading-[0.88] tracking-[-0.01em] text-[#F8F5EF]">
              {STUDIO.name}
            </h1>
            <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-[#F8F5EF]/68 lg:hidden">
              {STUDIO.locationLine}
            </p>
          </div>

          {/* Right-hand quiet tagline & primary action */}
          <div className="flex flex-col items-start lg:col-span-4 lg:items-end lg:pb-2 lg:text-right">
            <p className="font-editorial max-w-sm text-xl font-light italic leading-snug text-[#F8F5EF]/92 md:text-2xl">
              {STUDIO.tagline}
            </p>

            <div className="mt-7 flex items-center gap-6">
              <a
                href="#stories"
                className="eyebrow-label inline-flex min-h-[42px] items-center gap-2.5 border border-[#F8F5EF]/75 bg-[#0A0A09]/25 px-5 py-2.5 text-[#F8F5EF] backdrop-blur-xs transition-colors duration-200 hover:bg-[#F8F5EF] hover:text-[#0A0A09] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F5EF]"
              >
                <span className="whitespace-nowrap">Explore Archive</span>
                <ArrowDown className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
              </a>
              <a
                href="#brides"
                className="eyebrow-label whitespace-nowrap border-b border-[#F8F5EF]/45 pb-1 text-[#F8F5EF]/90 transition-opacity duration-200 hover:opacity-70"
              >
                Bridal Editions
              </a>
            </div>
          </div>
        </div>

        {/* Bottom quiet credit + scroll hairline */}
        <div className="mt-10 flex items-center justify-between text-[11px] tracking-[0.14em] text-[#F8F5EF]/60">
          <span className="truncate">{STUDIO.heroCredit}</span>
          <div className="hidden items-center gap-3 sm:flex">
            <span className="uppercase tracking-[0.22em]">Scroll</span>
            <div className="h-6 w-px overflow-hidden bg-[#F8F5EF]/25">
              <div className="animate-scroll-line h-full w-full bg-[#F8F5EF]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
