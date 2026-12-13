import type { Metadata } from "next";
import localFont from "next/font/local";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const editorial = localFont({
  src: [
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
  ], variable: "--font-editorial", display: "swap",
});
const body = localFont({ src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2", variable: "--font-body-loaded", display: "swap", weight: "100 1000" });

export const metadata: Metadata = {
  title: { default: "ATELIER NOIR — Spaces That Tell Stories", template: "%s — ATELIER NOIR" },
  description: "An independent luxury architecture and interior design studio creating thoughtful residences, destinations and spaces for gathering.",
  openGraph: { type: "website", siteName: "ATELIER NOIR", title: "ATELIER NOIR — Spaces That Tell Stories", description: "An independent architecture and interior design studio creating meaningful places." },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${editorial.variable} ${body.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
