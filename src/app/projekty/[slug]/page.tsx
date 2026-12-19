import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowIcon from "../../arrow-icon";
import SiteFooter from "../../site-footer";
import { getProjectBySlug, projects } from "../../project-data";

export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projekty/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return {
    title: `${project.name} — Projekty ARTUR.DEV`,
    description: project.intro,
    alternates: { canonical: `/projekty/${project.slug}` },
    openGraph: {
      title: `${project.name}, Artur Kowalczyk, ARTUR.DEV`,
      description: project.intro,
      url: `/projekty/${project.slug}`,
      images: [{ url: project.image, alt: project.alt }],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projekty/[slug]">) {
  const { slug } = await params;
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    notFound();
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <>
      <main className="project-detail" id="top">
        <Link className="project-detail__back" href="/projekty">
          <ArrowIcon />
          Wszystkie projekty
        </Link>

        <section aria-labelledby="project-detail-title" className="project-detail__hero">
          <aside aria-label="Informacje o realizacji" className="project-detail__sidebar">
            <div>
              <h2>Branża</h2>
              <p>{project.industry}</p>
            </div>
            <div>
              <h2>Zakres</h2>
              <ul>
                {project.scope.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2>Rok</h2>
              <p>{project.year}</p>
            </div>
            <div>
              <h2>Technologie</h2>
              <p>{project.technologies}</p>
            </div>
          </aside>

          <div className="project-detail__main">
            <header className="project-detail__heading">
              <div>
                <p className="project-detail__eyebrow">
                  {String(projectIndex + 1).padStart(2, "0")} / Projekt
                </p>
                <h1 id="project-detail-title">{project.name}</h1>
                <p className="project-detail__headline">{project.headline}</p>
              </div>
              <p className="project-detail__intro">{project.intro}</p>
            </header>

            <div className="project-detail__image-wrap">
              <Image
                alt={project.alt}
                className="project-detail__image"
                height={project.height}
                priority
                sizes="(max-width: 768px) 100vw, 76vw"
                src={project.image}
                width={project.width}
              />
            </div>
          </div>
        </section>

        <section aria-label="Opis realizacji" className="project-detail__story">
          <article className="project-detail__story-row">
            <p className="project-detail__eyebrow">02 / Cel</p>
            <h2>Wyzwanie</h2>
            <p>{project.challenge}</p>
          </article>
          <article className="project-detail__story-row">
            <p className="project-detail__eyebrow">03 / Realizacja</p>
            <h2>Rozwiązanie</h2>
            <p>{project.solution}</p>
          </article>
          <article className="project-detail__story-row project-detail__story-row--outcome">
            <p className="project-detail__eyebrow">04 / Efekt</p>
            <h2>Efekt projektu</h2>
            <p>{project.outcome}</p>
          </article>
        </section>

        <nav aria-label="Nawigacja między realizacjami" className="project-detail__next">
          <span className="project-detail__eyebrow">05 / Następny projekt</span>
          <Link href={`/projekty/${nextProject.slug}`}>
            <Image
              alt=""
              height={nextProject.height}
              sizes="72px"
              src={nextProject.image}
              width={nextProject.width}
            />
            <span className="project-detail__next-copy">
              <strong>{nextProject.name}</strong>
              <span>{nextProject.summary}</span>
            </span>
            <span className="project-detail__next-cta">
              Zobacz projekt <ArrowIcon />
            </span>
          </Link>
        </nav>
      </main>
      <SiteFooter />
    </>
  );
}