import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/lib/content";

const montserrat = localFont({
  variable: "--font-montserrat",
  src: [
    { path: "./fonts/montserrat-500.woff", weight: "500", style: "normal" },
    { path: "./fonts/montserrat-700.woff", weight: "700", style: "normal" },
  ],
});

const playfair = localFont({
  variable: "--font-playfair",
  src: [
    {
      path: "./fonts/playfair-display-italic.woff",
      weight: "400",
      style: "italic",
    },
  ],
});

const inter = localFont({
  variable: "--font-inter",
  src: [
    { path: "./fonts/inter-variable.woff2", weight: "300 600", style: "normal" },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.clinicapatriciavieira.com.br"),
  title: {
    default: `${site.name} | Odontologia Estética em Atibaia`,
    template: `%s | ${site.name}`,
  },
  description:
    "Clínica odontológica em Atibaia/SP especializada em Lentes de Contato Dental, Implantes, Ortodontia, Clínica Geral e Próteses. Realçando sorrisos com naturalidade e delicadeza.",
  openGraph: {
    title: `${site.name} | Odontologia Estética em Atibaia`,
    description: site.tagline,
    locale: "pt_BR",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: site.name,
  description:
    "Clínica odontológica especializada em Lentes de Contato Dental, Implantes, Ortodontia, Clínica Geral e Próteses.",
  areaServed: "Atibaia, SP",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Atibaia",
    addressRegion: "SP",
    addressCountry: "BR",
  },
  sameAs: [
    `https://instagram.com/${site.instagramClinic}`,
    `https://instagram.com/${site.instagramPatricia}`,
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${playfair.variable} ${inter.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1 pt-20">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
