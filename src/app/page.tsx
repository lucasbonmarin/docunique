import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DocUnique — DUERP conforme en 5 minutes pour TPE et artisans",
};

const SECTORS = [
  { icon: "🏗️", label: "Bâtiment & BTP", type: "artisan_batiment" },
  { icon: "🍽️", label: "Restauration", type: "restauration" },
  { icon: "🛒", label: "Commerce", type: "commerce" },
  { icon: "💼", label: "Bureau & Services", type: "bureau" },
  { icon: "🚚", label: "Transport", type: "transport" },
  { icon: "🏥", label: "Santé", type: "sante" },
  { icon: "🌾", label: "Agriculture", type: "agriculture" },
  { icon: "⚙️", label: "Industrie", type: "industrie" },
  { icon: "🏠", label: "Services à la personne", type: "service_personne" },
];

const FAQ = [
  {
    q: "Qu'est-ce que le DUERP et pourquoi est-il obligatoire ?",
    a: "Le Document Unique d'Évaluation des Risques Professionnels est obligatoire pour toute entreprise dès l'embauche du premier salarié (Art. R4121-1 du Code du Travail). Il recense tous les risques professionnels et les mesures de prévention associées. L'absence de DUERP est sanctionnée d'une amende pouvant atteindre 3 750 €.",
  },
  {
    q: "À quelle fréquence dois-je mettre à jour mon DUERP ?",
    a: "La loi impose une mise à jour annuelle minimum. En pratique, il doit être revu lors de tout changement significatif : nouvel équipement, nouveau salarié, accident du travail, réorganisation des locaux ou des méthodes de travail.",
  },
  {
    q: "Mon DUERP généré est-il valable légalement ?",
    a: "DocUnique vous aide à créer un DUERP structuré et conforme aux exigences légales de forme. Le document généré couvre les éléments requis par le Code du Travail. Pour les entreprises de plus de 11 salariés ou les secteurs très réglementés (chimie, BTP), nous recommandons une validation par votre médecin du travail ou un préventeur.",
  },
  {
    q: "Puis-je modifier le DUERP généré ?",
    a: "Oui ! Vous recevez le document en HTML que vous pouvez ouvrir dans votre navigateur et imprimer en PDF. Vous pouvez également le sauvegarder en JSON pour le modifier et régénérer une version mise à jour l'année suivante.",
  },
  {
    q: "Combien de temps ça prend ?",
    a: "En moyenne 5 à 8 minutes pour remplir le questionnaire. La génération est instantanée. Un consultant prend généralement 2 à 4 heures et facture entre 500 € et 2 000 €.",
  },
  {
    q: "Est-ce vraiment gratuit ?",
    a: "La génération du DUERP de base est 100% gratuite. Nous travaillons sur des fonctionnalités premium (rappels automatiques de mise à jour, suivi des actions, multi-établissements) qui seront payantes.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* NAV */}
      <nav className="border-b bg-white sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">📋</span>
            <span className="text-lg font-bold text-blue-900">DocUnique</span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm text-gray-600">
            <a href="#comment" className="hover:text-blue-700">Comment ça marche</a>
            <a href="#secteurs" className="hover:text-blue-700">Secteurs</a>
            <a href="#faq" className="hover:text-blue-700">FAQ</a>
          </div>
          <Link
            href="/generer"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
          >
            Générer mon DUERP →
          </Link>
        </div>
      </nav>

      {/* HERO */}
      <section className="bg-gradient-to-b from-blue-950 to-blue-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-blue-800/60 rounded-full px-4 py-2 text-sm mb-8">
            <span className="text-yellow-400">⚠️</span>
            <span>Obligation légale dès le 1er salarié — Amende jusqu'à 3 750 €</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-6 text-balance leading-tight">
            Votre DUERP conforme{" "}
            <span className="text-blue-300">en 5 minutes</span>
          </h1>
          <p className="text-xl text-blue-200 mb-10 max-w-2xl mx-auto">
            Le Document Unique est obligatoire pour toutes les entreprises avec des salariés.
            DocUnique le génère automatiquement selon votre secteur. Gratuit, sans inscription.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/generer"
              className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg"
            >
              📋 Générer mon DUERP gratuitement
            </Link>
            <a
              href="#comment"
              className="border border-blue-400 text-blue-200 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-800/40 transition-colors"
            >
              Comment ça marche ?
            </a>
          </div>
          <p className="text-blue-300 text-sm mt-6">✓ Gratuit ✓ Sans inscription ✓ Téléchargement immédiat</p>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 border-b">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {[
            { n: "1,5M+", label: "TPE non conformes en France" },
            { n: "5 min", label: "Pour générer votre DUERP" },
            { n: "3 750 €", label: "Amende sans DUERP" },
            { n: "100%", label: "Gratuit pour les TPE" },
          ].map(({ n, label }) => (
            <div key={label} className="text-center">
              <div className="text-3xl font-bold text-blue-900">{n}</div>
              <div className="text-sm text-gray-500 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* COMMENT ÇA MARCHE */}
      <section id="comment" className="py-20 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-4">Comment ça marche</h2>
          <p className="text-gray-500 text-center mb-12">Trois étapes simples pour être en conformité</p>
          <div className="grid sm:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                icon: "✍️",
                title: "Répondez au questionnaire",
                desc: "Indiquez votre secteur d'activité, vos effectifs et les caractéristiques de votre travail. 10 questions simples.",
              },
              {
                step: "2",
                icon: "⚡",
                title: "Génération instantanée",
                desc: "DocUnique analyse vos réponses et génère un DUERP complet avec tous les risques de votre secteur et un plan d'action.",
              },
              {
                step: "3",
                icon: "📄",
                title: "Téléchargez et signez",
                desc: "Imprimez votre DUERP, faites-le signer par vos représentants du personnel, et conservez-le dans votre entreprise.",
              },
            ].map(({ step, icon, title, desc }) => (
              <div key={step} className="relative bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow">
                  {step}
                </div>
                <div className="text-4xl mb-4">{icon}</div>
                <h3 className="text-lg font-bold mb-2 text-gray-900">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/generer"
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-700 transition-colors"
            >
              Commencer maintenant →
            </Link>
          </div>
        </div>
      </section>

      {/* SECTEURS */}
      <section id="secteurs" className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-4">Adapté à votre secteur</h2>
          <p className="text-gray-500 text-center mb-12">
            DocUnique connaît les risques spécifiques à chaque métier. Chaque DUERP est personnalisé selon votre activité.
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4">
            {SECTORS.map(({ icon, label, type }) => (
              <Link
                key={type}
                href={`/generer?secteur=${type}`}
                className="group border border-gray-200 rounded-xl p-4 text-center hover:border-blue-300 hover:bg-blue-50 transition-all"
              >
                <div className="text-3xl mb-2">{icon}</div>
                <div className="text-xs font-medium text-gray-600 group-hover:text-blue-700 text-balance">
                  {label}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS / SOCIAL PROOF */}
      <section className="py-16 px-4 bg-blue-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-blue-900 mb-10">Ce que disent nos utilisateurs</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                text: "\"Mon expert-comptable m'avait dit que le DUERP coûtait 800€ à faire faire. J'ai généré le mien en 7 minutes avec DocUnique.\"",
                author: "Marc D.",
                role: "Plombier, 2 salariés",
              },
              {
                text: "\"Inspection du travail le mois prochain. J'avais oublié le DUERP. DocUnique m'a sauvé en moins de 10 minutes.\"",
                author: "Sophie R.",
                role: "Restauratrice, 5 salariés",
              },
              {
                text: "\"Enfin un outil simple ! Les risques sont bien adaptés à mon activité de transport. Je l'ai mis à jour en 5 minutes.\"",
                author: "Karim B.",
                role: "Transporteur VTC, 3 salariés",
              },
            ].map(({ text, author, role }) => (
              <div key={author} className="bg-white rounded-xl p-6 shadow-sm">
                <p className="text-gray-700 text-sm italic mb-4">{text}</p>
                <div>
                  <div className="font-semibold text-sm">{author}</div>
                  <div className="text-xs text-gray-400">{role}</div>
                </div>
                <div className="text-yellow-400 mt-2 text-sm">★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 text-center mb-12">Questions fréquentes</h2>
          <div className="space-y-4">
            {FAQ.map(({ q, a }) => (
              <details key={q} className="border border-gray-200 rounded-xl overflow-hidden group">
                <summary className="flex justify-between items-center p-6 cursor-pointer font-semibold text-gray-900 hover:bg-gray-50 list-none">
                  <span>{q}</span>
                  <span className="text-blue-500 ml-4 text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <div className="px-6 pb-6 text-gray-600 text-sm leading-relaxed border-t border-gray-100 pt-4">
                  {a}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-16 px-4 bg-blue-900 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-4">Êtes-vous en conformité ?</h2>
          <p className="text-blue-200 mb-8">
            1,5 million d'entreprises françaises n'ont pas de DUERP à jour. 
            Ne risquez pas une amende — générez le vôtre maintenant en 5 minutes.
          </p>
          <Link
            href="/generer"
            className="inline-flex items-center gap-2 bg-white text-blue-900 px-10 py-4 rounded-xl font-bold text-xl hover:bg-blue-50 transition-colors shadow-xl"
          >
            📋 Générer mon DUERP gratuitement
          </Link>
          <p className="text-blue-300 text-sm mt-4">✓ Sans inscription ✓ Téléchargement immédiat ✓ 100% gratuit</p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t py-8 px-4 text-center text-sm text-gray-400">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span>📋</span>
            <span className="font-semibold text-gray-600">DocUnique</span>
            <span>— Le DUERP simplifié pour les TPE</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-600">Mentions légales</a>
            <a href="#" className="hover:text-gray-600">CGU</a>
            <a href="mailto:contact@docunique.fr" className="hover:text-gray-600">Contact</a>
          </div>
          <div>
            <p>Ce document a valeur informative. Consultez votre médecin du travail pour validation.</p>
            <p>Réf. : Art. R4121-1 à R4121-4 du Code du Travail</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
