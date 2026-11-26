import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import { perfil } from "@/data/perfil";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const serif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const sans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: "Eduardo Ciudad · Desenvolvedor Backend Java",
  description: "Desenvolvedor backend Java em São José do Rio Preto. APIs REST com Spring Boot e PostgreSQL. Projetos, artigos técnicos e certificações.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    title: "Eduardo Ciudad · Desenvolvedor Backend Java",
    description: "Desenvolvedor backend Java em São José do Rio Preto. APIs REST com Spring Boot e PostgreSQL. Projetos, artigos técnicos e certificações.",
    siteName: "Portfólio de Eduardo Ciudad",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: perfil.nome,
    jobTitle: perfil.cargo,
    address: {
      "@type": "PostalAddress",
      addressLocality: "São José do Rio Preto",
      addressRegion: "SP",
      addressCountry: "BR",
    },
    sameAs: [perfil.github, perfil.linkedin, perfil.ciudadlab],
  };

  return (
    <html lang="pt-BR" className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
