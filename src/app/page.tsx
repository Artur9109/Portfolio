import ProjectGallery from "./project-gallery";
import SiteFooter from "./site-footer";

export default function Home() {
  return (
    <>
      <main className="home-page" id="top">
        <section aria-labelledby="home-title" className="home-hero" id="about">
          <aside aria-label="Portfolio 2026" className="home-hero__rail">
            <span>Portfolio 2026</span>
          </aside>
          <div className="home-hero__content">
            <div className="home-hero__copy">
              <h1 className="home-hero__title" id="home-title">
                <span className="home-hero__line">
                  Twoja firma zasługuje
                </span>
                <span className="home-hero__line">
                  na stronę, która <span className="highlight">robi więcej</span>
                </span>
                <span className="home-hero__line">
                  niż dobre pierwsze wrażenie.
                </span>
              </h1>
              <p className="home-hero__availability">
                <span aria-hidden="true" className="home-hero__dot" />
                Dostępny do nowych projektów od listopada 2026
              </p>
            </div>
            <p className="home-hero__intro">
              WordPress i Next.js.
              <br />
              Projektuję w Figmie,
              <br />
              koduję od zera.
            </p>
          </div>
        </section>

        <ProjectGallery />
      </main>

      <SiteFooter />
    </>
  );
}