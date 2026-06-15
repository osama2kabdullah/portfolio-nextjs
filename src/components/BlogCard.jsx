import Link from "next/link";
import Badge from "./Badge";

export default function BlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group bg-card rounded-2xl border border-card-border overflow-hidden hover:shadow-lg hover:border-accent-subtle transition-all duration-300"
    >
      <div className="aspect-video bg-section-alt relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent flex items-center justify-center">
          <svg
            className="w-10 h-10 text-accent/20"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
            />
          </svg>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-3 mb-3">
          <Badge variant="muted">{post.category}</Badge>
          <span className="text-xs text-muted-light">{post.readTime}</span>
        </div>
        <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-muted line-clamp-2">{post.excerpt}</p>
        <div className="mt-4 flex items-center justify-between">
          <time className="text-xs text-muted-light">
            {new Date(post.date).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          <span className="text-sm text-accent font-medium flex items-center">
            Read More
            <svg
              className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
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
          </span>
        </div>
      </div>
    </Link>
  );
}
