import { generateMetadata, generateStructuredData } from "@/utils/seoMetadata";
import testimonials from "@/data/testimonials";
import TestimonialCard from "@/components/TestimonialCard";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export const metadata = generateMetadata({
  title: "Client Testimonials — Shopify Developer",
  description:
    "Read what clients say about working with Osama Abdullah. See real feedback from satisfied Shopify store owners and project collaborators.",
  url: `${baseUrl}/testimonials`,
  keywords: [
    "Testimonials",
    "Client Reviews",
    "Developer Feedback",
    "Shopify Developer Reviews",
    "Client Success Stories",
  ],
  type: "website",
});

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-light via-background to-section-alt pb-16 lg:pb-20 pt-48 lg:pt-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
              Testimonials
            </h1>
            <p className="text-xl text-muted">
              Don&apos;t just take my word for it — here&apos;s what clients say
              about working with me.
            </p>
          </div>
        </div>
      </section>

      {/* All Testimonials */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
