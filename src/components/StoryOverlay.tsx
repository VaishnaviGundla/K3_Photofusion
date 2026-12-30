import { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, Expand, X } from 'lucide-react';
import { GalleryPlate, Story } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';

interface StoryOverlayProps {
  story: Story;
  allStories: Story[];
  collectionLabel?: 'Story' | 'Bride';
  lightboxOpen: boolean;
  onClose: () => void;
  onSelectStory: (story: Story) => void;
  onOpenPlate: (index: number) => void;
  onEnquire: (storyTitle: string) => void;
}

export function StoryOverlay({
  story,
  allStories,
  collectionLabel = 'Story',
  lightboxOpen,
  onClose,
  onSelectStory,
  onOpenPlate,
  onEnquire,
}: StoryOverlayProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [story.id]);

  useEffect(() => {
    if (lightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxOpen, onClose]);

  const currentIdx = allStories.findIndex((s) => s.id === story.id);
  const prevStory = allStories[(currentIdx - 1 + allStories.length) % allStories.length];
  const nextStory = allStories[(currentIdx + 1) % allStories.length];

  const getPlateClasses = (plate: GalleryPlate) => {
    switch (plate.span) {
      case 'wide':
        return 'md:col-span-2 aspect-[16/10]';
      case 'portrait':
        return 'md:col-span-1 aspect-[3/4]';
      case 'square':
        return 'md:col-span-1 aspect-square';
      case 'landscape':
      default:
        return 'md:col-span-2 aspect-[3/2]';
    }
  };

  const noun = collectionLabel === 'Bride' ? 'Bride' : 'Story';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${story.title} editorial gallery`}
      className="fixed inset-0 z-50 flex flex-col bg-[#0A0A09] text-[#F8F5EF]"
    >
      {/* Top monograph bar */}
      <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-[#F8F5EF]/12 bg-[#0A0A09]/95 px-5 backdrop-blur-md md:h-20 md:px-12">
        <button
          type="button"
          onClick={onClose}
          className="eyebrow-label inline-flex shrink-0 items-center gap-2.5 text-[#F8F5EF]/85 transition-opacity hover:opacity-65 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F5EF]"
        >
          <ArrowLeft className="h-3.5 w-3.5 stroke-[1.5]" />
          <span className="whitespace-nowrap">Back to Lookbook</span>
        </button>

        <span className="hidden truncate font-editorial text-xl text-[#F8F5EF]/90 md:block">
          {story.title} — <span className="italic">{story.location}</span>
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close gallery"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F8F5EF]/22 text-[#F8F5EF] transition-colors hover:border-[#F8F5EF] hover:bg-[#F8F5EF] hover:text-[#0A0A09] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F5EF]"
        >
          <X className="h-4 w-4 stroke-[1.5]" />
        </button>
      </div>

      {/* Scrollable editorial monograph */}
      <div ref={scrollContainerRef} className="dark-scroll flex-1 overflow-y-auto">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 md:px-12 md:pb-16 md:pt-16">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.22em] text-[#C7B393]">
            <span className="tabular-nums">
              {noun} {story.number}
            </span>
            <span aria-hidden="true">·</span>
            <span>{story.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{story.date}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{story.gallery.length} Plates</span>
          </div>

          <h2 className="font-editorial mt-5 text-[clamp(2.6rem,6vw,4.9rem)] font-light leading-[0.96] tracking-[0.01em] text-[#F8F5EF]">
            {story.title}, <span className="italic">{story.location}</span>
          </h2>

          <div className="mt-8 grid gap-8 border-t border-[#F8F5EF]/14 pt-8 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-sm text-[#F8F5EF]/92">{story.venue}</p>
              {story.filmNote && (
                <p className="mt-2 text-xs text-[#A8A29A]">{story.filmNote}</p>
              )}
              <button
                type="button"
                onClick={() =>
                  onEnquire(
                    collectionLabel === 'Bride'
                      ? `Solo Bridal Series inspired by ${story.title}`
                      : `${story.title}, ${story.location}`
                  )
                }
                className="eyebrow-label mt-6 inline-flex items-center border-b border-[#C7B393]/70 pb-1 text-[#F8F5EF] transition-opacity hover:opacity-75"
              >
                {collectionLabel === 'Bride'
                  ? 'Enquire for bridal portraits'
                  : 'Inquire for a similar celebration'}
              </button>
            </div>
            <div className="md:col-span-7">
              <p className="max-w-2xl text-[15px] font-light leading-[1.85] text-[#F8F5EF]/82 md:text-base">
                {story.essay}
              </p>
            </div>
          </div>
        </div>

        {/* Multi-plate editorial masonry gallery */}
        <div className="mx-auto max-w-6xl px-5 pb-20 md:px-12 md:pb-24">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-9">
            {story.gallery.map((plate, index) => (
              <figure key={plate.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onOpenPlate(index)}
                  aria-label={`Open photograph ${index + 1}: ${plate.caption}`}
                  className={`relative block w-full overflow-hidden bg-[#171614] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F5EF] ${getPlateClasses(
                    plate
                  )}`}
                >
                  <EditorialImage
                    src={plate.src}
                    alt={plate.alt}
                    objectPosition={plate.objectPosition}
                    monochrome={plate.monochrome}
                    fallbackTitle={story.title}
                    className="h-full w-full bg-[#171614]"
                    imgClassName="group-hover:scale-[1.025]"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute bottom-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center border border-[#F8F5EF]/30 bg-[#0A0A09]/65 text-[#F8F5EF] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <Expand className="h-3.5 w-3.5 stroke-[1.5]" />
                  </span>
                </button>
                <figcaption className="mt-3.5 flex items-baseline justify-between gap-4 border-b border-[#F8F5EF]/10 pb-3 text-xs text-[#A8A29A]">
                  <span className="font-editorial text-[16px] font-light italic text-[#F8F5EF]/86">
                    {plate.caption}
                  </span>
                  {plate.meta && (
                    <span className="hidden shrink-0 tabular-nums tracking-[0.12em] sm:inline">
                      {plate.meta}
                    </span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Seamless Prev / Next switching across all stories or all brides */}
          <div className="mt-20 flex flex-col justify-between gap-8 border-t border-[#F8F5EF]/14 pt-10 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onSelectStory(prevStory)}
              className="group flex flex-col items-start text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F5EF]"
            >
              <span className="eyebrow-label inline-flex items-center gap-2 text-[#C7B393]">
                <ArrowLeft className="h-3 w-3 transition-transform duration-200 group-hover:-translate-x-1" />
                Previous {noun}
              </span>
              <span className="font-editorial mt-2 text-2xl font-light text-[#F8F5EF] transition-opacity group-hover:opacity-75 md:text-3xl">
                {prevStory.title}, <span className="italic">{prevStory.location}</span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectStory(nextStory)}
              className="group flex flex-col items-start text-left sm:items-end sm:text-right focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F5EF]"
            >
              <span className="eyebrow-label inline-flex items-center gap-2 text-[#C7B393]">
                Next {noun}
                <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
              <span className="font-editorial mt-2 text-2xl font-light text-[#F8F5EF] transition-opacity group-hover:opacity-75 md:text-3xl">
                {nextStory.title}, <span className="italic">{nextStory.location}</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
