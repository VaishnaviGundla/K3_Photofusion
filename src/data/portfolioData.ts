/**
 * ============================================================================
 * K3 PHOTOFUSION — PORTFOLIO DATA FILE
 * ----------------------------------------------------------------------------
 * Edit this single file to customize your entire digital lookbook:
 *   - Studio name, tagline, city, WhatsApp number, email, and Instagram
 *   - Hero photograph & About studio images
 *   - 4 featured couple stories (each opens a full multi-photo gallery)
 *   - 6 solo bridal editions (each bride opens her own 4-photo gallery!)
 *   - Films / Reels links (YouTube or Vimeo)
 *   - Services & Client testimonials
 *
 * TIP: Replace any image path below with your own hosted photo URL or local
 * files inside /src/assets/images/.
 * ============================================================================
 */

export interface GalleryPlate {
  id: string;
  src: string;
  alt: string;
  caption: string;
  meta?: string;
  span: 'wide' | 'portrait' | 'landscape' | 'square';
  objectPosition?: string;
  monochrome?: boolean;
}

export interface Story {
  id: string;
  number: string;
  title: string;
  location: string;
  date: string;
  category: string;
  venue: string;
  caption: string;
  essay: string;
  coverImage: string;
  coverAlt: string;
  coverPosition?: string;
  filmNote?: string;
  gallery: GalleryPlate[];
}

export interface FilmItem {
  id: string;
  title: string;
  location: string;
  year: string;
  duration: string;
  thumbnail: string;
  thumbnailAlt: string;
  objectPosition?: string;
  videoUrl: string;
  platform: 'YouTube' | 'Vimeo';
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string;
  note: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  event: string;
}

export const STUDIO = {
  name: 'K3 Photofusion',
  shortMark: 'K3',
  issueLabel: 'Monograph · Volume 04',
  tagline: 'Timeless, unscripted wedding & bridal stories — photographed for how they truly felt.',
  locationLine: 'Mumbai · Udaipur · Worldwide',
  baseCity: 'Mumbai',
  heroImage: '/src/assets/images/hero_udaipur_wedding_1798618546782.jpg',
  heroImageAlt: 'Bride in ivory silk organza and groom in cream sherwani walking through a sunlit Udaipur palace courtyard at golden hour',
  heroCredit: 'Aisha & Rohan · Udaipur Palace Courtyard',

  /** Replace with your real WhatsApp number in international format (no +, spaces, or dashes) */
  whatsappNumber: '919820012345',
  whatsappPrefill:
    'Hi K3 Photofusion, I came across your lookbook and would love to check availability for our celebration.',

  email: 'hello@k3photofusion.com',
  instagramHandle: '@k3_photofusion_2003',
  instagramUrl: 'https://instagram.com/k3_photofusion_2003',
  phoneDisplay: '+91 98200 12345',

  about: {
    eyebrow: 'The Studio',
    heading: 'Quiet observation, honest light, and frames that age with grace.',
    portrait: '/src/assets/images/about_photographer_portrait_1798618545908.jpg',
    portraitAlt:
      'Portrait of the lead photographer of K3 Photofusion holding a classic rangefinder camera beside a sunlit plaster window',
    accentImage: '/src/assets/images/bride_jewelry_flatlay_1798619389196.jpg',
    accentImageAlt:
      'Heirloom polki choker, kundan earrings, crimson glass bangles, and fresh jasmine resting on raw ivory silk and travertine stone',
    leadPhotographer: 'Founder & Principal Photographer',
    paragraphs: [
      'Founded with a love for unhurried storytelling, K3 Photofusion documents weddings and solo bridal portraits the way memory preserves them — luminous, deeply human, and free of forced choreography.',
      'We take on a deliberately limited number of commissions each season so every bride and couple receives complete creative presence, from light-scouting to hand-sequenced archival albums.',
      'Whether it is a three-day palace gathering in Rajasthan or an intimate dawn elopement by the water, our photographs are made to feel effortless fifty years from now.',
    ],
    stats: [
      { value: '8+', label: 'Years behind the lens' },
      { value: '210+', label: 'Celebrations documented' },
      { value: '14', label: 'Cities & destinations' },
    ],
  },

  bookingSeason: 'Now reserving select dates for 2027 & 2028',
  copyrightYear: 2027,
};

