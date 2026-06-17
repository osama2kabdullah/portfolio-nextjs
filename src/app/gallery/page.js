import { generateMetadata } from "@/utils/seoMetadata";
import GalleryGrid from "@/components/GalleryGrid";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export const metadata = generateMetadata({
  title: "Gallery — Project Screenshots & Work Samples",
  description:
    "Browse a gallery of screenshots, mockups, and visual examples from my Shopify development projects and design work.",
  url: `${baseUrl}/gallery`,
  keywords: [
    "Portfolio Gallery",
    "Screenshots",
    "Design Gallery",
    "Project Visuals",
    "Work Samples",
  ],
  type: "website",
});

export default function GalleryPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-accent-light via-background to-section-alt pb-16 lg:pb-20 pt-48 lg:pt-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
              Photo Gallery
            </h1>
            <p className="text-xl text-muted">
              A behind-the-scenes look at my workspace, daily life, and the environment where I craft Shopify experiences.
            </p>
          </div>
        </div>
      </section>

      <GalleryGrid />
    </>
  );
}
