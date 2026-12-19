import Link from "next/link";
import SiteFooter from "./site-footer";

export default function NotFound() {
  return (
    <>
      <main className="policy-page" id="top">
        <header className="policy-page__intro">
          <p className="policy-page__eyebrow">Błąd 404</p>
          <h1>Nie ma takiej strony.</h1>
          <p className="policy-page__updated">
            Adres mógł się zmienić albo zawiera literówkę. Zobacz projekty
            albo napisz do mnie bezpośrednio.
          </p>
          <p>
            <Link href="/projekty">Zobacz projekty</Link>
            {" · "}
            <Link href="/kontakt">Kontakt</Link>
            {" · "}
            <Link href="/">Strona główna</Link>
          </p>
        </header>
      </main>
      <SiteFooter />
    </>
  );
}
