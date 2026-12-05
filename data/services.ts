export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroHeadline: string;
  introNarrative: string;
  answerNugget?: string;
  visualDirection: {
    title: string;
    description: string;
    aestheticTokens: string[];
  };
  capabilities: {
    name: string;
    description: string;
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  heroImage: string;
  videoPreviewUrl: string;
  relatedProjectSlugs: string[];
}

export const servicesData: Record<string, ServiceDetail> = {
  "business-videos": {
    slug: "business-videos",
    number: "01",
    title: "Businesses",
    shortTitle: "Businesses",
    tagline: "Create better business content without having to handle the filming and editing yourself.",
    heroHeadline: "Create better business content",
    introNarrative:
      "You need content that looks professional. If recording, editing and creating videos yourself is taking too much time, you can bring in a videographer to handle the work. Business videos are for customers who need help creating professional video content. You may already know what you want to say. You may simply need someone to film and edit it properly. You may also be struggling with marketing and not having enough good-quality content to use.",
    answerNugget:
      "Business videos are created through a clear process of project briefing, pre-production, filming and editing. Based in Northern Adelaide, South Australia, we focus on helping businesses create professional video content when recording, editing and producing content themselves is difficult.",
    visualDirection: {
      title: "Clean, Credible & Professional",
      description:
        "Balanced natural lighting, crisp speech audio, steady framing, and clean editing designed to establish commercial authority and trust.",
      aestheticTokens: [
        "Crisp Audio",
        "Natural Light",
        "Clear Framing",
        "Polished Editing",
        "One Revision Included",
      ],
    },
    capabilities: [
      {
        name: "Promotional & Marketing Videos",
        description:
          "High-clarity video content showcasing your brand, products, services and customer value.",
      },
      {
        name: "Social Media & Advertising Content",
        description:
          "Engaging video clips formatted for digital platforms to help solve content shortages and marketing bottlenecks.",
      },
      {
        name: "Company Culture & Team Overviews",
        description:
          "Showcase your facilities, team members, process, and values to build confidence with prospective clients.",
      },
      {
        name: "Customer Stories & Testimonials",
        description:
          "Capture authentic client satisfaction and case studies with clear, professional sound and visuals.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Book and brief",
        description:
          "Book a consultation to discuss your project, expectations, planning, payments, filming, editing and revisions.",
      },
      {
        step: "02",
        title: "Prepare and film",
        description:
          "Send your brief and pre-production information, then filming takes place according to the agreed plan.",
      },
      {
        step: "03",
        title: "Edit and deliver",
        description:
          "The footage is edited and polished, then you receive the video for the usual one revision before final delivery.",
      },
    ],
    faqs: [
      {
        question: "Are business videos right for you?",
        answer:
          "Business videos are for customers who need help creating professional video content. You may already know what you want to say. You may simply need someone to film and edit it properly. You may also be struggling with marketing and not having enough good-quality content to use.",
      },
      {
        question: "What if I do not know what to film?",
        answer:
          "Start with the conversation. The project brief gives you a chance to explain what you need before filming begins. Planning helps establish the foundations before shoot day.",
      },
      {
        question: "Why should the video be planned first?",
        answer:
          "Because editing cannot fix everything. If important footage is missing or the footage does not work, editing cannot simply create what was never captured. Good planning helps reduce that risk.",
      },
    ],
    heroImage: "/images/posters/commercial-facility-showcase.png",
    videoPreviewUrl: "/videos/commercial-facility-showcase.mp4",
    relatedProjectSlugs: ["commercial-facility-showcase"],
  },
  "real-estate-videos": {
    slug: "real-estate-videos",
    number: "02",
    title: "Real Estate",
    shortTitle: "Real Estate",
    tagline: "Show the property clearly with planned walkthroughs and clean visual presentation.",
    heroHeadline: "Show the property clearly",
    introNarrative:
      "A property needs video that shows what is there clearly and naturally. Our process includes gathering your property details, preparing for the shoot, filming smooth walkthrough footage, editing it cleanly, and completing a revision before final delivery.",
    answerNugget:
      "Real estate video projects follow a structured briefing, pre-production, filming and editing workflow, including at least one revision before the finished property video is delivered.",
    visualDirection: {
      title: "Bright, Accurate & Welcoming",
      description:
        "Balanced exposure between indoor and outdoor light, level framing, and smooth movement that accurately portrays spatial flow and natural warmth.",
      aestheticTokens: [
        "Balanced Light",
        "Smooth Movement",
        "Clean Framing",
        "Accurate Colour",
        "Clear Presentation",
      ],
    },
    capabilities: [
      {
        name: "Property Walkthroughs",
        description:
          "Fluid, steady walkthroughs showing room layout, natural flow, spatial connectivity, and interior features.",
      },
      {
        name: "Listing & Campaign Videos",
        description:
          "Engaging video packages formatted for real estate portals, agency listings, and social media.",
      },
      {
        name: "Interior & Outdoor Details",
        description:
          "Focused coverage of renovated finishes, outdoor entertaining spaces, and standout property highlights.",
      },
      {
        name: "Pre-Shoot Preparation Guidance",
        description:
          "Clear shot planning and pre-shoot guidance so the home is presented at its best before filming starts.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Book and brief",
        description:
          "Discuss the property, your expectations and the practical details of the shoot.",
      },
      {
        step: "02",
        title: "Prepare and film",
        description:
          "Gather the required information and film according to the agreed plan.",
      },
      {
        step: "03",
        title: "Edit and deliver",
        description:
          "Edit and polish the footage, complete the usual one revision and deliver the finished video.",
      },
    ],
    faqs: [
      {
        question: "What does the service include?",
        answer:
          "The process includes gathering your project information, preparing for the shoot, filming the required footage, editing it and making a revision before delivery.",
      },
      {
        question: "Why does the brief matter?",
        answer:
          "The brief gives you a chance to highlight key selling points and rooms before filming starts, ensuring nothing important is missed.",
      },
      {
        question: "Who is this service for?",
        answer:
          "This service is for real estate agents, property owners, and developers who need clear, engaging property video.",
      },
    ],
    heroImage: "/images/posters/bonolo-vineyard-celebration.png",
    videoPreviewUrl: "/videos/commercial-facility-showcase.mp4",
    relatedProjectSlugs: ["commercial-facility-showcase"],
  },
  "music-videos": {
    slug: "music-videos",
    number: "03",
    title: "Music Videos",
    shortTitle: "Music Videos",
    tagline: "Visual storytelling and expressive performance videos crafted around the mood and rhythm of your track.",
    heroHeadline: "Bring your music to life visually",
    introNarrative:
      "A great music video matches the mood, pace, and personality of your sound. Whether filming at golden hour along the coast or creating an atmospheric indoor performance piece, we plan locations, movement, and edits together before shoot day so every visual beat lands cleanly.",
    answerNugget:
      "Music videos are planned collaboratively from initial concept and song breakdown through location filming, rhythmic editing, colour grading, and a dedicated revision stage before release.",
    visualDirection: {
      title: "Expressive, Atmospheric & Rhythmic",
      description:
        "Mood-driven lighting, intentional pacing, and expressive performance coverage shaped around your song's energy and identity.",
      aestheticTokens: [
        "Mood Lighting",
        "Rhythmic Editing",
        "Location Scouting",
        "Performance Focus",
        "One Revision Included",
      ],
    },
    capabilities: [
      {
        name: "Official Music Videos",
        description:
          "Full-length performance and narrative music videos built to showcase your track and artist identity.",
      },
      {
        name: "Location & Concept Planning",
        description:
          "Collaborative pre-production covering visual mood, locations around Adelaide, and song structure breakdown.",
      },
      {
        name: "Performance & Visualiser Reels",
        description:
          "Focused performance edits and short vertical teasers ready for social promotion and release campaigns.",
      },
      {
        name: "Polished Editing & Colour Finish",
        description:
          "Rhythm-matched editing and mood-appropriate colour work tailored to your genre.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Book and brief",
        description:
          "Share your track, visual ideas, locations, budget and release timeline during a dedicated consultation.",
      },
      {
        step: "02",
        title: "Prepare and film",
        description:
          "Finalise the shot plan and schedule, then capture expressive performance and visual scenes on location.",
      },
      {
        step: "03",
        title: "Edit and deliver",
        description:
          "Cut and polish the edit to the rhythm of the track, complete your revision, and deliver the final video.",
      },
    ],
    faqs: [
      {
        question: "Do I need a fully scripted concept before booking?",
        answer:
          "Not at all. Bring your track and any mood ideas or references you like—we will shape a practical, achievable filming plan together during the consultation.",
      },
      {
        question: "Can we film across local Adelaide locations?",
        answer:
          "Yes. Working as a nimble solo operator makes moving between coastal, urban, and indoor Adelaide locations straightforward and efficient.",
      },
      {
        question: "Are revisions included before release?",
        answer:
          "Yes. Every music video includes our standard revision stage so you can review the cut and request adjustments before final delivery.",
      },
    ],
    heroImage: "/images/posters/andrews-music-video.png",
    videoPreviewUrl: "/videos/andrews-music-video.mp4",
    relatedProjectSlugs: ["the-last-echo", "neon-solitude"],
  },
  "events-parties": {
    slug: "events-parties",
    number: "04",
    title: "Events",
    shortTitle: "Events",
    tagline: "Capture your event and preserve the moments that matter through a clear, stress-free filming process.",
    heroHeadline: "Capture the event",
    introNarrative:
      "You want to remember what happened without spending the entire occasion behind a phone screen. From milestone celebrations to corporate and community gatherings, we start with a booking and clear brief covering planning, filming, editing, payments and revisions so everything runs smoothly on the day.",
    answerNugget:
      "Events video coverage follows a clear workflow of project booking, briefing, pre-production, discreet filming, polished editing, and a revision stage before final delivery.",
    visualDirection: {
      title: "Vibrant, Candid & Atmosphere-Driven",
      description:
        "Unobtrusive coverage capturing natural interactions, venue atmosphere, speeches, milestone moments, and genuine celebration.",
      aestheticTokens: [
        "Candid Moments",
        "Ambient Lighting",
        "Crisp Speech Audio",
        "Polished Editing",
        "Milestone Coverage",
      ],
    },
    capabilities: [
      {
        name: "Milestone & Private Celebrations",
        description:
          "Discreet, candid video coverage for milestone birthdays, anniversaries, family gatherings, and special occasions.",
      },
      {
        name: "Corporate & Community Events",
        description:
          "Professional filming of presentations, guest interactions, venue atmosphere, and key proceedings.",
      },
      {
        name: "Event Highlight Videos",
        description:
          "Paced, engaging highlight edits that capture the energy, emotion, and story of your gathering.",
      },
      {
        name: "Speeches & Key Moments",
        description:
          "Dedicated recording of speeches, toasts, performances, and ceremonial moments with clear audio capture.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Book and brief",
        description:
          "Book a date and discuss what you want captured, your event schedule, and expectations.",
      },
      {
        step: "02",
        title: "Prepare and film",
        description:
          "Share your event details and run sheet, then filming takes place discreetly on the day.",
      },
      {
        step: "03",
        title: "Edit and deliver",
        description:
          "The footage is edited and polished, followed by the usual one revision before final delivery.",
      },
    ],
    faqs: [
      {
        question: "What happens before filming?",
        answer:
          "You start with a booking and project brief covering planning, filming, editing, payments and revisions. This gives your event coverage a clear foundation before the day arrives.",
      },
      {
        question: "What if I have specific moments I do not want missed?",
        answer:
          "Share them during the briefing. Knowing key speeches, people, and timings ahead of time ensures everything important is captured cleanly.",
      },
      {
        question: "Why does preparation matter for events?",
        answer:
          "Live moments happen once. Planning around your run sheet and venue layout ahead of time makes sure nothing important is missed.",
      },
    ],
    heroImage: "/images/posters/mama-vero-70th-gala.png",
    videoPreviewUrl: "/videos/bonolo-vineyard-celebration.mp4",
    relatedProjectSlugs: ["bonolo-vineyard-celebration", "mama-vero-70th-gala"],
  },
};

// Aliases for backwards compatibility with legacy routes
export const legacyServicesAlias: Record<string, string> = {
  "corporate-video": "business-videos",
  "brand-commercials": "business-videos",
  "documentary-film": "events-parties",
};
