import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  title: { default: "Vestiti — il tuo armadio, capo per capo", template: "%s · Vestiti" },
  description: "Catalogo di capi uomo e unisex con prodotti veri, e il tuo armadio con wishlist e consigli.",
};

export const viewport: Viewport = { themeColor: "#e9ecf1", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${geist.variable} ${geistMono.variable} ${space.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <Nav />
        <main className="page pb-28 pt-8 md:pb-20 md:pt-12">{children}</main>
        <footer className="page pb-28 text-sm text-muted md:pb-16">
          <p>
            <a href="/guida" className="hover:text-ink">
              Guida alla qualità
            </a>{" "}
            ·{" "}
            <a href="/dove-e-quando" className="hover:text-ink">
              Dove e quando
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
