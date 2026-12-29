import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { BUSINESS, FEATURED_TESTIMONIAL } from "@/data/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://je-solucoes-eletricas.vercel.app"),
  title:
    "JE Soluções Elétricas | Eletricista em São José e Grande Florianópolis - SC",
  description:
    "Infraestrutura, manutenção e segurança elétrica residencial e comercial em São José e Grande Florianópolis. Quadros de energia, padrão de entrada, SPDA, laudos técnicos e carregadores para veículos elétricos. Nota 5,0 no Google (79 avaliações).",
  keywords: [
    "eletricista em São José SC",
    "eletricista Grande Florianópolis",
    "instalação carregador carro elétrico Florianópolis",
    "manutenção elétrica residencial e comercial",
    "SPDA para-raios Grande Florianópolis",
    "quadro de energia São José SC",
    "laudo técnico elétrico Florianópolis",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: BUSINESS.name,
    title:
      "JE Soluções Elétricas | Infraestrutura, Manutenção e Segurança Elétrica",
    description:
      "Atendimento técnico direto no seu endereço em São José e toda a Grande Florianópolis. Nota 5,0 no Google (79 avaliações).",
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1200,
        height: 630,
        alt: "JE Soluções Elétricas — Infraestrutura e manutenção elétrica em São José e Grande Florianópolis",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JE Soluções Elétricas | Eletricista na Grande Florianópolis - SC",
    description:
      "Infraestrutura, manutenção e segurança elétrica dentro das normas. Atendimento direto no local em São José e Grande Florianópolis.",
    images: ["/images/hero-desktop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Electrician",
  name: BUSINESS.name,
  description:
    "Soluções completas em infraestrutura, manutenção e segurança elétrica residencial e comercial em toda a Grande Florianópolis, com atendimento direto no endereço do cliente.",
  telephone: "+55-48-99938-5786",
  image: "https://je-solucoes-eletricas.vercel.app/images/hero-desktop.jpg",
  url: "https://je-solucoes-eletricas.vercel.app",
  areaServed: [
    {
      "@type": "City",
      name: "São José",
      addressRegion: "SC",
      addressCountry: "BR",
    },
    {
      "@type": "City",
      name: "Florianópolis",
      addressRegion: "SC",
      addressCountry: "BR",
    },
    {
      "@type": "AdministrativeArea",
      name: "Grande Florianópolis",
      addressRegion: "SC",
      addressCountry: "BR",
    },
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    bestRating: "5",
    worstRating: "1",
    ratingCount: "79",
  },
  review: {
    "@type": "Review",
    reviewRating: {
      "@type": "Rating",
      ratingValue: "5",
      bestRating: "5",
    },
    author: {
      "@type": "Organization",
      name: "Avaliação verificada no Google",
    },
    reviewBody: FEATURED_TESTIMONIAL.quote,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="bg-[#0B1017] text-white antialiased selection:bg-[#F5A623] selection:text-[#0B1017]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
