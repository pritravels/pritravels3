import heroEllaImg from '../assets/images/hero_ella_highlands_1796647771367.jpg';
import sigiriyaImg from '../assets/images/sigiriya_lion_rock_1796647772444.jpg';
import galleFortImg from '../assets/images/galle_fort_coast_1796647771399.jpg';
import yalaLeopardImg from '../assets/images/yala_leopard_safari_1796647772638.jpg';
import teaHighlandsImg from '../assets/images/ceylon_tea_highlands_1796647772253.jpg';
import mirissaBeachImg from '../assets/images/mirissa_tropical_beach_1796647772358.jpg';

export type CurrencyCode = 'USD' | 'LKR' | 'EUR';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateFromUSD: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: { code: 'USD', symbol: '$', rateFromUSD: 1 },
  LKR: { code: 'LKR', symbol: 'LKR ', rateFromUSD: 298 },
  EUR: { code: 'EUR', symbol: '€', rateFromUSD: 0.92 },
};

export function formatPrice(amountUSD: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  const converted = Math.round(amountUSD * cfg.rateFromUSD);
  if (currency === 'LKR') {
    const roundedLkr = Math.round(converted / 500) * 500;
    return `${cfg.symbol}${roundedLkr.toLocaleString('en-US')}`;
  }
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export const BRAND_ASSETS = {
  logo: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvIUL6nLmTf82IWwQ6Bx9dGPkBcVDQMLPdqCuPPIyerj9XUiFjcQP75_P5KOMCiZ3-QgaZOxjoIzGKlUWPUgD0DciPQ_u78sIRhjdO5avxIaIOqKGJTtI6rUt9-MGw3342vm9KLFW6pWTgJfI0GwVCO7BKbyyx91nE2aXGZ3OxSOX8hveHS75TwHDSp8oItmSiRzHxPHA1Dfxu6xgd7RS16ZfSKi57Jo184-huqyY',
  profileAvatar:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAHVjSRx5kDn16q39gynrFajkibuk-QcfQ4reiblYEUTf_g28bisLi6deWyTYks_yyuFsOTlBkRBGFbvFu4OmUQalE6v1qJSorfmJXg1-JuMjKfb8IO-JVCqCHsxyVoYGD3_vIz59a9pFmrrVQvyVWQMRBnNILbms0eoUTXqZxy0QRxOFzej39m9opsNIf4GqwFzplYyv3K0XVlxu1gZg9elup7iG_F1cFbG54xNzs',
  heroElla: heroEllaImg,
  sigiriya: sigiriyaImg,
  galleFort: galleFortImg,
  yalaLeopard: yalaLeopardImg,
  teaHighlands: teaHighlandsImg,
  mirissaBeach: mirissaBeachImg,
};

export interface Destination {
  id: string;
  name: string;
  displayTitle: string;
  badge: string;
  meta: string;
  summary: string;
  image: string;
  featured?: boolean;
  regionKey: 'highlands' | 'triangle' | 'coast' | 'wildlife';
  bestSeason: string;
  driveTimeFromColombo: string;
  highlights: string[];
  curatedStays: string[];
  matchingTourIds: string[];
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'ella',
    name: 'Ella',
    displayTitle: 'Ella & The Nine Arch Bridge',
    badge: 'Highlands',
    meta: '1,041m Elevation',
    summary:
      'Misty mountain trails, emerald tea plantations, hidden cold-water waterfalls, and the iconic colonial viaduct.',
    image: BRAND_ASSETS.heroElla,
    featured: true,
    regionKey: 'highlands',
    bestSeason: 'January – May & July – September',
    driveTimeFromColombo: '5.5 hrs (or scenic highland rail)',
    highlights: [
      'Dawn walk across the Nine Arch Bridge before the morning Blue Train passes',
      'Guided ridge hike up Ella Rock and Little Adam’s Peak through cloud mist',
      'Private tasting at a biodynamic highland tea estate',
      'Secluded dip at Ravana and Diyaluma upper natural rock pools',
    ],
    curatedStays: ['Nine Skies Demodara', '98 Acres Resort & Spa', 'Camellia Hills Hatton'],
    matchingTourIds: ['sri-lanka-highlights', 'island-escape'],
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya',
    displayTitle: 'Sigiriya',
    badge: 'UNESCO Heritage',
    meta: 'Cultural Triangle',
    summary: 'Ancient 5th-century citadel and sky palace rising above the emerald canopy.',
    image: BRAND_ASSETS.sigiriya,
    regionKey: 'triangle',
    bestSeason: 'Year-round (peak dry: Feb – Sep)',
    driveTimeFromColombo: '3.5 hrs',
    highlights: [
      'Early-morning private ascent of King Kashyapa’s Lion Rock with an archaeologist',
      'Golden-hour climb of neighbouring Pidurangala Rock for panoramic jungle views',
      'Late-afternoon wild elephant gathering along Minneriya or Kaudulla reservoirs',
    ],
    curatedStays: ['Water Garden Sigiriya', 'Ulagalla by Uga Escapes', 'Aliya Resort & Spa'],
    matchingTourIds: ['sri-lanka-highlights', 'cultural-heritage'],
  },
  {
    id: 'galle-fort',
    name: 'Galle Fort',
    displayTitle: 'Galle Fort',
    badge: 'Southern Bastion',
    meta: '17th-Century UNESCO Fort',
    summary: '17th-century ramparts, artisan jewelry ateliers, and restored spice merchant villas.',
    image: BRAND_ASSETS.galleFort,
    regionKey: 'coast',
    bestSeason: 'December – April',
    driveTimeFromColombo: '2 hrs via Southern Expressway',
    highlights: [
      'Sunset rampart walk with a resident architectural historian',
      'Bespoke Ceylon sapphire & handloom textile ateliers along Pedlar Street',
      'Private courtyard crab & hoppers dinner in a restored Dutch townhouse',
    ],
    curatedStays: ['Amangalla', 'Galle Fort Hotel', 'Fort Bazaar'],
    matchingTourIds: ['sri-lanka-highlights', 'island-escape'],
  },
  {
    id: 'kandy',
    name: 'Kandy',
    displayTitle: 'Kandy',
    badge: 'Sacred Kingdom',
    meta: 'Royal Capital',
    summary: 'Royal botanical gardens and the revered Temple of the Tooth.',
    image: BRAND_ASSETS.sigiriya,
    regionKey: 'triangle',
    bestSeason: 'December – April & August Esala Perahera',
    driveTimeFromColombo: '3 hrs',
    highlights: [
      'Evening Thevava drumming ceremony at Sri Dalada Maligawa (Temple of the Tooth)',
      'Private stroll through the Royal Botanical Gardens of Peradeniya',
      'Artisan heritage walk in traditional brass & woodcarving villages',
    ],
    curatedStays: ['Kings Pavilion Kandy', 'Theva Residency', 'Santani Wellness Resort'],
    matchingTourIds: ['sri-lanka-highlights', 'cultural-heritage'],
  },
  {
    id: 'yala',
    name: 'Yala National Park',
    displayTitle: 'Yala National Park',
    badge: 'Wild Frontier',
    meta: 'Block I & V Leopard Sanctuary',
    summary: 'Dense coastal scrub harboring the world’s highest leopard density.',
    image: BRAND_ASSETS.yalaLeopard,
    regionKey: 'wildlife',
    bestSeason: 'February – July (Peak dry waterhole sightings)',
    driveTimeFromColombo: '4.5 hrs',
    highlights: [
      'Private dawn & dusk 4x4 safari drives with master Sri Lankan leopard trackers',
      'Sloth bear, painted stork, and mugger crocodile sightings along coastal lagoons',
      'Champagne bush breakfast overlooking wild elephant corridors',
    ],
    curatedStays: ['Wild Coast Tented Lodge', 'Chena Huts by Uga', 'Leopard Trails Yala'],
    matchingTourIds: ['island-escape', 'wild-sri-lanka'],
  },
  {
    id: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    displayTitle: 'Nuwara Eliya',
    badge: 'Little England',
    meta: '1,868m Tea Country',
    summary: 'Cascading waterfalls, crisp mountain air, and premier single-origin tea estates.',
    image: BRAND_ASSETS.teaHighlands,
    regionKey: 'highlands',
    bestSeason: 'January – May',
    driveTimeFromColombo: '5 hrs',
    highlights: [
      'Horton Plains cloud-forest trek to World’s End escarpment at sunrise',
      'Private tea planter’s tasting inside an authentic 19th-century tea factory',
      'Fireside Ceylon high tea in a restored colonial planter’s bungalow',
    ],
    curatedStays: ['Ceylon Tea Trails', 'Goatfell Nuwara Eliya', 'The Grand Hotel Heritage Wing'],
    matchingTourIds: ['sri-lanka-highlights', 'island-escape'],
  },
  {
    id: 'mirissa',
    name: 'Mirissa',
    displayTitle: 'Mirissa',
    badge: 'Coastal Haven',
    meta: 'Southern Indian Ocean',
    summary: 'Blue whale maritime expeditions, sunset palm hills, and secluded golden sands.',
    image: BRAND_ASSETS.mirissaBeach,
    regionKey: 'coast',
    bestSeason: 'November – April',
    driveTimeFromColombo: '2.5 hrs',
    highlights: [
      'Ethical private catamaran charter for Blue & Sperm whale encounters',
      'Sunset drinks overlooking Coconut Tree Hill and Secret Beach cove',
      'Morning surf sessions at neighboring Weligama bay',
    ],
    curatedStays: ['Cape Weligama', 'Sri Sharavi Beach Villas', 'Malabar Hill Dikwella'],
    matchingTourIds: ['island-escape'],
  },
];

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  description: string;
  stay: string;
}

