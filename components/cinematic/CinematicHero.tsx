"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2, VolumeX, ArrowUpRight, BookOpen } from "lucide-react";
import { getAssetPath } from "@/lib/asset-path";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CinematicHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Ensure robust muted autoplay across browsers
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !containerRef.current || !frameRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=75%",
          scrub: 0.8,
          pin: true,
          anticipatePin: 1,
          refreshPriority: 3,
          invalidateOnRefresh: true,
        },
      });

      tl.to(
        frameRef.current,
        {
          scale: 0.9,
          borderRadius: "2px",
          borderColor: "#B08D57",
          boxShadow: "0 25px 70px -15px rgba(7, 13, 22, 0.9)",
          ease: "power2.inOut",
        },
        0
      ).to(
        titleRef.current,
        {
          scale: 0.9,
          y: -30,
          opacity: 0.45,
          ease: "power2.inOut",
        },
        0
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const toggleSound = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  return (
    <section
      ref={containerRef}
      aria-label="Featured Video Showreel"
      className="relative w-full h-[100svh] min-h-[600px] sm:min-h-[680px] overflow-hidden bg-[#0B1320] p-3 sm:p-4 flex items-center justify-center"
    >
      {/* Hero Video Frame */}
      <div
        ref={frameRef}
        className="relative w-full h-full overflow-hidden rounded-[2px] border border-transparent transition-[border-color,border-radius] duration-300"
      >
        {/* Background Video Showreel */}
        <video
          ref={videoRef}
          src={getAssetPath("/videos/hero-showreel.mp4")}
          poster={getAssetPath("/images/posters/hero-showreel.png")}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover object-center"
          aria-hidden="true"
        >
          <source src={getAssetPath("/videos/hero-showreel.mp4")} type="video/mp4" />
          <track
            kind="captions"
            srcLang="en"
            label="English Captions"
            src={getAssetPath("/captions/sample-commentary.vtt")}
          />
        </video>

        {/* Subtle Dark Gradient Overlay for Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320]/90 via-[#0B1320]/50 to-[#0B1320]/35 pointer-events-none" />

        {/* Hero Content Composition */}
        <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex flex-col justify-between pt-24 sm:pt-28 pb-14 sm:pb-20 pointer-events-none">
          {/* Top Bar: Location Badge & Clean Sound Toggle */}
          <div className="flex items-center justify-between w-full pointer-events-auto">
            <div className="inline-flex items-center space-x-2 px-3 py-1.5 bg-[#0B1320]/80 backdrop-blur-md border border-[var(--gold)]/40 rounded-[2px]">
              <span className="text-xs font-mono uppercase tracking-wider text-[var(--gold-light)] font-medium whitespace-nowrap">
                Northern Adelaide • South Australia
              </span>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              className="min-h-[36px] inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-wider text-[var(--white-on-dark)] hover:text-[var(--gold-light)] px-3.5 py-1.5 rounded-[2px] border border-white/20 hover:border-[var(--gold)] transition-colors duration-250 ease-out bg-[#0B1320]/80 backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] group shrink-0"
              aria-label={isMuted ? "Unmute showreel sound" : "Mute showreel sound"}
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-[var(--text-on-dark)] group-hover:text-[var(--gold)] transition-colors shrink-0" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-[var(--gold)] shrink-0" />
              )}
              <span>{isMuted ? "Sound: Off" : "Sound: On"}</span>
            </button>
          </div>

          {/* Lower Hero Section */}
          <div ref={titleRef} className="space-y-6 max-w-5xl animate-fade-in pointer-events-auto">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-medium text-white tracking-[0.03em] leading-[1.02] drop-shadow-[0_4px_16px_rgba(11,19,32,0.8)]">
              Professional videos. <br className="hidden sm:inline" />
              <span className="text-[var(--gold-light)] font-normal">Clear process.</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/95 font-light max-w-2xl leading-relaxed [text-wrap:pretty]">
              Video filming and editing in Northern Adelaide for businesses, real estate, music videos and events—without having to handle the filming and editing yourself.
            </p>

            {/* Action Triggers */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/book"
                className="inline-flex items-center space-x-3 text-[12px] uppercase font-mono tracking-[0.12em] font-medium bg-[var(--gold)] text-[var(--ink)] px-7 py-3.5 rounded-[2px] hover:bg-[var(--gold-light)] transition-all duration-250 ease-out shadow-[0_10px_30px_rgba(11,19,32,0.07)]"
              >
                <span>Book a Project Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/journal"
                className="inline-flex items-center space-x-2.5 text-[12px] uppercase font-mono tracking-[0.12em] font-medium text-white border border-white hover:bg-white hover:text-[var(--ink)] px-6 py-3.5 rounded-[2px] transition-all duration-250 ease-out backdrop-blur-sm bg-transparent"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read the Journal</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
