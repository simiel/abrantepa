export type MediaType = "still" | "motion";
export type GearType = "drone" | "pocket";
export type FormatType = "desktop" | "phone";

export interface VolumeChapter {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  story: string;
  locationNote: string;
  cover: string;
  stillCount: number;
  clipCount: number;
  paletteNote: string;
}

export interface ArchiveItem {
  id: string;
  title: string;
  src: string;
  phoneSrc: string;
  /** Optional real .mp4/.webm path (e.g. "/media/atlantic-gold.mp4") for native HTML5 playback */
  videoUrl?: string;
  type: MediaType;
  typeLabel: string;
  durationSec?: number;
  volumeSlug: string;
  gear: GearType;
  gearLabel: string;
  format: FormatType;
  layout: "" | "is-wide" | "is-portrait";
  description: string;
  tags: string[];
  exif: Record<string, string>;
}

export interface PricingTier {
  id: string;
  tag: string;
  name: string;
  price: string;
  numericPrice: number;
  description: string;
  featured?: boolean;
  ctaLabel: string;
  features: string[];
}

export interface WallSwatch {
  id: string;
  name: string;
  color: string;
  border: string;
}

export const VOLUMES: VolumeChapter[] = [
  {
    slug: "sun-and-salt",
    number: "VOL. 01",
    title: "Sun & Salt",
    subtitle: "Golden-hour sea cliffs & emerald Atlantic swells",
    description:
      "Golden-hour sea cliffs, emerald Atlantic swells, and warm coastal horizons captured from above and along the shore.",
    story:
      "Shot during the last twenty minutes before dusk, when raking sunlight turns dark volcanic rock warm amber and deep coastal water glows emerald-teal. Every frame in Sun & Salt is graded to bring warmth and calm salt air to your space.",
    locationNote: "Atlantic Coastline · 118m AGL & Shoreline",
    cover: "/media/01-atlantic-gold.jpg",
    stillCount: 42,
    clipCount: 9,
    paletteNote: "Warm Amber · Coastal Teal · Basalt",
  },
  {
    slug: "above-the-canopy",
    number: "VOL. 02",
    title: "Above the Canopy",
    subtitle: "Deep evergreens, autumn ochre & morning mist",
    description:
      "Deep pine greens, autumn ochre, and winding mountain roads suspended in morning mist—grounded and serene.",
    story:
      "There is a quiet geometry to forests seen straight down from 120 meters. Above the Canopy captures winding ribbons of road and drifting mountain fog in grounded forest greens and warm autumn gold.",
    locationNote: "Highland Forest Pass · 95m–120m Top-Down",
    cover: "/media/12-canopy-gold.jpg",
    stillCount: 36,
    clipCount: 7,
    paletteNote: "Forest Pine · Autumn Ochre · Mist",
  },
  {
    slug: "first-light-and-mist",
    number: "VOL. 03",
    title: "First Light & Mist",
    subtitle: "Sunrise breaking across a silent sea of clouds",
    description:
      "Sunrise breaking across a silent sea of clouds and sunlit alpine ridges—both in natural warmth and silver monochrome.",
    story:
      "Waking before dawn to catch the first warm rays piercing low valley clouds. First Light & Mist pairs expansive sunlit panoramas with intimate Pocket 4P studies and timeless monochrome interpretations.",
    locationNote: "Alpine Ridge · 145m AGL at Sunrise",
    cover: "/media/02-ridge-above-clouds.jpg",
    stillCount: 48,
    clipCount: 6,
    paletteNote: "Sunlit Ivory · Alpine Slate · Silver",
  },
  {
    slug: "living-motion-reels",
    number: "VOL. 04",
    title: "Living Motion Reels",
    subtitle: "Meditative 4K/60fps aerial glides & Pocket 4P clips",
    description:
      "Slow, meditative 4K/60fps aerial glides and Pocket 4P cinema clips built for creators, brand films, and ambient screens.",
    story:
      "Some moments only tell their full story when they breathe. Living Motion Reels gathers our smoothest 10-bit D-Log M stabilized flights and handheld cinema studies—ready for timelines, hero backgrounds, or calm ambient displays.",
    locationNote: "Multi-Location · 4K 60fps 10-Bit D-Log M",
    cover: "/media/10-golden-horizon.jpg",
    stillCount: 18,
    clipCount: 25,
    paletteNote: "Golden Horizon · Deep Earth · Motion",
  },
];

