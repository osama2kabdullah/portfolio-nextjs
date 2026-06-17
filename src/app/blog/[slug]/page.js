import { notFound } from "next/navigation";
import Link from "next/link";
import blogs from "@/data/blogs";
import Badge from "@/components/Badge";
import Image from "next/image";
import { generateMetadata as generateSeoMetadata, generateStructuredData } from "@/utils/seoMetadata";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const post = blogs.find((p) => p.slug === resolvedParams.slug);
  if (!post) return {};

  return generateSeoMetadata({
    title: post.title,
    description: post.excerpt,
    url: `${baseUrl}/blog/${post.slug}`,
    image: post.thumbnail,
    keywords: [post.category, post.title, "Shopify", "Development", "Tutorial"],
  });
}

function renderContent(content) {
  const lines = content.trim().split("\n");
  const elements = [];
  let currentParagraph = [];
  let key = 0;

  const flushParagraph = () => {
    if (currentParagraph.length > 0) {
      const text = currentParagraph.map(part => {
        if (typeof part === "string") return part;
        return part;
      }).flat();
      
      if (text.length > 0) {
        elements.push(<p key={key++}>{text}</p>);
      }
      currentParagraph = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (trimmed.startsWith("## ")) {
      flushParagraph();
      elements.push(
        <h2 key={key++}>{trimmed.slice(3)}</h2>
      );
    } else if (trimmed === "") {
      flushParagraph();
    } else {
      // Handle **bold** text
      const parts = trimmed.split(/(\*\*.*?\*\*)/g);
      const rendered = parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return <strong key={`${key}-${i}`}>{part.slice(2, -2)}</strong>;
        }
        return part;
      });
      currentParagraph.push(...rendered);
    }
  }
  flushParagraph();

  return elements;
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  const post = blogs.find((p) => p.slug === resolvedParams.slug);
  if (!post) notFound();

  const structuredData = generateStructuredData("BlogPosting", {
    headline: post.title,
    description: post.excerpt,
    image: post.thumbnail,
    datePublished: post.date,
    dateModified: post.date,
    articleBody: post.content,
    wordCount: post.content?.split(" ").length || 0,
    readingTime: post.readTime,
    author: {
      "@type": "Person",
      name: "Osama Abdullah",
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "Osama Abdullah",
      url: baseUrl,
    },
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-light via-background to-section-alt pb-16 lg:pb-20 pt-24 lg:pt-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
          <Link
            href="/blog"
            className="inline-flex items-center text-sm text-muted hover:text-accent transition-colors mb-6"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Blog
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <Badge variant="muted">{post.category}</Badge>
            <span className="text-sm text-muted-light">{post.readTime}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-4 leading-tight text-center">
            {post.title}
          </h1>

          <time className="text-sm text-muted">
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </div>
      </section>

      {/* Content */}
      {post.thumbnail && (
        <div className="max-w-5xl m-auto border border-card-border overflow-hidden relative aspect-video">
          <Image
            src={post.thumbnail}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 896px"
            priority
          />
        </div>
      )}
      <section className="py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <article className="blog-content">{renderContent(post.content)}</article>

          {/* Back link */}
          <div className="mt-12 pt-8 border-t border-card-border">
            <Link
              href="/blog"
              className="inline-flex items-center text-sm text-accent font-medium hover:text-accent-hover transition-colors"
            >
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to All Posts
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
