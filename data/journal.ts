export type JournalCategory =
  | "businesses"
  | "real-estate"
  | "music-videos"
  | "events"
  | "process";

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: JournalCategory;
  categoryLabel: string;
  date: string;
  readTime: string;
  coverImage: string;
  videoPreviewUrl?: string;
  featured?: boolean;
  sections: {
    heading?: string;
    paragraphs: string[];
  }[];
  takeaways: string[];
}

export const journalPosts: JournalPost[] = [
  {
    id: "journal-1",
    slug: "why-good-video-starts-before-filming",
    title: "Why Good Video Starts Before the Camera Comes Out",
    excerpt:
      "Editing can polish footage, but it cannot replace what was never captured properly. Here is how clear briefing and planning protect your video investment.",
    category: "process",
    categoryLabel: "Process & Planning",
    date: "November 2026",
    readTime: "4 min read",
    coverImage: "/images/posters/clapper.jpg",
    featured: true,
    sections: [
      {
        paragraphs: [
          "One of the most common misconceptions in video production is that any rough moment can simply be rescued during editing. In reality, post-production works best when the foundations are already strong.",
          "Before a single minute of footage is recorded, taking time to align on goals, locations, timing, and key shots saves hours of guesswork and prevents expensive re-shoots.",
        ],
      },
      {
        heading: "What a Clear Project Brief Covers",
        paragraphs: [
          "A practical brief does not need complicated industry terminology. It simply answers four straightforward questions: who will watch the video, what message needs to land, where and when filming happens, and how the finished video will be used.",
          "When expectations, timelines, payments, and revision stages are agreed up front, shoot day feels calm and focused instead of rushed.",
        ],
      },
      {
        heading: "Why One Revision Stage Works So Well",
        paragraphs: [
          "Every project includes a dedicated review and revision stage after the first polished edit is delivered. Because the plan was aligned before filming, feedback stays constructive and focused on final touches rather than fixing missing scenes.",
        ],
      },
    ],
    takeaways: [
      "Clarify the purpose and target audience before locking in a shoot date.",
      "Prepare a short checklist of must-have moments, people, or spaces.",
      "Agree on deliverables, timelines, and revisions up front so there are no surprises.",
    ],
  },
  {
    id: "journal-2",
    slug: "planning-business-video-content-northern-adelaide",
    title: "How Local Businesses Can Plan Better Video Content Without the Stress",
    excerpt:
      "Running a business already takes your full attention. A simple guide to handing off filming and editing so you get consistent, professional content.",
    category: "businesses",
    categoryLabel: "Businesses",
    date: "October 2026",
    readTime: "5 min read",
    coverImage: "/images/posters/commercial-facility-showcase.png",
    videoPreviewUrl: "/videos/commercial-facility-showcase.mp4",
    featured: true,
    sections: [
      {
        paragraphs: [
          "Many business owners know exactly what makes their service valuable, yet struggle to find the time to film, edit, and publish video content consistently. Attempting to juggle recording alongside day-to-day operations often leads to unfinished drafts sitting on a phone.",
          "Working with a dedicated local videographer lets you focus on your business while the filming, sound, pacing, and editing are taken care of end to end.",
        ],
      },
      {
        heading: "Preparing Your Team and Workspace",
        paragraphs: [
          "You do not need a staged studio to look credible. Clean workspaces, natural daylight, and relaxed conversations about how you help customers create far more trust than overly scripted sales pitches.",
          "Before shoot day, tidy key areas that will appear on screen, let staff know when filming will occur, and jot down three to five core talking points rather than memorising word-for-word scripts.",
        ],
      },
      {
        heading: "Stretching One Shoot Across Multiple Platforms",
        paragraphs: [
          "With a little planning during the brief, a single filming session can produce a main website overview video along with shorter highlight clips for social media and digital campaigns.",
        ],
      },
    ],
    takeaways: [
      "Use bullet-point talking notes instead of rigid scripts for natural delivery.",
      "Tidy key customer-facing areas and check ambient noise before filming begins.",
      "Plan both a main overview edit and shorter social clips from the same session.",
    ],
  },
  {
    id: "journal-3",
    slug: "preparing-property-real-estate-video-shoot",
    title: "Preparing a Property for a Real Estate Video Shoot",
    excerpt:
      "A practical pre-shoot checklist for agents and homeowners to help every room look bright, spacious, and welcoming on screen.",
    category: "real-estate",
    categoryLabel: "Real Estate",
    date: "September 2026",
    readTime: "4 min read",
    coverImage: "/images/posters/bonolo-vineyard-celebration.png",
    featured: true,
    sections: [
      {
        paragraphs: [
          "Real estate video works best when viewers can immediately feel the layout, natural light, and flow of a home. Unlike still photos, continuous movement reveals how rooms connect and how outdoor entertaining areas extend the living space.",
        ],
      },
      {
        heading: "Simple Pre-Shoot Steps That Make a Huge Difference",
        paragraphs: [
          "Open all curtains and blinds well before filming starts so daylight fills every room evenly. Clear countertops, hide stray cables, remove bins from view, and switch on matching warm interior lamps to add depth.",
          "Outside, move vehicles out of the driveway, sweep pathways, and note the time of day when the front facade receives its cleanest natural light.",
        ],
      },
      {
        heading: "Highlighting What Buyers Actually Care About",
        paragraphs: [
          "During the project brief, share the property's standout features—whether it is a renovated kitchen, natural backyard privacy, or proximity to local parks—so the walkthrough paces naturally around its strongest selling points.",
        ],
      },
    ],
    takeaways: [
      "Open blinds and turn on interior lights to balance indoor and outdoor brightness.",
      "Clear cars from the driveway and remove clutter from kitchen and bathroom surfaces.",
      "List the property's top three selling features in your pre-shoot brief.",
    ],
  },
  {
    id: "journal-4",
    slug: "creating-a-music-video-that-fits-your-sound",
    title: "Creating a Music Video That Truly Fits Your Sound",
    excerpt:
      "From coastal golden hour performances to moody indoor visuals, discover how mood, pacing, and location choices bring a track to life.",
    category: "music-videos",
    categoryLabel: "Music Videos",
    date: "August 2026",
    readTime: "4 min read",
    coverImage: "/images/posters/andrews-music-video.png",
    videoPreviewUrl: "/videos/andrews-music-video.mp4",
    featured: true,
    sections: [
      {
        paragraphs: [
          "A memorable music video does more than accompany a track—it builds a visual atmosphere listeners remember every time they hear the chorus. Whether a song calls for open South Australian coastlines at dusk or intimate indoor lighting, the visual tone should always serve the emotion of the music.",
        ],
      },
      {
        heading: "Translating Rhythm Into Movement and Cuts",
        paragraphs: [
          "Before shoot day, we break down the song structure—verses, build-ups, drops, and quiet transitions—so each location setup and camera movement matches the energy of the track.",
          "Bringing a reliable playback speaker and rehearsing performance sections ahead of time keeps energy high and lets us capture multiple expressive takes smoothly.",
        ],
      },
      {
        heading: "Keeping the Shoot Practical and Focused",
        paragraphs: [
          "You do not need an oversized crew to achieve striking music visuals. Working directly with a hands-on solo operator allows nimble location moves across Adelaide, fast lighting adjustments, and tight creative alignment from first take to final edit.",
        ],
      },
    ],
    takeaways: [
      "Map your song's emotional peaks to specific locations and lighting moods.",
      "Keep wardrobe, props, and playback audio organised ahead of shoot day.",
      "Share reference links or colour ideas during the consultation to align on vibe.",
    ],
  },
  {
    id: "journal-5",
    slug: "capturing-meaningful-events-without-disruption",
    title: "Capturing Meaningful Events Without Disrupting the Room",
    excerpt:
      "How thoughtful event coverage preserves heartfelt speeches, laughter, and atmosphere while letting hosts and guests stay fully present.",
    category: "events",
    categoryLabel: "Events",
    date: "July 2026",
    readTime: "4 min read",
    coverImage: "/images/posters/mama-vero-70th-gala.png",
    videoPreviewUrl: "/videos/mama-vero-70th-gala.mp4",
    featured: false,
    sections: [
      {
        paragraphs: [
          "Milestone gatherings, corporate evenings, and community celebrations move quickly. When hosts try to record moments themselves, they often miss experiencing the celebration—or end up with muffled speech audio and shaky clips.",
        ],
      },
      {
        heading: "Planning Around Your Event Run Sheet",
        paragraphs: [
          "Sharing a simple run sheet beforehand—arrivals, welcome remarks, speeches, performances, and key moments—ensures nothing important is missed while allowing discreet, unobtrusive filming throughout the venue.",
        ],
      },
      {
        heading: "Clear Audio Makes the Memories Last",
        paragraphs: [
          "Visuals set the mood, but voices carry the heart of an event. Planning speech positions and venue sound ahead of time ensures toasts, prayers, and laughs are preserved cleanly alongside candid guest moments.",
        ],
      },
    ],
    takeaways: [
      "Share a basic event timeline and highlight must-capture people or speeches.",
      "Let the venue or MC know where speeches will happen so audio is planned cleanly.",
      "Stay present with your guests while filming and editing are handled for you.",
    ],
  },
];
