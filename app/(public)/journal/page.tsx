import Link from "next/link";
import JournalGrid from "@/components/public/JournalGrid";
import { journalPosts } from "@/data/journal";
import { ArrowUpRight, BookOpen, Layers, Lightbulb } from "lucide-react";

export const metadata = {
  title: "Journal & Blog Posts | Boitumelo B Productions",
  description:
    "Read video production insights, planning tips, and stories covering businesses, real estate, music videos and events in Northern Adelaide.",
};

export default function JournalPage() {
  return (
    <div className="pt-28 sm:pt-36 pb-24 space-y-16 sm:space-y-28 bg-[var(--bg)] text-[var(--ink)]">
      {/* 01: Hero Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-medium text-[var(--ink)] tracking-tight leading-[1.02]">
            Journal &amp; Blog
          </h1>

          <p className="text-lg sm:text-xl text-[var(--ink-soft)] font-light leading-relaxed max-w-2xl [text-wrap:pretty]">
            Practical notes, behind-the-scenes reflections, and planning guides
            for businesses, real estate, music videos and events across Northern
            Adelaide.
          </p>
        </div>
      </section>

      {/* 02: Topic Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          <div className="p-6 bg-[var(--bg-soft)] border border-[var(--line)] rounded-[2px] space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.12em] text-[var(--gold-deep)] font-medium">
              <BookOpen className="w-4 h-4 text-[var(--gold)]" />
              <span>Practical Guides</span>
            </div>
            <p className="text-sm text-[var(--ink-soft)] leading-relaxed font-light">
              Plain-English advice to help you prepare your team, property,
              performance, or event before shoot day arrives.
            </p>
          </div>

          <div className="p-6 bg-[var(--bg-soft)] border border-[var(--line)] rounded-[2px] space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.12em] text-[var(--gold-deep)] font-medium">
              <Layers className="w-4 h-4 text-[var(--gold)]" />
              <span>Four Core Focus Areas</span>
            </div>
            <p className="text-sm text-[var(--ink-soft)] leading-relaxed font-light">
              Articles tailored for businesses, real estate, music videos and
              events—covering how each project comes together smoothly.
            </p>
          </div>

          <div className="p-6 bg-[var(--bg-soft)] border border-[var(--line)] rounded-[2px] space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.12em] text-[var(--gold-deep)] font-medium">
              <Lightbulb className="w-4 h-4 text-[var(--gold)]" />
              <span>Behind the Process</span>
            </div>
            <p className="text-sm text-[var(--ink-soft)] leading-relaxed font-light">
              Honest insights on briefing, preparation, filming, editing, and
              getting the most value out of your finished video.
            </p>
          </div>
        </div>
      </section>

      {/* 03: Interactive Journal Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <JournalGrid posts={journalPosts} />
      </section>

      {/* 04: Consultation CTA */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 pt-8">
        <div className="p-10 sm:p-16 rounded-[2px] border border-[var(--gold)]/40 bg-[var(--ink)] text-[var(--white-on-dark)] space-y-6 shadow-subtle">
          <h2 className="text-3xl sm:text-5xl font-display font-medium text-[var(--white-on-dark)] leading-tight">
            Have a video project in mind?
          </h2>
          <p className="text-[var(--text-on-dark)] max-w-xl mx-auto text-base font-light">
            Bring your ideas and questions to a project consultation and let us
            plan the right approach before filming begins.
          </p>
          <div className="pt-2 flex justify-center">
            <Link
              href="/book"
              className="inline-flex items-center space-x-2.5 text-[12px] uppercase font-mono tracking-[0.12em] font-medium bg-[var(--gold)] text-[var(--ink)] hover:bg-[var(--gold-light)] px-8 py-3.5 rounded-[2px] transition-all duration-250 ease-out shadow-sm"
            >
              <span>Book a Project Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
