"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import type { QuestionnaireData, BusinessType } from "@/types/duerp";

const BUSINESS_TYPES: { value: BusinessType; label: string; icon: string; desc: string }[] = [
  { value: "artisan_batiment", icon: "🏗️", label: "Bâtiment & BTP", desc: "Maçon, électricien, plombier, charpentier, couvreur..." },
  { value: "restauration", icon: "🍽️", label: "Restauration", desc: "Restaurant, café, traiteur, fast-food, pizzeria..." },
  { value: "commerce", icon: "🛒", label: "Commerce de détail", desc: "Boutique, épicerie, pharmacie, coiffeur, esthétique..." },
  { value: "bureau", icon: "💼", label: "Bureau & Services", desc: "Agence, cabinet, conseil, informatique, immobilier..." },
  { value: "transport", icon: "🚚", label: "Transport & Logistique", desc: "VTC, livraison, déménagement, taxi, coursier..." },
  { value: "sante", icon: "🏥", label: "Santé & Paramédical", desc: "Cabinet médical, kiné, dentiste, EHPAD, pharmacie..." },
  { value: "agriculture", icon: "🌾", label: "Agriculture", desc: "Exploitant agricole, vigneron, maraîcher, éleveur..." },
  { value: "industrie", icon: "⚙️", label: "Industrie & Production", desc: "Atelier, usine, artisan industriel, imprimerie..." },
  { value: "service_personne", icon: "🏠", label: "Services à la personne", desc: "Aide à domicile, ménage, garde d'enfants, soutien scolaire..." },
  { value: "autre", icon: "🔧", label: "Autre activité", desc: "Autre type d'entreprise non listé" },
];

const EPI_OPTIONS = [
  "Gants de protection",
  "Casque de sécurité",
  "Chaussures de sécurité",
  "Lunettes de protection",
  "Masque / protection respiratoire",
  "Vêtement de protection",
  "Harnais anti-chute",
  "Protection auditive",
  "Gilet haute visibilité",
];

const DEFAULT_DATA: QuestionnaireData = {
  nom_entreprise: "",
  siren: "",
  adresse: "",
  effectif: 1,
  type_activite: "artisan_batiment",
  responsable_duerp: "",
  travail_en_hauteur: false,
  utilisation_produits_chimiques: false,
  port_de_charges: false,
  exposition_bruit: false,
  travail_ecran: false,
  conduite_vehicule: false,
  contact_public: false,
  travail_isole: false,
  equipements_specifiques: [],
  horaires_atypiques: false,
  travail_sous_pression: false,
  relation_clients_difficile: false,
  travail_repetitif: false,
  epi_fournis: [],
  formations_securite: false,
  affichage_securite: false,
  registre_securite: false,
};

