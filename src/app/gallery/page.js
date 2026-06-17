import GalleryGrid from "@/components/GalleryGrid";

export const metadata = {
  title: "Gallery",
  description: "A glimpse into my life and workspace.",
};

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
