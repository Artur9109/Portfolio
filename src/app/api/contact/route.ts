import { Resend } from "resend";

const defaultContactEmail = "grafika.artkow@gmail.com";
const defaultFromEmail = "ARTUR.DEV <onboarding@resend.dev>";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown;
};

function readString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    const body: unknown = await request.json();
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return Response.json({ message: "Nieprawidłowe dane formularza." }, { status: 400 });
    }
    payload = body as ContactPayload;
  } catch {
    return Response.json({ message: "Nieprawidłowe dane formularza." }, { status: 400 });
  }

  if (readString(payload.website)) {
    return Response.json({ message: "Wiadomość została wysłana." });
  }

  const name = readString(payload.name);
  const email = readString(payload.email);
  const subject = readString(payload.subject).replace(/[\r\n]+/g, " ");
  const message = readString(payload.message);

  if (
    !name || name.length > 120 ||
    !email || email.length > 254 || !emailPattern.test(email) ||
    !subject || subject.length > 150 ||
    !message || message.length > 1000
  ) {
    return Response.json({ message: "Sprawdź poprawność wszystkich pól formularza." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json(
      { message: "Formularz nie jest jeszcze skonfigurowany." },
      { status: 503 },
    );
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL || defaultFromEmail,
    to: process.env.CONTACT_EMAIL || defaultContactEmail,
    replyTo: email,
    subject: `[ARTUR.DEV] ${subject}`,
    text: [
      `Imię i nazwisko: ${name}`,
      `Adres e-mail: ${email}`,
      `Temat: ${subject}`,
      "",
      message,
    ].join("\n"),
  });

  if (error) {
    console.error("Resend contact email failed:", error);
    return Response.json(
      { message: "Nie udało się wysłać wiadomości." },
      { status: 502 },
    );
  }

  return Response.json({ message: "Wiadomość została wysłana. Dziękuję." });
}