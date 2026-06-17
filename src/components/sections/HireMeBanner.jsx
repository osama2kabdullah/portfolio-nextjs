import Image from "next/image";
import Link from "next/link";
import siteConfig from "@/data/siteConfig";

export default function HireMeBanner() {
  return (
    <section className="py-16 lg:py-20 bg-gradient-to-r from-accent to-accent-hover relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/5 rounded-none translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 rounded-none text-sm text-white/90 font-medium mb-6">
          <span className="w-2 h-2 bg-green-400 rounded-none animate-pulse" />
          Open for freelance work
        </div>

        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
          Let’s build your Shopify store the right way
        </h2>

        <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
          I’m currently available for freelance projects on Upwork, helping brands build
          fast, scalable, and conversion-focused Shopify stores with custom development
          and performance optimization.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/hire"
            className="inline-flex items-center px-8 py-3.5 bg-white text-accent font-semibold rounded-none hover:bg-white/90 transition-all shadow-lg hover:shadow-xl text-sm"
          >
            <Image src="/images/upwork-logo.png" alt="Upwork" width={20} height={20} className="object-contain mr-2" />
            Hire Me on Upwork
          </Link>
          <a
            href={`https://wa.me/${siteConfig.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3.5 bg-white/10 border border-white/30 text-white font-medium rounded-none hover:bg-white/20 transition-all text-sm"
          >
            <svg
              className="w-5 h-5 mr-2"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.59 0 .31 5.28.31 11.75c0 2.07.54 4.09 1.57 5.88L0 24l6.52-1.82a11.72 11.72 0 0 0 5.54 1.41h.01c6.47 0 11.75-5.28 11.75-11.75 0-3.13-1.22-6.07-3.3-8.36ZM12.07 21.5h-.01a9.7 9.7 0 0 1-4.93-1.34l-.35-.2-3.87 1.08 1.1-3.77-.23-.39a9.69 9.69 0 0 1-1.49-5.13c0-5.35 4.35-9.7 9.7-9.7 2.59 0 5.02 1.01 6.85 2.85a9.62 9.62 0 0 1 2.84 6.85c0 5.35-4.35 9.7-9.7 9.7Zm5.62-7.3c-.31-.16-1.85-.91-2.14-1.02-.29-.11-.5-.16-.71.16-.21.31-.81 1.02-1 1.23-.18.21-.37.24-.68.08-.31-.16-1.31-.48-2.5-1.53-.93-.83-1.56-1.86-1.74-2.17-.18-.31-.02-.48.14-.64.14-.14.31-.37.47-.55.16-.18.21-.31.31-.52.1-.21.05-.39-.03-.55-.08-.16-.71-1.71-.97-2.33-.26-.62-.52-.53-.71-.54h-.61c-.21 0-.55.08-.84.39-.29.31-1.1 1.08-1.1 2.64s1.13 3.07 1.29 3.28c.16.21 2.24 3.42 5.42 4.79.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.85-.75 2.11-1.47.26-.72.26-1.33.18-1.47-.08-.14-.29-.21-.6-.37Z" />
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
