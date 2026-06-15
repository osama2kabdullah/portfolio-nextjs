import Link from "next/link";
import siteConfig from "@/data/siteConfig";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-light via-background to-section-alt" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-56 h-56 bg-accent/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-light border border-accent-subtle rounded-full text-sm text-accent font-medium mb-6">
              <span className="w-2 h-2 bg-success rounded-full animate-pulse" />
              Available for Hire
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground tracking-tight leading-tight mb-6">
              Hi, I&apos;m{" "}
              <span className="text-accent">{siteConfig.name}</span>
            </h1>

            <p className="text-xl text-muted mb-3 font-medium">
              {siteConfig.tagline}
            </p>

            <p className="text-muted leading-relaxed mb-8 max-w-lg">
              I build high-converting Shopify stores, develop custom themes, add
              complex features, and create powerful Shopify apps. Let&apos;s
              bring your eCommerce vision to life.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex items-center px-6 py-3 bg-accent text-white font-medium rounded-xl hover:bg-accent-hover transition-all shadow-sm hover:shadow-md text-sm"
              >
                View My Projects
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center px-6 py-3 bg-card border border-card-border text-foreground font-medium rounded-xl hover:border-accent-subtle hover:bg-accent-light transition-all text-sm"
              >
                Contact Me
              </Link>
            </div>
          </div>

          {/* Right: YouTube Video */}
          <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-card-border bg-card">
              <div className="aspect-video">
                <iframe
                  src={`https://www.youtube.com/embed/${siteConfig.youtubeVideoId}?rel=0`}
                  title="Introduction Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                  loading="lazy"
                />
              </div>
            </div>
            <p className="text-center text-sm text-muted mt-3">
              ▶ Watch my introduction video
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
