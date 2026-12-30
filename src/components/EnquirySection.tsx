import { FormEvent, useEffect, useState } from 'react';
import { ArrowUpRight, Check, Instagram, Mail, MessageCircle } from 'lucide-react';
import { STUDIO } from '../data/portfolioData';
import { Reveal } from './Reveal';

interface EnquirySectionProps {
  prefillNote?: string;
}

interface FormState {
  name: string;
  eventDate: string;
  location: string;
  message: string;
}

const STORAGE_KEY = 'k3_photofusion_last_enquiry';

export function EnquirySection({ prefillNote = '' }: EnquirySectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    eventDate: '',
    location: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<FormState | null>(null);

  useEffect(() => {
    if (prefillNote) {
      setForm((prev) => ({
        ...prev,
        message: prev.message || `Inspired by ${prefillNote}. We would love to share more about our celebration.`,
      }));
    }
  }, [prefillNote]);

  const directWhatsAppUrl = `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(
    STUDIO.whatsappPrefill
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please share your name so we know how to address you.');
      return;
    }
    if (!form.location.trim()) {
      setError('Please include a city or venue location.');
      return;
    }
    setError(null);
    const saved = { ...form };
    setSubmitted(saved);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...saved, submittedAt: new Date().toISOString() })
      );
    } catch {
      // Ignore storage quota errors in private browsing
    }
  };

  const buildSubmissionWhatsAppUrl = (data: FormState) => {
    const lines = [
      `Hi ${STUDIO.name}, I would love to enquire about photography.`,
      `Name: ${data.name}`,
      data.eventDate ? `Event Date: ${data.eventDate}` : '',
      `Location: ${data.location}`,
      data.message ? `Message: ${data.message}` : '',
    ].filter(Boolean);
    return `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section
      id="enquire"
      className="border-t border-[#151310]/10 bg-[#F8F5EF] px-6 py-24 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left column: headline & direct studio contact channels */}
          <Reveal className="lg:col-span-5">
            <p className="eyebrow-label text-[#8C7351]">Enquire</p>
            <h2 className="font-editorial mt-5 text-[clamp(2.5rem,5vw,4rem)] font-light leading-[1.03] text-[#141210]">
              Let&apos;s create something <span className="italic">timeless</span>
            </h2>
            <p className="mt-6 max-w-md text-[15px] font-light leading-[1.75] text-[#5C5750]">
              {STUDIO.bookingSeason}. Share a few quiet details about your dates and destination —
              we personally respond to every note within twenty-four hours.
            </p>

            {/* Primary WhatsApp action */}
            <div className="mt-10 flex flex-col items-start gap-4">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="eyebrow-label inline-flex min-h-[48px] items-center gap-3 bg-[#141210] px-7 py-3.5 text-[#FAF8F5] transition-opacity duration-200 hover:opacity-85 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#141210] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF8F5]"
              >
                <MessageCircle className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                <span className="whitespace-nowrap">Chat on WhatsApp</span>
                <ArrowUpRight className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
              </a>

              <div className="mt-4 flex w-full flex-col divide-y divide-[#141210]/10 border-t border-[#141210]/10">
                <a
                  href={`mailto:${STUDIO.email}`}
                  className="group flex min-h-[52px] items-center justify-between gap-4 py-3 text-sm text-[#141210] transition-opacity hover:opacity-70"
                >
                  <span className="inline-flex items-center gap-3">
                    <Mail className="h-4 w-4 stroke-[1.4] text-[#5C5750]" aria-hidden="true" />
                    <span>{STUDIO.email}</span>
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 stroke-[1.4] text-[#5C5750] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={STUDIO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[52px] items-center justify-between gap-4 py-3 text-sm text-[#141210] transition-opacity hover:opacity-70"
                >
                  <span className="inline-flex items-center gap-3">
                    <Instagram className="h-4 w-4 stroke-[1.4] text-[#5C5750]" aria-hidden="true" />
                    <span>{STUDIO.instagramHandle}</span>
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 stroke-[1.4] text-[#5C5750] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right column: minimalist editorial enquiry form */}
          <Reveal delayMs={100} className="lg:col-span-7 lg:pl-8">
            {submitted ? (
              <div className="border border-[#141210]/12 bg-[#F3EFE9] p-8 md:p-12">
                <div className="inline-flex h-10 w-10 items-center justify-center border border-[#141210]/20 text-[#141210]">
                  <Check className="h-4 w-4 stroke-[1.6]" aria-hidden="true" />
                </div>
                <h3 className="font-editorial mt-6 text-3xl font-light text-[#141210]">
                  Thank you, {submitted.name}.
                </h3>
                <p className="mt-3 max-w-lg text-[15px] font-light leading-[1.7] text-[#5C5750]">
                  Your enquiry note for <span className="text-[#141210]">{submitted.location}</span>
                  {submitted.eventDate ? ` on ${submitted.eventDate}` : ''} has been saved. For an
                  immediate response, forward it directly to us on WhatsApp or via email.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={buildSubmissionWhatsAppUrl(submitted)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="eyebrow-label inline-flex min-h-[44px] items-center gap-2.5 bg-[#141210] px-6 py-3 text-[#FAF8F5] transition-opacity hover:opacity-85"
                  >
                    <MessageCircle className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                    <span className="whitespace-nowrap">Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(null);
                      setForm({ name: '', eventDate: '', location: '', message: '' });
                    }}
                    className="eyebrow-label min-h-[44px] border-b border-[#141210]/40 px-1 py-2 text-[#141210] transition-opacity hover:opacity-70"
                  >
                    Write another note
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-8 border-t border-[#141210]/12 pt-8 lg:border-t-0 lg:pt-2"
              >
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="enquiry-name" className="eyebrow-label block text-[#5C5750]">
                      Your Name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Aisha & Rohan"
                      className="mt-3 w-full border-b border-[#141210]/25 bg-transparent pb-3 text-[15px] text-[#141210] placeholder:text-[#5C5750]/55 transition-colors focus:border-[#141210] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="enquiry-date" className="eyebrow-label block text-[#5C5750]">
                      Event Date
                    </label>
                    <input
                      id="enquiry-date"
                      type="date"
                      value={form.eventDate}
                      onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                      className="mt-3 w-full border-b border-[#141210]/25 bg-transparent pb-3 text-[15px] tabular-nums text-[#141210] transition-colors focus:border-[#141210] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="enquiry-location" className="eyebrow-label block text-[#5C5750]">
                    Location / Venue
                  </label>
                  <input
                    id="enquiry-location"
                    type="text"
                    required
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="Udaipur, Goa, Mumbai, or international"
                    className="mt-3 w-full border-b border-[#141210]/25 bg-transparent pb-3 text-[15px] text-[#141210] placeholder:text-[#5C5750]/55 transition-colors focus:border-[#141210] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-message" className="eyebrow-label block text-[#5C5750]">
                    Tell us about your celebration
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Guest count, events planned, what drew you to our work..."
                    className="mt-3 w-full resize-none border-b border-[#141210]/25 bg-transparent pb-3 text-[15px] leading-relaxed text-[#141210] placeholder:text-[#5C5750]/55 transition-colors focus:border-[#141210] focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs text-[#8C2D25]">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    className="eyebrow-label min-h-[48px] border border-[#141210] bg-transparent px-8 py-3 text-[#141210] transition-colors duration-200 hover:bg-[#141210] hover:text-[#FAF8F5] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#141210]"
                  >
                    Send Enquiry
                  </button>
                  <p className="text-xs text-[#5C5750]">
                    Or write to {STUDIO.phoneDisplay}
                  </p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
