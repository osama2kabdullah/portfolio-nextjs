import Link from "next/link";
import blogs from "@/data/blogs";
import BlogCard from "@/components/BlogCard";
import SectionHeading from "@/components/SectionHeading";

export default function BlogPreview() {
  const recent = blogs.slice(0, 3);

  return (
    <section className="py-16 lg:py-24 bg-section-alt">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="From the Blog"
          subtitle="Insights, tips, and tutorials on Shopify development and eCommerce"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {recent.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/blog"
            className="inline-flex items-center px-6 py-3 bg-card border border-card-border text-foreground font-medium rounded-none hover:border-accent-subtle hover:shadow-md transition-all text-sm"
          >
            View All Posts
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
                d="M9 5l7 7-7 7"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
