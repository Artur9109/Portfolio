import type { Metadata } from "next";
import Image from "next/image";
import SiteFooter from "../site-footer";

export const metadata: Metadata = {
  title: "O mnie — ARTUR.DEV",
  description:
    "Artur Kowalczyk, ARTUR.DEV. Projektuję i buduję strony dla firm usługowych w WordPressie i Next.js, od projektu w Figmie po wdrożenie.",
};

const experience = [
  { role: "Freelancer, strony WordPress i Next.js", period: "Od 2022" },
  { role: "Projektant UX/UI dla agencji", period: "Współpraca" },
  { role: "Strony Next.js", period: "2024" },
];

const approach = [
  {
    title: "Projekt UX/UI",
    description:
      "Zaczynam od analizy potrzeb, projektuję intuicyjne interfejsy w Figmie i dbam o estetykę oraz spójność marki. Tworzę UX, który wspiera użytkowników i cele biznesowe.",
  },
  {
    title: "Kod od zera",
    description:
      "Buduję indywidualne motywy WordPress oraz strony w Next.js, bez gotowych szablonów. Piszę czysty, zoptymalizowany kod, który jest szybki i łatwy w rozbudowie.",
  },
  {
    title: "Wdrożenie i opieka",
    description:
      "Po publikacji zapewniam wsparcie techniczne, aktualizacje i pomoc w rozwoju strony. Dbam o stabilność, bezpieczeństwo i możliwość dalszych zmian.",
  },
];

export default function AboutPage() {
  return (
    <>
      <main className="about-page" id="top">
        <section aria-labelledby="about-title" className="about-intro">
          <h1 id="about-title">
            <span>Cześć, jestem Artur Kowalczyk. Projektuję i buduję strony</span>
            <span>internetowe w WordPressie i Next.js. Od projektu</span>
            <span>
              w Figmie po gotowy kod, <mark>bez szablonów.</mark>
            </span>
          </h1>
        </section>

        <section aria-labelledby="about-process-title" className="about-process">
          <aside aria-label="Informacje o usługach" className="about-details">
            <div className="about-details__group">
              <h2>Technologie:</h2>
              <ul>
                <li>WordPress</li>
                <li>ACF Pro</li>
                <li>Next.js</li>
                <li>SCSS</li>
                <li>JavaScript</li>
                <li>Figma</li>
              </ul>
            </div>
            <div className="about-details__group">
              <h2>Usługi:</h2>
              <ul>
                <li>Projekt UX/UI</li>
                <li>Strony WordPress</li>
                <li>Strony Next.js</li>
                <li>Optymalizacja</li>
              </ul>
            </div>
            <div className="about-details__group">
              <h2>Języki:</h2>
              <ul>
                <li>Polski — ojczysty</li>
                <li>Angielski — komunikatywny</li>
              </ul>
            </div>
          </aside>

          <article className="about-story">
            <h2 id="about-process-title">
              Od projektu do wdrożenia:
              <br />
              cały proces w jednych rękach.
            </h2>
            <div className="about-story__copy">
              <p>
                Od kilku lat projektuję i buduję strony internetowe dla małych i średnich firm,
                startupów oraz marek osobistych. Łączę UX/UI design z programowaniem, dzięki czemu
                powstają strony, które nie tylko dobrze wyglądają, ale realnie wspierają cele
                biznesowe.
              </p>
              <p>
                Projektuję w Figmie, tworzę indywidualne motywy WordPress od zera lub nowoczesne
                strony w Next.js. Dbam o estetykę, użyteczność, szybkość działania i łatwość edycji
                treści po stronie klienta.
              </p>
              <p>
                Współpracuję zarówno bezpośrednio z klientami, jak i z agencjami interaktywnymi. W
                zależności od projektu pełnię rolę projektanta, programisty front-endu lub realizuję
                cały proces — od analizy i projektu, po wdrożenie i dalsze wsparcie.
              </p>
              <p>
                Lubię projekty, które mają realny wpływ na rozwój biznesu. Cenię dobrą komunikację,
                jasne zasady i długofalową współpracę.
              </p>
            </div>
            <Image
              alt="Biurko projektanta z laptopem, kodem, notatnikiem i rośliną"
              className="about-story__image"
              height={197}
              src="/about/workspace.png"
              width={585}
              sizes="(max-width: 768px) 100vw, 62vw"
            />
          </article>
        </section>

        <section aria-labelledby="about-experience-title" className="about-table-section about-table-section--experience">
          <h2 className="about-section-label" id="about-experience-title">
            Doświadczenie:
          </h2>
          <div className="about-experience">
            {experience.map(({ role, period }) => (
              <div className="about-experience__row" key={role}>
                <h3>{role}</h3>
                <span>{period}</span>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="about-approach-title" className="about-table-section about-table-section--approach">
          <h2 className="about-section-label" id="about-approach-title">
            Podejście:
          </h2>
          <div className="about-approach">
            {approach.map(({ title, description }) => (
              <article className="about-approach__row" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

      </main>

      <SiteFooter />
    </>
  );
}