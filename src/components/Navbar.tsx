import { useEffect, useState } from 'react';
import { STUDIO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Stories', href: '#stories' },
  { label: 'Brides', href: '#brides' },
  { label: 'Films', href: '#films' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 64);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,color,border-color,backdrop-filter] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        scrolled
          ? 'border-b border-[#151310]/10 bg-[#F8F5EF]/94 text-[#151310] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent text-[#F8F5EF]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 md:h-20 md:px-12">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          className="font-editorial shrink-0 whitespace-nowrap text-xl font-normal tracking-[0.04em] transition-opacity duration-200 hover:opacity-75 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current md:text-2xl"
        >
          {STUDIO.name}
        </a>

        {/* Zone 2: 4 clean single-line navigation links */}
        <nav aria-label="Lookbook sections" className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="eyebrow-label shrink-0 whitespace-nowrap border-b border-transparent pb-0.5 transition-[opacity,border-color] duration-200 hover:border-current hover:opacity-80 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center">
          <a
            href="#enquire"
            className={`eyebrow-label shrink-0 whitespace-nowrap border px-4 py-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-current ${
              scrolled
                ? 'border-[#151310]/85 text-[#151310] hover:bg-[#151310] hover:text-[#F8F5EF]'
                : 'border-[#F8F5EF]/75 text-[#F8F5EF] hover:bg-[#F8F5EF] hover:text-[#0A0A09]'
            }`}
          >
            Enquire
          </a>
        </div>
      </div>
    </header>
  );
}
