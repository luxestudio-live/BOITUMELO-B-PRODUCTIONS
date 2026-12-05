"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { sampleProjects, ProjectItem } from "@/data/projects";
import { ArrowUpRight, Play, Film, Volume2, VolumeX } from "lucide-react";
import { getAssetPath } from "@/lib/asset-path";
import { subscribeProjects } from "@/lib/firebase-service";

export default function ProjectTakeover() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [projects, setProjects] = useState<ProjectItem[]>(sampleProjects);

  useEffect(() => {
    const unsub = subscribeProjects((items) => {
      if (items && items.length > 0) {
        setProjects(items);
      }
    });
    return () => unsub();
  }, []);

  const project = projects.find((p) => p.featured) || projects[0] || sampleProjects[0];

  const toggleVideoPlayback = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <section
      aria-label="Featured Video Preview"
      className="relative bg-[var(--bg-soft)] overflow-hidden py-16 sm:py-24 flex flex-col items-center border-b border-[var(--line)]"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="space-y-6 sm:space-y-8">
          {/* Card Header */}
          <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
            <div className="flex items-center space-x-3">
              <Film className="w-4 h-4 text-[var(--gold)]" />
              <h2 className="text-xs sm:text-sm font-display font-medium text-[var(--ink)] uppercase tracking-[0.2em]">
                Featured Showreel Preview
              </h2>
            </div>
            <span className="text-xs font-mono text-[var(--ink-soft)] hidden sm:inline">
              {project.location} • {project.year}
            </span>
          </div>

          {/* Clean Media Frame */}
          <div className="relative w-full aspect-[16/9] overflow-hidden rounded-[2px] border border-[#0B1320]/20 shadow-md bg-[#0B1320]">
            <Image
              src={getAssetPath(project.heroPoster)}
              alt="Featured video production preview"
              fill
              sizes="100vw"
              className="object-cover transition-opacity duration-700"
            />

            <video
              ref={videoRef}
              src={getAssetPath(project.fullVideoUrl)}
              poster={getAssetPath(project.heroPoster)}
              playsInline
              loop
              muted={isMuted}
              preload="metadata"
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
              onEnded={() => setIsPlaying(false)}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320]/60 via-transparent to-transparent pointer-events-none" />

            {/* Center Play Button */}
            {!isPlaying && (
              <button
                type="button"
                onClick={toggleVideoPlayback}
                className="absolute inset-0 m-auto w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-[#0B1320]/80 border border-[var(--gold)]/80 text-[var(--gold)] flex items-center justify-center hover:scale-105 hover:bg-[var(--gold)] hover:text-[var(--ink)] transition-all duration-250 ease-out shadow-lg backdrop-blur-md z-30 group"
                aria-label="Play Featured Video Preview"
              >
                <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current translate-x-0.5" />
              </button>
            )}

            {/* Playback Controls */}
            {isPlaying && (
              <div className="absolute bottom-6 right-6 z-30 flex items-center space-x-3">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-2.5 rounded-[2px] bg-[#0B1320]/85 backdrop-blur-md border border-[var(--gold)]/40 text-[var(--white-on-dark)] hover:text-[var(--gold)] transition-colors duration-250 ease-out"
                  aria-label={isMuted ? "Unmute audio" : "Mute audio"}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[var(--gold)]" />}
                </button>
                <button
                  type="button"
                  onClick={toggleVideoPlayback}
                  className="text-xs uppercase font-mono tracking-wider px-3.5 py-2.5 rounded-[2px] bg-[#0B1320]/85 backdrop-blur-md border border-[var(--gold)]/40 text-[var(--white-on-dark)] hover:text-[var(--gold)] transition-colors duration-250 ease-out font-medium"
                >
                  Pause
                </button>
              </div>
            )}
          </div>

          {/* Narrative Row without client name or camera settings */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pt-2">
            <div className="space-y-3 max-w-3xl">
              <span className="text-xs font-mono uppercase tracking-[0.15em] text-[var(--gold-deep)] font-medium block">
                {project.categoryLabel}
              </span>
              <h3 className="text-2xl sm:text-4xl font-display font-medium text-[var(--ink)] tracking-wide">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-[var(--ink-soft)] font-serif italic max-w-2xl leading-relaxed">
                &ldquo;{project.logline}&rdquo;
              </p>
            </div>

            <div className="flex-shrink-0">
              <Link
                href="/journal"
                className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-wider font-semibold bg-[var(--gold)] text-[var(--ink)] px-7 py-3.5 rounded-[2px] hover:bg-[var(--gold-light)] transition-all duration-250 ease-out shadow-sm"
              >
                <span>Explore Journal &amp; Stories</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