export const STORIES: Story[] = [
  {
    id: 'aisha-rohan-udaipur',
    number: '01',
    title: 'Aisha & Rohan',
    location: 'Udaipur',
    date: 'November 2026',
    category: 'Destination Wedding',
    venue: 'Taj Lake Palace & Jagmandir Courtyard',
    caption:
      'Three golden days framed by sandstone jharokhas, brass candlelight, and unguarded laughter over Lake Pichola.',
    essay:
      'Aisha and Rohan wanted their celebration to feel like an intimate dinner party inside a living painting. As twilight settled over Lake Pichola and the first diyas reflected off the water, we stepped back and let the quiet warmth of family take over every frame.',
    coverImage: '/src/assets/images/story_aisha_rohan_1798618546613.jpg',
    coverAlt:
      'Aisha and Rohan laughing together at blue-hour twilight overlooking Lake Pichola amid flickering brass diyas',
    coverPosition: 'center 35%',
    filmNote: 'Digital medium format & Kodak Portra 800',
    gallery: [
      {
        id: 'ar-1',
        src: '/src/assets/images/hero_udaipur_wedding_1798618546782.jpg',
        alt: 'Aisha and Rohan walking hand in hand across the golden sandstone courtyard',
        caption: 'First light across the inner courtyard, minutes before the pheras.',
        meta: '35mm · f/2.0 · 1/640s',
        span: 'wide',
        objectPosition: 'center 42%',
      },
      {
        id: 'ar-2',
        src: '/src/assets/images/story_aisha_rohan_1798618546613.jpg',
        alt: 'Twilight portrait of Aisha and Rohan by Lake Pichola candles',
        caption: 'Blue hour over the water as the courtyard lit with brass lamps.',
        meta: '50mm · f/1.4 · 1/160s',
        span: 'portrait',
        objectPosition: 'center 30%',
      },
      {
        id: 'ar-3',
        src: '/src/assets/images/bride_palace_corridor_bw_1798619390635.jpg',
        alt: 'Monochrome archival frame of the bride walking along the symmetrical palace colonnade',
        caption: 'Handwoven organza drifting along centuries-old palace arches.',
        meta: '50mm · f/2.8 · Archival B&W',
        span: 'portrait',
        objectPosition: 'center',
      },
      {
        id: 'ar-4',
        src: '/src/assets/images/bride_jewelry_flatlay_1798619389196.jpg',
        alt: 'Heirloom polki jewelry, jasmine gajra, and glass bangles arranged on stone and silk',
        caption: 'Morning heirlooms before the courtyard began to stir.',
        meta: '35mm · f/2.8 · Still Life',
        span: 'landscape',
        objectPosition: 'center',
      },
    ],
  },
  {
    id: 'meera-kabir-goa',
    number: '02',
    title: 'Meera & Kabir',
    location: 'Goa',
    date: 'October 2026',
    category: 'Pre-Wedding Editorial',
    venue: 'Fontainhas & Assagao Heritage Villa',
    caption:
      'Barefoot linen mornings, salt air beneath lime-washed arches, and dappled palm shadows across quiet terracotta stone.',
    essay:
      'No outfits planned around trends, no shot lists. We spent a slow coastal afternoon wandering an old Portuguese house in North Goa with open windows, strong filter coffee, and an old speaker echoing softly off the veranda.',
    coverImage: '/src/assets/images/story_meera_kabir_1798618547455.jpg',
    coverAlt:
      'Meera and Kabir dancing barefoot in cream linen under sunlit arches at a Portuguese heritage villa in Goa',
    coverPosition: 'center 38%',
    filmNote: '35mm film & natural coastal late-afternoon light',
    gallery: [
      {
        id: 'mk-1',
        src: '/src/assets/images/story_meera_kabir_1798618547455.jpg',
        alt: 'Wide editorial frame of the couple dancing under sunlit arches in Goa',
        caption: 'Mid-afternoon breeze cutting through the west courtyard archway.',
        meta: '35mm · f/2.0 · 1/800s',
        span: 'wide',
        objectPosition: 'center 42%',
      },
      {
        id: 'mk-2',
        src: '/src/assets/images/story_meera_kabir_1798618547455.jpg',
        alt: 'Monochrome close-up of effortless movement and laughter',
        caption: 'An unscripted turn between frames — always our favorite rhythm.',
        meta: '50mm · f/1.4 · Archival B&W',
        span: 'portrait',
        objectPosition: '50% 35%',
        monochrome: true,
      },
      {
        id: 'mk-3',
        src: '/src/assets/images/bride_bouquet_candid_laugh_1798619390115.jpg',
        alt: 'Joyful candid portrait under bougainvillea arches holding garden roses',
        caption: 'Warm bougainvillea light along the garden walkway.',
        meta: '50mm · f/1.4 · 1/500s',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'mk-4',
        src: '/src/assets/images/about_photographer_portrait_1798618545908.jpg',
        alt: 'Quiet window light inside the minimalist plaster studio',
        caption: 'Morning stillness inside the lime-plastered reading room.',
        meta: '50mm · f/1.4 · 1/250s',
        span: 'landscape',
        objectPosition: 'center 28%',
      },
    ],
  },
  {
    id: 'ananya-dev-jaipur',
    number: '03',
    title: 'Ananya & Dev',
    location: 'Jaipur',
    date: 'September 2026',
    category: 'Royal Sangeet & Wedding',
    venue: 'Samode Haveli Courtyard',
    caption:
      'Chiaroscuro candlelight, curved carved limestone stairs, and heirloom antique gold silk steeped in old Jaipur stillness.',
    essay:
      'Before three hundred guests arrived inside the haveli, we carved out twenty silent minutes with nothing but beeswax candles and carved stone shadows. The result reads less like an event gallery and more like a classic cinema still.',
    coverImage: '/src/assets/images/story_ananya_dev_1798618547659.jpg',
    coverAlt:
      'Bride in antique gold tissue lehenga descending a candlelit curved stone staircase as groom watches below in Jaipur',
    coverPosition: 'center 32%',
    filmNote: 'Photographed entirely in available candlelight',
    gallery: [
      {
        id: 'ad-1',
        src: '/src/assets/images/story_ananya_dev_1798618547659.jpg',
        alt: 'Candlelit courtyard staircase scene at Samode Haveli Jaipur',
        caption: 'A quiet pause on the west stair before the evening doors opened.',
        meta: '35mm · f/1.4 · 1/125s',
        span: 'wide',
        objectPosition: 'center 35%',
      },
      {
        id: 'ad-2',
        src: '/src/assets/images/bride_hands_dupatta_gold_1798619390592.jpg',
        alt: 'Bride holding a flickering brass diya in antique gold Banarasi silk',
        caption: 'Warm amber candlelight reflecting off handwoven zari.',
        meta: '50mm · f/1.4 · 1/125s',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'ad-3',
        src: '/src/assets/images/story_ananya_dev_1798618547659.jpg',
        alt: 'Black-and-white study of the architectural curves and shadows',
        caption: 'Shadow, sandstone, and quiet anticipation in monochrome.',
        meta: '35mm · f/2.0 · Archival B&W',
        span: 'portrait',
        objectPosition: '58% 42%',
        monochrome: true,
      },
      {
        id: 'ad-4',
        src: '/src/assets/images/bride_mirror_reflection_1798618869534.jpg',
        alt: 'Bride reflected in an ornate antique brass mirror inside the haveli',
        caption: 'Ten silent minutes in the dressing chamber before music began.',
        meta: '50mm · f/1.4 · 1/160s',
        span: 'landscape',
        objectPosition: 'center 25%',
      },
    ],
  },
  {
    id: 'tara-vikram-como',
    number: '04',
    title: 'Tara & Vikram',
    location: 'Lake Como',
    date: 'June 2026',
    category: 'Intimate Elopement',
    venue: 'Villa Balbianello Terrace, Lenno',
    caption:
      'Misty northern dawn, sculptural ivory satin, and a private exchange of promises framed by cypress trees and silver water.',
    essay:
      'Twenty-two guests travelled by wooden boat before sunrise so Tara and Vikram could read their vows while fog still rested across the mountains. Cool diffused northern light gave every photograph a hushed, timeless calm.',
    coverImage: '/src/assets/images/story_tara_vikram_1798618548743.jpg',
    coverAlt:
      'Tara and Vikram standing by a weathered stone balustrade overlooking misty Lake Como at dawn',
    coverPosition: 'center 34%',
    filmNote: 'Hasselblad medium format at early dawn',
    gallery: [
      {
        id: 'tv-1',
        src: '/src/assets/images/story_tara_vikram_1798618548743.jpg',
        alt: 'Tara and Vikram overlooking misty Lake Como from a classic travertine terrace',
        caption: 'Just after sunrise, with the lake completely still below the balustrade.',
        meta: '45mm · f/2.8 · 1/500s',
        span: 'wide',
        objectPosition: 'center 36%',
      },
      {
        id: 'tv-2',
        src: '/src/assets/images/story_tara_vikram_1798618548743.jpg',
        alt: 'Monochrome portrait framing the sculpted satin gown and classic tuxedo',
        caption: 'Minimalist silhouettes held against alpine mist and stone.',
        meta: '80mm · f/2.0 · Archival B&W',
        span: 'portrait',
        objectPosition: '56% 40%',
        monochrome: true,
      },
      {
        id: 'tv-3',
        src: '/src/assets/images/bride_ivory_balcony_silhouette_1798619387735.jpg',
        alt: 'Quiet ivory silk bridal profile framed beneath arched stone balcony',
        caption: 'Soft morning calm before the boat arrived at the pier.',
        meta: '50mm · f/1.4 · 1/320s',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'tv-4',
        src: '/src/assets/images/story_tara_vikram_1798618548743.jpg',
        alt: 'Detail of white garden roses resting on the weathered Italian stone rail',
        caption: 'Garden roses, olive sprigs, and morning dew on travertine stone.',
        meta: '80mm · f/2.8 · 1/400s',
        span: 'landscape',
        objectPosition: '28% 58%',
      },
    ],
  },
];

