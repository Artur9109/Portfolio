"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ArrowIcon from "./arrow-icon";

const navigationLinks = [
  { href: "/projekty", label: "Projekty" },
  { href: "/o-mnie", label: "O mnie" },
  { href: "/kontakt", label: "Kontakt" },
];

function NavigationLinks({
  mobile = false,
  onNavigate,
  pathname,
}: {
  mobile?: boolean;
  onNavigate?: () => void;
  pathname: string;
}) {
  return (
    <>
      {navigationLinks.map(({ href, label }) => (
        <Link
          aria-current={pathname === href ? "page" : undefined}
          className={`${mobile ? "site-nav__mobile-link" : "site-nav__link"}${pathname === href ? " site-nav__link--active" : ""}`}
          href={href}
          key={href}
          onClick={onNavigate}
        >
          {label}
        </Link>
      ))}
      <Link
        className={mobile ? "site-nav__mobile-cta" : "site-nav__cta"}
        href="/kontakt"
        onClick={onNavigate}
      >
        Napisz do mnie <ArrowIcon />
      </Link>
    </>
  );
}

export default function SiteNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="site-nav">
      <div className="site-nav__bar">
        <Link aria-label="ARTUR.DEV, strona główna" className="site-nav__brand" href="/">
          ARTUR.DEV
        </Link>

        <nav aria-label="Nawigacja główna" className="site-nav__desktop">
          <NavigationLinks pathname={pathname} />
        </nav>

        <div
          className={`site-nav__mobile${isMobileMenuOpen ? " site-nav__mobile--open" : ""}`}
        >
          <button
            aria-controls="mobile-navigation"
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Zamknij menu" : "Otwórz menu"}
            className="site-nav__toggle"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            type="button"
          >
            <span aria-hidden="true" className="site-nav__toggle-icon">
              <span />
              <span />
              <span />
            </span>
          </button>
          <nav
            aria-label="Nawigacja mobilna"
            className="site-nav__panel"
            hidden={!isMobileMenuOpen}
            id="mobile-navigation"
          >
            <NavigationLinks
              mobile
              onNavigate={() => setIsMobileMenuOpen(false)}
              pathname={pathname}
            />
          </nav>
        </div>
      </div>
    </header>
  );
}