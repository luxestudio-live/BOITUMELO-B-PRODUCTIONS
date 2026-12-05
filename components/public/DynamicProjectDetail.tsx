"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import VideoPlayer from "@/components/public/VideoPlayer";
import { ProjectItem } from "@/data/projects";
import { getProjectBySlug } from "@/lib/firebase-service";
import { ArrowLeft, Award, Loader2, AlertCircle } from "lucide-react";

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
            setError("This video story could not be found.");
          }
        }
      } catch (err: unknown) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : "Failed to load content.");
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
            Loading Story...
          </h2>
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
            Content Unavailable
          </h2>
          <p className="text-sm text-brand-teal/80 font-light max-w-md mx-auto">
            {error || "The requested page could not be found."}
          </p>
        </div>
        <div className="pt-4">
          <Link
            href="/journal"
            className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-wider bg-brand-gold text-brand-black px-6 py-3 rounded-sm hover:bg-brand-gold-light transition-all font-semibold"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Journal</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article className="pt-28 pb-24 space-y-20 sm:space-y-32">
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

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-medium text-brand-teal tracking-tight leading-[1.05]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-brand-teal/80 font-light leading-relaxed max-w-3xl">
            {project.subtitle}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <VideoPlayer
          src={project.fullVideoUrl || project.videoPreviewUrl}
          poster={project.heroPoster}
          title={project.title}
          aspectRatio="aspect-[16/9]"
          autoPlay={false}
          loop={true}
        />
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-brand-teal/15">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold font-medium">
              Overview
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
              Project Summary
            </h3>

            <dl className="divide-y divide-brand-teal/10 text-xs font-mono">
              <div className="py-2.5 flex items-center justify-between">
                <dt className="text-brand-teal/60">Category</dt>
                <dd className="text-brand-teal font-medium">{project.categoryLabel}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <dt className="text-brand-teal/60">Location</dt>
                <dd className="text-brand-teal font-medium">{project.location}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between">
                <dt className="text-brand-teal/60">Runtime</dt>
                <dd className="text-brand-teal font-medium">{project.duration}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {project.behindTheFrames && project.behindTheFrames.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-brand-gold">
            Behind the Scenes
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

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8 border-t border-brand-teal/15">
        <Link
          href="/journal"
          className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-wider bg-brand-gold text-brand-black px-6 py-3 rounded-sm hover:bg-brand-gold-light transition-all font-semibold shadow-sm"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Explore Journal &amp; Stories</span>
        </Link>
      </section>
    </article>
  );
}
