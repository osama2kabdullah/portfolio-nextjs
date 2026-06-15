import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-4">
          Let&apos;s Work Together
        </h2>
        <p className="text-lg text-muted mb-8 max-w-xl mx-auto">
          Have a project in mind? I&apos;d love to hear about it. Get in touch
          and let&apos;s discuss how I can help bring your vision to life.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-8 py-3.5 bg-accent text-white font-medium rounded-xl hover:bg-accent-hover transition-all shadow-sm hover:shadow-md text-sm"
        >
          Get in Touch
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
