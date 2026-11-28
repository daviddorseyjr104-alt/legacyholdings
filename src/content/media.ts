import type { PlateId } from "@/components/media/plates";
import credits from "./media-credits.json";

/**
 * MEDIA MANIFEST
 * ---------------------------------------------------------------------------
 * Every image/video slot on the site is declared here.
 *
 * Current media is free-licensed (public domain, CC0, or CC BY) and was
 * sourced from Wikimedia Commons. Each file's author, source page, and license
 * live in `media-credits.json` and are shown on /credits. CC BY files REQUIRE
 * that attribution — keep /credits linked from the footer.
 *
 * `plate` is the original generative artwork used as a fallback if a file is
 * removed. To swap in commissioned media, see MEDIA.md.
 */

export type CreditKey = keyof typeof credits;

export type MediaSlot = {
  /** Describes the shot. Used as alt text / accessible label. */
  alt: string;
  /** Fallback artwork if no image/video is set. */
  plate: PlateId;
  /** Still image in /public. Also used as the video poster. */
  image?: string;
  video?: {
    webm?: string;
    mp4?: string;
    /** Smaller file for screens ≤ 767px wide. */
    mobileWebm?: string;
    mobileMp4?: string;
  };
  /** Key into media-credits.json. */
  credit?: CreditKey;
};

const m = (name: string) => `/media/${name}.jpg`;

export const heroSequence: (MediaSlot & { caption: string })[] = [
  {
    caption: "Industrial landscape at dusk",
    alt: "A refinery lit against a deep blue dusk sky, its towers and tanks glowing amber.",
    plate: "horizon",
    image: m("hero-refinery-dusk"),
    credit: "hero-refinery-dusk",
  },
  {
    caption: "Warehouse and distribution operations",
    alt: "The interior of a large distribution warehouse, with steel columns and stacked inventory receding into the distance.",
    plate: "warehouse",
    image: m("hero-warehouse"),
    credit: "hero-warehouse",
  },
  {
    caption: "Hands, tools, and craftsmanship",
    alt: "A welder at work in a dark shop, a shower of sparks around the torch.",
    plate: "workshop",
    image: m("welder-sparks"),
    credit: "welder-sparks",
  },
  {
    caption: "HVAC and mechanical services",
    alt: "A technician's hand checking the needle of a pressure gauge on a heating system.",
    plate: "rooftop",
    image: m("hvac-gauge"),
    credit: "hvac-gauge",
  },
  {
    caption: "Generations of industry",
    alt: "An archival photograph of a worker standing among the machinery of a factory hall in 1936.",
    plate: "founder",
    image: m("factory-hall-1936"),
    credit: "factory-hall-1936",
  },
];

export const legacyPanels: MediaSlot[] = [
  {
    alt: "Light and heat from an electric melting furnace in a working foundry.",
    plate: "workshop",
    image: m("foundry-furnace"),
    credit: "foundry-furnace",
  },
  {
    alt: "An archival photograph of workers and machinery in a factory hall in 1934.",
    plate: "founder",
    image: m("factory-hall-1934"),
    credit: "factory-hall-1934",
  },
  {
    alt: "Smokestacks and an industrial waterfront at dusk.",
    plate: "factory",
    image: m("sugar-refinery-dusk"),
    credit: "sugar-refinery-dusk",
  },
];

/** One per principle, in order. */
export const philosophyMedia: MediaSlot[] = [
  {
    alt: "An archival photograph of a busy manufacturing floor, rows of workers at their machines.",
    plate: "workshop",
    image: m("plant-floor"),
    credit: "plant-floor",
  },
  {
    alt: "Light and heat from an electric melting furnace in a working foundry.",
    plate: "factory",
    image: m("foundry-furnace"),
    credit: "foundry-furnace",
  },
  {
    alt: "A lone worker standing among the machinery of a 1930s factory hall.",
    plate: "office",
    image: m("factory-hall-1936"),
    credit: "factory-hall-1936",
  },
  {
    alt: "Industrial towers on a distant shoreline at dusk, reflected in still water.",
    plate: "horizon",
    image: m("dusk-reflection"),
    credit: "dusk-reflection",
  },
];

/** One per industry, in the order listed in content/site.ts. */
export const industryMedia: MediaSlot[] = [
  {
    alt: "A technician's hand on a pressure gauge in a mechanical system.",
    plate: "rooftop",
    image: m("hvac-gauge"),
    credit: "hvac-gauge",
  },
  {
    alt: "A boiler room of copper-colored pipes, valves, and mechanical equipment.",
    plate: "conduit",
    image: m("boiler-room"),
    credit: "boiler-room",
  },
  {
    alt: "Molten metal poured in a foundry.",
    plate: "factory",
    image: m("foundry-pour"),
    credit: "foundry-pour",
  },
  {
    alt: "A maintenance worker pressure-washing the facade of a commercial building.",
    plate: "facility",
    image: m("facade-maintenance"),
    credit: "facade-maintenance",
  },
  {
    alt: "The open steel structure of a loading dock and warehouse.",
    plate: "docks",
    image: m("loading-dock"),
    credit: "loading-dock",
  },
  {
    alt: "A city skyline seen through the tall windows of an office.",
    plate: "office",
    image: m("office-city-view"),
    credit: "office-city-view",
  },
];

export const visionPlate: MediaSlot = {
  alt: "Smokestacks and an industrial waterfront at dusk.",
  plate: "factory",
  image: m("sugar-refinery-dusk"),
  credit: "sugar-refinery-dusk",
};

export const ownersPlate: MediaSlot = {
  alt: "Industrial towers on a distant shoreline at dusk, reflected in still water.",
  plate: "horizon",
  image: m("dusk-reflection"),
  credit: "dusk-reflection",
};

export const mediaCredits = credits;
