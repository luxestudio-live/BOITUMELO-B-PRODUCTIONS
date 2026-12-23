export interface NavItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  legalNotice: string;
  tagline: string;
  supportingCopy: string;
  heroHeadline: string;
  location: string;
  serviceRegion: string;
  email: string;
  phone: string;
  whatsapp: string;
  whatsappDisplay: string;
  tiktok: string;
  instagram: string;
  facebook: string;
  vimeo: string;
  youtube: string;
  linkedin: string;
  navItems: NavItem[];
  servicesNav: { label: string; href: string; desc: string }[];
}

export const siteConfig: SiteConfig = {
  name: "BOITUMELO B PRODUCTIONS",
  shortName: "BOITUMELO B",
  legalNotice: "© BOITUMELO B PRODUCTIONS. All rights reserved.",
  tagline: "Professional videos. Clear process.",
  supportingCopy: "Get professional video content without having to handle the filming and editing yourself.",
  heroHeadline: "Professional videos. Clear process.",
  location: "Northern Adelaide, South Australia",
  serviceRegion: "Northern Adelaide & Surrounding Suburbs • South Australia",
  email: "customersupportbbproductions@gmail.com",
  phone: "+61 (0) 400 000 000",
  whatsapp: "+61400000000",
  whatsappDisplay: "+61 400 000 000",
  tiktok: "https://www.tiktok.com/@boitumelobproductions?_r=1&_t=ZS-9BmP75nvpUS",
  instagram: "https://www.instagram.com/boitumelobproductions?jplx=MW81ZnRuNWZoemZ6dw%3D%3D&utm_source=qr",
  facebook: "https://www.facebook.com/share/1N3gjveyUm/?mibextid=wwXIfr",
  vimeo: "https://vimeo.com",
  youtube: "https://youtube.com",
  linkedin: "https://linkedin.com",
  navItems: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Journal", href: "/journal" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ],
  servicesNav: [
    {
      label: "Businesses",
      href: "/services/business-videos",
      desc: "Filming and editing for businesses when creating professional content yourself is difficult.",
    },
    {
      label: "Real Estate",
      href: "/services/real-estate-videos",
      desc: "Clear, high-quality property video walkthroughs and listing coverage.",
    },
    {
      label: "Music Videos",
      href: "/services/music-videos",
      desc: "Expressive visual storytelling and performance filming tailored for recording artists.",
    },
    {
      label: "Events",
      href: "/services/events-parties",
      desc: "Capturing your special events and milestones through a clear filming process.",
    },
  ],
};

const LEGACY_PLACEHOLDER_EMAILS = new Set([
  "collaborate@boitumelobproductions.com.au",
  "hello@boitumelobproductions.com.au",
]);

export function resolveContactEmail(email?: string | null): string {
  const trimmed = email?.trim();
  if (!trimmed || LEGACY_PLACEHOLDER_EMAILS.has(trimmed.toLowerCase())) {
    return siteConfig.email;
  }
  return trimmed;
}

