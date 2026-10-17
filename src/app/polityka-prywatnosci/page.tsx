import type { Metadata } from "next";
import SiteFooter from "../site-footer";

export const metadata: Metadata = {
  title: "Polityka prywatności — ARTUR.DEV",
  description: "Informacje o przetwarzaniu danych osobowych w serwisie ARTUR.DEV.",
};

const sections = [
  { id: "administrator", label: "Administrator danych" },
  { id: "dane", label: "Jakie dane przetwarzamy" },
  { id: "cele", label: "Cele i podstawy przetwarzania" },
  { id: "odbiorcy", label: "Odbiorcy danych" },
  { id: "cookies", label: "Pliki cookies" },
  { id: "przechowywanie", label: "Okres przechowywania" },
  { id: "prawa", label: "Twoje prawa" },
  { id: "zmiany", label: "Zmiany w polityce" },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <main className="policy-page" id="top">
        <header className="policy-page__intro">
          <p className="policy-page__eyebrow">Informacje prawne / 01</p>
          <h1>Polityka prywatności</h1>
          <p className="policy-page__updated">Ostatnia aktualizacja: [data aktualizacji]</p>
        </header>

        <aside aria-label="Informacja o wersji dokumentu" className="policy-page__notice">
          <strong>Wersja robocza</strong>
          <p>
            To przykładowa treść do uzupełnienia. Przed publikacją wpisz dane administratora,
            sprawdź faktycznie używane narzędzia i okresy przechowywania oraz usuń zapisy,
            które nie dotyczą tej strony.
          </p>
        </aside>

        <div className="policy-page__layout">
          <nav aria-label="Spis treści" className="policy-page__contents">
            <span>W tym dokumencie</span>
            {sections.map(({ id, label }) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
          </nav>

          <article className="policy-page__body">
            <section aria-labelledby="policy-administrator" id="administrator">
              <h2 id="policy-administrator">1. Administrator danych</h2>
              <p>
                Administratorem danych osobowych jest [imię i nazwisko lub pełna nazwa firmy],
                z siedzibą pod adresem [adres]. W sprawach dotyczących danych możesz napisać na
                adres <a href="mailto:grafika.artkow@gmail.com">grafika.artkow@gmail.com</a>.
              </p>
            </section>

            <section aria-labelledby="policy-data" id="dane">
              <h2 id="policy-data">2. Jakie dane przetwarzamy</h2>
              <p>
                Zakres danych zależy od tego, jak się kontaktujesz. Może obejmować imię i nazwisko,
                adres e-mail, numer telefonu oraz informacje podane w treści wiadomości lub
                formularza. Serwer może również zapisywać dane techniczne niezbędne do obsługi
                i zabezpieczenia strony, takie jak adres IP, data żądania i informacje o
                przeglądarce.
              </p>
            </section>

            <section aria-labelledby="policy-purposes" id="cele">
              <h2 id="policy-purposes">3. Cele i podstawy przetwarzania</h2>
              <p>Dane mogą być przetwarzane w następujących celach:</p>
              <ul>
                <li>
                  udzielenia odpowiedzi na wiadomość i prowadzenia korespondencji przed zawarciem
                  umowy;
                </li>
                <li>przygotowania oferty lub realizacji umowy, jeśli dojdzie do współpracy;</li>
                <li>
                  ustalenia, dochodzenia lub obrony roszczeń oraz zapewnienia bezpieczeństwa
                  serwisu;
                </li>
                <li>
                  prowadzenia statystyk odwiedzin, wyłącznie jeśli takie narzędzia są używane
                  i istnieje odpowiednia podstawa prawna.
                </li>
              </ul>
              <p>
                W zależności od celu podstawą może być podjęcie działań przed zawarciem umowy,
                wykonanie umowy, obowiązek prawny, prawnie uzasadniony interes administratora
                lub zgoda.
              </p>
            </section>

            <section aria-labelledby="policy-recipients" id="odbiorcy">
              <h2 id="policy-recipients">4. Odbiorcy danych</h2>
              <p>
                Dane mogą być powierzane dostawcom usług wspierających działanie strony, na
                przykład hostingu, poczty elektronicznej, obsługi formularza lub narzędzi
                analitycznych, jeśli są wykorzystywane. Każdorazowo zakres przekazywanych danych
                powinien być ograniczony do niezbędnego minimum.
              </p>
            </section>

            <section aria-labelledby="policy-cookies" id="cookies">
              <h2 id="policy-cookies">5. Pliki cookies</h2>
              <p>
                Strona może korzystać z plików cookies lub podobnych technologii niezbędnych do
                jej prawidłowego działania. Jeśli zostaną wdrożone dodatkowe cookies, na przykład
                analityczne lub marketingowe, należy opisać ich dostawców, cele, czas działania
                oraz sposób uzyskiwania zgody.
              </p>
              <p>
                Ustawieniami cookies możesz zarządzać w swojej przeglądarce. Ograniczenie
                niektórych plików może wpłynąć na działanie wybranych funkcji serwisu.
              </p>
            </section>

            <section aria-labelledby="policy-retention" id="przechowywanie">
              <h2 id="policy-retention">6. Okres przechowywania</h2>
              <p>
                Dane przechowujemy przez okres potrzebny do obsługi sprawy, której dotyczą, a
                następnie przez czas wymagany przepisami lub potrzebny do przedawnienia roszczeń.
                Konkretne okresy należy dopasować do rodzaju danych i faktycznych procesów.
              </p>
            </section>

            <section aria-labelledby="policy-rights" id="prawa">
              <h2 id="policy-rights">7. Twoje prawa</h2>
              <p>
                W granicach przewidzianych prawem możesz żądać dostępu do swoich danych, ich
                sprostowania, usunięcia lub ograniczenia przetwarzania, a także wnieść sprzeciw
                albo żądać przeniesienia danych. Jeśli przetwarzanie odbywa się na podstawie
                zgody, możesz ją wycofać w dowolnym momencie.
              </p>
              <p>
                Masz również prawo złożyć skargę do Prezesa Urzędu Ochrony Danych Osobowych.
                W sprawie realizacji praw skontaktuj się pod adresem
                <a href="mailto:grafika.artkow@gmail.com"> grafika.artkow@gmail.com</a>.
              </p>
            </section>

            <section aria-labelledby="policy-changes" id="zmiany">
              <h2 id="policy-changes">8. Zmiany w polityce</h2>
              <p>
                Treść dokumentu może być aktualizowana, gdy zmienią się funkcje strony lub zasady
                przetwarzania danych. Aktualna wersja będzie publikowana na tej stronie wraz
                z datą ostatniej aktualizacji.
              </p>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}