/**
 * ============================================================================
 * SOLO BRIDE EDITIONS (Each bride opens her own 4-photo editorial gallery!)
 * Swap each bride's coverImage and 4 gallery plates anytime with real photos.
 * ============================================================================
 */
export const BRIDAL_EDITIONS: Story[] = [
  {
    id: 'bride-rhea-udaipur',
    number: '01',
    title: 'Rhea Kapoor',
    location: 'Udaipur',
    date: 'November 2026',
    category: 'Bridal Edition',
    venue: 'Crimson Zardozi · Lake Palace Suite',
    caption: 'Handwoven crimson silk, sweeping sandstone steps, and late golden-hour wind.',
    essay:
      'Rhea chose heirloom crimson zardozi woven by artisans in Banaras. We photographed her quietest hour before the ceremony — stepping slowly along the palace colonnade as the sheer vermilion veil lifted in the evening lake breeze.',
    coverImage: '/src/assets/images/bride_red_lehenga_udaipur_1798618868925.jpg',
    coverAlt: 'Rhea in crimson silk zardozi lehenga beside carved sandstone arches in Udaipur',
    coverPosition: 'center top',
    filmNote: 'Bridal Solo Series · Kodak Portra 400',
    gallery: [
      {
        id: 'rhea-1',
        src: '/src/assets/images/bride_red_lehenga_udaipur_1798618868925.jpg',
        alt: 'Rhea framed beneath scalloped sandstone arches overlooking Lake Pichola',
        caption: 'First golden-hour light against carved sandstone jharokhas.',
        meta: '50mm · f/1.8 · Golden Hour',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'rhea-2',
        src: '/src/assets/images/bride_crimson_veil_back_1798619388598.jpg',
        alt: 'Back view of Rhea descending sandstone palace steps with cascading crimson veil',
        caption: 'Sheer organza border catching warm afternoon sun down the stone stairs.',
        meta: '50mm · f/2.0 · Back Profile',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'rhea-3',
        src: '/src/assets/images/bride_palace_corridor_bw_1798619390635.jpg',
        alt: 'Black-and-white archival portrait of bride walking along symmetrical palace corridor',
        caption: 'An archival monochrome study of stillness and geometric shadow.',
        meta: '35mm · f/2.8 · Archival B&W',
        span: 'wide',
        objectPosition: 'center',
      },
      {
        id: 'rhea-4',
        src: '/src/assets/images/bride_jewelry_flatlay_1798619389196.jpg',
        alt: 'Crimson glass bangles, polki choker, and jasmine gajra flat-lay',
        caption: 'Heirloom polki, vermilion bangles, and fresh jasmine laid on travertine.',
        meta: '35mm · f/2.8 · Morning Details',
        span: 'landscape',
        objectPosition: 'center',
      },
    ],
  },
  {
    id: 'bride-naina-jaipur',
    number: '02',
    title: 'Naina Sharma',
    location: 'Jaipur',
    date: 'October 2026',
    category: 'Bridal Edition',
    venue: 'Ivory Tissue · Heritage Suite',
    caption: 'Soft morning window light, jasmine gajra, and quiet heirloom moments.',
    essay:
      'There is a rare hush inside a bride’s room ninety minutes before the house fills with laughter. Naina dressed slowly beside tall arched lime-plastered windows while soft autumn daylight brushed every thread of her ivory tissue drape.',
    coverImage: '/src/assets/images/bride_getting_ready_window_1798618866671.jpg',
    coverAlt: 'Naina fastening heirloom kundan jhumkas beside a tall arched palace window',
    coverPosition: 'center top',
    filmNote: 'Bridal Solo Series · Available Window Light',
    gallery: [
      {
        id: 'naina-1',
        src: '/src/assets/images/bride_getting_ready_window_1798618866671.jpg',
        alt: 'Naina fastening antique kundan earrings beside the sunlit arched window',
        caption: 'Heirloom jhumkas fastened beside morning courtyard light.',
        meta: '50mm · f/1.4 · Getting Ready',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'naina-2',
        src: '/src/assets/images/bride_ivory_balcony_silhouette_1798619387735.jpg',
        alt: 'Three-quarter profile of Naina standing beneath a shaded heritage palace balcony',
        caption: 'Quiet breath on the shaded veranda before stepping downstairs.',
        meta: '50mm · f/1.4 · Natural Backlight',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'naina-3',
        src: '/src/assets/images/bride_jewelry_flatlay_1798619389196.jpg',
        alt: 'Polki jewelry, jhumkas, perfume, and jasmine garland still life',
        caption: 'Jasmine, amber scent, and family gold before dressing.',
        meta: '35mm · f/2.8 · Still Life',
        span: 'wide',
        objectPosition: 'center',
      },
      {
        id: 'naina-4',
        src: '/src/assets/images/bride_getting_ready_window_1798618866671.jpg',
        alt: 'Archival black-and-white window portrait of Naina',
        caption: 'Soft grain and timeless calm rendered in silver monochrome.',
        meta: '50mm · f/1.4 · Archival B&W',
        span: 'landscape',
        objectPosition: 'center 25%',
        monochrome: true,
      },
    ],
  },
  {
    id: 'bride-diya-jodhpur',
    number: '03',
    title: 'Diya Mehta',
    location: 'Jodhpur',
    date: 'September 2026',
    category: 'Bridal Edition',
    venue: 'Champagne Couture · Courtyard',
    caption: 'Barefoot twirls, billowing champagne organza, and sunlit bougainvillea.',
    essay:
      'Diya asked for zero stiff portraits — just room to move, breathe, and laugh freely inside the sunlit haveli courtyard. From mid-air dupatta motion to quiet moments with ivory garden roses, every frame radiates genuine warmth.',
    coverImage: '/src/assets/images/bride_twirl_courtyard_1798618868544.jpg',
    coverAlt: 'Diya laughing and twirling in a champagne-gold embroidered lehenga across a sandstone courtyard',
    coverPosition: 'center 22%',
    filmNote: 'Bridal Solo Series · 35mm Documentary',
    gallery: [
      {
        id: 'diya-1',
        src: '/src/assets/images/bride_twirl_courtyard_1798618868544.jpg',
        alt: 'Diya twirling in champagne-gold lehenga inside sandstone haveli courtyard',
        caption: 'Mid-twirl laughter as late afternoon sun lit the sheer dupatta.',
        meta: '35mm · f/2.0 · 1/800s',
        span: 'portrait',
        objectPosition: 'center 22%',
      },
      {
        id: 'diya-2',
        src: '/src/assets/images/bride_bouquet_candid_laugh_1798619390115.jpg',
        alt: 'Diya smiling under pink bougainvillea arches holding white garden roses',
        caption: 'Walking past sunlit terracotta walls with ivory garden roses.',
        meta: '50mm · f/1.4 · 1/500s',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'diya-3',
        src: '/src/assets/images/bride_palace_corridor_bw_1798619390635.jpg',
        alt: 'Wide black-and-white colonnade bridal silhouette',
        caption: 'A quiet pause beneath repeating sandstone arches.',
        meta: '35mm · f/2.8 · Archival B&W',
        span: 'wide',
        objectPosition: 'center',
      },
      {
        id: 'diya-4',
        src: '/src/assets/images/bride_twirl_courtyard_1798618868544.jpg',
        alt: 'Monochrome close detail of flowing champagne embroidery and motion',
        caption: 'Movement preserved softly in black and white.',
        meta: '35mm · f/2.0 · Archival B&W',
        span: 'landscape',
        objectPosition: '50% 42%',
        monochrome: true,
      },
    ],
  },
  {
    id: 'bride-kavya-hyderabad',
    number: '04',
    title: 'Kavya Rao',
    location: 'Hyderabad',
    date: 'August 2026',
    category: 'Bridal Edition',
    venue: 'Ivory & Polki · Morning Ritual',
    caption: 'Intricate dark mehndi, uncut polki bangles, and translucent ivory veil.',
    essay:
      'Kavya’s morning bridal edit was a love letter to craftsmanship — dark bridal henna curling across wrists stacked with family polki diamonds, soft marigold and jasmine flowers, and delicate floral embroidery glowing in soft window light.',
    coverImage: '/src/assets/images/bride_mehndi_detail_1798618868217.jpg',
    coverAlt: 'Kavya lifting sheer embroidered ivory veil with dark mehndi-adorned hands and polki bangles',
    coverPosition: 'center top',
    filmNote: 'Bridal Solo Series · Hasselblad Medium Format',
    gallery: [
      {
        id: 'kavya-1',
        src: '/src/assets/images/bride_mehndi_detail_1798618868217.jpg',
        alt: 'Close portrait of Kavya lifting her translucent embroidered ivory veil',
        caption: 'Dark mehndi and sheer ivory tulle held close in soft light.',
        meta: '85mm · f/1.8 · Portrait Close-up',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'kavya-2',
        src: '/src/assets/images/bride_ivory_balcony_silhouette_1798619387735.jpg',
        alt: 'Side profile bridal portrait beneath heritage balcony arches',
        caption: 'Quiet reflection overlooking the morning courtyard.',
        meta: '50mm · f/1.4 · Balcony Light',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'kavya-3',
        src: '/src/assets/images/bride_jewelry_flatlay_1798619389196.jpg',
        alt: 'Heirloom polki choker, jhumkas, and fresh jasmine garland',
        caption: 'Family heirlooms styled on aged stone before dressing.',
        meta: '35mm · f/2.8 · Bridal Details',
        span: 'wide',
        objectPosition: 'center',
      },
      {
        id: 'kavya-4',
        src: '/src/assets/images/bride_mehndi_detail_1798618868217.jpg',
        alt: 'Monochrome close-up study of Kavya’s mehndi and polki bangles',
        caption: 'Texture and stillness captured in archival monochrome.',
        meta: '85mm · f/1.8 · Archival B&W',
        span: 'landscape',
        objectPosition: 'center 35%',
        monochrome: true,
      },
    ],
  },
  {
    id: 'bride-ishita-jaipur',
    number: '05',
    title: 'Ishita Verma',
    location: 'Jaipur',
    date: 'July 2026',
    category: 'Bridal Edition',
    venue: 'Blush Silk · Antique Chamber',
    caption: 'Quiet mirror reflections, soft blush-ivory silk, and old-world stillness.',
    essay:
      'Before the drums of the baraat echoed up the staircase, Ishita sat quietly beside an antique brass mirror draped in linen. These calm, unhurried portraits read like pages torn from a timeless print monograph.',
    coverImage: '/src/assets/images/bride_mirror_reflection_1798618869534.jpg',
    coverAlt: 'Ishita in blush-ivory silk saree reflected inside an antique brass-framed mirror',
    coverPosition: 'center top',
    filmNote: 'Bridal Solo Series · Kodak Portra 800',
    gallery: [
      {
        id: 'ishita-1',
        src: '/src/assets/images/bride_mirror_reflection_1798618869534.jpg',
        alt: 'Reflection of Ishita seated quietly in an ornate brass mirror',
        caption: 'Ten silent minutes before the ceremony downstairs.',
        meta: '50mm · f/1.4 · Mirror Framing',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'ishita-2',
        src: '/src/assets/images/bride_getting_ready_window_1798618866671.jpg',
        alt: 'Bride adjusting heirloom earrings beside sunlit plaster window',
        caption: 'Soft window shadows moving slowly across raw silk.',
        meta: '50mm · f/1.4 · Natural Light',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'ishita-3',
        src: '/src/assets/images/bride_palace_corridor_bw_1798619390635.jpg',
        alt: 'Monochrome portrait of bride in grand colonnaded corridor',
        caption: 'Stepping into the palace corridor in quiet silver light.',
        meta: '35mm · f/2.8 · Archival B&W',
        span: 'wide',
        objectPosition: 'center',
      },
      {
        id: 'ishita-4',
        src: '/src/assets/images/bride_mirror_reflection_1798618869534.jpg',
        alt: 'Black-and-white archival mirror portrait',
        caption: 'An intimate monochrome frame held forever in stillness.',
        meta: '50mm · f/1.4 · Archival B&W',
        span: 'landscape',
        objectPosition: 'center 32%',
        monochrome: true,
      },
    ],
  },
  {
    id: 'bride-sanya-udaipur',
    number: '06',
    title: 'Sanya Malhotra',
    location: 'Udaipur',
    date: 'June 2026',
    category: 'Bridal Edition',
    venue: 'Antique Gold Banarasi · Blue Hour',
    caption: 'Candlelit brass diyas, woven gold silk, and blue twilight over the lake.',
    essay:
      'As dusk fell deep cobalt over the Aravalli hills, brass lamps flickered awake along the sandstone parapet. Sanya stood alone for a quiet twilight frame — woven antique gold glowing warmly against cool evening water.',
    coverImage: '/src/assets/images/bride_twilight_terrace_1798618868236.jpg',
    coverAlt: 'Sanya in antique gold Banarasi silk standing on a candlelit lake terrace at blue hour',
    coverPosition: 'center top',
    filmNote: 'Bridal Solo Series · Available Candlelight',
    gallery: [
      {
        id: 'sanya-1',
        src: '/src/assets/images/bride_twilight_terrace_1798618868236.jpg',
        alt: 'Sanya on candlelit Udaipur lakefront terrace during blue hour',
        caption: 'Blue twilight over Lake Pichola framed by sandstone arches.',
        meta: '50mm · f/1.4 · Blue Hour',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'sanya-2',
        src: '/src/assets/images/bride_hands_dupatta_gold_1798619390592.jpg',
        alt: 'Close-up of Sanya holding a glowing brass diya in gold Banarasi silk',
        caption: 'Warm amber glow illuminating woven gold zari and henna.',
        meta: '50mm · f/1.4 · Candlelight',
        span: 'portrait',
        objectPosition: 'center top',
      },
      {
        id: 'sanya-3',
        src: '/src/assets/images/bride_crimson_veil_back_1798619388598.jpg',
        alt: 'Bride overlooking lake palace from sandstone stairway',
        caption: 'Final lingering glance across the illuminated water.',
        meta: '50mm · f/2.0 · Dusk Light',
        span: 'wide',
        objectPosition: 'center 25%',
      },
      {
        id: 'sanya-4',
        src: '/src/assets/images/bride_twilight_terrace_1798618868236.jpg',
        alt: 'Archival black-and-white frame of Sanya on the twilight terrace',
        caption: 'Classic monochrome elegance beneath carved Rajasthani stone.',
        meta: '50mm · f/1.4 · Archival B&W',
        span: 'landscape',
        objectPosition: 'center 30%',
        monochrome: true,
      },
    ],
  },
];

