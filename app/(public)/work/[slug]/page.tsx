import Link from "next/link";
import Image from "next/image";
import VideoPlayer from "@/components/public/VideoPlayer";
import EditorialHeading from "@/components/public/EditorialHeading";
import DynamicProjectDetail from "@/components/public/DynamicProjectDetail";
import { sampleProjects } from "@/data/projects";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return sampleProjects.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }: ProjectPageProps) {
  const project = sampleProjects.find((p) => p.slug === params.slug);
  if (!project) return { title: "Story Not Found" };

  return {
    title: `${project.title} | BOITUMELO B PRODUCTIONS`,
    description: project.logline,
    openGraph: {
      title: `${project.title} — BOITUMELO B PRODUCTIONS`,
      description: project.logline,
      images: [{ url: project.heroPoster }],
    },
  };
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  const currentIndex = sampleProjects.findIndex((p) => p.slug === params.slug);
  if (currentIndex === -1) {
    return <DynamicProjectDetail slug={params.slug} />;
  }

  const project = sampleProjects[currentIndex];
  const nextIndex = (currentIndex + 1) % sampleProjects.length;
  const nextProject = sampleProjects[nextIndex];

  return (
    <article className="pt-28 pb-24 space-y-20 sm:space-y-32">
      {/* 01: Back Nav & Opening Title Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/journal"
            className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-[0.2em] text-brand-teal/70 hover:text-brand-gold transition-colors py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Journal</span>
          </Link>
        </div>

        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-3 py-1 bg-brand-teal text-xs font-mono uppercase tracking-[0.2em] text-brand-gold rounded-sm border border-brand-teal">
              {project.categoryLabel}
            </span>
            <span className="text-xs font-mono text-brand-teal/70">
              Year: {project.year}
            </span>
            {project.awardNote && (
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-brand-gold/15 border border-brand-gold/40 text-xs font-mono text-brand-gold-dark rounded-sm">
                <Award className="w-3.5 h-3.5" />
                <span>{project.awardNote}</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-medium text-brand-teal tracking-tight leading-[1.08] [text-wrap:balance]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-2xl text-brand-teal/80 font-serif italic max-w-3xl leading-relaxed">
            &ldquo;{project.logline}&rdquo;
          </p>
        </div>
      </section>

      {/* 02: Clean Video Player Feature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <VideoPlayer
          src={project.fullVideoUrl}
          poster={project.heroPoster}
          title={project.title}
          aspectRatio="aspect-[16/9]"
        />
      </section>

      {/* 03: Structured Overview Matrix (No client name, no camera specs) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-8 bg-white border border-brand-teal/15 rounded-sm shadow-sm">
          <div>
            <span className="text-xs uppercase font-mono tracking-wider text-[var(--gold-deep)] font-semibold block">
              Category
            </span>
            <p className="text-sm font-medium text-brand-teal mt-1">
              {project.categoryLabel}
            </p>
          </div>
          <div>
            <span className="text-xs uppercase font-mono tracking-wider text-[var(--gold-deep)] font-semibold block">
              Location
            </span>
            <p className="text-sm font-medium text-brand-teal mt-1">
              {project.location}
            </p>
          </div>
          <div>
            <span className="text-xs uppercase font-mono tracking-wider text-[var(--gold-deep)] font-semibold block">
              Duration
            </span>
            <p className="text-sm font-medium text-brand-teal mt-1">
              {project.duration}
            </p>
          </div>
        </div>
      </section>

      {/* 04: Story, Challenge & Direction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-4 space-y-8">
            <div className="p-8 bg-brand-teal rounded-sm border border-brand-teal-light shadow-xl text-white">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold block mb-2 font-medium">
                Production Credits
              </span>
              <ul className="space-y-3 pt-2">
                {project.credits.map((c) => (
                  <li key={c.role} className="border-b border-brand-teal-light/50 pb-2">
                    <span className="text-xs font-mono text-slate-300 uppercase block">
                      {c.role}
                    </span>
                    <span className="text-sm font-medium text-white">
                      {c.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-10 text-brand-teal/80 font-light leading-relaxed">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-medium text-brand-teal leading-tight mb-4">
                Overview &amp; Context
              </h2>
              <p className="text-base sm:text-lg leading-relaxed max-w-2xl [text-wrap:pretty]">
                {project.synopsis}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-brand-teal/15">
              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[var(--gold-deep)] font-semibold block">
                  The Challenge
                </span>
                <p className="text-sm leading-relaxed">
                  {project.creativeChallenge}
                </p>
              </div>

              <div className="space-y-3">
                <span className="text-xs font-mono uppercase tracking-[0.25em] text-[var(--gold-deep)] font-semibold block">
                  Creative Approach
                </span>
                <p className="text-sm leading-relaxed">
                  {project.creativeDirection}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-brand-teal/15 space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-teal font-semibold block">
                Production Highlights:
              </span>
              <ul className="space-y-2.5">
                {project.productionNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-brand-teal/80">
                    <span className="text-[var(--gold-deep)] font-mono text-xs mt-0.5 font-bold">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 05: Stills Gallery */}
      {project.behindTheFrames.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EditorialHeading
            title="Behind the Scenes."
            serifAccent="On Location."
            lead="Moments captured during filming and production."
          />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {project.behindTheFrames.map((frame, idx) => (
              <figure
                key={idx}
                className="group relative bg-white border border-brand-teal/15 rounded-sm overflow-hidden shadow-sm"
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={frame.imageUrl}
                    alt={frame.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-transparent" />
                </div>
                <figcaption className="p-4 text-xs font-mono text-brand-teal/80 leading-snug">
                  {frame.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* 06: Next Video Transition */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/work/${nextProject.slug}`}
          className="group block relative bg-brand-teal border border-brand-teal-light hover:border-brand-gold rounded-sm overflow-hidden p-8 sm:p-14 transition-all duration-500 shadow-xl text-white"
        >
          <div className="absolute inset-0 opacity-20 group-hover:opacity-35 transition-opacity">
            <Image
              src={nextProject.heroPoster}
              alt={nextProject.title}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-teal-deep via-brand-teal/90 to-brand-teal/60" />
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-brand-gold block mb-2 font-medium">
                Next Feature • {nextProject.categoryLabel}
              </span>
              <h3 className="text-2xl sm:text-4xl font-display font-medium text-white group-hover:text-brand-gold transition-colors">
                {nextProject.title}
              </h3>
              <p className="text-sm text-slate-200 mt-1 font-light">
                {nextProject.location} • {nextProject.duration}
              </p>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-brand-gold">
              <span>Watch Next</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </Link>
      </section>

      {/* 07: Consultation CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-display font-medium text-brand-teal">
          Planning a similar video?
        </h2>
        <p className="text-brand-teal/80 max-w-xl mx-auto text-sm sm:text-base font-light">
          Book a consultation to discuss your ideas, schedule, and budget before filming begins.
        </p>
        <div className="pt-2 flex items-center justify-center space-x-4">
          <Link
            href="/book"
            className="inline-flex items-center space-x-2 text-[12px] uppercase font-mono tracking-[0.12em] font-medium bg-[var(--gold)] text-[var(--ink)] px-7 py-3.5 rounded-[2px] hover:bg-[var(--gold-light)] transition-all duration-250 ease-out shadow-sm"
          >
            <span>Book a Project Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </article>
  );
}
