"use client";

import { useState } from "react";
import projects from "@/data/projects";
import ProjectCard from "@/components/ProjectCard";

const categories = [
  "All",
  "Theme Development",
  "Custom Features",
];

export default function ProjectsPageContent() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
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
    </>
  );
}
