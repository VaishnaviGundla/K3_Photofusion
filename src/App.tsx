/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import {
  BRIDAL_EDITIONS,
  FILMS,
  SERVICES,
  STORIES,
  STUDIO,
  Story,
  TESTIMONIALS,
} from './data/portfolioData';
import { BridalSection } from './components/BridalSection';
import { EditorialImage } from './components/EditorialImage';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { Reveal } from './components/Reveal';
import { StoryOverlay } from './components/StoryOverlay';

type ActiveOverlay = {
  story: Story;
  collection: 'Story' | 'Bride';
};

export default function App() {
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [enquiryPrefill, setEnquiryPrefill] = useState('');

  const handleOpenStory = (story: Story) => {
    setActiveOverlay({ story, collection: 'Story' });
    setLightboxIndex(null);
  };

  const handleOpenBride = (bride: Story) => {
    setActiveOverlay({ story: bride, collection: 'Bride' });
    setLightboxIndex(null);
  };

  const handleCloseOverlay = () => {
    setLightboxIndex(null);
    setActiveOverlay(null);
  };

  const handleEnquireWithContext = (context: string) => {
    setEnquiryPrefill(context);
    setLightboxIndex(null);
    setActiveOverlay(null);
    window.requestAnimationFrame(() => {
      const target = document.getElementById('enquire');
      target?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const storyOne = STORIES[0];
  const storyTwo = STORIES[1];
  const storyThree = STORIES[2];
  const storyFour = STORIES[3];

  const featuredFilm = FILMS[0];
  const secondaryFilms = FILMS.slice(1);

  const marqueeItems = [
    'Destination Weddings',
    'Solo Bridal Editions',
    'Pre-Wedding Stories',
    'Film & Motion',
    'Archival Portraits',
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#151310]">
      <Navbar />

      <main>
        {/* 1. Magazine-Cover Full-Screen Hero */}
        <Hero />

        {/* 2. Asymmetric Studio Philosophy Spread */}
        <section
          id="about"
          className="bg-[#F8F5EF] px-6 py-24 md:px-12 md:py-36"
        >
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
              {/* Philosophy Copy */}
              <Reveal className="lg:col-span-6 lg:pr-10">
                <p className="eyebrow-label text-[#8C7351]">
                  {STUDIO.about.eyebrow}
                </p>
                <h2 className="font-editorial mt-5 text-[clamp(2.25rem,4.4vw,3.7rem)] font-light leading-[1.06] text-[#151310]">
                  {STUDIO.about.heading}
                </h2>
                <div className="mt-8 space-y-5 text-[15px] font-light leading-[1.85] text-[#5B554D]">
                  {STUDIO.about.paragraphs.map((paragraph, idx) => (
                    <p key={idx} className="max-w-xl">
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="mt-9 flex items-center gap-6 border-t border-[#151310]/12 pt-6">
                  <span className="eyebrow-label text-[#151310]">
                    {STUDIO.about.leadPhotographer}
                  </span>
                  <span aria-hidden="true" className="text-[#151310]/25">
                    ·
                  </span>
                  <span className="text-xs text-[#5B554D]">{STUDIO.baseCity}</span>
                </div>
              </Reveal>

              {/* Editorial Portrait + Overlapping Still-Life Accent Plate */}
              <Reveal delayMs={120} className="relative lg:col-span-6">
                <div className="grid grid-cols-12 items-end gap-4">
                  <div className="col-span-12 sm:col-span-8">
                    <div className="aspect-[3/4] w-full overflow-hidden">
                      <EditorialImage
                        src={STUDIO.about.portrait}
                        alt={STUDIO.about.portraitAlt}
                        objectPosition="center top"
                        fallbackTitle={STUDIO.name}
                        className="h-full w-full"
                      />
                    </div>
                  </div>
                  <div className="hidden sm:col-span-4 sm:block">
                    <div className="aspect-[4/5] w-full overflow-hidden border border-[#F8F5EF] bg-[#EFEAE0]">
                      <EditorialImage
                        src={STUDIO.about.accentImage}
                        alt={STUDIO.about.accentImageAlt}
                        objectPosition="center"
                        fallbackTitle="Heirloom Details"
                        className="h-full w-full"
                      />
                    </div>
                    <p className="mt-2.5 text-[11px] uppercase tracking-[0.16em] text-[#5B554D]">
                      Archival Still Life
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Horizontal Stats Ledger */}
            <Reveal
              delayMs={180}
              className="mt-20 grid grid-cols-1 divide-y divide-[#151310]/12 border-y border-[#151310]/12 sm:grid-cols-3 sm:divide-x sm:divide-y-0 md:mt-24"
            >
              {STUDIO.about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-4 py-7 sm:flex-col sm:items-center sm:justify-center sm:px-6 sm:py-10 sm:text-center"
                >
                  <span className="font-editorial text-5xl font-light tabular-nums leading-none text-[#151310] md:text-6xl">
                    {stat.value}
                  </span>
                  <span className="eyebrow-label text-[#5B554D] sm:mt-3">
                    {stat.label}
                  </span>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* 3. Selected Couple Stories — Monumental Print-Spread Editorial Layout */}
        <section
          id="stories"
          className="bg-[#EFEAE0] px-6 py-24 md:px-12 md:py-36"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-16 flex flex-col justify-between gap-6 border-b border-[#151310]/12 pb-10 md:mb-24 md:flex-row md:items-end">
              <div>
                <p className="eyebrow-label text-[#8C7351]">Selected Work</p>
                <h2 className="font-editorial mt-4 text-[clamp(2.5rem,5.2vw,4.35rem)] font-light leading-[1.0] text-[#151310]">
                  Couple <span className="italic">Stories</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm font-light leading-relaxed text-[#5B554D]">
                Four signature celebrations laid out like printed monographs. Select any cover to
                open its complete multi-frame gallery.
              </p>
            </Reveal>

            {/* Spread 01 — Full-width Hero Story */}
            <Reveal className="mb-20 md:mb-28">
              <article className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <button
                  type="button"
                  onClick={() => handleOpenStory(storyOne)}
                  aria-label={`Open story gallery for ${storyOne.title}, ${storyOne.location}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden bg-[#E5DFD3] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#151310] lg:col-span-8"
                >
                  <EditorialImage
                    src={storyOne.coverImage}
                    alt={storyOne.coverAlt}
                    objectPosition={storyOne.coverPosition}
                    fallbackTitle={storyOne.title}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.025]"
                  />
                </button>

                <div className="flex flex-col lg:col-span-4">
                  <span className="font-editorial text-6xl font-light tabular-nums leading-none text-[#8C7351]/65 md:text-7xl">
                    {storyOne.number}
                  </span>
                  <p className="eyebrow-label mt-6 text-[#5B554D]">
                    {storyOne.date} · {storyOne.category}
                  </p>
                  <h3 className="font-editorial mt-3 text-4xl font-light leading-[1.05] text-[#151310] md:text-[2.75rem]">
                    <button
                      type="button"
                      onClick={() => handleOpenStory(storyOne)}
                      className="text-left transition-opacity hover:opacity-70"
                    >
                      {storyOne.title}, <span className="italic">{storyOne.location}</span>
                    </button>
                  </h3>
                  <p className="mt-4 text-[15px] font-light leading-[1.78] text-[#5B554D]">
                    {storyOne.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleOpenStory(storyOne)}
                    className="eyebrow-label mt-7 inline-flex w-fit items-center gap-2 border-b border-[#151310]/40 pb-1 text-[#151310] transition-opacity hover:opacity-70"
                  >
                    <span>Open Story</span>
                    <span className="tabular-nums text-[#5B554D]">
                      ({String(storyOne.gallery.length).padStart(2, '0')})
                    </span>
                  </button>
                </div>
              </article>
            </Reveal>

            {/* Spread 02 & 03 — Asymmetric Staggered Pair */}
            <div className="mb-20 grid grid-cols-1 gap-16 md:mb-28 md:grid-cols-12 md:gap-12">
              <Reveal className="md:col-span-7">
                <article className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => handleOpenStory(storyTwo)}
                    aria-label={`Open story gallery for ${storyTwo.title}, ${storyTwo.location}`}
                    className="relative block aspect-[4/3] w-full overflow-hidden bg-[#E5DFD3] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#151310]"
                  >
                    <EditorialImage
                      src={storyTwo.coverImage}
                      alt={storyTwo.coverAlt}
                      objectPosition={storyTwo.coverPosition}
                      fallbackTitle={storyTwo.title}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-[#151310]/12 pt-5">
                    <div>
                      <p className="eyebrow-label text-[#5B554D]">
                        {storyTwo.date} · {storyTwo.category}
                      </p>
                      <h3 className="font-editorial mt-2 text-3xl font-light text-[#151310] md:text-4xl">
                        <button
                          type="button"
                          onClick={() => handleOpenStory(storyTwo)}
                          className="text-left transition-opacity hover:opacity-70"
                        >
                          {storyTwo.title}, <span className="italic">{storyTwo.location}</span>
                        </button>
                      </h3>
                    </div>
                    <span className="font-editorial text-4xl font-light tabular-nums text-[#8C7351]/65">
                      {storyTwo.number}
                    </span>
                  </div>
                  <p className="mt-3 max-w-xl text-[15px] font-light leading-[1.72] text-[#5B554D]">
                    {storyTwo.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleOpenStory(storyTwo)}
                    className="eyebrow-label mt-5 inline-flex w-fit items-center gap-2 border-b border-[#151310]/40 pb-1 text-[#151310] transition-opacity hover:opacity-70"
                  >
                    <span>Open Story</span>
                    <span className="tabular-nums text-[#5B554D]">
                      ({String(storyTwo.gallery.length).padStart(2, '0')})
                    </span>
                  </button>
                </article>
              </Reveal>

              <Reveal delayMs={110} className="md:col-span-5 md:mt-20">
                <article className="group flex flex-col">
                  <button
                    type="button"
                    onClick={() => handleOpenStory(storyThree)}
                    aria-label={`Open story gallery for ${storyThree.title}, ${storyThree.location}`}
                    className="relative block aspect-[3/4] w-full overflow-hidden bg-[#E5DFD3] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#151310]"
                  >
                    <EditorialImage
                      src={storyThree.coverImage}
                      alt={storyThree.coverAlt}
                      objectPosition={storyThree.coverPosition}
                      fallbackTitle={storyThree.title}
                      className="h-full w-full"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-[#151310]/12 pt-5">
                    <div>
                      <p className="eyebrow-label text-[#5B554D]">
                        {storyThree.date} · {storyThree.category}
                      </p>
                      <h3 className="font-editorial mt-2 text-3xl font-light text-[#151310] md:text-4xl">
                        <button
                          type="button"
                          onClick={() => handleOpenStory(storyThree)}
                          className="text-left transition-opacity hover:opacity-70"
                        >
                          {storyThree.title}, <span className="italic">{storyThree.location}</span>
                        </button>
                      </h3>
                    </div>
                    <span className="font-editorial text-4xl font-light tabular-nums text-[#8C7351]/65">
                      {storyThree.number}
                    </span>
                  </div>
                  <p className="mt-3 text-[15px] font-light leading-[1.72] text-[#5B554D]">
                    {storyThree.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleOpenStory(storyThree)}
                    className="eyebrow-label mt-5 inline-flex w-fit items-center gap-2 border-b border-[#151310]/40 pb-1 text-[#151310] transition-opacity hover:opacity-70"
                  >
                    <span>Open Story</span>
                    <span className="tabular-nums text-[#5B554D]">
                      ({String(storyThree.gallery.length).padStart(2, '0')})
                    </span>
                  </button>
                </article>
              </Reveal>
            </div>

            {/* Spread 04 — Reversed Full-Width Story */}
            <Reveal>
              <article className="group grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <div className="order-2 flex flex-col lg:order-1 lg:col-span-4 lg:items-end lg:text-right">
                  <span className="font-editorial text-6xl font-light tabular-nums leading-none text-[#8C7351]/65 md:text-7xl">
                    {storyFour.number}
                  </span>
                  <p className="eyebrow-label mt-6 text-[#5B554D]">
                    {storyFour.date} · {storyFour.category}
                  </p>
                  <h3 className="font-editorial mt-3 text-4xl font-light leading-[1.05] text-[#151310] md:text-[2.75rem]">
                    <button
                      type="button"
                      onClick={() => handleOpenStory(storyFour)}
                      className="text-left transition-opacity hover:opacity-70 lg:text-right"
                    >
                      {storyFour.title}, <span className="italic">{storyFour.location}</span>
                    </button>
                  </h3>
                  <p className="mt-4 text-[15px] font-light leading-[1.78] text-[#5B554D]">
                    {storyFour.caption}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleOpenStory(storyFour)}
                    className="eyebrow-label mt-7 inline-flex w-fit items-center gap-2 border-b border-[#151310]/40 pb-1 text-[#151310] transition-opacity hover:opacity-70"
                  >
                    <span>Open Story</span>
                    <span className="tabular-nums text-[#5B554D]">
                      ({String(storyFour.gallery.length).padStart(2, '0')})
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenStory(storyFour)}
                  aria-label={`Open story gallery for ${storyFour.title}, ${storyFour.location}`}
                  className="relative order-1 block aspect-[16/10] w-full overflow-hidden bg-[#E5DFD3] text-left focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#151310] lg:order-2 lg:col-span-8"
                >
                  <EditorialImage
                    src={storyFour.coverImage}
                    alt={storyFour.coverAlt}
                    objectPosition={storyFour.coverPosition}
                    fallbackTitle={storyFour.title}
                    className="h-full w-full"
                    imgClassName="group-hover:scale-[1.025]"
                  />
                </button>
              </article>
            </Reveal>
          </div>
        </section>

        {/* 4. The Bride Editions — Dramatic Matte Obsidian Multi-Photo Chapter */}
        <BridalSection
          onOpenBride={handleOpenBride}
          onEnquireBridal={() => handleEnquireWithContext('Dedicated Bride-Side Solo Coverage')}
        />

        {/* Delicate Editorial Marquee Divider Ribbon */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#151310]/10 bg-[#F8F5EF] py-5"
        >
          <div className="animate-marquee flex items-center gap-10">
            {[...marqueeItems, ...marqueeItems, ...marqueeItems, ...marqueeItems].map(
              (item, index) => (
                <span
                  key={index}
                  className="flex shrink-0 items-center gap-10 font-editorial text-xl font-light italic tracking-[0.04em] text-[#5B554D]"
                >
                  <span>{item}</span>
                  <span className="text-[10px] not-italic text-[#8C7351]">✦</span>
                </span>
              )
            )}
          </div>
        </div>

        {/* 5. Films / Reels — Widescreen Alabaster Cinema Chapter */}
        <section
          id="films"
          className="bg-[#F8F5EF] px-6 py-24 md:px-12 md:py-36"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-14 flex flex-col justify-between gap-6 border-b border-[#151310]/12 pb-10 md:flex-row md:items-end">
              <div>
                <p className="eyebrow-label text-[#8C7351]">Motion</p>
                <h2 className="font-editorial mt-4 text-[clamp(2.4rem,4.8vw,3.9rem)] font-light leading-[1.02] text-[#151310]">
                  Wedding <span className="italic">Films</span>
                </h2>
              </div>
              <p className="max-w-sm text-sm font-light leading-relaxed text-[#5B554D]">
                Atmospheric short films shaped from natural sound, quiet voices, and unscripted
                motion. Opens externally on YouTube or Vimeo.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              {/* Featured Lead Film */}
              <Reveal className="lg:col-span-7">
                <a
                  href={featuredFilm.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#151310]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171614]">
                    <EditorialImage
                      src={featuredFilm.thumbnail}
                      alt={featuredFilm.thumbnailAlt}
                      objectPosition={featuredFilm.objectPosition}
                      fallbackTitle={featuredFilm.title}
                      className="h-full w-full bg-[#171614]"
                      imgClassName="opacity-92 group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F8F5EF]/80 bg-[#0A0A09]/35 text-[#F8F5EF] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#F8F5EF] group-hover:text-[#0A0A09]"
                    >
                      <Play className="ml-0.5 h-5 w-5 fill-current stroke-[1.4]" />
                    </span>
                    <span className="tabular-nums absolute bottom-4 right-4 text-[11px] tracking-[0.18em] text-[#F8F5EF]/90">
                      {featuredFilm.duration}
                    </span>
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#151310]/12 pb-4">
                    <div>
                      <h3 className="font-editorial text-3xl font-light text-[#151310] transition-opacity group-hover:opacity-75">
                        {featuredFilm.title}
                      </h3>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#5B554D]">
                        {featuredFilm.location} · <span className="tabular-nums">{featuredFilm.year}</span> ·{' '}
                        {featuredFilm.platform}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[1.4] text-[#8C7351]" aria-hidden="true" />
                  </div>
                </a>
              </Reveal>

              {/* Two Stacked Companion Films */}
              <div className="flex flex-col justify-between gap-10 lg:col-span-5">
                {secondaryFilms.map((film, idx) => (
                  <Reveal key={film.id} delayMs={idx * 90}>
                    <a
                      href={film.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#151310]"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#171614]">
                        <EditorialImage
                          src={film.thumbnail}
                          alt={film.thumbnailAlt}
                          objectPosition={film.objectPosition}
                          fallbackTitle={film.title}
                          className="h-full w-full bg-[#171614]"
                          imgClassName="opacity-92 group-hover:scale-[1.03] group-hover:opacity-100"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
                        />
                        <span
                          aria-hidden="true"
                          className="absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F8F5EF]/80 bg-[#0A0A09]/35 text-[#F8F5EF] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#F8F5EF] group-hover:text-[#0A0A09]"
                        >
                          <Play className="ml-0.5 h-3.5 w-3.5 fill-current stroke-[1.4]" />
                        </span>
                        <span className="tabular-nums absolute bottom-3 right-3 text-[11px] tracking-[0.16em] text-[#F8F5EF]/90">
                          {film.duration}
                        </span>
                      </div>
                      <div className="mt-4 flex items-baseline justify-between gap-4">
                        <div>
                          <h3 className="font-editorial text-2xl font-light text-[#151310] transition-opacity group-hover:opacity-75">
                            {film.title}
                          </h3>
                          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#5B554D]">
                            {film.location} · <span className="tabular-nums">{film.year}</span> ·{' '}
                            {film.platform}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 shrink-0 stroke-[1.4] text-[#8C7351]" aria-hidden="true" />
                      </div>
                    </a>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Services / Offerings */}
        <section
          id="services"
          className="border-t border-[#151310]/10 bg-[#F8F5EF] px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-14 max-w-2xl md:mb-16">
              <p className="eyebrow-label text-[#8C7351]">Offerings</p>
              <h2 className="font-editorial mt-4 text-[clamp(2.25rem,4.5vw,3.55rem)] font-light leading-[1.06] text-[#151310]">
                Thoughtfully commissioned <span className="italic">collections</span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-1 divide-y divide-[#151310]/12 border-y border-[#151310]/12 md:grid-cols-3 md:divide-x md:divide-y-0">
              {SERVICES.map((service, idx) => (
                <Reveal
                  key={service.id}
                  delayMs={idx * 80}
                  className="flex flex-col justify-between py-10 md:px-9 md:py-12 md:first:pl-0 md:last:pr-0"
                >
                  <div>
                    <span className="tabular-nums text-[11px] tracking-[0.22em] text-[#8C7351]">
                      {service.number}
                    </span>
                    <h3 className="font-editorial mt-4 text-3xl font-light text-[#151310]">
                      {service.title}
                    </h3>
                    <p className="mt-4 text-[15px] font-light leading-[1.75] text-[#5B554D]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#151310]/10 pt-5">
                    <p className="text-xs leading-relaxed text-[#5B554D]">
                      {service.deliverables}
                    </p>
                    <div className="mt-5 flex items-center justify-between gap-4">
                      <span className="font-editorial text-lg italic text-[#151310]">
                        {service.note}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleEnquireWithContext(`${service.title} Photography`)}
                        className="eyebrow-label border-b border-[#151310]/40 pb-0.5 text-[#151310] transition-opacity hover:opacity-70"
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 7. Client Testimonials — Warm Stone Band */}
        <section
          aria-label="Client letters"
          className="bg-[#EFEAE0] px-6 py-24 md:px-12 md:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal className="mb-14 text-center md:mb-16">
              <p className="eyebrow-label text-[#8C7351]">Kind Words</p>
            </Reveal>

            <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-12">
              {TESTIMONIALS.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 90}>
                  <figure className="flex h-full flex-col justify-between">
                    <blockquote className="font-editorial text-[1.45rem] font-light italic leading-[1.48] text-[#151310]">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-8 border-t border-[#151310]/14 pt-4">
                      <p className="text-sm font-medium text-[#151310]">
                        {item.author}
                      </p>
                      <p className="mt-1 text-xs text-[#5B554D]">
                        {item.event} · {item.location}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Contact & Enquiry */}
        <EnquirySection prefillNote={enquiryPrefill} />
      </main>

      <Footer />

      {/* Full-screen Story or Solo Bride Multi-Photo Monograph Overlay */}
      {activeOverlay && (
        <StoryOverlay
          story={activeOverlay.story}
          allStories={activeOverlay.collection === 'Bride' ? BRIDAL_EDITIONS : STORIES}
          collectionLabel={activeOverlay.collection}
          lightboxOpen={lightboxIndex !== null}
          onClose={handleCloseOverlay}
          onSelectStory={(next) => {
            setActiveOverlay({ story: next, collection: activeOverlay.collection });
            setLightboxIndex(null);
          }}
          onOpenPlate={(idx) => setLightboxIndex(idx)}
          onEnquire={handleEnquireWithContext}
        />
      )}

      {/* Full-screen Swipe & Arrow-Key Lightbox Viewer */}
      {activeOverlay && lightboxIndex !== null && (
        <Lightbox
          plates={activeOverlay.story.gallery}
          activeIndex={lightboxIndex}
          storyTitle={`${activeOverlay.story.title}, ${activeOverlay.story.location}`}
          onClose={() => setLightboxIndex(null)}
          onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
        />
      )}
    </div>
  );
}