export type TourCategory = 'All Expeditions' | 'Heritage & Culture' | 'Wildlife Safari' | 'Scenic Highlands';

export interface TourPackage {
  id: string;
  title: string;
  badge: string;
  badgeVariant: 'secondary' | 'tertiary' | 'primary-container' | 'surface-highest';
  durationLabel: string;
  days: number;
  nights: number;
  rating: number;
  reviews: number;
  routeSummary: string;
  perks: string[];
  priceUSD: number;
  luxurySupplementUSD: number;
  image: string;
  categories: TourCategory[];
  regions: Array<'highlands' | 'triangle' | 'coast' | 'wildlife'>;
  experienceTags: Array<'bespoke' | 'safari' | 'honeymoon' | 'heritage'>;
  overview: string;
  inclusions: string[];
  itinerary: ItineraryDay[];
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'sri-lanka-highlights',
    title: 'Sri Lanka Highlights',
    badge: 'Most Popular',
    badgeVariant: 'secondary',
    durationLabel: '7 Days / 6 Nights',
    days: 7,
    nights: 6,
    rating: 4.98,
    reviews: 142,
    routeSummary: 'Colombo • Sigiriya Rock • Kandy • Scenic Train • Ella • Galle Fort',
    perks: ['5-Star & Boutique Heritage Stays', 'Chauffeur & 1st Class Scenic Train'],
    priceUSD: 1250,
    luxurySupplementUSD: 680,
    image: BRAND_ASSETS.teaHighlands,
    categories: ['Heritage & Culture', 'Scenic Highlands'],
    regions: ['triangle', 'highlands', 'coast'],
    experienceTags: ['bespoke', 'heritage'],
    overview:
      'Our signature grand arc across Sri Lanka’s most celebrated landscapes—pairing 5th-century sky fortresses and sacred royal temples with misty tea country rails and Dutch colonial ramparts.',
    inclusions: [
      'Private climate-controlled SUV or luxury van with veteran English-fluent chauffeur-guide',
      '6 nights at handpicked 5-star & boutique heritage properties with daily breakfast',
      'Reserved 1st-class scenic train tickets from Kandy/Nanu Oya to Ella',
      'Private UNESCO site entrance logistics and cold-towel airport VIP welcome',
      '24/7 Colombo & Galle WhatsApp concierge support',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival in Colombo & Transfer to the Cultural Triangle',
        location: 'Negombo / Sigiriya',
        description:
          'VIP airport meet-and-greet followed by a comfortable private drive north into the tranquil forest plains surrounding Sigiriya.',
        stay: 'Water Garden Sigiriya (or Boutique Villa)',
      },
      {
        day: 2,
        title: 'Lion Rock Fortress & Minneriya Elephant Gathering',
        location: 'Sigiriya & Minneriya',
        description:
          'Beat the sun climbing the 5th-century Lion Rock citadel with a local historian, then set out by private 4x4 for afternoon wild elephant sightings.',
        stay: 'Water Garden Sigiriya',
      },
      {
        day: 3,
        title: 'Spice Gardens of Matale & Sacred Kandy',
        location: 'Kandy',
        description:
          'Private organic spice estate walk en route to the hill capital. Evening attendance at the Temple of the Sacred Tooth Relic puja ceremony.',
        stay: 'Kings Pavilion Kandy',
      },
      {
        day: 4,
        title: 'Highland Tea Estates & Planter’s Bungalow',
        location: 'Nuwara Eliya / Hatton',
        description:
          'Ascend past cascading Ramboda waterfalls into emerald tea country for a single-origin factory cupping and fireside afternoon tea.',
        stay: 'Nine Skies / Tea Estate Bungalow',
      },
      {
        day: 5,
        title: 'Scenic Mountain Rail to Ella & Nine Arch Bridge',
        location: 'Ella',
        description:
          'Board the iconic blue mountain train through eucalyptus ridges and cloud valleys before a golden-hour walk along the Nine Arch Bridge.',
        stay: '98 Acres Resort & Spa',
      },
      {
        day: 6,
        title: 'Southward Descent to Galle Dutch Fort',
        location: 'Galle Fort',
        description:
          'Descend from the highlands to the Indian Ocean coast. Walk the 17th-century coral-stone ramparts at dusk with a heritage specialist.',
        stay: 'Galle Fort Hotel',
      },
      {
        day: 7,
        title: 'Artisan Mornings & Colombo Departure',
        location: 'Galle – Colombo Airport',
        description:
          'Leisurely tropical breakfast inside the fort, optional Colombo architectural stop, and seamless highway transfer for your flight.',
        stay: 'Departure',
      },
    ],
  },
  {
    id: 'island-escape',
    title: 'Island Escape: Mountain to Coast',
    badge: 'Best for Couples',
    badgeVariant: 'tertiary',
    durationLabel: '10 Days / 9 Nights',
    days: 10,
    nights: 9,
    rating: 5.0,
    reviews: 98,
    routeSummary: 'Cultural Triangle • Tea Valleys • Yala Safari • Mirissa & Bentota',
    perks: ['Private Oceanfront Villa Resets', 'Private Sunset Catamaran Cruise'],
    priceUSD: 1890,
    luxurySupplementUSD: 950,
    image: BRAND_ASSETS.mirissaBeach,
    categories: ['Scenic Highlands', 'Wildlife Safari'],
    regions: ['triangle', 'highlands', 'wildlife', 'coast'],
    experienceTags: ['honeymoon', 'bespoke', 'safari'],
    overview:
      'Designed at an unhurried romantic cadence—moving from lantern-lit dinners in ancient Dambulla to misty Hatton tea bungalows, luxury tented Yala safaris, and secluded southern ocean villas.',
    inclusions: [
      '9 nights across intimate boutique villas, tea bungalows & oceanfront retreats',
      'Private luxury chauffeur-driven SUV throughout the island',
      'Private Yala National Park 4x4 leopard safari with bush breakfast',
      'Private sunset catamaran sail along the Weligama / Mirissa headland',
      'Couples Ayurveda spa ritual and candlelit beach dining experience',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Welcome to Ceylon & Coastal Tranquility',
        location: 'Negombo Lagoon',
        description: 'Gentle post-flight rest in a boutique lagoon sanctuary with tropical fruit and sea breeze.',
        stay: 'The Wallawwa',
      },
      {
        day: 2,
        title: 'Sigiriya Citadel & Village Sunset',
        location: 'Sigiriya',
        description: 'Private lakeside ascent and afternoon canoe excursion across tranquil lotus-filled tanks.',
        stay: 'Ulagalla by Uga Escapes',
      },
      {
        day: 3,
        title: 'Dambulla Caves & Kandy Royal Heritage',
        location: 'Kandy',
        description: 'Explore golden Buddha cave frescoes before settling into a private hillside residence overlooking Kandy.',
        stay: 'Theva Residency',
      },
      {
        day: 4,
        title: 'Into the Hatton Tea Valleys',
        location: 'Hatton / Castlereagh Reservoir',
        description: 'Private tea trails transfer to a historic colonial planter’s bungalow surrounded by manicured emerald hills.',
        stay: 'Ceylon Tea Trails',
      },
      {
        day: 5,
        title: 'Slow Highland Morning & Tea Cupping',
        location: 'Hatton',
        description: 'Kayak on Castlereagh Lake, enjoy private estate picnics, and savor gourmet four-course highland dining.',
        stay: 'Ceylon Tea Trails',
      },
      {
        day: 6,
        title: 'Ella Ridge & Scenic Viaduct',
        location: 'Ella',
        description: 'First-class highland rail passage to Ella with private lunch overlooking the Nine Arch Bridge.',
        stay: 'Nine Skies Demodara',
      },
      {
        day: 7,
        title: 'Wild Coast Tented Lodge & Dusk Safari',
        location: 'Yala National Park',
        description: 'Arrive at your luxury cocoon tented camp where the jungle meets the Indian Ocean surf.',
        stay: 'Wild Coast Tented Lodge',
      },
      {
        day: 8,
        title: 'Dawn Leopard Tracking & Southern Riviera',
        location: 'Yala – Mirissa / Weligama',
        description: 'Early morning safari drive before heading west to your clifftop ocean villa in Weligama.',
        stay: 'Cape Weligama',
      },
      {
        day: 9,
        title: 'Private Sunset Catamaran & Galle Fort',
        location: 'Mirissa & Galle Fort',
        description: 'Afternoon private sail along the southern coast, capped with a sunset dinner on Galle Fort ramparts.',
        stay: 'Cape Weligama',
      },
      {
        day: 10,
        title: 'Coastal Morning & Airport Transfer',
        location: 'Bentota – Colombo Airport',
        description: 'Unrushed breakfast overlooking the cliffs and expressway transfer for your departure flight.',
        stay: 'Departure',
      },
    ],
  },
  {
    id: 'wild-sri-lanka',
    title: 'Wild Sri Lanka Safari',
    badge: 'Wildlife Specialist',
    badgeVariant: 'primary-container',
    durationLabel: '6 Days / 5 Nights',
    days: 6,
    nights: 5,
    rating: 4.95,
    reviews: 86,
    routeSummary: 'Udawalawe Elephants • Yala Leopards • Bundala Birds • Sinharaja',
    perks: ['Luxury Tented Camps under Stars', 'Master Naturalist Tracker Included'],
    priceUSD: 1420,
    luxurySupplementUSD: 720,
    image: BRAND_ASSETS.yalaLeopard,
    categories: ['Wildlife Safari'],
    regions: ['wildlife'],
    experienceTags: ['safari', 'bespoke'],
    overview:
      'Built for wildlife enthusiasts and photographers—combining Sri Lanka’s premier big-game parks with the UNESCO Sinharaja primary rainforest and a dedicated naturalist tracker.',
    inclusions: [
      '5 nights in luxury eco-tented camps and rainforest lodges',
      '6 private open-top 4x4 safari game drives with master leopard & birding trackers',
      'All national park permits, conservation fees, and chilled safari refreshments',
      'Guided Sinharaja UNESCO cloud-rainforest trek with endemic birding specialist',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Colombo to Udawalawe Savannah',
        location: 'Udawalawe',
        description: 'Transfer south-east to Udawalawe for your first afternoon 4x4 drive among herds of wild Asian elephants.',
        stay: 'Kulu Safaris Luxury Tented Camp',
      },
      {
        day: 2,
        title: 'Morning Elephant Transit & Yala Wilderness',
        location: 'Yala National Park',
        description: 'Early visit to the Elephant Transit Home before entering Yala’s coastal leopard territory for dusk tracking.',
        stay: 'Leopard Trails Yala',
      },
      {
        day: 3,
        title: 'Full-Day Yala Block I & V Leopard Expedition',
        location: 'Yala National Park',
        description: 'Dawn-to-dusk customized photographic safari targeting granite outcrops favored by Sri Lankan leopards and sloth bears.',
        stay: 'Leopard Trails Yala',
      },
      {
        day: 4,
        title: 'Bundala Wetlands & Migratory Flamingos',
        location: 'Bundala – Sinharaja',
        description: 'Morning coastal lagoon birding in Bundala Ramsar Wetland before ascending into the lush Sinharaja rainforest canopy.',
        stay: 'Rainforest Eco Lodge',
      },
      {
        day: 5,
        title: 'Sinharaja UNESCO Rainforest Endemics',
        location: 'Sinharaja Forest Reserve',
        description: 'Guided dawn trek through primary lowland rainforest in search of blue magpies, purple-faced langurs, and waterfalls.',
        stay: 'Rainforest Eco Lodge',
      },
      {
        day: 6,
        title: 'Galle Coast Lunch & Departure',
        location: 'Galle – Colombo',
        description: 'Coastal highway return via Galle Fort for a farewell seafood lunch before your evening flight.',
        stay: 'Departure',
      },
    ],
  },
  {
    id: 'cultural-heritage',
    title: 'Cultural Heritage Journey',
    badge: 'Archaeological Deep-Dive',
    badgeVariant: 'surface-highest',
    durationLabel: '5 Days / 4 Nights',
    days: 5,
    nights: 4,
    rating: 4.92,
    reviews: 64,
    routeSummary: 'Anuradhapura • Polonnaruwa • Dambulla Caves • Kandy',
    perks: ['VIP Access to Sacred Ceremonies', 'Expert Architectural Historian Guide'],
    priceUSD: 980,
    luxurySupplementUSD: 490,
    image: BRAND_ASSETS.sigiriya,
    categories: ['Heritage & Culture'],
    regions: ['triangle'],
    experienceTags: ['heritage', 'bespoke'],
    overview:
      'Trace 2,500 years of Sinhalese hydraulic civilization, giant brick stupas, rock-carved Buddhas, and living monastic traditions alongside an accredited Sri Lankan historian.',
    inclusions: [
      '4 nights in tranquil heritage resorts within the Cultural Triangle and Kandy',
      'Dedicated architectural historian guide + private chauffeur vehicle',
      'All UNESCO Cultural Triangle site passes (Anuradhapura, Polonnaruwa, Sigiriya, Dambulla)',
      'Traditional clay-pot village lunch and private temple offering arrangement',
    ],
    itinerary: [
      {
        day: 1,
        title: 'Sacred Anuradhapura & Jaya Sri Maha Bodhi',
        location: 'Anuradhapura',
        description:
          'Journey to the ancient northern capital to witness the 2,300-year-old Sacred Bodhi Tree and Ruwanwelisaya Stupa at sunset.',
        stay: 'Ulagalla by Uga Escapes',
      },
      {
        day: 2,
        title: 'Medieval Polonnaruwa & Gal Vihara',
        location: 'Polonnaruwa',
        description:
          'Cycle or ride privately through the 12th-century royal gardens, council chambers, and colossal granite-carved Buddhas of Gal Vihara.',
        stay: 'Ulagalla by Uga Escapes',
      },
      {
        day: 3,
        title: 'Sigiriya Sky Palace & Dambulla Cave Temple',
        location: 'Sigiriya & Dambulla',
        description:
          'Morning climb of Sigiriya frescoes followed by afternoon exploration of Dambulla’s five painted rock sanctuaries.',
        stay: 'Aliya Resort & Spa',
      },
      {
        day: 4,
        title: 'Matale Aluvihara & Temple of the Tooth',
        location: 'Kandy',
        description:
          'Visit the historic cave monastery where Buddhist scriptures were first inscribed, before experiencing Kandy’s sacred evening drums.',
        stay: 'Kings Pavilion Kandy',
      },
      {
        day: 5,
        title: 'Peradeniya Royal Gardens & Departure',
        location: 'Kandy – Colombo',
        description:
          'Morning botanical stroll beneath giant bamboo groves and historic orchid houses before returning to Colombo.',
        stay: 'Departure',
      },
    ],
  },
];

