import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import CookieConsent from "./cookie-consent";
import SiteNavigation from "./site-navigation";
import SiteMotion from "./site-motion";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ARTUR.DEV — Portfolio",
  description: "Portfolio Artura. Projekty, doświadczenie i kontakt.",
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
        <CookieConsent />
      </body>
    </html>
  );
}
