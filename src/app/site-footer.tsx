import Link from "next/link";
import ArrowIcon from "./arrow-icon";

const footerNavigation = [
  { href: "/projekty", label: "Projekty" },
  { href: "/o-mnie", label: "O mnie" },
  { href: "/kontakt", label: "Kontakt" },
  { href: "/polityka-prywatnosci", label: "Polityka prywatności" },
];

export default function SiteFooter() {
  return (
    <footer className="home-footer" id="contact">
      <div className="home-footer__topline">
        <p className="home-footer__prompt">
          <span aria-hidden="true" className="home-footer__dot" />
          Masz projekt?
        </p>
        <p className="home-footer__response">Odpowiadam zazwyczaj w ciągu 24 godzin</p>
      </div>

      <h2 className="home-footer__headline">
        <span>Porozmawiajmy</span>
        <br />o Twojej stronie.
      </h2>

      <div className="home-footer__contact">
        <Link className="home-footer__cta" href="mailto:grafika.artkow@gmail.com">
          Napisz do mnie <ArrowIcon />
        </Link>
        <a className="home-footer__email" href="mailto:grafika.artkow@gmail.com">
          grafika.artkow@gmail.com
        </a>
      </div>

      <div className="home-footer__columns">
        <div className="home-footer__column">
          <h3>Nawigacja</h3>
          {footerNavigation.map(({ href, label }) => (
            <Link href={href} key={href}>
              {label}
            </Link>
          ))}
        </div>
        <div className="home-footer__column">
          <h3>Technologie</h3>
          <span>WordPress</span>
          <span>Next.js</span>
          <span>Figma</span>
        </div>
        <div className="home-footer__column">
          <h3>Profil</h3>
          <a href="https://www.linkedin.com/in/artur-kowalczyk-998b33345/" rel="noopener noreferrer" target="_blank">
            LinkedIn
          </a>
          <span>Artur Kowalczyk</span>
        </div>
        <div className="home-footer__column">
          <h3>Lokalizacja</h3>
          <span>Polska</span>
          <span>pracuję zdalnie</span>
        </div>
      </div>

      <div className="home-footer__bottom">
        <span>© 2026 Artur Kowalczyk, ARTUR.DEV</span>
        <Link aria-label="ARTUR.DEV, strona główna" href="/">
          ARTUR.DEV
        </Link>
        <Link href="#top">
          Wróć na górę <ArrowIcon />
        </Link>
      </div>
    </footer>
  );
}