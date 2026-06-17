import { notFound } from "next/navigation";
import Link from "next/link";
import projects from "@/data/projects";
import Badge from "@/components/Badge";
import ProjectImageGallery from "@/components/ProjectImageGallery";
import { generateMetadata as generateSeoMetadata, generateStructuredData } from "@/utils/seoMetadata";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://osama-abdullah.com";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);
  if (!project) return {};

  return generateSeoMetadata({
    title: `${project.title} — ${project.tagline}`,
    description: project.challenge || project.solution || project.tagline,
    url: `${baseUrl}/projects/${project.slug}`,
    image: project.thumbnail,
    keywords: [
      ...project.technologies,
      project.category,
      "Shopify",
      "Portfolio",
      "Case Study",
    ],
    type: "website",
  });
}

export default async function ProjectDetailPage({ params }) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === resolvedParams.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  const structuredData = generateStructuredData("CreativeWork", {
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.challenge || project.tagline,
    image: project.thumbnail,
    creator: {
      "@type": "Person",
      name: "Osama Abdullah",
    },
    keywords: project.technologies.join(", "),
    applicationCategory: "DeveloperApplication",
    offers: {
      "@type": "Offer",
      url: project.liveUrl || baseUrl,
    },
    url: `${baseUrl}/projects/${project.slug}`,
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-light via-background to-section-alt pb-16 lg:pb-20 pt-24 lg:pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
          <Link
            href="/projects"
            className="inline-flex items-center text-sm text-muted hover:text-accent transition-colors mb-6"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Projects
          </Link>
          <Badge className="mb-4">{project.category}</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
            {project.title}
          </h1>
          <p className="text-xl text-muted max-w-2xl">{project.tagline}</p>

          <div className="flex flex-wrap gap-6 mt-8 text-sm text-muted">
            {project.client && (
              <div>
                <span className="block text-xs uppercase tracking-wider text-muted-light mb-1">
                  Client
                </span>
                <span className="text-foreground font-medium">
                  {project.client}
                </span>
              </div>
            )}
            {project.duration && (
              <div>
                <span className="block text-xs uppercase tracking-wider text-muted-light mb-1">
                  Duration
                </span>
                <span className="text-foreground font-medium">
                  {project.duration}
                </span>
              </div>
            )}
            {project.category && (
              <div>
                <span className="block text-xs uppercase tracking-wider text-muted-light mb-1">
                  Category
                </span>
                <span className="text-foreground font-medium">
                  {project.category}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Project Images */}
          <ProjectImageGallery images={project.images} title={project.title} />

          {/* Feature Media */}
          {project?.featuredVideo && (
            <div className="mb-12 aspect-video w-full border border-card-border overflow-hidden">
              <iframe
                src={`https://www.youtube.com/embed/${project?.featuredVideo.split("/").pop().split("?")[0]}`}
                title="Project Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}

          {/* Technologies */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <Badge key={tech}>{tech}</Badge>
              ))}
            </div>
          </div>

          {/* Live Site and GitHub Buttons */}
          <div className="mb-12 flex flex-wrap gap-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-accent text-white font-medium rounded-none hover:bg-accent-hover transition-colors text-sm"
              >
                View Live Site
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
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 bg-card border border-card-border text-foreground font-medium rounded-none hover:border-accent-subtle hover:text-accent transition-colors text-sm"
              >
                View on GitHub
                <svg
                  className="w-4 h-4 ml-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            )}
          </div>

          {/* Challenge */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-none bg-red-50 text-red-500 flex items-center justify-center text-sm">
                🎯
              </span>
              The Challenge
            </h2>
            <p className="text-muted leading-relaxed">{project.challenge}</p>
          </div>

          {/* Solution */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-none bg-blue-50 text-blue-500 flex items-center justify-center text-sm">
                💡
              </span>
              The Solution
            </h2>
            <p className="text-muted leading-relaxed">{project.solution}</p>
          </div>

          {/* Results */}
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-none bg-green-50 text-green-500 flex items-center justify-center text-sm">
                📈
              </span>
              The Results
            </h2>
            <p className="text-muted leading-relaxed">{project.results}</p>
          </div>

          {/* Prev / Next Navigation */}
          <div className="border-t border-card-border pt-8 flex items-center justify-between">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
              >
                <svg className="w-4 h-4 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <div>
                  <span className="block text-xs text-muted-light">
                    Previous
                  </span>
                  <span className="font-medium">{prevProject.title}</span>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors text-right"
              >
                <div>
                  <span className="block text-xs text-muted-light">Next</span>
                  <span className="font-medium">{nextProject.title}</span>
                </div>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
