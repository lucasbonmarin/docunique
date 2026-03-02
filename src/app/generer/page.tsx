import { Suspense } from "react";
import type { Metadata } from "next";
import GenerateurClient from "./GenerateurClient";

export const metadata: Metadata = {
  title: "Générer mon DUERP — DocUnique",
  description: "Répondez à 4 étapes simples et générez votre Document Unique d'Évaluation des Risques Professionnels conforme en quelques minutes.",
};

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="text-4xl mb-4">📋</div>
        <p className="text-gray-500">Chargement du formulaire...</p>
      </div>
    </div>
  );
}

export default function GenerateurPage() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <GenerateurClient />
    </Suspense>
  );
}
