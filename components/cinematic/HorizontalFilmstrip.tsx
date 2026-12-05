import Link from "next/link";
import Image from "next/image";
import { journalPosts } from "@/data/journal";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { getAssetPath } from "@/lib/asset-path";

export default function HorizontalFilmstrip() {
  const featuredPosts = journalPosts.slice(0, 3);

  return (
    <section
      id="journal-section"
      aria-label="Latest Journal and Blog Posts"
      className="relative bg-[var(--bg)] border-y border-[var(--line)] py-20 sm:py-28 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-12">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[var(--line)]">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-[0.15em] text-[var(--gold-deep)] font-medium">
              <BookOpen className="w-4 h-4 text-[var(--gold)]" />
              <span>Journal &amp; Blog</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-medium text-[var(--ink)] leading-tight">
              Latest Notes &amp;{" "}
              <span className="text-[var(--gold-deep)] font-normal">
                Planning Guides.
              </span>
            </h2>
          </div>

          <Link
            href="/journal"
            className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-[0.12em] font-medium bg-[var(--ink)] text-[var(--white-on-dark)] hover:bg-[var(--gold)] hover:text-[var(--ink)] px-6 py-3 rounded-[2px] transition-all duration-250 ease-out shadow-sm self-start md:self-auto"
          >
            <span>View All Journal Posts</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* 3-Column Editorial Journal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {featuredPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col bg-[var(--bg)] border border-[var(--line)] hover:border-[var(--gold)] transition-all duration-250 ease-out rounded-[2px] overflow-hidden shadow-[0_10px_30px_rgba(11,19,32,0.07)]"
            >
              <Link
                href={`/journal/${post.slug}`}
                className="flex flex-col flex-grow focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)]"
                aria-label={`Read journal post: ${post.title}`}
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0B1320]">
                  <Image
                    src={getAssetPath(post.coverImage)}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={`object-cover ${
                      post.coverImage.includes("clapper")
                        ? "object-[50%_22%]"
                        : "object-center"
                    } transition-transform duration-700 ease-out group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1320]/60 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-[#0B1320]/85 text-[11px] font-mono uppercase tracking-wider text-[var(--gold-light)] rounded-[2px] border border-white/15">
                      {post.categoryLabel}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-soft)]">
                      <span>{post.date}</span>
                      <span className="inline-flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-[var(--gold)]" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    <h3 className="font-display font-medium text-lg sm:text-xl text-[var(--ink)] group-hover:text-[var(--gold-deep)] transition-colors duration-250 ease-out leading-snug">
                      {post.title}
                    </h3>

                    <p className="text-sm text-[var(--ink-soft)] font-light line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between text-xs font-mono uppercase tracking-[0.12em] text-[var(--ink)] group-hover:text-[var(--gold-deep)] font-medium">
                    <span>Read Article</span>
                    <ArrowUpRight className="w-4 h-4 text-[var(--gold)]" />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
