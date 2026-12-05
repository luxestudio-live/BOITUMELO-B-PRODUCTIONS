import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Camera,
  Scissors,
  ShieldCheck,
} from "lucide-react";
import { getAssetPath } from "@/lib/asset-path";

export default function BehindTheFrame() {
  const commitments = [
    {
      icon: Calendar,
      title: "Book and Brief First",
      desc: "Every project starts with a conversation discussing expectations, planning, payments, filming, editing and revisions.",
    },
    {
      icon: Camera,
      title: "One-Person Crew",
      desc: "Direct, personal service in Northern Adelaide. Shorter travel and focused execution without extra crew overheads.",
    },
    {
      icon: Scissors,
      title: "One Revision Included",
      desc: "The footage is edited, polished, and reviewed together so you receive a finished video that matches what you agreed.",
    },
    {
      icon: ShieldCheck,
      title: "Clear Foundations",
      desc: "No surprises. We establish what needs to be captured before the camera comes out to avoid post-production issues.",
    },
  ];

  return (
    <section
      id="about-section"
      aria-label="About Boitumelo B Productions"
      className="relative bg-[var(--bg)] py-24 sm:py-32 border-b border-[var(--line)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-20 sm:space-y-24">
        {/* 01: About Header & Philosophy */}
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--line)]">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.15em] text-[var(--gold-deep)] font-medium block">
                About Us
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-medium text-[var(--ink)] leading-tight">
                Behind Every Frame,{" "}
                <span className="text-[var(--gold-deep)] block sm:inline font-normal">
                  A Clear Process.
                </span>
              </h2>
            </div>
            <Link
              href="/about"
              className="text-xs font-mono uppercase tracking-[0.12em] text-[var(--gold-deep)] hover:text-[var(--gold)] inline-flex items-center space-x-2 py-2 font-medium transition-colors duration-250 ease-out"
            >
              <span>Full About Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Authentic Location Setup Photo (clapper.jpg) */}
            <div className="lg:col-span-6">
              <div className="p-1.5 rounded-[2px] border border-[var(--line)] shadow-subtle bg-[var(--ink)]">
                <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-[2px] overflow-hidden">
                  <Image
                    src={getAssetPath("/images/posters/clapper.jpg")}
                    alt="Boitumelo B. filming on location in Northern Adelaide"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[50%_22%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs font-mono text-white">
                    <span className="text-[var(--gold-light)] uppercase tracking-[0.12em]">
                      Northern Adelaide • Local Filming
                    </span>
                    <span className="hidden sm:inline text-slate-300">
                      One-Person Crew
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Philosophy & Studio Background */}
            <div className="lg:col-span-6 space-y-5 text-[var(--ink-soft)] font-light leading-relaxed">
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-[var(--ink)] leading-snug">
                Good footage starts with{" "}
                <span className="text-[var(--gold-deep)] font-normal">
                  good preparation.
                </span>
              </h3>

              <p className="text-base sm:text-lg">
                Based in Northern Adelaide, South Australia,{" "}
                <strong className="text-[var(--ink)] font-semibold">
                  BOITUMELO B PRODUCTIONS
                </strong>{" "}
                focuses on helping clients create professional video content for businesses, real estate, music videos and events when recording, editing, and producing content themselves is difficult or taking too much time.
              </p>

              <p className="text-base sm:text-lg">
                Operating as a one-person crew was chosen deliberately: shorter travel across Northern Adelaide makes local filming practical, keeps communications direct with the person holding the camera and editing the footage, and avoids extra crew overheads.
              </p>

              <blockquote className="border-l border-[var(--gold-deep)]/40 pl-6 py-1.5 text-base sm:text-lg text-[var(--ink)] font-serif italic">
                &ldquo;You can’t fix it in post.&rdquo; Editing can polish footage,
                but it cannot replace something that was never captured properly.
                That is why planning, briefing, and clear expectations happen
                before filming starts.
              </blockquote>
            </div>
          </div>
        </div>

        {/* 02: How We Work With You (4 Practical Commitments) */}
        <div className="space-y-8">
          <div className="border-b border-[var(--line)] pb-4">
            <h3 className="text-2xl sm:text-3xl font-display font-medium text-[var(--ink)]">
              How We Work With You
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {commitments.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[var(--bg-soft)] border border-[var(--line)] p-6 sm:p-7 rounded-[2px] hover:border-[var(--gold)] transition-all duration-250 ease-out shadow-subtle space-y-3"
                >
                  <Icon className="w-5 h-5 text-[var(--gold)]" />
                  <h4 className="text-lg font-display font-medium text-[var(--ink)]">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[var(--ink-soft)] leading-relaxed font-light">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* 03: Founder / Operator Spotlight */}
        <div className="bg-[var(--ink)] text-[var(--white-on-dark)] p-8 sm:p-12 lg:p-16 rounded-[2px] border border-[rgba(255,255,255,0.12)] shadow-subtle">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 relative">
              <div className="aspect-[3/4] sm:aspect-[4/5] relative rounded-[2px] overflow-hidden shadow-sm bg-[#0B1320] border border-[var(--gold)]/30">
                <Image
                  src={getAssetPath("/images/boitumelo-owner.jpg")}
                  alt="Boitumelo B. — Owner & Videographer, Boitumelo B Productions"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
                  <div className="bg-[#0B1320]/90 backdrop-blur-md p-4 sm:p-5 rounded-[4px] border border-[var(--gold)]/40 shadow-2xl inline-block max-w-full">
                    <h4 className="text-xl sm:text-2xl font-display font-medium text-white drop-shadow-sm">
                      Boitumelo B.
                    </h4>
                    <p className="text-[11px] sm:text-xs text-[var(--gold-light)] font-mono uppercase tracking-[0.14em] mt-1.5 font-semibold flex items-center gap-2 flex-wrap">
                      <span>Owner &amp; Videographer</span>
                      <span className="text-[var(--gold)]">•</span>
                      <span>Northern Adelaide</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h3 className="text-3xl sm:text-4xl font-display font-medium text-white leading-tight">
                Directing &amp; Producing Since Age 12
              </h3>
              <div className="space-y-4 text-slate-200 text-base leading-relaxed font-light">
                <p>
                  The owner&apos;s interest in video production began around age 12,
                  inspired by a YouTube trend where creators produced full shows
                  using Bratz dolls. That early hands-on experimentation sparked a
                  lasting dedication to visual storytelling, camera angles, pacing,
                  and post-production polish.
                </p>
                <p>
                  Today, that passion translates into practical, dependable
                  videography for Northern Adelaide businesses, real estate
                  listings, music videos, and events—ensuring clients get great
                  video without the hassle of filming and editing themselves.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center space-x-2 text-[12px] uppercase font-mono tracking-[0.12em] font-medium bg-[var(--gold)] text-[var(--ink)] px-6 py-3.5 rounded-[2px] hover:bg-[var(--gold-light)] transition-all duration-250 ease-out shadow-sm"
                >
                  <span>Book a Project Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/journal"
                  className="inline-flex items-center space-x-2 text-[12px] uppercase font-mono tracking-[0.12em] text-[var(--white-on-dark)] hover:text-[var(--gold)] px-6 py-3.5 rounded-[2px] border border-[rgba(255,255,255,0.2)] hover:border-[var(--gold)] transition-all duration-250 ease-out"
                >
                  <span>Read the Journal</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
