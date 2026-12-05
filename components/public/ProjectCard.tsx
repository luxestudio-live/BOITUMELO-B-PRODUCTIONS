"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ProjectItem } from "@/data/projects";
import { ArrowUpRight, Play } from "lucide-react";
import { getAssetPath } from "@/lib/asset-path";

interface ProjectCardProps {
  project: ProjectItem;
  layoutVariant?: "standard" | "featured-wide" | "tall" | "editorial";
  priority?: boolean;
}

export default function ProjectCard({
  project,
  priority = false,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <article
      className="group relative flex flex-col bg-[var(--bg)] border border-[var(--line)] hover:border-[var(--gold)] transition-all duration-250 ease-out rounded-[2px] overflow-hidden shadow-[0_10px_30px_rgba(11,19,32,0.07)]"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <Link
        href={`/work/${project.slug}`}
        className="block relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
        aria-label={`View video story: ${project.title}`}
      >
        <div className="flex items-center justify-between px-3.5 py-1.5 bg-[var(--ink)] text-xs font-mono text-[var(--white-on-dark)] border-b border-[rgba(255,255,255,0.12)]">
          <span className="text-[var(--gold-light)] font-medium uppercase tracking-wider">
            {project.categoryLabel}
          </span>
          <span className="text-white/90">{project.year}</span>
        </div>

        <div className="relative w-full aspect-[16/9] overflow-hidden bg-[#0B1320]">
          <Image
            src={getAssetPath(project.heroPoster)}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            priority={priority}
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 opacity-100"
          />

          <video
            ref={videoRef}
            src={getAssetPath(project.videoPreviewUrl)}
            poster={getAssetPath(project.heroPoster)}
            muted
            loop
            playsInline
            preload="none"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 pointer-events-none ${
              isHovered ? "opacity-100 scale-105" : "opacity-0"
            }`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320]/80 via-transparent to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-250 ease-out" />

          <div className="absolute bottom-4 right-4 z-10 w-9 h-9 rounded-full bg-[#0B1320]/80 backdrop-blur-sm border border-[var(--gold)] text-[var(--gold)] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-250 ease-out transform translate-y-2 group-hover:translate-y-0">
            <Play className="w-3.5 h-3.5 fill-current translate-x-0.5" />
          </div>
        </div>

        <div className="p-5 sm:p-6 flex flex-col justify-between flex-grow">
          <div>
            <div className="flex items-start justify-between gap-4">
              <h3 className="font-display font-medium text-lg sm:text-xl text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors duration-250 ease-out tracking-wide break-words line-clamp-2">
                {project.title}
              </h3>
              <ArrowUpRight className="w-4 h-4 text-[var(--gold-deep)] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250 ease-out flex-shrink-0 mt-1" />
            </div>

            <p className="mt-2 text-xs sm:text-sm text-[var(--ink-soft)] line-clamp-2 leading-relaxed font-light [text-wrap:pretty]">
              {project.subtitle}
            </p>
          </div>

          <div className="mt-4 pt-4 border-t border-[var(--line)] flex items-center justify-between text-xs font-mono text-[var(--ink-soft)] gap-2">
            <span className="truncate max-w-[65%]">{project.location}</span>
            <span className="text-[var(--gold-deep)] font-medium flex-shrink-0">{project.duration}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
