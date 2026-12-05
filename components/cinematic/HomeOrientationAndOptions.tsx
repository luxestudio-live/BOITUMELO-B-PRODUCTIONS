import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Home as HomeIcon,
  Music,
  Calendar,
} from "lucide-react";

export default function HomeOrientationAndOptions() {
  const jumpInOptions = [
    {
      title: "Businesses",
      description:
        "Get help with filming and editing when creating professional business content yourself is difficult.",
      linkText: "Explore Business Videos",
      href: "/services/business-videos",
      icon: Briefcase,
    },
    {
      title: "Real Estate",
      description:
        "Discuss video for your real estate listing or property project and plan what needs to be captured.",
      linkText: "Explore Real Estate",
      href: "/services/real-estate-videos",
      icon: HomeIcon,
    },
    {
      title: "Music Videos",
      description:
        "Bring your track to life with expressive performance filming, mood lighting, and rhythmic editing.",
      linkText: "Explore Music Videos",
      href: "/services/music-videos",
      icon: Music,
    },
    {
      title: "Events",
      description:
        "Plan video coverage for your event or milestone gathering, then let the filming and editing be handled for you.",
      linkText: "Explore Events",
      href: "/services/events-parties",
      icon: Calendar,
    },
  ];

  return (
    <section
      aria-label="Orientation and Services Overview"
      className="relative bg-[var(--bg)] py-20 sm:py-28 border-b border-[var(--line)] overflow-hidden text-[var(--ink)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-16">
        {/* Studio Introduction */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-display font-medium text-[var(--ink)] leading-tight">
            Need better video content?
          </h2>

          <p className="text-base sm:text-lg text-[var(--ink-soft)] font-light leading-relaxed max-w-2xl mx-auto [text-wrap:pretty]">
            Video filming and editing in Northern Adelaide for businesses, real estate, music videos and events. We establish clear expectations from day one so you get footage you are proud to share.
          </p>
        </div>

        {/* Core Video Services */}
        <div className="space-y-6">
          <div className="border-b border-[var(--line)] pb-4 flex items-center justify-between">
            <h3 className="text-xs font-mono uppercase tracking-[0.15em] text-[var(--gold-deep)] font-medium">
              Core Video Services
            </h3>
            <span className="text-xs font-mono text-[var(--ink-soft)] hidden sm:inline">
              Choose your project focus
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {jumpInOptions.map((option) => {
              const Icon = option.icon;
              return (
                <div
                  key={option.title}
                  className="bg-[var(--bg)] border border-[var(--line)] p-6 sm:p-7 rounded-[2px] hover:border-[var(--gold)] transition-all duration-250 ease-out shadow-subtle flex flex-col justify-between group"
                >
                  <div className="space-y-4">
                    <div className="w-10 h-10 rounded-[2px] bg-[var(--bg-soft)] border border-[var(--line)] flex items-center justify-center text-[var(--gold-deep)] group-hover:border-[var(--gold)] transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-lg font-display font-medium text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors leading-snug">
                      {option.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed font-light">
                      {option.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-4 border-t border-[var(--line)]">
                    <Link
                      href={option.href}
                      className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-[0.12em] font-medium text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors"
                    >
                      <span>{option.linkText}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--gold)] group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
