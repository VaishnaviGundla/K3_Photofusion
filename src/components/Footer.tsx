import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { STUDIO } from '../data/portfolioData';

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${STUDIO.name} — Wedding & Portrait Lookbook`,
          text: STUDIO.tagline,
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or share failed; fall back to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <>
      <footer className="border-t border-[#151310]/10 bg-[#F8F5EF] px-6 pb-24 pt-14 md:px-12 md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#top"
              className="font-editorial text-2xl font-normal tracking-[0.04em] text-[#141210]"
            >
              {STUDIO.name}
            </a>
            <p className="mt-1.5 text-xs text-[#5C5750]">{STUDIO.locationLine}</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-[#5C5750]">
            <button
              type="button"
              onClick={handleShare}
              className="eyebrow-label inline-flex min-h-[36px] items-center gap-2 text-[#141210] transition-opacity hover:opacity-70 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#141210]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                  <span>Link Copied</span>
                </>
              ) : (
                <>
                  <Share2 className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                  <span>Share Lookbook</span>
                </>
              )}
            </button>
            <span aria-hidden="true" className="hidden text-[#141210]/20 sm:inline">
              ·
            </span>
            <a
              href={STUDIO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#141210]"
            >
              Instagram
            </a>
            <span aria-hidden="true" className="text-[#141210]/20">
              ·
            </span>
            <a href={`mailto:${STUDIO.email}`} className="transition-colors hover:text-[#141210]">
              Email
            </a>
            <span aria-hidden="true" className="text-[#141210]/20">
              ·
            </span>
            <span className="tabular-nums">© {STUDIO.copyrightYear} {STUDIO.name}</span>
          </div>
        </div>
      </footer>

      {/* Compact sticky mobile-only Enquire CTA (well below 15% viewport cap) */}
      <div className="fixed bottom-4 right-4 z-30 md:hidden">
        <a
          href="#enquire"
          className="eyebrow-label inline-flex h-11 items-center bg-[#141210] px-5 text-[#FAF8F5] shadow-[0_8px_24px_rgba(20,18,16,0.22)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#141210]"
        >
          Enquire
        </a>
      </div>
    </>
  );
}
