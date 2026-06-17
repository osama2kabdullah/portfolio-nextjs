"use client";

import { useState } from "react";
import projects from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const categories = [
  "All",
  "Theme Development",
  "Custom Features",
];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-accent-light via-background to-section-alt pb-16 lg:pb-20 pt-48 lg:pt-48">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground tracking-tight mb-4">
              Projects & Case Studies
            </h1>
            <p className="text-xl text-muted">
              A showcase of my Shopify development work — from custom themes to
              complex apps.
            </p>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-none text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "bg-accent text-white shadow-sm"
                    : "bg-card border border-card-border text-muted hover:text-foreground hover:border-accent-subtle"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