export interface ExperienceItem {
  id: string;
  emoji: string;
  title: string;
  description: string;
  locations: string;
  iconBgClass: string;
  duration: string;
  bestMonths: string;
  insiderNote: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'wildlife-safari',
    emoji: '🐘',
    title: 'Wildlife Safari',
    description:
      'Private open-top 4x4 safaris in Yala, Udawalawe & Wilpattu led by certified wildlife naturalists.',
    locations: 'Yala • Minneriya',
    iconBgClass: 'bg-secondary-container text-on-secondary-container',
    duration: 'Half-day or Full-day private 4x4',
    bestMonths: 'Feb – Jul (Yala) · Jul – Oct (Minneriya)',
    insiderNote:
      'We coordinate quiet secondary entry gates and seasoned trackers who read alarm calls rather than chasing jeep crowds.',
  },
  {
    id: 'mountain-treks',
    emoji: '🏔️',
    title: 'Mountain Adventures',
    description:
      'Sunrise hikes to Little Adam’s Peak, Ella Rock, and the mist-laden Knuckles Mountain Forest Reserve.',
    locations: 'Ella • Knuckles',
    iconBgClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    duration: '3 – 6 hours guided trek',
    bestMonths: 'Jan – May & Jul – Sep',
    insiderNote:
      'Begin at 5:30 AM with fresh flasks of ginger Ceylon tea to reach ridge viewpoints just as clouds part over the valleys.',
  },
  {
    id: 'beach-escapes',
    emoji: '🌊',
    title: 'Secluded Beach Escapes',
    description:
      'Undiscovered coves, sea turtle nesting shores in Tangalle, and pristine white-sand sanctuaries in Nilaveli.',
    locations: 'Tangalle • Mirissa',
    iconBgClass: 'bg-surface-container-high text-secondary',
    duration: '2 – 4 days coastal reset',
    bestMonths: 'Nov – Apr (South) · May – Sep (East)',
    insiderNote:
      'Sri Lanka’s dual-monsoon rhythm guarantees sunlit, calm swimming bays somewhere on the island every single month of the year.',
  },
  {
    id: 'tea-plantation',
    emoji: '🍃',
    title: 'Tea Plantation Heritage',
    description:
      'Pluck two leaves and a bud alongside master harvesters, followed by vintage factory cuppings in Hatton.',
    locations: 'Hatton • Nuwara Eliya',
    iconBgClass: 'bg-primary-fixed text-on-primary-fixed',
    duration: 'Half-day estate immersion',
    bestMonths: 'Year-round',
    insiderNote:
      'Taste rare Silver Tips white tea straight from the drying loft inside a working 1890s timber tea factory.',
  },
  {
    id: 'sacred-heritage',
    emoji: '🏛️',
    title: 'Living Sacred Heritage',
    description:
      'Monastic cave frescoes in Dambulla, private evening puja ceremonies, and sacred Bodhi tree blessings.',
    locations: 'Anuradhapura • Sigiriya',
    iconBgClass: 'bg-surface-container-highest text-primary',
    duration: 'Full-day curated heritage route',
    bestMonths: 'Year-round',
    insiderNote:
      'Includes white temple-appropriate linen wraps and respectful private introductions to local temple custodians.',
  },
  {
    id: 'scenic-rail',
    emoji: '🚂',
    title: 'Scenic Mountain Rail',
    description:
      'Reserved first-class observation carriages through eucalyptus forests, misty valleys, and tea bridges.',
    locations: 'Kandy to Ella Route',
    iconBgClass: 'bg-secondary-container text-on-secondary-container',
    duration: '3.5 – 6 hours scenic sector',
    bestMonths: 'Year-round',
    insiderNote:
      'We pair your reserved rail sector with your chauffeur meeting you directly at the destination station with your luggage.',
  },
  {
    id: 'culinary-secrets',
    emoji: '🍛',
    title: 'Clay Pot Culinary Masterclass',
    description:
      'Traditional woodfire cooking masterclasses with village grandmothers, grinding whole cardamom & coconut.',
    locations: 'Galle • Habarana',
    iconBgClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    duration: '3 hours market-to-hearth',
    bestMonths: 'Year-round',
    insiderNote:
      'Learn the exact balance of roasted Sri Lankan curry powder, goraka, and fresh coconut milk over crackling cinnamon wood.',
  },
  {
    id: 'surfing-ocean',
    emoji: '🏄',
    title: 'Surfing & Ocean Expeditions',
    description:
      'World-class point breaks in Arugam Bay, gentle beginner longboard swells in Weligama, and reef snorkeling.',
    locations: 'Arugam Bay • Weligama',
    iconBgClass: 'bg-surface-container-high text-secondary',
    duration: '2 hours – multi-day coaching',
    bestMonths: 'Nov – Apr (Weligama) · May – Oct (Arugam Bay)',
    insiderNote:
      'Paired with ISA-certified local surf instructors and ethical marine biologists for seasonal whale expeditions.',
  },
];

