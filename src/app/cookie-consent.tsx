"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";

type ConsentChoice = "accepted" | "rejected";
type ConsentState = ConsentChoice | null | "pending";

const consentCookie = "artur-cookie-consent";
const consentChangeEvent = "artur-cookie-consent-change";

function readConsent(): ConsentChoice | null {
  const value = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${consentCookie}=`))
    ?.split("=")[1];

  return value === "accepted" || value === "rejected" ? value : null;
}

function subscribeToConsent(onChange: () => void) {
  window.addEventListener(consentChangeEvent, onChange);
  return () => window.removeEventListener(consentChangeEvent, onChange);
}

function getServerConsent(): ConsentState {
  return "pending";
}

export default function CookieConsent() {
  const choice = useSyncExternalStore<ConsentState>(
    subscribeToConsent,
    readConsent,
    getServerConsent,
  );

  function saveChoice(nextChoice: ConsentChoice) {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${consentCookie}=${nextChoice}; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
    window.dispatchEvent(new Event(consentChangeEvent));
  }

  if (choice !== null) {
    return null;
  }

  return (
    <aside aria-label="Ustawienia plików cookie" className="cookie-consent">
      <p>
        Ta strona korzysta z plików cookie. Wybierz, czy akceptujesz ich użycie. {" "}
        <Link href="/polityka-prywatnosci">Polityka prywatności</Link>
      </p>
      <div className="cookie-consent__actions">
        <button onClick={() => saveChoice("accepted")} type="button">
          Akceptuję
        </button>
        <button onClick={() => saveChoice("rejected")} type="button">
          Odrzucam
        </button>
      </div>
    </aside>
  );
}