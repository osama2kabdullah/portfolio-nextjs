import Link from "next/link";
import Badge from "./Badge";

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group bg-card rounded-2xl border border-card-border overflow-hidden hover:shadow-lg hover:border-accent-subtle transition-all duration-300"
    >
      <div className="aspect-video bg-section-alt relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-accent/5 flex items-center justify-center">
          <svg
            className="w-12 h-12 text-accent/30"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
            />
          </svg>
        </div>
      </div>
      <div className="p-5">
        <Badge className="mb-3">{project.category}</Badge>
        <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-muted line-clamp-2">{project.tagline}</p>
        <div className="mt-4 flex items-center text-sm text-accent font-medium">
          View Case Study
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
        </div>
      </div>
    </Link>
  );
}
