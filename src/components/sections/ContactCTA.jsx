import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-4">
          Need a Custom Shopify Solution?
        </h2>

        <p className="text-lg text-muted mb-8 max-w-xl mx-auto">
          Whether you need a custom Shopify theme, performance optimization, or advanced
          storefront features, I can help you build a fast and scalable solution tailored
          to your business goals.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-medium rounded-none hover:bg-accent-hover transition-all shadow-lg shadow-accent/20 hover:shadow-xl text-sm"
        >
          Request a Quote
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
              d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}