export interface TravelGuideArticle {
  id: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  author: string;
  authorRole: string;
  sections: { heading: string; body: string }[];
  quickTips: string[];
}

export const TRAVEL_GUIDES: TravelGuideArticle[] = [
  {
    id: 'best-places-2026',
    category: 'Itinerary Guide',
    date: 'March 2026',
    readTime: '7 min read',
    title: 'Best Places to Visit in Sri Lanka (2026 Edition)',
    excerpt:
      "From the remote beaches of Nilaveli to the dramatic escarpment of World's End in Horton Plains.",
    image: BRAND_ASSETS.sigiriya,
    author: 'Kavinda Perera',
    authorRole: 'Lead Journey Architect, PRI Travels',
    sections: [
      {
        heading: '1. The Ancient North: Sigiriya & Polonnaruwa',
        body: 'Rising 200 meters from emerald dry-zone forest, Sigiriya remains Sri Lanka’s most arresting architectural feat. Arrive at 6:30 AM before heat settles over the water gardens, then pair your climb with cycling the tranquil ruins of Polonnaruwa.',
      },
      {
        heading: '2. Emerald Ridges: Hatton, Nuwara Eliya & Ella',
        body: 'Sri Lanka’s central highlands feel worlds away from the tropical coast. Morning mist curls over century-old tea bushes, waterfall pools run crystal cold, and the mountain railway links quiet colonial bungalows to dramatic valley viewpoints.',
      },
      {
        heading: '3. Wild South & Bastion Ramparts',
        body: 'Conclude your circuit where Sri Lankan wilderness meets Indian Ocean breeze—tracking leopards along Yala’s coastal lagoons before unwinding inside the cobblestone alleys of 17th-century Galle Fort.',
      },
    ],
    quickTips: [
      'Pack a light merino layer for highland mornings in Nuwara Eliya and Horton Plains.',
      'Limit overland drives to 3.5 hours per day so every afternoon leaves time to breathe.',
      'Book 1st-class highland rail seats 30 days ahead through a licensed local operator.',
    ],
  },
  {
    id: 'weather-monsoon-guide',
    category: 'Weather & Seasons',
    date: 'February 2026',
    readTime: '5 min read',
    title: 'Best Time to Visit Sri Lanka: Weather & Monsoon Guide',
    excerpt:
      'Understanding the two distinct microclimates to ensure clear skies throughout your trip.',
    image: BRAND_ASSETS.galleFort,
    author: 'Nethmi Fernando',
    authorRole: 'Colombo Concierge Director',
    sections: [
      {
        heading: 'December to April: West, South & Hill Country Peak',
        body: 'The Maha monsoon recedes from the south-west coast, delivering calm turquoise seas in Galle, Mirissa, and Tangalle alongside crisp, clear mornings across Ella and Kandy.',
      },
      {
        heading: 'May to September: East Coast & Elephant Gatherings',
        body: 'While brief afternoon showers refresh the southwest, the northeast coast—Trincomalee, Nilaveli, Pasikudah, and Arugam Bay—basks in sunshine, while hundreds of wild elephants gather at Minneriya.',
      },
    ],
    quickTips: [
      'Sri Lanka is a true 12-month island—simply match your coastal stay to the active dry coast.',
      'Shoulder months (April & September) deliver lush green hills and quieter national parks.',
    ],
  },
  {
    id: 'sri-lankan-food',
    category: 'Culinary Story',
    date: 'January 2026',
    readTime: '6 min read',
    title: 'Sri Lankan Food You Must Try: 12 Dishes Beyond Kottu',
    excerpt:
      'Black pepper crab, freshly made egg hoppers, pol sambol, and village clay pot curries.',
    image: BRAND_ASSETS.teaHighlands,
    author: 'Dinesh Jayawardena',
    authorRole: 'Master Chauffeur-Guide & Culinary Host',
    sections: [
      {
        heading: 'Morning Rituals: Egg Hoppers & Kiribath',
        body: 'Lacy fermented rice-flour hoppers (appa) cooked in curved woks with a golden yolk at the center, paired with fiery katta sambol and fragrant Ceylon milk tea.',
      },
      {
        heading: 'Coastal Classics: Negombo Lagoon Crab & Ambul Thiyal',
        body: 'Sour fish curry (ambul thiyal) cured in smoky goraka fruit paste alongside mud crab roasted in cracked black pepper, curry leaves, and garlic.',
      },
    ],
    quickTips: [
      'Ask for "local spice level adjusted gently" if you prefer moderate heat without losing roasted spice depth.',
      'Finish every village lunch with buffalo curd and smoky kithul palm treacle.',
    ],
  },
  {
    id: 'ultimate-7-day-route',
    category: 'Master Plan',
    date: 'January 2026',
    readTime: '8 min read',
    title: 'The Ultimate 7-Day Sri Lanka Route: Highlands to Coast',
    excerpt:
      'The most efficient sequence to experience ancient Sigiriya, hill country rail, and historic Galle.',
    image: BRAND_ASSETS.heroElla,
    author: 'Kavinda Perera',
    authorRole: 'Lead Journey Architect, PRI Travels',
    sections: [
      {
        heading: 'Clockwise Flow Minimizes Mountain Backtracking',
        body: 'Starting north from Colombo Airport to Sigiriya, curving through Kandy and Nuwara Eliya, riding the train to Ella, and descending via the Southern Expressway from Galle saves over 6 hours of driving.',
      },
      {
        heading: 'Smart Luggage Logistics on Train Day',
        body: 'With a private chauffeur-guide, you travel light onto the scenic Kandy–Ella train with only a daypack while your suitcases wait safely at your highland bungalow.',
      },
    ],
    quickTips: [
      'Take the morning train from Nanu Oya to Ella—it captures the highest viaducts and waterfalls in bright morning light.',
      'Spend your final night inside Galle Fort for an effortless 2-hour highway hop to the airport.',
    ],
  },
  {
    id: 'best-beaches',
    category: 'Coastal Guide',
    date: 'December 2025',
    readTime: '4 min read',
    title: 'Best Beaches in Sri Lanka: From Mirissa to Nilaveli',
    excerpt:
      'Where to find calm swimming bays, vibrant coral reefs, and silent clifftop sanctuaries.',
    image: BRAND_ASSETS.mirissaBeach,
    author: 'Nethmi Fernando',
    authorRole: 'Colombo Concierge Director',
    sections: [
      {
        heading: 'Tangalle & Talalla: Unhurried Crescent Coves',
        body: 'Far quieter than the party beaches further west, Tangalle’s golden coves offer sea-turtle nesting walks under starlit skies and intimate boutique villas.',
      },
      {
        heading: 'Nilaveli & Pigeon Island: Glass-Clear East Coast',
        body: 'Between May and September, the northern east coast turns lagoon-flat—ideal for reef snorkeling beside blacktip reef sharks and sea turtles.',
      },
    ],
    quickTips: [
      'Always check seasonal swell flags—some southern bays have strong currents outside peak winter months.',
    ],
  },
  {
    id: 'safari-guide',
    category: 'Wildlife Fieldwork',
    date: 'November 2025',
    readTime: '6 min read',
    title: 'Sri Lanka Safari Guide: Yala vs Wilpattu vs Udawalawe',
    excerpt:
      'Detailed comparison of crowds, leopard sightings, elephant herds, and seasonal timings.',
    image: BRAND_ASSETS.yalaLeopard,
    author: 'Ruwan Silva',
    authorRole: 'Senior Safari Naturalist',
    sections: [
      {
        heading: 'Yala: Highest Leopard Density & Coastal Drama',
        body: 'Block I is legendary for leopard encounters on sun-warmed granite rocks, while Block V offers serene riverine tracks with far fewer vehicles.',
      },
      {
        heading: 'Wilpattu & Udawalawe: Wilderness Serenity vs Elephant Herds',
        body: 'Choose Wilpattu’s ancient natural villu lakes for uncrowded leopard and sloth-bear tracking, or Udawalawe’s open grasslands for guaranteed close-range wild elephant families.',
      },
    ],
    quickTips: [
      'Always opt for a full-day or 5:30 AM gate entry when predators remain active on cool sandy tracks.',
    ],
  },
];

export const CUSTOM_VIBES = [
  {
    id: 'scenic',
    label: '🌿 Scenic & Relaxed',
    routeHint: 'Kandy → Hatton Tea Bungalows → Ella → Galle Fort',
    dailyEstimateUSD: 195,
  },
  {
    id: 'safari',
    label: '🐆 Wild & Safari',
    routeHint: 'Minneriya → Udawalawe → Yala Tented Camp → Sinharaja',
    dailyEstimateUSD: 235,
  },
  {
    id: 'culture',
    label: '🏛️ Culture & Forts',
    routeHint: 'Anuradhapura → Sigiriya → Polonnaruwa → Kandy → Galle',
    dailyEstimateUSD: 185,
  },
  {
    id: 'beach',
    label: '🌊 Beach Sanctuary',
    routeHint: 'Bentota → Galle Fort → Weligama Cliff Villas → Tangalle',
    dailyEstimateUSD: 215,
  },
] as const;
