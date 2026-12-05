import Header from "@/components/public/Header";
import Footer from "@/components/public/Footer";
import { siteConfig } from "@/data/site-config";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: "https://boitumelobproductions.com.au",
    logo: "https://boitumelo-b-productions.theluxestudio.in/images/logo.png",
    description:
      "Video filming and editing in Northern Adelaide, South Australia, covering businesses, real estate, music videos and events through a clear process.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "AU",
    },
    sameAs: [
      siteConfig.instagram,
      siteConfig.tiktok,
      siteConfig.facebook,
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

