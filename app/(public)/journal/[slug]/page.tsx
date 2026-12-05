import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import VideoPlayer from "@/components/public/VideoPlayer";
import { journalPosts } from "@/data/journal";
import { getAssetPath } from "@/lib/asset-path";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";

interface JournalPostPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return journalPosts.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: JournalPostPageProps) {
  const post = journalPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Journal Post Not Found" };

  return {
    title: `${post.title} | Journal`,
    description: post.excerpt,
  };
}

export default function JournalPostPage({ params }: JournalPostPageProps) {
  const currentIndex = journalPosts.findIndex((p) => p.slug === params.slug);
  if (currentIndex === -1) {
    notFound();
  }

  const post = journalPosts[currentIndex];
  const nextPost = journalPosts[(currentIndex + 1) % journalPosts.length];

  return (
    <article className="pt-28 sm:pt-36 pb-24 space-y-16 sm:space-y-24 bg-[var(--bg)] text-[var(--ink)]">
      {/* 01: Back Nav & Header */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div>
          <Link
            href="/journal"
            className="inline-flex items-center space-x-2 text-xs uppercase font-mono tracking-[0.15em] text-[var(--ink-soft)] hover:text-[var(--gold-deep)] transition-colors py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Journal</span>
          </Link>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
          <span className="px-3 py-1 bg-[var(--ink)] text-[var(--gold-light)] uppercase tracking-[0.15em] rounded-[2px]">
            {post.categoryLabel}
          </span>
          <span className="text-[var(--ink-soft)]">{post.date}</span>
          <span className="text-[var(--gold)]">•</span>
          <span className="inline-flex items-center space-x-1 text-[var(--ink-soft)]">
            <Clock className="w-3.5 h-3.5 text-[var(--gold)]" />
            <span>{post.readTime}</span>
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-medium text-[var(--ink)] tracking-tight leading-[1.08] [text-wrap:balance]">
          {post.title}
        </h1>

        <p className="text-lg sm:text-xl text-[var(--ink-soft)] font-light leading-relaxed [text-wrap:pretty]">
          {post.excerpt}
        </p>
      </section>

      {/* 02: Featured Media (Video or Image) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {post.videoPreviewUrl ? (
          <VideoPlayer
            src={post.videoPreviewUrl}
            poster={post.coverImage}
            title={post.title}
            aspectRatio="aspect-[16/9]"
          />
        ) : (
          <div className="relative aspect-[16/10] rounded-[2px] overflow-hidden border border-[var(--line)] shadow-subtle bg-[var(--ink)]">
            <Image
              src={getAssetPath(post.coverImage)}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className={`object-cover ${
                post.coverImage.includes("clapper")
                  ? "object-[50%_22%]"
                  : "object-center"
              }`}
            />
          </div>
        )}
      </section>

      {/* 03: Article Content & Key Takeaways */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-10">
          {post.sections.map((section, idx) => (
            <div key={idx} className="space-y-4">
              {section.heading && (
                <h2 className="text-2xl sm:text-3xl font-display font-medium text-[var(--ink)] leading-snug">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="text-base sm:text-lg text-[var(--ink-soft)] font-light leading-relaxed [text-wrap:pretty]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          ))}
        </div>

        {/* Key Takeaways Box */}
        <div className="p-8 bg-[var(--bg-soft)] border border-[var(--line)] rounded-[2px] space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-[0.15em] text-[var(--gold-deep)] font-semibold">
            Key Takeaways
          </h3>
          <ul className="space-y-3">
            {post.takeaways.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start space-x-3 text-sm sm:text-base text-[var(--ink)] font-light"
              >
                <CheckCircle2 className="w-4 h-4 text-[var(--gold)] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04: Next Post Card */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href={`/journal/${nextPost.slug}`}
          className="group block relative bg-[var(--ink)] border border-[var(--gold)]/30 hover:border-[var(--gold)] rounded-[2px] overflow-hidden p-8 sm:p-12 transition-all duration-300 shadow-subtle text-white"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[var(--gold)] block font-medium">
                Next Journal Post • {nextPost.categoryLabel}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-medium text-white group-hover:text-[var(--gold-light)] transition-colors">
                {nextPost.title}
              </h3>
              <p className="text-sm text-slate-300 font-light">
                {nextPost.date} • {nextPost.readTime}
              </p>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-[var(--gold)] shrink-0">
              <span>Read Next</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </div>
        </Link>
      </section>

      {/* 05: Consultation CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <h2 className="text-3xl sm:text-4xl font-display font-medium text-[var(--ink)]">
          Ready to plan your next video?
        </h2>
        <p className="text-[var(--ink-soft)] max-w-xl mx-auto text-sm sm:text-base font-light">
          Book a consultation to talk through your goals, timeline, and budget
          before filming starts.
        </p>
        <div className="pt-2 flex justify-center">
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
