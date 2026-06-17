import { generateMetadata } from "@/utils/seoMetadata";
import ProjectsPageContent from "./ProjectsContent";

export const metadata = generateMetadata({
  title: "Projects & Case Studies — Shopify Development Portfolio",
  description:
    "Explore my portfolio of custom Shopify themes, advanced features, and innovative eCommerce solutions. View detailed case studies and live projects.",
  url: "https://osama-abdullah.com/projects",
  keywords: [
    "Shopify Projects",
    "Portfolio",
    "Case Studies",
    "Custom Themes",
    "eCommerce Solutions",
    "Shopify Development Examples",
  ],
  type: "website",
});

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-light via-background to-section-alt pb-16 lg:pb-20 pt-48 lg:pt-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
              Projects & Case Studies
            </h1>
            <p className="text-xl text-muted">
              A showcase of my Shopify development work — from custom themes to
              complex apps.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ProjectsPageContent />
        </div>
      </section>
    </>
  );
}
