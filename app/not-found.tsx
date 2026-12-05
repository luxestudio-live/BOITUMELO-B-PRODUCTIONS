import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-brand-black text-brand-white flex flex-col justify-between p-4 sm:p-8 lg:p-12 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 48%, rgba(176, 141, 87, 0.12) 0%, rgba(7, 13, 22, 0.6) 50%, transparent 100%)",
        }}
      />

      <header className="relative z-10 flex items-center justify-between border-b border-brand-teal/40 pb-4 text-xs font-mono uppercase tracking-[0.2em] text-[#D4DCE8]">
        <span>BOITUMELO B PRODUCTIONS</span>
        <span className="text-brand-gold font-semibold">404</span>
      </header>

      <section className="relative z-10 my-auto py-8 sm:py-12 max-w-3xl mx-auto w-full text-center space-y-8">
        <div className="border border-brand-teal/60 bg-[#070D16]/95 backdrop-blur-md p-8 sm:p-16 rounded-sm shadow-2xl space-y-6">
          <div className="font-display font-bold text-7xl sm:text-8xl tracking-[0.06em] leading-none text-brand-white">
            404
          </div>

          <div className="space-y-4 max-w-lg mx-auto">
            <h1 className="text-2xl sm:text-4xl font-display font-medium text-brand-white tracking-[0.03em] leading-tight">
              Page Not Found
            </h1>

            <p className="text-sm sm:text-base text-[#D4DCE8] font-light leading-relaxed [text-wrap:pretty]">
              The page you are looking for does not exist or may have moved. Head back to the home page or read our latest journal posts.
            </p>
          </div>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="min-h-[48px] inline-flex items-center space-x-2.5 text-xs uppercase font-mono tracking-[0.15em] font-semibold bg-brand-gold text-brand-black px-7 py-3.5 rounded-sm hover:bg-brand-gold-light transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Return Home</span>
            </Link>

            <Link
              href="/journal"
              className="min-h-[48px] inline-flex items-center space-x-2.5 text-xs uppercase font-mono tracking-[0.15em] font-semibold text-brand-white hover:text-brand-gold px-7 py-3.5 rounded-sm border border-brand-teal hover:border-brand-gold bg-brand-black/80 transition-all duration-300"
            >
              <span>Read the Journal</span>
              <ArrowUpRight className="w-4 h-4 text-brand-gold" />
            </Link>
          </div>
        </div>
      </section>

      <footer className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-brand-teal/40 pt-4 text-xs font-mono text-[#D4DCE8]">
        <span>BOITUMELO B PRODUCTIONS</span>
        <span>NORTHERN ADELAIDE • SOUTH AUSTRALIA</span>
      </footer>
    </main>
  );
}