export const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "atlantic-gold",
    title: "Atlantic Gold",
    src: "/media/01-atlantic-gold.jpg",
    phoneSrc: "/media/08-golden-precipice-vertical.jpg",
    type: "motion",
    typeLabel: "4K 60FPS · 0:18",
    durationSec: 18,
    volumeSlug: "sun-and-salt",
    gear: "drone",
    gearLabel: "DJI Mini 5 Pro",
    format: "desktop",
    layout: "is-wide",
    description:
      "Slow lateral aerial glide along sun-warmed volcanic cliffs as emerald Atlantic swells roll into white seafoam.",
    tags: ["coast", "cliffs", "ocean", "golden hour", "aerial", "4k video"],
    exif: {
      Format: "4K 60fps Clip + 5K Still",
      Camera: "DJI Mini 5 Pro",
      Altitude: "118m AGL · Golden Hour",
      Profile: "10-bit D-Log M → Sunlit Earth",
      License: "Personal & Commercial Available",
    },
  },
  {
    id: "serpentine-mist",
    title: "Serpentine Mist",
    src: "/media/03-serpentine-mist.jpg",
    phoneSrc: "/media/03-serpentine-mist.jpg",
    type: "still",
    typeLabel: "PHONE 9:16",
    volumeSlug: "above-the-canopy",
    gear: "drone",
    gearLabel: "DJI Mini 5 Pro",
    format: "phone",
    layout: "is-portrait",
    description:
      "A calm top-down portrait of an autumn forest road curving gently beneath soft morning mist.",
    tags: ["forest", "road", "autumn", "mist", "top-down", "phone"],
    exif: {
      Format: "Vertical OLED 4K Still",
      Camera: "DJI Mini 5 Pro",
      Lens: "24mm · 90° Top-Down",
      Profile: "10-bit D-Log M → Canopy",
      Resolution: "2160 × 3840",
    },
  },
  {
    id: "ridge-above-clouds",
    title: "Ridge Above Clouds",
    src: "/media/02-ridge-above-clouds.jpg",
    phoneSrc: "/media/05-first-light-vertical.jpg",
    type: "motion",
    typeLabel: "4K 60FPS · 0:24",
    durationSec: 24,
    volumeSlug: "first-light-and-mist",
    gear: "drone",
    gearLabel: "DJI Mini 5 Pro",
    format: "desktop",
    layout: "",
    description:
      "Drifting gently above a sunlit sea of clouds as first morning light spills over rugged alpine ridges.",
    tags: ["mountains", "sunrise", "clouds", "fog", "aerial", "4k video"],
    exif: {
      Format: "4K 60fps Aerial Loop + 4K Still",
      Camera: "DJI Mini 5 Pro",
      Altitude: "145m AGL · Sunrise",
      Profile: "10-bit RAW / D-Log M",
      Resolution: "3840 × 2160",
    },
  },
  {
    id: "golden-horizon",
    title: "Warm Horizon Drift",
    src: "/media/10-golden-horizon.jpg",
    phoneSrc: "/media/08-golden-precipice-vertical.jpg",
    type: "still",
    typeLabel: "DESKTOP 4K",
    volumeSlug: "sun-and-salt",
    gear: "pocket",
    gearLabel: "Pocket 4P",
    format: "desktop",
    layout: "",
    description:
      "Soft gold sky meeting calm distant headlands—an unhurried, airy frame designed to open up any desktop.",
    tags: ["horizon", "gold", "ocean", "minimal", "calm", "desktop"],
    exif: {
      Format: "4K Desktop & Print Master",
      Camera: "Pocket 4P",
      Lens: "20mm Cinema · f/2.0",
      Profile: "Abrantépa Sunlit Linen Grade",
      Resolution: "3840 × 2160",
    },
  },
  {
    id: "first-light-spire",
    title: "First Light Spire",
    src: "/media/05-first-light-vertical.jpg",
    phoneSrc: "/media/05-first-light-vertical.jpg",
    type: "still",
    typeLabel: "PHONE 9:16",
    volumeSlug: "first-light-and-mist",
    gear: "drone",
    gearLabel: "DJI Mini 5 Pro",
    format: "phone",
    layout: "is-portrait",
    description:
      "Composed with generous morning sky at the top so your phone's lock-screen clock rests in quiet light.",
    tags: ["mountains", "sunrise", "vertical", "lock screen", "phone"],
    exif: {
      Format: "Vertical OLED 4K Still",
      Camera: "DJI Mini 5 Pro",
      Altitude: "140m AGL",
      Profile: "10-bit Sunlit Dawn",
      Resolution: "2160 × 3840",
    },
  },
  {
    id: "canopy-gold",
    title: "Emerald Canopy Glide",
    src: "/media/12-canopy-gold.jpg",
    phoneSrc: "/media/03-serpentine-mist.jpg",
    type: "motion",
    typeLabel: "4K 60FPS · 0:15",
    durationSec: 15,
    volumeSlug: "above-the-canopy",
    gear: "drone",
    gearLabel: "DJI Mini 5 Pro",
    format: "desktop",
    layout: "is-wide",
    description:
      "A hypnotic slow flight over deep evergreen pines and warm amber treetops—ideal for ambient screens and B-roll.",
    tags: ["forest", "green", "autumn", "aerial", "4k video", "b-roll"],
    exif: {
      Format: "4K 60fps Stock Clip + 4K Still",
      Camera: "DJI Mini 5 Pro",
      Altitude: "95m AGL",
      Profile: "10-bit Earth & Ochre Grade",
      Resolution: "3840 × 2160",
    },
  },
  {
    id: "basalt-tide",
    title: "Basalt & Whitewater",
    src: "/media/04-basalt-tide.jpg",
    phoneSrc: "/media/08-golden-precipice-vertical.jpg",
    type: "motion",
    typeLabel: "4K 60FPS · 0:12",
    durationSec: 12,
    volumeSlug: "sun-and-salt",
    gear: "pocket",
    gearLabel: "Pocket 4P",
    format: "desktop",
    layout: "",
    description:
      "Close-range Pocket 4P motion study of teal ocean surf foaming against dark volcanic stone.",
    tags: ["ocean", "waves", "teal", "pocket 4p", "4k video"],
    exif: {
      Format: "4K 60fps Handheld Cinema Clip",
      Camera: "Pocket 4P · ND16",
      Shutter: "1/120s · Stabilized",
      Profile: "10-bit Coastal Grade",
      Resolution: "3840 × 2160",
    },
  },
  {
    id: "valley-dawn",
    title: "Valley Dawn",
    src: "/media/11-valley-dawn.jpg",
    phoneSrc: "/media/05-first-light-vertical.jpg",
    type: "still",
    typeLabel: "ULTRAWIDE",
    volumeSlug: "first-light-and-mist",
    gear: "pocket",
    gearLabel: "Pocket 4P",
    format: "desktop",
    layout: "",
    description:
      "Layers of soft morning mist pooling in a pine valley beneath rising golden sunbeams.",
    tags: ["valley", "mist", "ultrawide", "morning", "desktop"],
    exif: {
      Format: "Ultrawide 21:9 + 4K Still",
      Camera: "Pocket 4P",
      Lens: "20mm · ISO 100",
      Profile: "Warm Dawn Grade",
      Resolution: "5120 × 2160",
    },
  },
  {
    id: "obsidian-peaks",
    title: "Obsidian Peaks (Noir)",
    src: "/media/06-obsidian-peaks-bw.jpg",
    phoneSrc: "/media/05-first-light-vertical.jpg",
    type: "still",
    typeLabel: "NOIR 4K",
    volumeSlug: "first-light-and-mist",
    gear: "pocket",
    gearLabel: "Pocket 4P · Noir",
    format: "desktop",
    layout: "",
    description:
      "A silver-gelatin monochrome interpretation focused purely on stone texture, atmospheric mist, and sculptural light.",
    tags: ["monochrome", "black and white", "noir", "mountains", "print"],
    exif: {
      Format: "4K Monochrome Still + Print",
      Camera: "Pocket 4P",
      Profile: "Abrantépa Silver Noir",
      Resolution: "3840 × 2160",
    },
  },
  {
    id: "golden-precipice",
    title: "Golden Precipice",
    src: "/media/08-golden-precipice-vertical.jpg",
    phoneSrc: "/media/08-golden-precipice-vertical.jpg",
    type: "still",
    typeLabel: "PHONE 9:16",
    volumeSlug: "sun-and-salt",
    gear: "pocket",
    gearLabel: "Pocket 4P",
    format: "phone",
    layout: "",
    description:
      "Raking late-afternoon light grazing coastal stone—built to bring gallery warmth to vertical OLED screens.",
    tags: ["gold", "cliff", "vertical", "phone", "lock screen"],
    exif: {
      Format: "Vertical OLED 4K Still",
      Camera: "Pocket 4P",
      Lens: "20mm · f/2.0",
      Resolution: "2160 × 3840",
    },
  },
];

