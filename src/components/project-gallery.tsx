"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { filters, projects } from "@/data/projects";
import ProjectMedia from "./project-media";

export default function ProjectGallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter((project) => filter === "All" || project.filters.includes(filter));

  return (
    <section className="project-gallery" aria-labelledby="gallery-title" id="project-index">
      <div className="gallery-head">
        <h3 id="gallery-title">Project index</h3>
        <div className="filters" aria-label="Filter projects" role="group">
          {filters.map((option) => (
            <button key={option} type="button" aria-pressed={filter === option} onClick={() => setFilter(option)}>
              {option}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} {visible.length === 1 ? "project" : "projects"} shown</p>
      {visible.length === 0 ? (
        <p>No projects match this filter. Choose All to reset.</p>
      ) : (
        <ul className="gallery-grid">
          {visible.map((project) => (
            <li className="gallery-card" key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="gallery-link">
                <ProjectMedia project={project} sizes="(max-width: 680px) 94vw, (max-width: 930px) 47vw, 395px" />
                <div className="gallery-caption">
                  <div>
                    <h4>{project.name}</h4>
                    <p className="mono gallery-meta">{project.category} <span className="project-status" data-status={project.status}>{project.status}</span></p>
                    <p className="gallery-role">{project.role}</p>
                  </div>
                  <ArrowUpRight size={21} aria-hidden="true" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
