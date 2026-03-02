"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { DuerpDocument, QuestionnaireData } from "@/types/duerp";
import { generateDuerp, getComplianceScore } from "@/lib/duerp-generator";
import { generateDuerpHtml } from "@/lib/duerp-export";

export default function ResultatPage() {
  const router = useRouter();
  const [doc, setDoc] = useState<DuerpDocument | null>(null);
  const [htmlContent, setHtmlContent] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const raw = sessionStorage.getItem("duerp_data");
    if (!raw) {
      router.push("/generer");
      return;
    }
    try {
      const data: QuestionnaireData = JSON.parse(raw);
      const generated = generateDuerp(data);
      const html = generateDuerpHtml(generated);
      setDoc(generated);
      setHtmlContent(html);
    } catch {
      router.push("/generer");
    } finally {
      setLoading(false);
    }
  }, [router]);

  const handleDownload = useCallback(() => {
    if (!htmlContent || !doc) return;
    const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `DUERP-${doc.company.nom.replace(/\s+/g, "-")}-${new Date().getFullYear()}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }, [htmlContent, doc]);

  const handlePrint = useCallback(() => {
    if (!htmlContent) return;
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(htmlContent);
      win.document.close();
      setTimeout(() => win.print(), 500);
    }
  }, [htmlContent]);

  const handleDownloadJson = useCallback(() => {
    if (!doc) return;
    const blob = new Blob([JSON.stringify(doc, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `DUERP-${doc.company.nom.replace(/\s+/g, "-")}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [doc]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-spin">⚙️</div>
          <h2 className="text-xl font-semibold text-gray-700">Génération de votre DUERP...</h2>
          <p className="text-gray-400 mt-2">Analyse des risques de votre secteur d&apos;activité</p>
        </div>
      </div>
    );
  }

  if (!doc) return null;

  const { score, details } = getComplianceScore(doc);
  const totalRisques = doc.unites_travail.reduce((s, u) => s + u.risques.length, 0);
  const risquesCritiques = doc.unites_travail
    .flatMap((u) => u.risques)
    .filter((r) => r.niveau === "critique" || r.niveau === "eleve").length;

  const scoreColor =
    score >= 90 ? "text-green-600" : score >= 70 ? "text-yellow-600" : "text-red-600";
  const scoreBg =
    score >= 90 ? "bg-green-50 border-green-200" : score >= 70 ? "bg-yellow-50 border-yellow-200" : "bg-red-50 border-red-200";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-blue-900 font-bold">
            <span>📋</span> DocUnique
          </Link>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownloadJson}
              className="text-sm text-gray-500 hover:text-gray-700 px-3 py-2 border border-gray-200 rounded-lg"
            >
              💾 JSON
            </button>
            <button
              onClick={handlePrint}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700"
            >
              🖨️ Imprimer / PDF
            </button>
            <button
              onClick={handleDownload}
              className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700"
            >
              ⬇️ Télécharger HTML
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* SUCCESS BANNER */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-8 text-center">
          <div className="text-4xl mb-2">🎉</div>
          <h1 className="text-2xl font-bold text-green-800 mb-2">Votre DUERP est prêt !</h1>
          <p className="text-green-600">
            Votre document est conforme aux exigences de l&apos;article R4121-1 du Code du Travail.
            Imprimez-le, faites-le signer et conservez-le dans votre entreprise.
          </p>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <div className={`rounded-xl border p-5 text-center ${scoreBg}`}>
            <div className={`text-4xl font-bold ${scoreColor}`}>{score}%</div>
            <div className="text-sm text-gray-600 mt-1 font-medium">Conformité</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
            <div className="text-4xl font-bold text-blue-700">{doc.unites_travail.length}</div>
            <div className="text-sm text-gray-500 mt-1">Unités de travail</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
            <div className="text-4xl font-bold text-gray-700">{totalRisques}</div>
            <div className="text-sm text-gray-500 mt-1">Risques identifiés</div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-5 text-center">
            <div className="text-4xl font-bold text-orange-600">{risquesCritiques}</div>
            <div className="text-sm text-gray-500 mt-1">Risques élevés</div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          {/* Détails conformité */}
          <div className="lg:col-span-1 bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="font-bold text-gray-900 mb-4">✅ Éléments couverts</h2>
            <div className="space-y-2">
              {details.map(({ label, ok }) => (
                <div key={label} className="flex items-center gap-2 text-sm">
                  <span className={ok ? "text-green-500" : "text-red-400"}>{ok ? "✓" : "✗"}</span>
                  <span className={ok ? "text-gray-700" : "text-gray-400"}>{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Plan d'action prioritaire */}
          <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-5">
            <h2 className="font-bold text-gray-900 mb-4">🎯 Plan d&apos;action — Top priorités</h2>
            <div className="space-y-3">
              {doc.plan_action_global.slice(0, 6).map((action, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                  <span
                    className={`text-xs px-2 py-1 rounded font-bold text-white flex-shrink-0 ${
                      action.priorite === "urgente"
                        ? "bg-red-500"
                        : action.priorite === "importante"
                        ? "bg-orange-500"
                        : "bg-gray-400"
                    }`}
                  >
                    {action.priorite === "urgente" ? "🚨 URGENT" : action.priorite === "importante" ? "⚠️ IMPORTANT" : "📌 NORMAL"}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium text-gray-800">{action.action}</div>
                    <div className="text-xs text-gray-400 mt-0.5">
                      {action.responsable} — Échéance : {action.echeance}
                    </div>
                  </div>
                </div>
              ))}
              {doc.plan_action_global.length > 6 && (
                <p className="text-xs text-gray-400 text-center pt-2">
                  + {doc.plan_action_global.length - 6} autres actions dans le document complet
                </p>
              )}
            </div>
          </div>
        </div>

        {/* RISQUES PAR UNITÉ */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
          <h2 className="font-bold text-gray-900 mb-5">📊 Risques par unité de travail</h2>
          {doc.unites_travail.map((unite, i) => (
            <div key={i} className="mb-6 last:mb-0">
              <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
                <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
                  {i + 1}
                </span>
                {unite.nom}
                <span className="text-xs text-gray-400 font-normal">
                  — {unite.risques.length} risques
                </span>
              </h3>
              <div className="grid sm:grid-cols-2 gap-2">
                {unite.risques.map((risk) => (
                  <div key={risk.id} className="flex items-center gap-2 p-2 rounded-lg border border-gray-100 text-sm">
                    <span
                      className={`w-2 h-2 rounded-full flex-shrink-0 ${
                        risk.niveau === "critique"
                          ? "bg-red-500"
                          : risk.niveau === "eleve"
                          ? "bg-orange-500"
                          : risk.niveau === "modere"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                      }`}
                    />
                    <span className="text-gray-700">{risk.description}</span>
                    <span className="ml-auto text-xs text-gray-400 flex-shrink-0">
                      {risk.probabilite}×{risk.gravite}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* TÉLÉCHARGEMENT */}
        <div className="bg-blue-900 text-white rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-3">Votre DUERP est prêt à imprimer</h2>
          <p className="text-blue-200 mb-6">
            Document complet avec toutes les unités de travail, risques, mesures et plan d&apos;action.
            À imprimer, signer et conserver dans votre entreprise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handlePrint}
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors"
            >
              🖨️ Imprimer / Sauvegarder PDF
            </button>
            <button
              onClick={handleDownload}
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-800 transition-colors"
            >
              ⬇️ Télécharger (.html)
            </button>
          </div>
          <p className="text-blue-300 text-sm mt-4">
            💡 Dans la boîte d&apos;impression, choisissez &quot;Enregistrer en PDF&quot; pour avoir un PDF signable.
          </p>
        </div>

        {/* PROCHAINES ÉTAPES */}
        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {[
            {
              icon: "📝",
              title: "Signez le document",
              desc: "Faites signer par le dirigeant et le représentant du personnel (si applicable).",
            },
            {
              icon: "👁️",
              title: "Rendez-le accessible",
              desc: "Affichez l'emplacement du DUERP en entreprise. Il doit être consultable par tous les salariés.",
            },
            {
              icon: "🔄",
              title: "Mettez-le à jour",
              desc: "Revenez sur DocUnique chaque année ou lors d'un changement important.",
            },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="bg-white border border-gray-200 rounded-xl p-5">
              <div className="text-3xl mb-3">{icon}</div>
              <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
              <p className="text-sm text-gray-500">{desc}</p>
            </div>
          ))}
        </div>

        {/* NOUVELLE GÉNÉRATION */}
        <div className="mt-6 text-center">
          <Link
            href="/generer"
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            ← Créer un nouveau DUERP
          </Link>
        </div>
      </div>
    </div>
  );
}