export const MOTION_REELS = ARCHIVE_ITEMS.filter((item) => item.type === "motion");

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "everyday",
    tag: "For Your Everyday Screens",
    name: "The Everyday Pack",
    price: "$12",
    numericPrice: 12,
    description: "A warm introduction to Abrantépa for your laptop, desktop, and phone.",
    ctaLabel: "Get Everyday Pack — $12",
    features: [
      "50+ curated 4K/5K desktop & phone wallpapers",
      "3 bonus 4K ambient desktop video loops",
      "Mac, Windows, iPhone & Android organized folders",
      "Instant watermark-free download",
      "14-day happiness guarantee",
    ],
  },
  {
    id: "vault",
    tag: "Most Loved · Stills + 4K Footage",
    name: "The Complete Vault",
    price: "$29",
    numericPrice: 29,
    featured: true,
    description: "Every still, every 4K/60fps motion loop, Noir editions, and every future drop.",
    ctaLabel: "Unlock Complete Vault — $29",
    features: [
      "150+ 4K/5K stills (Sunlit Color + Noir Monochrome)",
      "25+ stabilized 4K/60fps aerial & Pocket 4P motion clips",
      "Ultrawide 21:9, iPad & OLED 9:16 lock screens",
      "Simiel's DJI D-Log M warm color-grading guide",
      "Lifetime access to all future monthly volumes",
      "30-day unconditional guarantee",
    ],
  },
  {
    id: "studio",
    tag: "Creators, Brands & Prints",
    name: "Creator & Brand Studio",
    price: "$89",
    numericPrice: 89,
    description: "Worldwide royalty-free commercial license for footage, stills, and fine-art prints.",
    ctaLabel: "Get Studio License — $89",
    features: [
      "Everything inside The Complete Vault",
      "Worldwide royalty-free commercial license (YouTube, web, ads, client films)",
      "High-DPI archival print masters (TIFF/PNG) for walls",
      "Signed commercial license certificate",
      "Direct priority line for custom aerial / Pocket 4P shoots",
    ],
  },
];

