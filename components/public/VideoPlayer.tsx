"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize } from "lucide-react";
import { getAssetPath } from "@/lib/asset-path";

interface VideoPlayerProps {
  src: string;
  poster: string;
  aspectRatio?: string;
  title?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
}

export default function VideoPlayer({
  src,
  poster,
  aspectRatio = "aspect-[16/9]",
  title = "Video Preview",
  autoPlay = false,
  loop = false,
  muted = true,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [isMuted, setIsMuted] = useState(muted);
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play().then(() => {
        setIsPlaying(true);
        setHasError(false);
      }).catch((e) => {
        console.warn("Video play interrupted:", e);
      });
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

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const total = videoRef.current.duration;
    setCurrentTime(current);
    if (total > 0) {
      setProgress((current / total) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current || duration === 0) return;
    const seekTime = (parseFloat(e.target.value) / 100) * duration;
    videoRef.current.currentTime = seekTime;
    setProgress(parseFloat(e.target.value));
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || !isFinite(seconds) || seconds < 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === " " || e.key === "k") {
      e.preventDefault();
      togglePlay();
    } else if (e.key === "m") {
      e.preventDefault();
      toggleMute();
    } else if (e.key === "f") {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      if (videoRef.current && duration > 0) {
        videoRef.current.currentTime = Math.min(videoRef.current.currentTime + 5, duration);
      }
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      if (videoRef.current && duration > 0) {
        videoRef.current.currentTime = Math.max(videoRef.current.currentTime - 5, 0);
      }
    }
  };

  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 2500);
    }
  };

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      onMouseMove={handleMouseMove}
      tabIndex={0}
      role="region"
      aria-label={`${title} video player`}
      className={`relative group bg-[#070D16] overflow-hidden rounded-sm border border-brand-teal/40 ${
        isFullscreen ? "w-full h-full" : aspectRatio
      } focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold`}
    >
      <video
        ref={videoRef}
        src={getAssetPath(src)}
        poster={getAssetPath(poster)}
        playsInline
        preload="metadata"
        autoPlay={autoPlay}
        loop={loop}
        muted={isMuted}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
        onClick={togglePlay}
        className={`w-full h-full ${isFullscreen ? "object-contain" : "object-cover"} cursor-pointer`}
        aria-label={title}
      >
        <track
          kind="captions"
          srcLang="en"
          label="English Captions"
          src={getAssetPath("/captions/sample-commentary.vtt")}
          default
        />
      </video>

      {/* Subtle Vignette Overlay */}
      <div
        onClick={togglePlay}
        className="absolute inset-0 bg-gradient-to-t from-brand-black/80 via-transparent to-brand-black/30 pointer-events-none opacity-80"
      />

      {/* Fallback state when video stream fails */}
      {hasError && (
        <div className="absolute top-4 left-4 right-4 z-30 bg-brand-black/90 border border-brand-teal/60 p-3 rounded-sm flex items-center justify-between text-xs font-mono text-brand-gray-light backdrop-blur-md">
          <span>Video preview paused. Showing preview image.</span>
          <button
            type="button"
            onClick={() => {
              setHasError(false);
              if (videoRef.current) {
                videoRef.current.load();
                videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setHasError(true));
              }
            }}
            className="text-brand-gold hover:text-brand-gold-light underline uppercase ml-3 flex-shrink-0"
          >
            Retry
          </button>
        </div>
      )}

      {/* Center Play Button when paused */}
      {!isPlaying && !hasError && (
        <button
          type="button"
          onClick={togglePlay}
          className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-brand-teal/80 border border-brand-gold/60 text-brand-gold flex items-center justify-center hover:scale-105 hover:bg-brand-gold hover:text-brand-black transition-all duration-300 shadow-2xl backdrop-blur-sm group/btn z-20"
          aria-label="Play video"
        >
          <Play className="w-8 h-8 fill-current translate-x-0.5" />
        </button>
      )}

      {/* Bottom Controls Bar */}
      <div
        className={`absolute bottom-0 left-0 right-0 p-4 z-30 bg-gradient-to-t from-brand-black via-brand-black/80 to-transparent transition-opacity duration-300 ${
          showControls || !isPlaying ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Progress Bar */}
        <div className="relative mb-3 flex items-center group/scrubber">
          <input
            type="range"
            min="0"
            max="100"
            step="0.1"
            value={progress}
            onChange={handleSeek}
            aria-label="Seek timeline"
            className="w-full h-1 bg-brand-teal rounded-lg appearance-none cursor-pointer accent-brand-gold focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between text-xs text-brand-white">
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={togglePlay}
              className="p-1.5 hover:text-brand-gold transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded"
              aria-label={isPlaying ? "Pause video" : "Play video"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="p-1.5 hover:text-brand-gold transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded"
              aria-label={isMuted ? "Unmute audio" : "Mute audio"}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <span className="font-mono text-xs text-brand-gray-light tabular-nums">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-1.5 hover:text-brand-gold transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold rounded"
              aria-label="Toggle full screen mode"
            >
              <Maximize className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
