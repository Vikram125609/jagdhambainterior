import type { Metadata, Viewport } from "next";
import "@fontsource-variable/montserrat/wght.css";
import "@fontsource/marcellus/latin-400.css";
import "./globals.css";
import Header from "@/components/Header";
import Wordmark from "@/components/Wordmark";
import site from "@/content/site.json";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const whatsapp = `https://wa.me/${site.whatsapp}`;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: `${site.name} | Portfolio`, template: `%s | ${site.name}` },
  description: site.intro,
};

export const viewport: Viewport = { themeColor: "#3a2a20" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <footer id="contact">
          <div className="ask">
            <h2>Have a space to finish?</h2>
            <p>Send a photo or a floor plan. We will call you back to fix a site visit.</p>
            <a className="pill dark" href={whatsapp}>Message on WhatsApp</a>
          </div>
          <div className="foot">
            <Wordmark />
            <address>
              <span>{site.address}</span>
              <span>{site.hours}</span>
            </address>
            <address>
              <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </address>
          </div>
        </footer>
        <a className="chat" href={whatsapp} aria-label="Message us on WhatsApp">
          <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
            <path d="M3.5 20.5l1.3-4.4a8.6 8.6 0 1 1 3.3 3.2z" />
            <path fill="currentColor" stroke="none" d="M9.2 7.4c.5-.3.9-.1 1.1.4l.6 1.4c.2.6-.7 1.2-.6 1.6.5 1.2 1.5 2.1 2.7 2.7.5.2 1-.9 1.6-.7l1.4.7c.5.2.6.6.4 1.1-.5 1.3-1.9 1.7-3.2 1.3-2.600-.8-4.600-2.700-5.300-5.200-.3-1.300.1-2.700 1.300-3.300z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