export const CRAFT_PILLARS = [
  {
    num: "01",
    title: "True 4K & 5K Stills",
    body: "Zero compression haze. Razor-sharp detail built for Retina MacBooks, 5K Studio Displays, and large desktop monitors.",
  },
  {
    num: "02",
    title: "4K/60fps Stock Footage",
    body: "Silky stabilized aerial glides and handheld Pocket 4P cinema loops delivered in clean, edit-ready H.265 / MP4.",
  },
  {
    num: "03",
    title: "Dedicated Phone Crops",
    body: "Individually reframed 9:16 vertical compositions so your lock-screen clock sits gracefully in open sky or mist.",
  },
  {
    num: "04",
    title: "Sunlit & Noir Moods",
    body: "Every signature frame includes both its natural golden-earth color grade and a timeless monochrome edition.",
  },
  {
    num: "05",
    title: "Print & Commercial Ready",
    body: "Upgrade to full royalty-free commercial rights for brands, YouTube, and websites—plus archival print-ready masters.",
  },
  {
    num: "06",
    title: "Growing Monthly Drops",
    body: "As Simiel explores new coastlines, cities, and valleys, Complete Vault members receive every new volume automatically.",
  },
];

export const WALL_SWATCHES: WallSwatch[] = [
  { id: "linen", name: "Warm Linen", color: "#EFE8DC", border: "#D8CEBD" },
  { id: "white", name: "Gallery White", color: "#FAF9F6", border: "#E5E2DC" },
  { id: "sage", name: "Soft Sage", color: "#DDE4DC", border: "#C4CFC3" },
  { id: "forest", name: "Deep Forest", color: "#1C372C", border: "#12261E" },
];

export const FAQS = [
  {
    q: "What exactly comes inside the Abrantépa Vault?",
    a: "You get full-resolution 4K and 5K photographs (for desktop, ultrawide, tablet, and vertical phone screens) plus stabilized 4K/60fps video clips captured on the DJI Mini 5 Pro and Pocket 4P—all organized cleanly by volume and device.",
  },
  {
    q: "Can I use the 4K video clips in my YouTube videos, website, or client work?",
    a: "Yes! The Creator & Brand Studio tier ($89 one-time) grants worldwide royalty-free commercial rights for YouTube channels, websites, brand campaigns, social reels, and client films—with no recurring subscription or per-clip fees.",
  },
  {
    q: "Are these real places and real camera captures?",
    a: "100% real. Every photograph and video clip is shot on location by Simiel Adjei using the DJI Mini 5 Pro and Pocket 4P, then lovingly color-graded from 10-bit RAW / D-Log M files.",
  },
  {
    q: "How do I receive my files and future monthly drops?",
    a: "Right after checkout, you receive a private download link by email. Complete Vault and Studio License members automatically receive email notifications and instant access whenever new volumes drop.",
  },
  {
    q: "Can I also commission custom aerial footage or fine-art prints?",
    a: "Absolutely. Reach out anytime at hello@abrantepa.com if you have a custom location, brand film, or framed fine-art print in mind.",
  },
];
