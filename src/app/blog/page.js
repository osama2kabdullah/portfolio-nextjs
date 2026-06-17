import { generateMetadata } from "@/utils/seoMetadata";
import blogs from "@/data/blogs";
import BlogCard from "@/components/BlogCard";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export const metadata = generateMetadata({
  title: "Blog — Shopify Development Tips & Tutorials",
  description:
    "Read in-depth insights, tutorials, and tips on Shopify theme development, eCommerce strategy, performance optimization, and web development best practices.",
  url: `${baseUrl}/blog`,
  keywords: [
    "Shopify Blog",
    "Shopify Development Tips",
    "eCommerce Tutorials",
    "Shopify Theme Development",
    "Web Development Articles",
    "Developer Blog",
  ],
});

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-light via-background to-section-alt pb-16 lg:pb-20 pt-48 lg:pt-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
              Blog
            </h1>
            <p className="text-xl text-muted">
              Insights, tutorials, and tips on Shopify development and eCommerce.
            </p>
          </div>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {blogs.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
