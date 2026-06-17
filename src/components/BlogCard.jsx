import Link from "next/link";
import Badge from "./Badge";
import Image from "next/image";

export default function BlogCard({ post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group bg-card rounded-none border border-card-border overflow-hidden hover:shadow-xl hover:shadow-accent/5 hover:border-accent-subtle transition-all duration-300"
    >
      <div className="bg-section-alt relative w-full">
        {post.thumbnail ? (
          <Image
            src={post.thumbnail}
            alt={post.title}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
          />
        ) : (<></>)}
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
