import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import SiteNavigation from "./site-navigation";
import SiteMotion from "./site-motion";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://artur-k-portfolio.vercel.app"),
  title: "Artur Kowalczyk, ARTUR.DEV. Strony dla firm usługowych",
  description:
    "Artur Kowalczyk projektuje i buduje strony dla firm usługowych w WordPressie i Next.js. Strona, na której klient z polecenia znajdzie ofertę, cennik i kontakt.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Artur Kowalczyk, ARTUR.DEV",
    description:
      "Strony dla firm usługowych: czytelna oferta, cennik i prosty kontakt dla klienta, który już trafił do firmy.",
    url: "/",
    siteName: "ARTUR.DEV",
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Artur Kowalczyk, ARTUR.DEV",
    description: "Strony dla firm usługowych w WordPressie i Next.js.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="pl"
      className={`${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteNavigation />
        <SiteMotion />
        {children}
      </body>
    </html>
  );
}
