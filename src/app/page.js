import HeroSection from "@/components/sections/HeroSection";
import AboutPreview from "@/components/sections/AboutPreview";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import TestimonialsPreview from "@/components/sections/TestimonialsPreview";
import HireMeBanner from "@/components/sections/HireMeBanner";
import BlogPreview from "@/components/sections/BlogPreview";
import ContactCTA from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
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
