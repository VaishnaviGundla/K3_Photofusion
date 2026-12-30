import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPlate } from '../data/portfolioData';

interface LightboxProps {
  plates: GalleryPlate[];
  activeIndex: number;
  storyTitle: string;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  plates,
  activeIndex,
  storyTitle,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const touchStartX = useRef<number | null>(null);
  const current = plates[activeIndex];
  const total = plates.length;

  const goPrev = () => {
    onChangeIndex((activeIndex - 1 + total) % total);
  };

  const goNext = () => {
    onChangeIndex((activeIndex + 1) % total);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + total) % total);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % total);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, onChangeIndex, onClose, total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > 48) {
      if (deltaX > 0) {
        goPrev();
      } else {
        goNext();
      }
    }
  };

  if (!current) return null;

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${storyTitle} photograph viewer`}
      className="fixed inset-0 z-[70] flex flex-col bg-[#0B0B0B] text-[#FAF8F5]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top bar */}
      <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#FAF8F5]/10 px-5 md:h-20 md:px-10">
        <div className="flex min-w-0 items-center gap-3 text-xs text-[#FAF8F5]/70">
          <span className="truncate font-editorial text-lg tracking-wide text-[#FAF8F5]">
            {storyTitle}
          </span>
          <span aria-hidden="true" className="hidden text-[#FAF8F5]/30 sm:inline">
            ·
          </span>
          <span className="hidden shrink-0 tabular-nums tracking-[0.14em] sm:inline">
            {pad(activeIndex + 1)} / {pad(total)}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#FAF8F5]/20 text-[#FAF8F5] transition-colors duration-200 hover:border-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#0B0B0B] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FAF8F5]"
        >
          <X className="h-4 w-4 stroke-[1.5]" />
        </button>
      </div>

      {/* Main photograph stage */}
      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 md:px-16 md:py-10">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photograph"
          className="absolute left-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-[#FAF8F5]/20 bg-[#0B0B0B]/60 text-[#FAF8F5] backdrop-blur-sm transition-colors duration-200 hover:border-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#0B0B0B] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FAF8F5] md:inline-flex md:left-6"
        >
          <ChevronLeft className="h-5 w-5 stroke-[1.4]" />
        </button>

        <figure className="flex max-h-full max-w-5xl flex-col items-center justify-center">
          <img
            key={current.id}
            src={current.src}
            alt={current.alt}
            referrerPolicy="no-referrer"
            style={{ objectPosition: current.objectPosition || 'center' }}
            className={`max-h-[68vh] w-auto max-w-full object-contain transition-opacity duration-300 ${
              current.monochrome ? 'plate-monochrome' : ''
            }`}
          />
          <figcaption className="mt-5 max-w-2xl text-center">
            <p className="font-editorial text-lg font-light italic text-[#FAF8F5]/92 md:text-xl">
              {current.caption}
            </p>
            {current.meta && (
              <p className="mt-1.5 text-[11px] tracking-[0.18em] text-[#A8A29A]">
                {current.meta}
              </p>
            )}
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next photograph"
          className="absolute right-3 top-1/2 z-10 hidden h-12 w-12 -translate-y-1/2 items-center justify-center border border-[#FAF8F5]/20 bg-[#0B0B0B]/60 text-[#FAF8F5] backdrop-blur-sm transition-colors duration-200 hover:border-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#0B0B0B] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FAF8F5] md:inline-flex md:right-6"
        >
          <ChevronRight className="h-5 w-5 stroke-[1.4]" />
        </button>
      </div>

      {/* Bottom mobile controls + filmstrip cue */}
      <div className="flex shrink-0 items-center justify-between border-t border-[#FAF8F5]/10 px-5 py-4 md:px-10">
        <button
          type="button"
          onClick={goPrev}
          className="eyebrow-label inline-flex min-h-[40px] items-center gap-2 text-[#FAF8F5]/80 transition-colors hover:text-[#FAF8F5] md:hidden"
        >
          <ChevronLeft className="h-4 w-4 stroke-[1.4]" />
          Prev
        </button>

        <span className="tabular-nums text-[11px] tracking-[0.2em] text-[#A8A29A] md:mx-auto">
          {pad(activeIndex + 1)} / {pad(total)}
          <span className="ml-4 hidden text-[#A8A29A]/70 md:inline">
            Use arrow keys or press Esc to close
          </span>
        </span>

        <button
          type="button"
          onClick={goNext}
          className="eyebrow-label inline-flex min-h-[40px] items-center gap-2 text-[#FAF8F5]/80 transition-colors hover:text-[#FAF8F5] md:hidden"
        >
          Next
          <ChevronRight className="h-4 w-4 stroke-[1.4]" />
        </button>
      </div>
    </div>
  );
}
