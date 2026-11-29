"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Volume2, VolumeX, ArrowDown, ArrowUpRight, Clapperboard } from "lucide-react";
import ViewfinderHUD from "./ViewfinderHUD";
import { getAssetPath } from "@/lib/asset-path";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CinematicHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const sideFramesRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timecodeRef = useRef<HTMLSpanElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  // Live ticking timecode for HUD telemetry without re-renders
  useEffect(() => {
    let frame = 1;
    const intervalId = setInterval(() => {
      frame = (frame + 1) % 24;
      const pad = frame.toString().padStart(2, "0");
      if (timecodeRef.current) {
        timecodeRef.current.textContent = `00:14:28:${pad}`;
      }
    }, 1000 / 24);

    return () => clearInterval(intervalId);
  }, []);

  // Ensure robust muted autoplay across browsers
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      videoRef.current.play().catch(() => {});
    }
  }, []);

  useEffect(() => {
    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !containerRef.current || !frameRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      // Scene 01 -> Scene 02 Transformation:
      // The full-viewport video contracts into a letterboxed cinematic frame
      // while typography scales and shifts, and peripheral film stills emerge.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=85%",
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
          scale: 0.86,
          borderRadius: "2px",
          borderColor: "#B08D57",
          boxShadow: "0 25px 70px -15px rgba(7, 13, 22, 0.9), 0 0 40px rgba(176, 141, 87, 0.2)",
          ease: "power2.inOut",
        },
        0
      )
        .to(
          titleRef.current,
          {
            scale: 0.85,
            y: -40,
            opacity: 0.35,
            ease: "power2.inOut",
          },
          0
        )
        .to(
          hudRef.current,
          {
            opacity: 0.4,
            ease: "power1.out",
          },
          0
        )
        .fromTo(
          sideFramesRef.current,
          { opacity: 0, scale: 0.9, y: 50 },
          { opacity: 1, scale: 1, y: 0, ease: "power2.out" },
          0.3
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const toggleSound = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const scrollToFilmstrip = () => {
    const target = document.getElementById("filmstrip-section");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: window.innerHeight * 1.3, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={containerRef}
      aria-label="Flagship Cinematic Showreel"
      className="relative w-full h-[100svh] min-h-[600px] sm:min-h-[680px] overflow-hidden bg-[#0B1320] p-3 sm:p-4 flex items-center justify-center"
    >
      {/* Contractable Hero Film Frame */}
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
            label="Director Commentary"
            src={getAssetPath("/captions/sample-commentary.vtt")}
          />
        </video>

        {/* Cinematic Lighting Overlays with Directional Gradient to Guarantee Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320]/90 via-[#0B1320]/55 to-[#0B1320]/40 pointer-events-none" />
        <div className="absolute inset-0 film-grain pointer-events-none" />

        {/* Viewfinder Camera HUD */}
        <div ref={hudRef} className="absolute inset-0 pointer-events-none">
          <ViewfinderHUD paddedForNav showTopBar={false} showBottomBar={true} />
        </div>

        {/* Asymmetrical Hero Content Composition */}
        <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex flex-col justify-between pt-20 sm:pt-24 pb-16 sm:pb-24 pointer-events-none">
          {/* Top HUD Bar: Live Reel Eyebrow & Audio Toggle aligned to Viewfinder telemetry */}
          <div className="flex items-start justify-between w-full pointer-events-auto">
            {/* Top Left: REC + Timecode on Row 1, Live Showreel indented on Row 2 */}
            <div className="flex flex-col items-start space-y-2">
              <div className="flex items-center space-x-2 sm:space-x-3 text-xs font-mono tracking-wider uppercase">
                <span className="flex items-center space-x-1.5 text-[var(--white-on-dark)] font-medium tracking-wider bg-[#0B1320]/80 px-2.5 py-1 rounded-[2px]">
                  <span className="w-2 h-2 rounded-full bg-[var(--gold)]" />
                  <span>REC</span>
                </span>
                <span
                  ref={timecodeRef}
                  suppressHydrationWarning
                  className="text-[var(--white-on-dark)] font-medium tracking-wider bg-[#0B1320]/80 px-2.5 py-1 rounded-[2px]"
                >
                  00:14:28:01
                </span>
              </div>

              {/* Row 2: Live Showreel Badge indented under timecode on desktop */}
              <div className="sm:ml-16 inline-flex items-center space-x-2 px-3 py-1 bg-[#0B1320]/80 backdrop-blur-md border border-[var(--gold)]/40 rounded-[2px]">
                <Clapperboard className="w-3.5 h-3.5 text-[var(--gold-light)] shrink-0" />
                <span className="text-xs font-mono uppercase tracking-wider text-[var(--gold-light)] font-medium whitespace-nowrap">
                  Northern Adelaide • Videography
                </span>
              </div>
            </div>

            {/* Top Right: Telemetry on Row 1, Audio toggle on Row 2 */}
            <div className="flex flex-col items-end space-y-2">
              {/* Row 1: Telemetry (hidden on ultra-small mobile to prevent collision) */}
              <div className="hidden sm:flex items-center space-x-4 md:space-x-6 text-xs font-mono uppercase tracking-wider text-[var(--white-on-dark)] bg-[#0B1320]/80 px-3 py-1 rounded-[2px]">
                <span>24.000 FPS</span>
                <span className="text-[var(--gold-light)]">•</span>
                <span>ISO 800</span>
                <span className="text-[var(--gold-light)]">•</span>
                <span>SHUTTER 180.0°</span>
              </div>

              {/* Row 2: Interactive Sound Toggle Button aligned to the right under telemetry */}
              <button
                type="button"
                onClick={toggleSound}
                className="min-h-[36px] sm:min-h-[32px] inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-wider text-[var(--white-on-dark)] hover:text-[var(--gold-light)] px-3 py-1 rounded-[2px] border border-white/20 hover:border-[var(--gold)] transition-colors duration-250 ease-out bg-[#0B1320]/80 backdrop-blur-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] group shrink-0"
                aria-label={isMuted ? "Unmute showreel sound" : "Mute showreel sound"}
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-[var(--text-on-dark)] group-hover:text-[var(--gold)] transition-colors shrink-0" />
                ) : (
                  <div className="flex items-center space-x-1 shrink-0">
                    <Volume2 className="w-3.5 h-3.5 text-[var(--gold)]" />
                    <span className="flex items-end space-x-0.5 h-3 px-0.5" aria-hidden="true">
                      <span className="w-0.5 bg-[var(--gold)] rounded-full animate-[pulse_0.6s_ease-in-out_infinite] h-2" />
                      <span className="w-0.5 bg-[var(--gold)] rounded-full animate-[pulse_0.9s_ease-in-out_infinite_0.15s] h-3" />
                      <span className="w-0.5 bg-[var(--gold)] rounded-full animate-[pulse_0.75s_ease-in-out_infinite_0.3s] h-1.5" />
                    </span>
                  </div>
                )}
                <span>{isMuted ? "Audio: Off" : "Audio: 5.1 On"}</span>
              </button>
            </div>
          </div>

          {/* Lower Hero Section: Oversized Architectural Typography */}
          <div ref={titleRef} className="space-y-6 max-w-5xl animate-fade-in pointer-events-auto">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-medium text-white tracking-[0.03em] leading-[1.02] drop-shadow-[0_4px_16px_rgba(11,19,32,0.8)]">
              Professional videos. <br className="hidden sm:inline" />
              <span className="text-[var(--gold-light)] font-normal">Clear process.</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-white/95 font-light max-w-2xl leading-relaxed [text-wrap:pretty]">
              Get professional video content without having to handle the filming and editing yourself.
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

              <button
                type="button"
                onClick={scrollToFilmstrip}
                className="inline-flex items-center space-x-2.5 text-[12px] uppercase font-mono tracking-[0.12em] font-medium text-white border border-white hover:bg-white hover:text-[var(--ink)] px-6 py-3.5 rounded-[2px] transition-all duration-250 ease-out backdrop-blur-sm bg-transparent"
              >
                <span>See The Work</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform group-hover:translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SCENE 02: Adjacent Filmstrip Teaser Moments (Revealed on Scroll Contraction) */}
      <div
        ref={sideFramesRef}
        aria-hidden="true"
        className="absolute inset-x-0 bottom-6 z-10 pointer-events-none flex items-center justify-between px-4 sm:px-12 opacity-0"
      >
        <div className="text-xs font-mono uppercase tracking-wider text-[var(--gold-light)] bg-[#0B1320]/90 px-3 py-1 rounded-[2px] border border-[var(--gold)]/30 shadow-subtle">
          ◄ Reel 01: The Last Echo
        </div>
        <div className="text-xs font-mono uppercase tracking-wider text-[var(--gold-light)] bg-[#0B1320]/90 px-3 py-1 rounded-[2px] border border-[var(--gold)]/30 shadow-subtle">
          Reel 02: Neon Solitude ►
        </div>
      </div>
    </section>
  );
}

