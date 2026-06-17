import Link from "next/link";
import Image from "next/image";
import siteConfig from "@/data/siteConfig";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 lg:pt-32">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-light via-background to-section-alt" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-accent/5 rounded-none blur-3xl" />
      <div className="absolute bottom-10 left-10 w-56 h-56 bg-accent/5 rounded-none blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        {/* Header Section */}
        <div className="text-center mb-12 lg:mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-light border border-accent-subtle rounded-none text-sm text-accent font-medium mb-6">
            <span className="w-2 h-2 bg-success rounded-none animate-pulse" />
            Available for Hire
          </div>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-foreground tracking-tight mb-6 leading-[1.2]">
            Hi, I&apos;m {siteConfig.firstName}.<br />

            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-hover inline-flex items-center gap-3 mt-3 justify-center flex-wrap">
              <Image
                src="/images/shopify-logo.png"
                alt="Shopify"
                width={84}
                height={84}
                className="object-contain"
              />
              Shopify Developer
            </span>
          </h1>

          <p className="text-xl text-muted mb-3 font-medium max-w-2xl mx-auto">
            Building custom Shopify experiences with clean code and thoughtful design.
          </p>

          <p className="text-lg text-muted leading-relaxed mb-8 max-w-2xl mx-auto">
            I specialize in Shopify theme development, Liquid customization, and
            creating scalable storefront features. From custom sections and advanced
            product experiences to performance optimization and responsive design, I
            help merchants build faster and better eCommerce stores.
          </p>

          <div className="flex flex-wrap gap-3 justify-center">
            <Link
              href="/projects"
              className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-medium rounded-none hover:bg-accent-hover transition-all shadow-lg shadow-accent/20 hover:shadow-xl text-sm"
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
              className="inline-flex items-center px-8 py-3.5 bg-card border border-card-border text-foreground font-medium rounded-none hover:border-accent hover:text-accent hover:shadow-lg transition-all text-sm"
            >
              Contact Me
            </Link>
          </div>
        </div>

        {/* Video Section */}
        <div className="animate-fade-in-up max-w-4xl mx-auto" style={{ animationDelay: "0.2s" }}>
          <div className="relative rounded-none overflow-hidden shadow-2xl border border-card-border bg-card">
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
          <p className="text-center text-sm text-muted mt-4">
            ▶ Watch my introduction video and learn about my Shopify development journey
          </p>
        </div>
      </div>
    </section>
  );
}
