// Types pour le DUERP (Document Unique d'Évaluation des Risques Professionnels)

export type BusinessType =
  | "artisan_batiment"
  | "restauration"
  | "commerce"
  | "bureau"
  | "transport"
  | "sante"
  | "agriculture"
  | "industrie"
  | "service_personne"
  | "autre";

export type RiskLevel = "faible" | "modere" | "eleve" | "critique";

export type RiskProbability = 1 | 2 | 3 | 4;
export type RiskGravity = 1 | 2 | 3 | 4;

export interface Risk {
  id: string;
  categorie: string;
  description: string;
  situations: string[];
  probabilite: RiskProbability; // 1=rare, 2=possible, 3=probable, 4=certain
  gravite: RiskGravity; // 1=légère, 2=modérée, 3=grave, 4=très grave
  niveau: RiskLevel; // calculé: probabilite × gravite
  mesures_existantes: string[];
  actions_proposees: string[];
  responsable: string;
  echeance: string;
  epi_requis: string[];
}

export interface UnitesTravail {
  nom: string;
  description: string;
  nombre_personnes: number;
  risques: Risk[];
}

export interface CompanyInfo {
  nom: string;
  siren?: string;
  activite: BusinessType;
  activite_label: string;
  adresse: string;
  effectif: number;
  responsable: string;
  date_creation: string;
}

export interface DuerpDocument {
  id: string;
  company: CompanyInfo;
  date_creation: string;
  date_mise_a_jour: string;
  version: number;
  unites_travail: UnitesTravail[];
  plan_action_global: ActionPlan[];
  signature_responsable: string;
}

export interface ActionPlan {
  risque_ref: string;
  action: string;
  responsable: string;
  echeance: string;
  cout_estime?: string;
  priorite: "urgente" | "importante" | "normale";
}

// Formulaire de collecte de données
export interface QuestionnaireData {
  // Étape 1 : Entreprise
  nom_entreprise: string;
  siren: string;
  adresse: string;
  effectif: number;
  type_activite: BusinessType;
  responsable_duerp: string;

  // Étape 2 : Activités et locaux
  travail_en_hauteur: boolean;
  utilisation_produits_chimiques: boolean;
  port_de_charges: boolean;
  exposition_bruit: boolean;
  travail_ecran: boolean;
  conduite_vehicule: boolean;
  contact_public: boolean;
  travail_isole: boolean;
  equipements_specifiques: string[];

  // Étape 3 : Risques psychosociaux
  horaires_atypiques: boolean;
  travail_sous_pression: boolean;
  relation_clients_difficile: boolean;
  travail_repetitif: boolean;

  // Étape 4 : Mesures existantes
  epi_fournis: string[];
  formations_securite: boolean;
  affichage_securite: boolean;
  registre_securite: boolean;
}
