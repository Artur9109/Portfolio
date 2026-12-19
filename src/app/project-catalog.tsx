"use client";

import Image from "next/image";
import Link from "next/link";
import ArrowIcon from "./arrow-icon";
import { useState } from "react";
import { projects } from "./project-data";

const filterGroups = [
  {
    key: "industry",
    label: "Branże",
    options: ["Wszystkie", "Turystyka", "Uroda", "Eventy", "Usługi lokalne"],
  },
  {
    key: "category",
    label: "Realizacja",
    options: ["Wszystkie", "WordPress", "Next.js"],
  },
  {
    key: "year",
    label: "Rok",
    options: ["Wszystkie", "2026", "2025", "2024"],
  },
] as const;

type FilterKey = (typeof filterGroups)[number]["key"];
type ActiveFilters = Record<FilterKey, string>;

const initialFilters: ActiveFilters = {
  industry: "Wszystkie",
  category: "Wszystkie",
  year: "Wszystkie",
};

export default function ProjectCatalog() {
  const [activeFilters, setActiveFilters] = useState(initialFilters);
  const visibleProjects = projects.filter((project) =>
    filterGroups.every(({ key }) => {
      const value = activeFilters[key];
      return value === "Wszystkie" || project[key] === value;
    }),
  );

  function updateFilter(key: FilterKey, value: string) {
    setActiveFilters((current) => ({ ...current, [key]: value }));
  }

  return (
    <>
      <main className="project-index" id="top">
        <header className="project-index__hero">
          <h1>
            Projekty stron dla firm, których klienci szukają oferty i kontaktu.
          </h1>
          <p>
            Każdy projekt zaczynał się od tego samego pytania: co klient,
            który już trafił do firmy, ma znaleźć na stronie, żeby łatwo
            podjąć decyzję i się skontaktować.
          </p>
        </header>

        <aside aria-label="Filtry projektów" className="project-index__sidebar">
          <div className="project-index__desktop-filters">
            {filterGroups.map(({ key, label, options }) => (
              <fieldset className="project-index__filter-group" key={key}>
                <legend>{label}</legend>
                <div className="project-index__filter-options">
                  {options.map((option) => (
                    <button
                      aria-pressed={activeFilters[key] === option}
                      className="project-index__filter-option"
                      key={option}
                      onClick={() => updateFilter(key, option)}
                      type="button"
                    >
                      <span aria-hidden="true" />
                      {option}
                    </button>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="project-index__mobile-filters">
            {filterGroups.map(({ key, label, options }) => (
              <label className="project-index__select-label" key={key}>
                <span>{label}</span>
                <select
                  onChange={(event) => updateFilter(key, event.currentTarget.value)}
                  value={activeFilters[key]}
                >
                  {options.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            ))}
          </div>
        </aside>

        <section aria-label="Lista projektów" className="project-index__results">
          <div aria-live="polite" className="project-index__grid">
            {visibleProjects.map((project) => {
              const projectNumber = projects.indexOf(project) + 1;

              return (
                <article className="project-index__card" key={project.name}>
                  <div className="project-index__media">
                    <Image
                      alt={project.alt}
                      className="project-index__image"
                      height={project.height}
                      loading={projectNumber === 1 ? "eager" : "lazy"}
                      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 45vw, 30vw"
                      src={project.image}
                      width={project.width}
                    />
                  </div>
                  <div className="project-index__card-copy">
                    <span className="project-index__number">
                      {String(projectNumber).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                    </span>
                    <h2>{project.name}</h2>
                    <p className="project-index__summary">{project.summary}</p>
                    <div aria-label="Kategorie projektu" className="project-index__tags">
                      <span>{project.category}</span>
                      <span>{project.industry}</span>
                    </div>
                    <Link
                      className="project-index__open"
                      href={`/projekty/${project.slug}`}
                    >
                      Zobacz projekt <ArrowIcon />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
          {visibleProjects.length === 0 && (
            <p className="project-index__empty">Brak projektów dla wybranych filtrów.</p>
          )}
        </section>
      </main>

    </>
  );
}