export default function GenerateurClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [step, setStep] = useState(1);
  const [data, setData] = useState<QuestionnaireData>({
    ...DEFAULT_DATA,
    type_activite: (searchParams.get("secteur") as BusinessType) ?? "artisan_batiment",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const totalSteps = 4;
  const progress = (step / totalSteps) * 100;

  function update<K extends keyof QuestionnaireData>(field: K, value: QuestionnaireData[K]) {
    setData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function toggleArrayItem(field: "epi_fournis" | "equipements_specifiques", item: string) {
    setData((prev) => {
      const arr = prev[field] as string[];
      return {
        ...prev,
        [field]: arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item],
      };
    });
  }

  function validateStep(): boolean {
    const newErrors: Record<string, string> = {};
    if (step === 1) {
      if (!data.nom_entreprise.trim()) newErrors.nom_entreprise = "Requis";
      if (!data.adresse.trim()) newErrors.adresse = "Requis";
      if (!data.responsable_duerp.trim()) newErrors.responsable_duerp = "Requis";
      if (data.effectif < 1) newErrors.effectif = "Minimum 1 salarié";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit() {
    if (!validateStep()) return;
    setLoading(true);
    sessionStorage.setItem("duerp_data", JSON.stringify(data));
    router.push("/resultat");
  }

  function BoolToggle({
    field,
    label,
    desc,
  }: {
    field: keyof QuestionnaireData;
    label: string;
    desc?: string;
  }) {
    const value = data[field] as boolean;
    return (
      <button
        type="button"
        onClick={() => update(field, !value)}
        className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all w-full ${
          value
            ? "border-blue-500 bg-blue-50 text-blue-900"
            : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
        }`}
      >
        <div
          className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 ${
            value ? "bg-blue-500" : "bg-gray-200"
          }`}
        >
          {value && <span className="text-white text-xs">✓</span>}
        </div>
        <div>
          <div className="font-medium text-sm">{label}</div>
          {desc && <div className="text-xs text-gray-400 mt-0.5">{desc}</div>}
        </div>
      </button>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* HEADER */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-blue-900 font-bold">
            <span>📋</span> DocUnique
          </Link>
          <div className="text-sm text-gray-500">
            Étape {step} sur {totalSteps}
          </div>
        </div>
        <div className="h-1 bg-gray-100">
          <div
            className="h-full bg-blue-600 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10">
        {/* STEP 1 */}
        {step === 1 && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Informations sur votre entreprise</h1>
            <p className="text-gray-500 mb-8">Ces informations figureront en en-tête de votre DUERP.</p>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Nom de l&apos;entreprise *</label>
                <input
                  type="text"
                  value={data.nom_entreprise}
                  onChange={(e) => update("nom_entreprise", e.target.value)}
                  placeholder="Ex: Plomberie Martin SARL"
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.nom_entreprise ? "border-red-400" : "border-gray-300"}`}
                />
                {errors.nom_entreprise && <p className="text-red-500 text-xs mt-1">{errors.nom_entreprise}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Numéro SIREN (optionnel)</label>
                <input
                  type="text"
                  value={data.siren}
                  onChange={(e) => update("siren", e.target.value)}
                  placeholder="Ex: 123 456 789"
                  maxLength={14}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Adresse de l&apos;établissement *</label>
                <input
                  type="text"
                  value={data.adresse}
                  onChange={(e) => update("adresse", e.target.value)}
                  placeholder="Ex: 12 rue de la Paix, 75001 Paris"
                  className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.adresse ? "border-red-400" : "border-gray-300"}`}
                />
                {errors.adresse && <p className="text-red-500 text-xs mt-1">{errors.adresse}</p>}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre de salariés *</label>
                  <input
                    type="number"
                    min="1"
                    max="250"
                    value={data.effectif}
                    onChange={(e) => update("effectif", parseInt(e.target.value) || 1)}
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.effectif ? "border-red-400" : "border-gray-300"}`}
                  />
                  {errors.effectif && <p className="text-red-500 text-xs mt-1">{errors.effectif}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Responsable du DUERP *</label>
                  <input
                    type="text"
                    value={data.responsable_duerp}
                    onChange={(e) => update("responsable_duerp", e.target.value)}
                    placeholder="Nom et prénom"
                    className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.responsable_duerp ? "border-red-400" : "border-gray-300"}`}
                  />
                  {errors.responsable_duerp && <p className="text-red-500 text-xs mt-1">{errors.responsable_duerp}</p>}
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Secteur d&apos;activité *</label>
                <div className="grid grid-cols-1 gap-2">
                  {BUSINESS_TYPES.map(({ value, icon, label, desc }) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => update("type_activite", value)}
                      className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                        data.type_activite === value
                          ? "border-blue-500 bg-blue-50 text-blue-900"
                          : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      <span className="text-2xl">{icon}</span>
                      <div>
                        <div className="font-semibold text-sm">{label}</div>
                        <div className="text-xs text-gray-400">{desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Activités et risques physiques</h1>
            <p className="text-gray-500 mb-8">Cochez toutes les situations qui s&apos;appliquent à votre activité.</p>
            <div className="grid grid-cols-1 gap-3">
              <BoolToggle field="travail_en_hauteur" label="Travail en hauteur" desc="Échafaudages, toitures, nacelles, escabeaux > 3m" />
              <BoolToggle field="port_de_charges" label="Port de charges lourdes" desc="Régulièrement des charges > 15 kg" />
              <BoolToggle field="utilisation_produits_chimiques" label="Produits chimiques / dangereux" desc="Solvants, acides, désinfectants, pesticides, peintures..." />
              <BoolToggle field="exposition_bruit" label="Exposition au bruit" desc="Machines bruyantes, outils électroportatifs, musique forte..." />
              <BoolToggle field="travail_ecran" label="Travail prolongé sur écran" desc="Plus de 4h par jour sur ordinateur ou smartphone" />
              <BoolToggle field="conduite_vehicule" label="Conduite de véhicule professionnel" desc="Voiture, camion, engin de chantier, moto..." />
              <BoolToggle field="contact_public" label="Contact régulier avec le public" desc="Clients, patients, usagers — risque d'agression ou incivilités" />
              <BoolToggle field="travail_isole" label="Travail isolé" desc="Seul sur un site, chez un client, sans contact régulier" />
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Conditions de travail & facteurs psychosociaux</h1>
            <p className="text-gray-500 mb-8">Les RPS sont obligatoires dans le DUERP depuis 2012.</p>
            <div className="grid grid-cols-1 gap-3 mb-8">
              <BoolToggle field="horaires_atypiques" label="Horaires atypiques" desc="Travail de nuit, week-ends, horaires décalés ou imprévisibles" />
              <BoolToggle field="travail_sous_pression" label="Travail sous forte pression" desc="Délais serrés, cadences élevées, objectifs stressants" />
              <BoolToggle field="relation_clients_difficile" label="Relations clients ou hiérarchie difficiles" desc="Conflits fréquents, agressivité, harcèlement potentiel" />
              <BoolToggle field="travail_repetitif" label="Tâches très répétitives" desc="Mêmes gestes ou tâches en boucle sur de longues périodes" />
            </div>
            <h2 className="text-lg font-bold text-gray-800 mb-4">Mesures de prévention existantes</h2>
            <div className="grid grid-cols-1 gap-3">
              <BoolToggle field="formations_securite" label="Formations sécurité réalisées" desc="Vos salariés ont été formés à la sécurité" />
              <BoolToggle field="affichage_securite" label="Affichage sécurité en place" desc="Plan d'évacuation, numéros d'urgence affichés" />
              <BoolToggle field="registre_securite" label="Registre de sécurité tenu" desc="Le registre de sécurité incendie est à jour" />
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Équipements de protection fournis</h1>
            <p className="text-gray-500 mb-8">Sélectionnez les EPI que vous fournissez déjà à vos salariés.</p>
            <div className="grid grid-cols-1 gap-2 mb-8">
              {EPI_OPTIONS.map((epi) => {
                const checked = data.epi_fournis.includes(epi);
                return (
                  <button
                    key={epi}
                    type="button"
                    onClick={() => toggleArrayItem("epi_fournis", epi)}
                    className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                      checked ? "border-green-500 bg-green-50 text-green-900" : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                    }`}
                  >
                    <div className={`w-5 h-5 rounded flex items-center justify-center flex-shrink-0 ${checked ? "bg-green-500" : "bg-gray-200"}`}>
                      {checked && <span className="text-white text-xs">✓</span>}
                    </div>
                    <span className="text-sm font-medium">{epi}</span>
                  </button>
                );
              })}
            </div>

            <div className="bg-blue-50 rounded-xl p-5 border border-blue-200 mb-6">
              <h3 className="font-bold text-blue-900 mb-3">📋 Récapitulatif</h3>
              <div className="space-y-2 text-sm text-blue-800">
                <div><span className="font-semibold">Entreprise :</span> {data.nom_entreprise}</div>
                <div><span className="font-semibold">Secteur :</span> {BUSINESS_TYPES.find((b) => b.value === data.type_activite)?.label}</div>
                <div><span className="font-semibold">Effectif :</span> {data.effectif} salarié(s)</div>
                <div><span className="font-semibold">Responsable :</span> {data.responsable_duerp}</div>
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
              ⚠️ Ce DUERP est généré sur la base de vos réponses. Pour les entreprises de plus de 50 salariés ou les activités très réglementées, faites-le valider par votre médecin du travail.
            </div>
          </div>
        )}

        {/* NAVIGATION */}
        <div className="mt-10 flex gap-4">
          {step > 1 && (
            <button
              onClick={() => setStep((s) => s - 1)}
              className="flex-1 py-4 border-2 border-gray-300 rounded-xl font-semibold text-gray-700 hover:border-gray-400 transition-colors"
            >
              ← Précédent
            </button>
          )}
          {step < totalSteps ? (
            <button
              onClick={() => { if (validateStep()) setStep((s) => s + 1); }}
              className="flex-1 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-md"
            >
              Suivant →
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex-1 py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition-colors shadow-md disabled:opacity-60"
            >
              {loading ? "Génération en cours..." : "✨ Générer mon DUERP →"}
            </button>
          )}
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div key={i} className={`h-2 w-8 rounded-full transition-colors ${i + 1 <= step ? "bg-blue-600" : "bg-gray-200"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
