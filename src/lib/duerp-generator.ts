// Générateur de document DUERP à partir des données du formulaire

import type { DuerpDocument, UnitesTravail, ActionPlan, QuestionnaireData } from "@/types/duerp";
import { getBaseRisks, getDefaultUnites } from "@/lib/duerp-templates";
import type { Risk } from "@/types/duerp";

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

function buildPlanAction(unites: UnitesTravail[]): ActionPlan[] {
  const actions: ActionPlan[] = [];
  for (const unite of unites) {
    for (const risk of unite.risques) {
      if (risk.niveau === "critique" || risk.niveau === "eleve") {
        for (const action of risk.actions_proposees.slice(0, 2)) {
          actions.push({
            risque_ref: `${unite.nom} — ${risk.description}`,
            action,
            responsable: risk.responsable,
            echeance: risk.echeance,
            priorite: risk.niveau === "critique" ? "urgente" : "importante",
          });
        }
      }
    }
  }
  // Déduplique
  const seen = new Set<string>();
  return actions.filter((a) => {
    const key = a.action;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function enrichRisksFromQuestionnaire(risks: Risk[], data: QuestionnaireData): Risk[] {
  return risks.map((risk) => {
    // Adapter les risques selon les réponses du questionnaire
    if (risk.id === "chute_hauteur" && !data.travail_en_hauteur) {
      return { ...risk, probabilite: 1, niveau: "faible" as const };
    }
    if (risk.id === "risque_ecran_bureau" && data.travail_ecran) {
      return { ...risk, probabilite: 4, niveau: "eleve" as const };
    }
    if (risk.id === "risque_rps" && data.travail_sous_pression) {
      return { ...risk, probabilite: 3, gravite: 3, niveau: "eleve" as const };
    }
    if (risk.id === "risque_rps" && data.relation_clients_difficile) {
      return { ...risk, probabilite: 3, gravite: 3, niveau: "eleve" as const };
    }
    if (risk.id === "risque_bruit_batiment" && !data.exposition_bruit) {
      return { ...risk, probabilite: 2, niveau: "modere" as const };
    }
    if (risk.id === "risque_tms" && data.port_de_charges) {
      return { ...risk, probabilite: 4, gravite: 3, niveau: "eleve" as const };
    }
    if (risk.id === "risque_chimique_nettoyage" && !data.utilisation_produits_chimiques) {
      return { ...risk, probabilite: 1, niveau: "faible" as const };
    }
    if (risk.id === "risque_produits_phytosanitaires" && !data.utilisation_produits_chimiques) {
      return { ...risk, probabilite: 2, niveau: "modere" as const };
    }
    // Mise à jour des mesures existantes si EPI déjà fournis
    if (data.epi_fournis.length > 0) {
      return {
        ...risk,
        mesures_existantes: [
          ...risk.mesures_existantes,
          `EPI disponibles : ${data.epi_fournis.join(", ")}`,
        ],
      };
    }
    return risk;
  });
}

export function generateDuerp(data: QuestionnaireData): DuerpDocument {
  const baseRisks = getBaseRisks(data.type_activite);
  const enrichedRisks = enrichRisksFromQuestionnaire(baseRisks, data);
  const unitNames = getDefaultUnites(data.type_activite);

  // Distribuer les risques entre les unités de travail
  const risksPerUnit = Math.ceil(enrichedRisks.length / unitNames.length);
  const unites: UnitesTravail[] = unitNames.map((nom, index) => {
    const startIdx = index * risksPerUnit;
    const unitRisks = enrichedRisks.slice(startIdx, startIdx + risksPerUnit);
    return {
      nom,
      description: `Activités réalisées dans l'unité de travail "${nom}"`,
      nombre_personnes: Math.max(1, Math.floor(data.effectif / unitNames.length)),
      risques: unitRisks,
    };
  });

  // Filtrer les unités vides
  const unitesNonVides = unites.filter((u) => u.risques.length > 0);

  const planAction = buildPlanAction(unitesNonVides);
  const now = new Date();

  return {
    id: generateId(),
    company: {
      nom: data.nom_entreprise,
      siren: data.siren,
      activite: data.type_activite,
      activite_label: getDefaultUnites(data.type_activite)[0],
      adresse: data.adresse,
      effectif: data.effectif,
      responsable: data.responsable_duerp,
      date_creation: now.toISOString().split("T")[0],
    },
    date_creation: now.toISOString(),
    date_mise_a_jour: now.toISOString(),
    version: 1,
    unites_travail: unitesNonVides,
    plan_action_global: planAction,
    signature_responsable: data.responsable_duerp,
  };
}

// Score de conformité du DUERP (pour affichage)
export function getComplianceScore(doc: DuerpDocument): {
  score: number;
  details: { label: string; ok: boolean }[];
} {
  const details = [
    { label: "Identification de l'entreprise", ok: !!doc.company.nom && !!doc.company.adresse },
    { label: "Effectif renseigné", ok: doc.company.effectif > 0 },
    { label: "Unités de travail définies", ok: doc.unites_travail.length > 0 },
    { label: "Inventaire des risques réalisé", ok: doc.unites_travail.some((u) => u.risques.length > 0) },
    { label: "Évaluation de la probabilité et gravité", ok: doc.unites_travail.every((u) => u.risques.every((r) => r.probabilite && r.gravite)) },
    { label: "Mesures de prévention proposées", ok: doc.unites_travail.some((u) => u.risques.some((r) => r.actions_proposees.length > 0)) },
    { label: "Plan d'action défini", ok: doc.plan_action_global.length > 0 },
    { label: "Responsable identifié", ok: !!doc.signature_responsable },
    { label: "Date de création renseignée", ok: !!doc.date_creation },
  ];
  const ok = details.filter((d) => d.ok).length;
  const score = Math.round((ok / details.length) * 100);
  return { score, details };
}
