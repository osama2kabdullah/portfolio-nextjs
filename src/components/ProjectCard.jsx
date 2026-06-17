import Link from "next/link";
import Image from "next/image";
import Badge from "./Badge";

export default function ProjectCard({ project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group bg-card rounded-none border border-card-border overflow-hidden hover:shadow-xl hover:shadow-accent/5 hover:border-accent-subtle transition-all duration-300"
    >
      <div className="bg-section-alt relative w-full">
        {project.thumbnail ? (
          <Image
            src={project.thumbnail}
            alt={project.title}
            width={0}
            height={0}
            sizes="100vw"
            className="w-full h-auto group-hover:scale-105 transition-transform duration-300"
          />
        ) : (<></>)}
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
