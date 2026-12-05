export type ProjectCategory =
  | "documentary-film"
  | "music-videos"
  | "corporate-video"
  | "brand-commercials";

export interface ProjectCredit {
  role: string;
  name: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  year: string;
  client: string;
  location: string;
  duration: string;
  aspectRatio: string;
  cameraFormat: string;
  colorGrade: string;
  heroPoster: string;
  videoPreviewUrl: string;
  fullVideoUrl: string;
  logline: string;
  synopsis: string;
  creativeChallenge: string;
  creativeDirection: string;
  productionNotes: string[];
  credits: ProjectCredit[];
  behindTheFrames: {
    caption: string;
    imageUrl: string;
    aspect?: "landscape" | "portrait";
  }[];
  featured: boolean;
  awardNote?: string;
  quote?: {
    text: string;
    author: string;
    role: string;
  };
}

export const sampleProjects: ProjectItem[] = [
  {
    id: "proj-1",
    slug: "the-last-echo",
    title: "Coastal Dusk — Official Music Video",
    subtitle: "Atmospheric coastal music video directed and filmed by Boitumelo B Productions",
    category: "music-videos",
    categoryLabel: "Music Videos",
    year: "2024",
    client: "",
    location: "Adelaide Coast, SA",
    duration: "2m 49s",
    aspectRatio: "",
    cameraFormat: "",
    colorGrade: "Golden Hour Warmth & Coastal Tones",
    heroPoster: "/images/posters/hero-showreel.png",
    videoPreviewUrl: "/videos/hero-showreel.mp4",
    fullVideoUrl: "/videos/hero-showreel.mp4",
    logline: "An atmospheric music video exploring emotional intensity against the backdrop of the South Australian coast at golden hour.",
    synopsis: "Conceived as an evocative visual companion, this music video pairs sweeping coastal horizons with intimate, expressive performance. Filmed on location along the Adelaide coast during twilight, the visuals move fluidly between wide coastal views and close portraiture to match the rhythm of the track.",
    creativeChallenge: "Balancing rapidly fading dusk light across the water while keeping the performance grounded, intimate, and natural.",
    creativeDirection: "Mood-driven naturalism pairing rich golden hour warmth with deep coastal shadows and oceanic reflections.",
    productionNotes: [
      "Captured on location across the South Australian coastline during golden hour.",
      "Seamless transitions between open coastal scenery and expressive performance takes.",
      "Tailored colour grading to preserve authentic dusk sky gradations.",
    ],
    credits: [
      { role: "Director & Videographer", name: "Boitumelo B." },
      { role: "Editor & Colourist", name: "Boitumelo B." },
    ],
    behindTheFrames: [
      {
        caption: "Filming performance setups along the coastal shoreline at twilight.",
        imageUrl: "/images/posters/hero-showreel.png",
        aspect: "landscape",
      },
    ],
    featured: true,
    awardNote: "Featured Music Video Production",
  },
  {
    id: "proj-2",
    slug: "neon-solitude",
    title: "Neon Solitude — Studio Music Video",
    subtitle: "Atmospheric performance music video with expressive lighting and intimate focus",
    category: "music-videos",
    categoryLabel: "Music Videos",
    year: "2024",
    client: "",
    location: "Adelaide, SA",
    duration: "3m 07s",
    aspectRatio: "",
    cameraFormat: "",
    colorGrade: "Deep Violet & Cool Atmospheric Palette",
    heroPoster: "/images/posters/andrews-music-video.png",
    videoPreviewUrl: "/videos/andrews-music-video.mp4",
    fullVideoUrl: "/videos/andrews-music-video.mp4",
    logline: "A moody, atmospheric performance music video balancing ambient lighting with dynamic rhythm.",
    synopsis: "Filmed in an intimate indoor setting, this music video centres on vocal performance enveloped by deep violet hues and low-key atmospheric lighting. Smooth movement and rhythmic edits follow the song's energy to create an engaging, personal visual experience.",
    creativeChallenge: "Balancing deep ambient mood lighting while preserving clear, crisp facial detail throughout the performance.",
    creativeDirection: "Minimalist framing, moody saturation, and deliberate shadows that keep the emotional focus on the performance.",
    productionNotes: [
      "Custom ambient lighting setup casting soft violet and magenta tones.",
      "Smooth movement paced to match vocal cadences and beat transitions.",
      "Polished post-production colour finish for rich shadow texture.",
    ],
    credits: [
      { role: "Director & Videographer", name: "Boitumelo B." },
      { role: "Editor & Colourist", name: "Boitumelo B." },
    ],
    behindTheFrames: [
      {
        caption: "Testing ambient violet lighting balance during performance takes.",
        imageUrl: "/images/posters/andrews-music-video.png",
        aspect: "landscape",
      },
    ],
    featured: true,
    awardNote: "Featured Music Video Production",
  },
  {
    id: "proj-3",
    slug: "bonolo-vineyard-celebration",
    title: "Vineyard Estate Milestone Celebration",
    subtitle: "Heartfelt milestone event documented with family speeches, gratitude, and elegant styling",
    category: "documentary-film",
    categoryLabel: "Events",
    year: "2026",
    client: "",
    location: "South Australia Winery Estate",
    duration: "12m 29s",
    aspectRatio: "",
    cameraFormat: "",
    colorGrade: "Warm Sun-Drenched Naturalism",
    heroPoster: "/images/posters/bonolo-vineyard-celebration.png",
    videoPreviewUrl: "/videos/bonolo-vineyard-celebration.mp4",
    fullVideoUrl: "/videos/bonolo-vineyard-celebration.mp4",
    logline: "A heartfelt milestone celebration featuring family expressions of gratitude, refined styling, and inspiring speeches.",
    synopsis: "This event video documents a memorable milestone birthday celebration held at a South Australian winery estate, featuring warm speeches, heartfelt expressions of gratitude, and joyous family fellowship. From candid arrivals to moving toasts and shared laughter, every key moment was preserved cleanly.",
    creativeChallenge: "Capturing candid family reactions, toasts, and multi-speaker sound across indoor and outdoor reception spaces seamlessly.",
    creativeDirection: "Warm, candid, and joyous—focusing on genuine laughter, heartfelt tributes, and the elegant atmosphere of the day.",
    productionNotes: [
      "Dedicated audio capture for clear speeches and personal toasts.",
      "Discreet coverage capturing both speakers and genuine guest reactions.",
      "Natural colour finish enhancing estate sunlight and warm interior tones.",
    ],
    credits: [
      { role: "Videographer", name: "Boitumelo B." },
      { role: "Lead Editor", name: "Boitumelo B." },
    ],
    behindTheFrames: [
      {
        caption: "Capturing arrivals and outdoor celebration moments.",
        imageUrl: "/images/posters/bonolo-vineyard-celebration.png",
        aspect: "landscape",
      },
    ],
    featured: true,
    awardNote: "Featured Event Production",
  },
  {
    id: "proj-4",
    slug: "commercial-facility-showcase",
    title: "Threshold — Architectural & Space Showcase",
    subtitle: "A visual study exploring stillness, space, and clean presentation in modern environments",
    category: "corporate-video",
    categoryLabel: "Businesses & Real Estate",
    year: "2024",
    client: "",
    location: "Adelaide, SA",
    duration: "3m 41s",
    aspectRatio: "",
    cameraFormat: "",
    colorGrade: "Clean Architectural Interior",
    heroPoster: "/images/posters/commercial-facility-showcase.png",
    videoPreviewUrl: "/videos/commercial-facility-showcase.mp4",
    fullVideoUrl: "/videos/commercial-facility-showcase.mp4",
    logline: "A clean visual showcase highlighting modern interior spaces, balanced light, and measured movement.",
    synopsis: "Directed and filmed in Adelaide, this piece observes structure, flow, and quiet atmosphere within contemporary interior spaces. Deliberate pacing, smooth tracking movement, and crisp presentation demonstrate how commercial and property environments can be captured with clarity.",
    creativeChallenge: "Maintaining clean visual flow and consistent natural light across modern interior rooms and corridors.",
    creativeDirection: "Measured, steady movement, clean architectural framing, and a balanced neutral finish.",
    productionNotes: [
      "Smooth stabilised tracking movements aligned to interior sightlines.",
      "Clean interior sound and balanced natural daylight.",
      "Polished edit highlighting spatial flow and key details.",
    ],
    credits: [
      { role: "Director & Videographer", name: "Boitumelo B." },
      { role: "Editor", name: "Boitumelo B." },
    ],
    behindTheFrames: [
      {
        caption: "Framing clean interior architectural sightlines.",
        imageUrl: "/images/posters/commercial-facility-showcase.png",
        aspect: "landscape",
      },
    ],
    featured: true,
    awardNote: "Featured Space Showcase",
  },
  {
    id: "proj-5",
    slug: "mama-vero-70th-gala",
    title: "Seven Decades of Grace — Milestone Gala",
    subtitle: "A milestone 70th celebration documenting heartfelt speeches, gratitude, and festive moments",
    category: "documentary-film",
    categoryLabel: "Events",
    year: "2024",
    client: "",
    location: "Adelaide Function Centre, SA",
    duration: "28m 54s",
    aspectRatio: "",
    cameraFormat: "",
    colorGrade: "Rich Warm Amber & Gold Tablescape",
    heroPoster: "/images/posters/mama-vero-70th-gala.png",
    videoPreviewUrl: "/videos/mama-vero-70th-gala.mp4",
    fullVideoUrl: "/videos/mama-vero-70th-gala.mp4",
    logline: "A 70th milestone celebration honoring seven decades of grace with prayers of thanksgiving, joyful greetings, and lighthearted festivities.",
    synopsis: "This full-length event film documents a joyous 70th birthday gala filled with heartfelt prayer, family fellowship, speeches, and lively celebration games. Warm greetings, laughter, and meaningful tributes were recorded discreetly so family and friends can relive the evening for years to come.",
    creativeChallenge: "Documenting spontaneous multi-generational moments and speeches clearly amidst a lively banquet hall.",
    creativeDirection: "Warm, respectful, and celebratory—focusing on sincere gratitude, joy, and community fellowship.",
    productionNotes: [
      "Clear speech and room sound recording for prayers and tributes.",
      "Warm ambient coverage without distracting bright lights.",
      "Full highlight and speech pacing edited for effortless family viewing.",
    ],
    credits: [
      { role: "Videographer", name: "Boitumelo B." },
      { role: "Editor", name: "Boitumelo B." },
    ],
    behindTheFrames: [
      {
        caption: "Opening moments and banquet celebration atmosphere.",
        imageUrl: "/images/posters/mama-vero-70th-gala.png",
        aspect: "landscape",
      },
    ],
    featured: true,
    awardNote: "Featured Milestone Event",
  },
];