export const FILMS: FilmItem[] = [
  {
    id: 'film-udaipur',
    title: 'Aisha & Rohan — The Udaipur Film',
    location: 'Udaipur',
    year: '2026',
    duration: '04:18',
    thumbnail: '/src/assets/images/hero_udaipur_wedding_1798618546782.jpg',
    thumbnailAlt: 'Film still of Aisha and Rohan walking across the Udaipur sandstone courtyard',
    objectPosition: 'center 35%',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    platform: 'YouTube',
  },
  {
    id: 'film-jaipur',
    title: 'Ananya & Dev — Candlelight at Samode',
    location: 'Jaipur',
    year: '2026',
    duration: '03:42',
    thumbnail: '/src/assets/images/story_ananya_dev_1798618547659.jpg',
    thumbnailAlt: 'Film still of candlelit stairs inside a Jaipur haveli courtyard',
    objectPosition: 'center 32%',
    videoUrl: 'https://vimeo.com/',
    platform: 'Vimeo',
  },
  {
    id: 'film-como',
    title: 'Tara & Vikram — Morning on Como',
    location: 'Lake Como',
    year: '2026',
    duration: '02:56',
    thumbnail: '/src/assets/images/story_tara_vikram_1798618548743.jpg',
    thumbnailAlt: 'Film still of misty Lake Como terrace elopement at dawn',
    objectPosition: 'center 30%',
    videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
    platform: 'YouTube',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'wedding',
    number: '01',
    title: 'Wedding',
    description:
      'Complete multi-day documentary photography and optional cinema films tailored to intimate gatherings and grand destination celebrations.',
    deliverables: 'Full weekend coverage · Curated online archive · Heirloom linen album',
    note: 'Pricing on request',
  },
  {
    id: 'bridal',
    number: '02',
    title: 'Bridal & Pre-Wedding',
    description:
      'Dedicated bride-side solo portrait coverage and unhurried pre-wedding editorials shot in natural window light and timeless locations.',
    deliverables: 'Dedicated bridal photographer · Styling guidance · Fine-art gallery',
    note: 'Pricing on request',
  },
  {
    id: 'portraits',
    number: '03',
    title: 'Portraits',
    description:
      'Timeless couple, family, and creative portraits photographed with minimal art direction and archival print-ready finishing.',
    deliverables: 'Private studio or on-location · Print-ready high-resolution plates',
    note: 'Pricing on request',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'We barely noticed a camera all weekend, yet every single glance between our parents and friends somehow made it into the gallery. Opening those frames felt like reliving Udaipur in slow motion.',
    author: 'Aisha & Rohan Malhotra',
    location: 'Udaipur',
    event: 'Three-day Palace Wedding',
  },
  {
    id: 't2',
    quote:
      'The solo getting-ready portraits meant the world to me. Every frame of my dupatta, my mother’s hands, and the morning light felt straight out of a vintage magazine.',
    author: 'Rhea Kapoor',
    location: 'Udaipur',
    event: 'Bridal Solo Coverage',
  },
  {
    id: 't3',
    quote:
      'Calm, unobtrusive, and impossibly thoughtful from our very first call. Sharing the digital lookbook with our family abroad brought everyone to tears within minutes.',
    author: 'Tara & Vikram Nair',
    location: 'Lake Como',
    event: 'Intimate Dawn Elopement',
  },
];
