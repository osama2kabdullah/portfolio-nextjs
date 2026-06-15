import siteConfig from "@/data/siteConfig";

export default function HireMeBanner() {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-r from-accent to-accent-hover relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-full text-sm text-white/90 font-medium mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Currently Available
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
          Available for Hire on Upwork
        </h2>
        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
          Looking for a skilled Shopify developer? I&apos;m available for
          freelance projects on Upwork. Let&apos;s discuss how I can help grow
          your eCommerce business.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={siteConfig.upworkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3.5 bg-white text-accent font-semibold rounded-xl hover:bg-white/90 transition-all shadow-lg hover:shadow-xl text-sm"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Hire Me on Upwork
          </a>
          <a
            href={siteConfig.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3.5 bg-white/10 border border-white/30 text-white font-medium rounded-xl hover:bg-white/20 transition-all text-sm"
          >
            📄 Download My CV
          </a>
        </div>
      </div>
    </section>
  );
}
