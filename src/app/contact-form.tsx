"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import ArrowIcon from "./arrow-icon";

const contactEmail = "grafika.artkow@gmail.com";

type SubmissionState = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [messageLength, setMessageLength] = useState(0);
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      subject: String(formData.get("subject") ?? ""),
      message: String(formData.get("message") ?? ""),
      website: String(formData.get("website") ?? ""),
    };

    setSubmissionState("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as {
        message?: string;
      } | null;

      if (!response.ok) {
        throw new Error(result?.message ?? "Nie udało się wysłać wiadomości.");
      }

      setSubmissionState("success");
      setStatusMessage(result?.message ?? "Wiadomość została wysłana.");
      form.reset();
      setMessageLength(0);
    } catch (error) {
      setSubmissionState("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Nie udało się wysłać wiadomości.",
      );
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <h2>Napisz do mnie</h2>
      <div aria-hidden="true" className="contact-visually-hidden">
        <label htmlFor="contact-website">Strona internetowa</label>
        <input
          autoComplete="off"
          id="contact-website"
          name="website"
          tabIndex={-1}
        />
      </div>
      <div className="contact-form__fields">
        <label className="contact-form__label" htmlFor="contact-name">
          Imię i nazwisko
        </label>
        <input
          autoComplete="name"
          id="contact-name"
          maxLength={120}
          name="name"
          placeholder="Imię i nazwisko"
          required
        />

        <label className="contact-form__label" htmlFor="contact-email">
          Adres e-mail
        </label>
        <input
          autoComplete="email"
          id="contact-email"
          maxLength={254}
          name="email"
          placeholder="Adres e-mail"
          required
          type="email"
        />

        <label className="contact-form__label" htmlFor="contact-subject">
          Temat
        </label>
        <input
          className="contact-form__wide"
          id="contact-subject"
          maxLength={150}
          name="subject"
          placeholder="Temat"
          required
        />

        <label className="contact-form__label" htmlFor="contact-message">
          Wiadomość
        </label>
        <div className="contact-form__message contact-form__wide">
          <textarea
            id="contact-message"
            maxLength={1000}
            name="message"
            onChange={(event) => setMessageLength(event.currentTarget.value.length)}
            placeholder="Wiadomość"
            required
            rows={5}
          />
          <span aria-live="polite" className="contact-form__counter">
            {messageLength}/1000
          </span>
        </div>
      </div>

      <div className="contact-form__actions">
        <button
          aria-busy={submissionState === "sending"}
          className="contact-form__submit"
          disabled={submissionState === "sending"}
          type="submit"
        >
          {submissionState === "sending" ? "Wysyłanie..." : "Wyślij wiadomość"}
          <ArrowIcon />
        </button>
        <p>
          Administratorem danych jest Artur Kowalczyk, ARTUR.DEV. Dane z
          formularza służą tylko do odpowiedzi na wiadomość. Szczegóły w{" "}
          <Link href="/polityka-prywatnosci">Polityce prywatności</Link>.
        </p>
      </div>

      {statusMessage && (
        <p
          aria-live="polite"
          className={`contact-form__status contact-form__status--${submissionState}`}
          role="status"
        >
          {statusMessage}
          {submissionState === "error" && (
            <>
              {" "}Napisz bezpośrednio: <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </>
          )}
        </p>
      )}
    </form>
  );
}