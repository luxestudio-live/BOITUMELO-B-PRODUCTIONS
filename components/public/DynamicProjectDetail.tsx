"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import VideoPlayer from "@/components/public/VideoPlayer";
import ViewfinderHUD from "@/components/cinematic/ViewfinderHUD";
import EditorialHeading from "@/components/public/EditorialHeading";
import { ProjectItem } from "@/data/projects";
import { getProjectBySlug } from "@/lib/firebase-service";
import { ArrowLeft, ArrowUpRight, Film, MapPin, Calendar, Clock, Award, Loader2, AlertCircle } from "lucide-react";

interface DynamicProjectDetailProps {
  slug: string;
}

export default function DynamicProjectDetail({ slug }: DynamicProjectDetailProps) {
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function fetchProject() {
      setIsLoading(true);
      setError(null);
      try {
        const item = await getProjectBySlug(slug);
        if (isMounted) {
          if (item) {
            setProject(item);
          } else {
            setError("Project not found in production archive.");
          }
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err?.message || "Failed to load project from database.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchProject();
    return () => {
      isMounted = false;
    };
  }, [slug]);

  if (isLoading) {
    return (
      <div className="pt-36 pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-brand-teal/10 border border-brand-gold/40 flex items-center justify-center mx-auto text-brand-gold">
          <Loader2 className="w-8 h-8 animate-spin" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-display font-medium text-brand-teal">
            Retrieving Live Production Archive
          </h2>
          <p className="text-xs font-mono text-brand-teal/70 uppercase tracking-widest">
            SLUG: {slug} &bull; DCI REEL SYNC
          </p>
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="pt-36 pb-32 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mx-auto text-red-600">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-display font-medium text-brand-teal">
            Production Record Unavailable
          </h2>
          <p className="text-sm text-brand-teal/80 font-light max-w-md mx-auto">
            {error || "The project you requested does not exist in the live catalogue."}
          </p>
        </div>
        <div className="pt-4">
          <Link
            href="/work"
            className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-wider bg-brand-gold text-brand-black px-6 py-3 rounded-sm hover:bg-brand-gold-light transition-all font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Portfolio Grid</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="pt-28 pb-24 space-y-20 sm:space-y-32">
      {/* 01: Back Nav & Opening Title Area */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/work"
            className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-[0.2em] text-brand-teal/70 hover:text-brand-gold transition-colors py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Projects</span>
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

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-medium text-brand-teal tracking-tight leading-[1.05]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-brand-teal/80 font-light leading-relaxed max-w-3xl">
            {project.subtitle}
          </p>
        </div>
      </section>

      {/* 02: Cinematic Hero Video Player Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <VideoPlayer
          src={project.fullVideoUrl || project.videoPreviewUrl}
          poster={project.heroPoster}
          title={project.title}
          aspectRatio="aspect-[2.39/1]"
          autoPlay={false}
          loop={true}
        />
      </section>

      {/* 03: Logline & Project Metadata Slate */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-brand-teal/15">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold font-medium">
              Logline & Narrative Concept
            </h2>
            <blockquote className="text-2xl sm:text-3xl font-display font-medium text-brand-teal leading-snug">
              &ldquo;{project.logline}&rdquo;
            </blockquote>
            <p className="text-base sm:text-lg text-brand-teal/80 font-light leading-relaxed whitespace-pre-line">
              {project.synopsis}
            </p>
          </div>

          <div className="lg:col-span-4 bg-[#F8F9FA] p-6 sm:p-8 rounded-sm border border-brand-teal/15 space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold border-b border-brand-teal/15 pb-3">
              Production Registry
            </h3>

            <dl className="divide-y divide-brand-teal/10 text-xs font-mono">
              <div className="py-2.5 flex items-center justify-between">
                <dt className="text-brand-teal/60">Client / Label</dt>
                <dd className="text-brand-teal font-medium">{project.client}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <dt className="text-brand-teal/60">Location</dt>
                <dd className="text-brand-teal font-medium">{project.location}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <dt className="text-brand-teal/60">Format</dt>
                <dd className="text-brand-teal font-medium">{project.cameraFormat}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <dt className="text-brand-teal/60">Aspect Ratio</dt>
                <dd className="text-brand-teal font-medium">{project.aspectRatio}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <dt className="text-brand-teal/60">Runtime</dt>
                <dd className="text-brand-teal font-medium">{project.duration}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* 04: Production Stills Archive */}
      {project.behindTheFrames && project.behindTheFrames.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold">
            Selected Frame Grabs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.behindTheFrames.map((frame, idx) => (
              <div key={idx} className="relative aspect-[16/9] rounded-sm overflow-hidden border border-brand-teal/20">
                <Image
                  src={frame.imageUrl}
                  alt={frame.caption || `${project.title} still ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 05: Bottom Navigation CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8 border-t border-brand-teal/15">
        <Link
          href="/work"
          className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-wider bg-brand-gold text-brand-black px-6 py-3 rounded-sm hover:bg-brand-gold-light transition-all font-semibold shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Explore All Video Productions</span>
        </Link>
      </section>
    </article>
  );
}
