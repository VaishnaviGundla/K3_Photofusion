import { ArrowUpRight } from 'lucide-react';
import { BRIDAL_EDITIONS, Story } from '../data/portfolioData';
import { EditorialImage } from './EditorialImage';
import { Reveal } from './Reveal';

interface BridalSectionProps {
  onOpenBride: (bride: Story) => void;
  onEnquireBridal: () => void;
}

export function BridalSection({ onOpenBride, onEnquireBridal }: BridalSectionProps) {
  return (
    <section
      id="brides"
      aria-label="Solo bridal editions gallery"
      className="bg-[#0A0A09] px-6 py-24 text-[#F8F5EF] md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-7xl">
        {/* Dramatic obsidian section masthead */}
        <Reveal className="mb-16 grid grid-cols-1 items-end gap-8 border-b border-[#F8F5EF]/14 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow-label text-[#C7B393]">Solo Bridal Archive</p>
            <h2 className="font-editorial mt-4 text-[clamp(2.65rem,5.6vw,4.6rem)] font-light leading-[0.98] text-[#F8F5EF]">
              The Bride <span className="italic">Editions</span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end lg:text-right">
            <p className="max-w-md text-[15px] font-light leading-[1.75] text-[#F8F5EF]/72">
              Six dedicated solo bridal collections photographed for the quietest, most luminous
              hours before the vows. Select any bride to open her full four-photo edition.
            </p>
            <button
              type="button"
              onClick={onEnquireBridal}
              className="eyebrow-label border-b border-[#C7B393]/70 pb-1 text-[#F8F5EF] transition-opacity duration-200 hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F5EF]"
            >
              Enquire for Bride-Side Coverage
            </button>
          </div>
        </Reveal>

        {/* 3-column luxury gallery where EVERY bride opens her own 4-photo monograph */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-20">
          {BRIDAL_EDITIONS.map((bride, index) => (
            <Reveal
              key={bride.id}
              delayMs={(index % 3) * 80}
              className={index % 3 === 1 ? 'lg:mt-12' : ''}
            >
              <article className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onOpenBride(bride)}
                  aria-label={`Open ${bride.title}'s ${bride.gallery.length}-photo bridal edition`}
                  className="relative block aspect-[3/4] w-full overflow-hidden bg-[#171614] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F5EF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0A0A09]"
                >
                  <EditorialImage
                    src={bride.coverImage}
                    alt={bride.coverAlt}
                    objectPosition={bride.coverPosition || 'center top'}
                    fallbackTitle={bride.title}
                    className="h-full w-full bg-[#171614]"
                    imgClassName="opacity-92 group-hover:scale-[1.035] group-hover:opacity-100"
                  />

                  {/* Subtle bottom scrim revealing series count cleanly */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0A0A09]/78 via-[#0A0A09]/25 to-transparent"
                  />

                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#F8F5EF]/90">
                    <span className="tabular-nums">
                      {String(bride.gallery.length).padStart(2, '0')} Photographs
                    </span>
                    <span className="inline-flex h-8 w-8 items-center justify-center border border-[#F8F5EF]/40 bg-[#0A0A09]/35 backdrop-blur-xs transition-colors duration-200 group-hover:border-[#F8F5EF] group-hover:bg-[#F8F5EF] group-hover:text-[#0A0A09]">
                      <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                    </span>
                  </div>
                </button>

                <div className="mt-5 flex flex-col border-t border-[#F8F5EF]/12 pt-4">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-editorial text-[1.9rem] font-light leading-tight text-[#F8F5EF]">
                      <button
                        type="button"
                        onClick={() => onOpenBride(bride)}
                        className="text-left transition-opacity duration-200 hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#F8F5EF]"
                      >
                        {bride.title}
                      </button>
                    </h3>
                    <span className="shrink-0 tabular-nums text-[11px] tracking-[0.18em] text-[#C7B393]">
                      {bride.number}
                    </span>
                  </div>

                  <p className="mt-1.5 text-[11px] uppercase tracking-[0.18em] text-[#A8A29A]">
                    {bride.location} · {bride.venue.split('·')[0].trim()}
                  </p>

                  <p className="mt-3 text-sm font-light leading-relaxed text-[#F8F5EF]/68">
                    {bride.caption}
                  </p>

                  <button
                    type="button"
                    onClick={() => onOpenBride(bride)}
                    className="eyebrow-label mt-4 inline-flex w-fit items-center gap-2 border-b border-[#C7B393]/45 pb-0.5 text-[#F8F5EF]/90 transition-[border-color,opacity] duration-200 hover:border-[#F8F5EF] hover:opacity-100"
                  >
                    Open Bridal Series
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
