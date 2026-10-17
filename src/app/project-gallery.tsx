"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import ArrowIcon from "./arrow-icon";
import { projects } from "./project-data";

const filters = ["Wszystkie", "WordPress", "Next.js", "UX/UI"] as const;
type ProjectFilter = (typeof filters)[number];

export default function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Wszystkie");
  const visibleProjects =
    activeFilter === "Wszystkie"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <section aria-labelledby="projects-title" className="home-projects" id="projects">
      <div className="home-projects__heading">
        <h2 id="projects-title">
          Wybrane projekty <span>({String(visibleProjects.length).padStart(2, "0")})</span>
        </h2>
        <div aria-label="Filtruj projekty" className="project-filters" role="group">
          {filters.map((filter) => (
            <button
              aria-pressed={activeFilter === filter}
              className="project-filters__button"
              key={filter}
              onClick={() => setActiveFilter(filter)}
              type="button"
            >
              <span aria-hidden="true" className="project-filters__dot" />
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div aria-live="polite" className="project-grid">
        {visibleProjects.map((project) => {
          const index = projects.indexOf(project) + 1;

          return (
            <article className={`project-card ${project.size}`} key={project.name}>
              <Link className="project-card__link" href={`/projekty/${project.slug}`}>
                <div className="project-card__media">
                  <Image
                    alt={project.alt}
                    className="project-card__image"
                    height={project.height}
                    loading={index === 1 ? "eager" : "lazy"}
                    src={project.image}
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 60vw"
                    width={project.width}
                  />
                </div>
                <div className="project-card__caption">
                  <span className="project-card__number">{String(index).padStart(2, "0")}</span>
                  <h3>{project.name}</h3>
                  <span className="project-card__details">
                    {project.category}, {project.year}
                  </span>
                </div>
              </Link>
            </article>
          );
        })}
      </div>

      <Link
        className="home-projects__all"
        href="/projekty"
      >
        Zobacz wszystkie projekty <ArrowIcon />
      </Link>
    </section>
  );
}