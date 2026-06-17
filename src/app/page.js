import { generateMetadata, generateStructuredData } from "@/utils/seoMetadata";
import siteConfig from "@/data/siteConfig";
import HeroSection from "@/components/sections/HeroSection";
import AboutPreview from "@/components/sections/AboutPreview";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import TestimonialsPreview from "@/components/sections/TestimonialsPreview";
import HireMeBanner from "@/components/sections/HireMeBanner";
import BlogPreview from "@/components/sections/BlogPreview";
import ContactCTA from "@/components/sections/ContactCTA";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export const metadata = generateMetadata({
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  url: baseUrl,
  keywords: [
    "Shopify Developer",
    "Shopify Theme Development",
    "eCommerce Developer",
    "Web Developer for Hire",
    "Liquid Developer",
    "Custom Shopify Solutions",
  ],
});

export default function HomePage() {
  const organizationSchema = generateStructuredData("LocalBusiness", {
    "@type": "ProfessionalService",
    priceRange: "$$",
    areaServed: ["WorldWide", "United States", "Europe", "Asia"],
    knowsAbout: siteConfig.skills,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <HeroSection />
      <AboutPreview />
      <FeaturedProjects />
      <TestimonialsPreview />
      <HireMeBanner />
      <BlogPreview />
      <ContactCTA />
    </>
  );
}
