import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "../contact-form";
import SiteFooter from "../site-footer";

export const metadata: Metadata = {
  title: "Kontakt — ARTUR.DEV",
  description:
    "Porozmawiajmy o Twoim projekcie. Napisz do mnie, aby omówić nową stronę, audyt lub rozwój istniejącej witryny.",
};

const cooperationAreas = [
  "Nowe projekty",
  "Audyt istniejących stron",
  "Rozwój i optymalizacja",
  "Stała opieka techniczna",
];

export default function ContactPage() {
  return (
    <>
      <main className="contact-page" id="top">
        <section aria-labelledby="contact-title" className="contact-intro">
          <h1 id="contact-title">
            Porozmawiajmy
            <br />o Twoim projekcie.
          </h1>
          <p>
            Masz pytania, chcesz wycenę lub po prostu porozmawiać o pomyśle? Napisz do mnie.
            Odpowiadam zazwyczaj w ciągu 24 godzin.
          </p>
        </section>

        <section aria-label="Dane kontaktowe i formularz" className="contact-content">
          <aside aria-label="Informacje kontaktowe" className="contact-details">
            <div className="contact-details__group">
              <h2>E-mail:</h2>
              <a href="mailto:grafika.artkow@gmail.com">grafika.artkow@gmail.com</a>
            </div>
            <div className="contact-details__group">
              <h2>Lokalizacja:</h2>
              <p>Zabrze, Polska</p>
              <span>50.3° N 18.8° E</span>
            </div>
            <div className="contact-details__group">
              <h2>Dostępność:</h2>
              <p>Poniedziałek – Piątek</p>
              <p>9:00 – 18:00</p>
            </div>
            <div className="contact-details__group">
              <h2>Współpraca:</h2>
              <ul>
                {cooperationAreas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="contact-main">
            <ContactForm />

            <section aria-labelledby="contact-location-title" className="contact-location">
              <Image
                alt="Jasne domowe biurko z laptopem, rośliną i notatnikiem"
                className="contact-location__image"
                height={370}
                src="/contact/workspace.png"
                width={322}
                sizes="(max-width: 768px) 100vw, 30vw"
              />
              <div className="contact-location__copy">
                <h2 id="contact-location-title">Gdzie działam</h2>
                <p>
                  Na co dzień pracuję zdalnie z Zabrza, ale realizuję projekty dla klientów z całej
                  Polski i zagranicy. Spotkania online pozwalają nam sprawnie omówić każdy etap
                  współpracy.
                </p>
                <div
                  aria-label="Mapa lokalizacji: Zabrze, Polska"
                  className="contact-map"
                  role="img"
                >
                  <span aria-hidden="true" className="contact-map__marker" />
                  <span className="contact-map__city">Zabrze</span>
                </div>
              </div>
            </section>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}