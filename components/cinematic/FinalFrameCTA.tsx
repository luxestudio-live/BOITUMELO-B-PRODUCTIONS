import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function FinalFrameCTA() {
  return (
    <section
      aria-label="Closing Call to Action"
      className="relative bg-[var(--bg)] overflow-hidden py-20 sm:py-32 flex items-center justify-center border-t border-[var(--line)]"
    >
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="relative p-8 sm:p-16 lg:p-20 rounded-[2px] border border-[var(--gold)]/40 bg-[var(--ink)] shadow-[0_10px_30px_rgba(11,19,32,0.07)] text-center space-y-6 sm:space-y-8">
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-display font-medium text-white tracking-[0.03em] leading-[1.05]">
            Ready to make your video?
          </h2>

          <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-200 font-light leading-relaxed [text-wrap:pretty]">
            Tell us what you need, discuss the project and build the right plan before filming begins.
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link
              href="/book"
              className="inline-flex items-center space-x-2.5 text-[12px] uppercase font-mono tracking-[0.12em] font-medium bg-[var(--gold)] text-[var(--ink)] px-8 py-3.5 rounded-[2px] hover:bg-[var(--gold-light)] transition-all duration-250 ease-out shadow-sm group"
            >
              <span>Book a Project Consultation</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-250 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center space-x-2 text-[12px] uppercase font-mono tracking-[0.12em] text-white hover:text-[var(--gold)] px-7 py-3.5 rounded-[2px] border border-white/20 hover:border-[var(--gold)] transition-all duration-250 ease-out"
            >
              <span>Send a Message</span>
            </Link>
          </div>

          <div className="pt-6 border-t border-white/15 text-xs font-mono text-slate-300">
            Northern Adelaide • South Australia
          </div>
        </div>
      </div>
    </section>
  );
}
