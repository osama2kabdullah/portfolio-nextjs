import { generateMetadata, generateStructuredData } from "@/utils/seoMetadata";
import siteConfig from "@/data/siteConfig";
import ContactForm from "@/components/ContactForm";
import CalendlyWidget from "@/components/CalendlyWidget";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export const metadata = generateMetadata({
  title: "Contact — Hire a Shopify Developer",
  description:
    `Get in touch with ${siteConfig.name} to discuss your Shopify project. Book a meeting, send a message, or reach out on WhatsApp. Available for freelance work worldwide.`,
  url: `${baseUrl}/contact`,
  keywords: [
    "Contact Shopify Developer",
    "Hire Developer",
    "Shopify Consultation",
    "Get in Touch",
    "Book a Meeting",
    "Freelance Developer Available",
  ],
  type: "website",
});

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-light via-background to-section-alt pb-16 lg:pb-20 pt-48 lg:pt-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
              Get in Touch
            </h1>
            <p className="text-xl text-muted">
              Have a project in mind? Let&apos;s discuss how I can help. Choose
              the way that works best for you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Contact Form + Info */}
            <div>
              <div className="bg-card rounded-none border border-card-border p-6 sm:p-8 mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Send a Message
                </h2>
                <p className="text-sm text-muted mb-6">
                  Fill out the form below and I&apos;ll get back to you within
                  24 hours.
                </p>
                <ContactForm />
              </div>

              {/* Contact Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* WhatsApp */}
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-card rounded-none border border-card-border p-5 hover:border-green-300 hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-none bg-green-50 text-green-600 flex items-center justify-center mb-3 group-hover:bg-green-100 transition-colors">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">
                    WhatsApp
                  </h3>
                  <p className="text-xs text-muted">
                    +{siteConfig.whatsapp.replace(/(\d{1})(\d{3})(\d{3})(\d{4})/, "$1 ($2) $3-$4")}
                  </p>
                  <p className="text-xs text-green-600 mt-1 font-medium">
                    Chat Now →
                  </p>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group bg-card rounded-none border border-card-border p-5 hover:border-accent-subtle hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-none bg-accent-light text-accent flex items-center justify-center mb-3 group-hover:bg-accent-subtle transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-foreground mb-1">
                    Email
                  </h3>
                  <p className="text-xs text-muted">{siteConfig.email}</p>
                  <p className="text-xs text-accent mt-1 font-medium">
                    Send Email →
                  </p>
                </a>
              </div>
            </div>

            {/* Right: Calendly */}
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Schedule a Meeting
              </h2>
              <p className="text-sm text-muted mb-6">
                Book a free 30-minute consultation to discuss your project.
              </p>
              <CalendlyWidget url={siteConfig.calendlyUrl} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
