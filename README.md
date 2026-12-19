# ARTUR.DEV, portfolio

Portfolio Artura Kowalczyka: strony dla firm usługowych w WordPressie i Next.js.
Strona produkcyjna: https://artur-k-portfolio.vercel.app

## Stack

Next.js, React, TypeScript, Tailwind CSS. Hosting: Vercel. Formularz kontaktowy: Resend.

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

## Formularz kontaktowy

Skopiuj `.env.example` do `.env.local` i wpisz własny klucz Resend w `RESEND_API_KEY`.
Nie commituj `.env.local` ani prawdziwych kluczy. Na produkcji zmienne ustaw w Vercel
Environment Variables.

## Budowanie

```bash
npm run build
```
