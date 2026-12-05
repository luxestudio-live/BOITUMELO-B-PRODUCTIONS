"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { JournalPost, JournalCategory } from "@/data/journal";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { getAssetPath } from "@/lib/asset-path";

interface JournalGridProps {
  posts: JournalPost[];
}

type FilterOption = "all" | JournalCategory;

const filterTabs: { label: string; value: FilterOption }[] = [
  { label: "All Posts", value: "all" },
  { label: "Businesses", value: "businesses" },
  { label: "Real Estate", value: "real-estate" },
  { label: "Music Videos", value: "music-videos" },
  { label: "Events", value: "events" },
  { label: "Process & Tips", value: "process" },
];

export default function JournalGrid({ posts }: JournalGridProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const filteredPosts = useMemo(() => {
    if (activeFilter === "all") return posts;
    return posts.filter((post) => post.category === activeFilter);
  }, [activeFilter, posts]);

  return (
    <div className="space-y-12">
      {/* Category Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-6">
        <div
          className="flex flex-wrap items-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Journal Categories"
        >
          {filterTabs.map((tab) => {
            const isSelected = activeFilter === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveFilter(tab.value)}
                className={`text-[11px] uppercase font-mono tracking-[0.12em] px-4 py-2 rounded-[2px] transition-all duration-250 ease-out focus:outline-none focus-visible:ring-1 focus-visible:ring-[var(--gold)] ${
                  isSelected
                    ? "bg-[var(--gold)] text-[var(--ink)] font-medium shadow-sm"
                    : "text-[var(--ink)] bg-[var(--bg-soft)] border border-[var(--line)] hover:border-[var(--gold)] hover:text-[var(--gold-deep)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <span className="text-xs font-mono text-[var(--ink-soft)] hidden sm:inline">
          Showing {filteredPosts.length} of {posts.length} Posts
        </span>
      </div>

      {/* Journal Posts Grid */}
      {filteredPosts.length === 0 ? (
        <div className="py-20 text-center border border-dashed border-[var(--line)] rounded-[2px] p-8 space-y-4">
          <BookOpen className="w-10 h-10 text-[var(--gold)]/60 mx-auto" />
          <h3 className="text-xl font-display font-medium text-[var(--ink)]">
            No journal posts in this category yet.
          </h3>
          <p className="text-sm text-[var(--ink-soft)] font-light max-w-md mx-auto">
            Switch categories or browse all journal posts to explore production insights and planning guides.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="min-h-[44px] px-6 py-2.5 text-xs uppercase font-mono tracking-widest text-[var(--ink)] bg-[var(--gold)] hover:bg-[var(--gold-light)] rounded-[2px] transition-colors inline-flex items-center font-semibold"
            >
              Show All Posts
            </button>
          </div>
        </div>
      ) : (
        <div
          key={activeFilter}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 animate-fade-in"
        >
          {filteredPosts.map((post, idx) => (
            <article
              key={post.id}
              className="group relative flex flex-col bg-[var(--bg)] border border-[var(--line)] hover:border-[var(--gold)] transition-all duration-250 ease-out rounded-[2px] overflow-hidden shadow-[0_10px_30px_rgba(11,19,32,0.07)]"
            >
              <Link
                href={`/journal/${post.slug}`}
                className="flex flex-col flex-grow focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                aria-label={`Read journal post: ${post.title}`}
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[var(--ink)]">
                  <Image
                    src={getAssetPath(post.coverImage)}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={idx < 3}
                    className={`object-cover ${
                      post.coverImage.includes("clapper")
                        ? "object-[50%_22%]"
                        : "object-center"
                    } transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320]/65 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 z-10">
                    <span className="px-2.5 py-1 bg-[#0B1320]/85 backdrop-blur-md text-[11px] font-mono uppercase tracking-wider text-[var(--gold-light)] border border-white/15 rounded-[2px] font-medium">
                      {post.categoryLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-soft)]">
                      <span>{post.date}</span>
                      <span className="inline-flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-[var(--gold)]" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-display font-medium text-xl text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors duration-250 ease-out leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-sm text-[var(--ink-soft)] line-clamp-3 leading-relaxed font-light [text-wrap:pretty]">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between text-xs font-mono uppercase tracking-[0.12em] text-[var(--ink)] group-hover:text-[var(--gold-deep)] font-medium">
                    <span>Read Article</span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--gold)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
