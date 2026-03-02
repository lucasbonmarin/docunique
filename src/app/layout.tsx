import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DocUnique — DUERP conforme en 5 minutes pour TPE et artisans",
    template: "%s | DocUnique",
  },
  description:
    "Générez votre Document Unique d'Évaluation des Risques Professionnels (DUERP) conforme en 5 minutes. Gratuit, simple, adapté à votre secteur d'activité.",
  keywords: [
    "DUERP",
    "document unique",
    "évaluation risques professionnels",
    "TPE",
    "artisan",
    "PME",
    "sécurité travail",
    "Code du Travail",
    "prévention risques",
  ],
  authors: [{ name: "DocUnique" }],
  openGraph: {
    title: "DocUnique — Votre DUERP en 5 minutes",
    description:
      "L'outil le plus simple pour générer votre Document Unique obligatoire. Gratuit pour les TPE et artisans.",
    type: "website",
    locale: "fr_FR",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-gray-50">{children}</body>
    </html>
  );
}
