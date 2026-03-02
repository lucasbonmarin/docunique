// Export du DUERP en HTML (puis PDF via impression navigateur)

import type { DuerpDocument } from "@/types/duerp";
import { getComplianceScore } from "@/lib/duerp-generator";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

function riskColor(niveau: string): string {
  switch (niveau) {
    case "critique": return "#dc2626";
    case "eleve": return "#ea580c";
    case "modere": return "#d97706";
    case "faible": return "#16a34a";
    default: return "#6b7280";
  }
}

function riskLabel(niveau: string): string {
  switch (niveau) {
    case "critique": return "CRITIQUE";
    case "eleve": return "ÉLEVÉ";
    case "modere": return "MODÉRÉ";
    case "faible": return "FAIBLE";
    default: return niveau;
  }
}

export function generateDuerpHtml(doc: DuerpDocument): string {
  const { score } = getComplianceScore(doc);
  const dateCreation = format(new Date(doc.date_creation), "d MMMM yyyy", { locale: fr });
  const totalRisques = doc.unites_travail.reduce((sum, u) => sum + u.risques.length, 0);
  const risquesCritiques = doc.unites_travail
    .flatMap((u) => u.risques)
    .filter((r) => r.niveau === "critique" || r.niveau === "eleve").length;

  const unitesHtml = doc.unites_travail
    .map((unite, i) => `
      <div class="unite">
        <h3>${i + 1}. Unité de travail : ${unite.nom}</h3>
        <p class="unite-meta">${unite.nombre_personnes} personne(s) — ${unite.risques.length} risque(s) identifié(s)</p>
        
        <table>
          <thead>
            <tr>
              <th>Risque identifié</th>
              <th>Catégorie</th>
              <th>P</th>
              <th>G</th>
              <th>Criticité</th>
              <th>Actions prioritaires</th>
              <th>Responsable</th>
              <th>Échéance</th>
            </tr>
          </thead>
          <tbody>
            ${unite.risques
              .map(
                (r) => `
              <tr>
                <td>
                  <strong>${r.description}</strong>
                  ${r.situations.length > 0 ? `<br><small>Situations : ${r.situations.slice(0, 2).join(" / ")}</small>` : ""}
                  ${r.epi_requis.length > 0 ? `<br><small class="epi">EPI : ${r.epi_requis.join(", ")}</small>` : ""}
                </td>
                <td>${r.categorie}</td>
                <td style="text-align:center">${r.probabilite}</td>
                <td style="text-align:center">${r.gravite}</td>
                <td style="text-align:center">
                  <span class="badge" style="background:${riskColor(r.niveau)}">${riskLabel(r.niveau)}</span>
                </td>
                <td>
                  ${r.mesures_existantes.length > 0 ? `<em>Existant :</em> ${r.mesures_existantes[0]}<br>` : ""}
                  ${r.actions_proposees.slice(0, 2).map((a) => `• ${a}`).join("<br>")}
                </td>
                <td>${r.responsable}</td>
                <td>${r.echeance}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `)
    .join("");

  const planHtml = doc.plan_action_global
    .slice(0, 15)
    .map(
      (action, i) => `
      <tr>
        <td>${i + 1}</td>
        <td>${action.risque_ref}</td>
        <td>${action.action}</td>
        <td>${action.responsable}</td>
        <td>${action.echeance}</td>
        <td>
          <span class="badge" style="background:${action.priorite === "urgente" ? "#dc2626" : action.priorite === "importante" ? "#ea580c" : "#6b7280"}">
            ${action.priorite.toUpperCase()}
          </span>
        </td>
        <td>_______________</td>
      </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>DUERP — ${doc.company.nom}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial, Helvetica, sans-serif; font-size: 11px; color: #1a1a1a; line-height: 1.5; }
    
    .header { background: #1e3a8a; color: white; padding: 20px 30px; display: flex; justify-content: space-between; align-items: flex-start; }
    .header h1 { font-size: 18px; font-weight: bold; }
    .header p { opacity: 0.8; font-size: 10px; margin-top: 4px; }
    .header-right { text-align: right; }
    .score-badge { background: #10b981; color: white; padding: 6px 12px; border-radius: 4px; font-size: 14px; font-weight: bold; }
    
    .company-info { background: #f0f9ff; border-bottom: 2px solid #1e3a8a; padding: 16px 30px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .info-item label { display: block; font-size: 9px; color: #6b7280; text-transform: uppercase; font-weight: bold; }
    .info-item span { font-size: 12px; font-weight: 600; }
    
    .legal-notice { background: #fef3c7; border: 1px solid #f59e0b; padding: 10px 30px; font-size: 10px; color: #92400e; }
    
    .content { padding: 20px 30px; }
    
    .summary-cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 24px; }
    .card { border: 1px solid #e5e7eb; border-radius: 6px; padding: 12px; text-align: center; }
    .card-number { font-size: 24px; font-weight: bold; color: #1e3a8a; }
    .card-label { font-size: 9px; color: #6b7280; margin-top: 4px; }
    
    h2 { font-size: 14px; font-weight: bold; color: #1e3a8a; border-bottom: 2px solid #1e3a8a; padding-bottom: 6px; margin: 24px 0 12px; }
    h3 { font-size: 12px; font-weight: bold; color: #374151; margin: 16px 0 8px; }
    
    .unite { margin-bottom: 28px; }
    .unite-meta { font-size: 10px; color: #6b7280; margin-bottom: 8px; }
    
    table { width: 100%; border-collapse: collapse; font-size: 10px; margin-bottom: 16px; }
    th { background: #1e3a8a; color: white; padding: 6px 8px; text-align: left; font-size: 9px; }
    td { padding: 6px 8px; border-bottom: 1px solid #e5e7eb; vertical-align: top; }
    tr:hover td { background: #f9fafb; }
    
    .badge { display: inline-block; color: white; padding: 2px 6px; border-radius: 3px; font-size: 9px; font-weight: bold; }
    .epi { color: #6b7280; }
    small { color: #9ca3af; }
    
    .signature-section { border: 1px solid #e5e7eb; border-radius: 6px; padding: 16px; margin-top: 24px; }
    .signature-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; margin-top: 12px; }
    .sig-box { border: 1px solid #d1d5db; border-radius: 4px; padding: 12px; min-height: 80px; }
    .sig-box label { font-size: 10px; color: #6b7280; display: block; margin-bottom: 4px; }
    
    .footer { background: #f9fafb; border-top: 1px solid #e5e7eb; padding: 12px 30px; display: flex; justify-content: space-between; font-size: 9px; color: #9ca3af; margin-top: 24px; }
    
    .recall-legal { background: #dbeafe; border: 1px solid #93c5fd; border-radius: 4px; padding: 10px 16px; font-size: 10px; color: #1e40af; margin-top: 24px; }
    
    @media print {
      body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
      .no-print { display: none; }
      @page { margin: 10mm; size: A4 landscape; }
    }
  </style>
</head>
<body>
  <!-- EN-TÊTE -->
  <div class="header">
    <div>
      <h1>📋 DOCUMENT UNIQUE D'ÉVALUATION DES RISQUES PROFESSIONNELS</h1>
      <p>Conforme au Code du Travail — Article R4121-1 et suivants</p>
      <p>Mis à jour le : ${dateCreation} | Version ${doc.version}</p>
    </div>
    <div class="header-right">
      <div class="score-badge">Conformité : ${score}%</div>
      <p style="margin-top: 8px; font-size: 10px; opacity: 0.8;">Généré par DocUnique.fr</p>
    </div>
  </div>
  
  <!-- INFORMATIONS ENTREPRISE -->
  <div class="company-info">
    <div class="info-item">
      <label>Entreprise / Établissement</label>
      <span>${doc.company.nom}</span>
    </div>
    <div class="info-item">
      <label>SIREN / SIRET</label>
      <span>${doc.company.siren || "Non renseigné"}</span>
    </div>
    <div class="info-item">
      <label>Adresse</label>
      <span>${doc.company.adresse}</span>
    </div>
    <div class="info-item">
      <label>Effectif concerné</label>
      <span>${doc.company.effectif} salarié(s)</span>
    </div>
    <div class="info-item">
      <label>Responsable du document</label>
      <span>${doc.company.responsable}</span>
    </div>
    <div class="info-item">
      <label>Date d'évaluation</label>
      <span>${dateCreation}</span>
    </div>
  </div>
  
  <!-- NOTICE LÉGALE -->
  <div class="legal-notice">
    ⚖️ <strong>Obligation légale :</strong> Le DUERP est obligatoire pour toute entreprise dès le premier salarié (Art. R4121-1 du Code du Travail). 
    Il doit être mis à jour au minimum chaque année ou lors de toute modification de l'organisation ou des conditions de travail. 
    Absence de DUERP : amende jusqu'à 3 750 € (personne morale : 18 750 €).
  </div>
  
  <div class="content">
    <!-- RÉSUMÉ -->
    <h2>Synthèse de l'évaluation</h2>
    <div class="summary-cards">
      <div class="card">
        <div class="card-number">${doc.unites_travail.length}</div>
        <div class="card-label">Unités de travail</div>
      </div>
      <div class="card">
        <div class="card-number">${totalRisques}</div>
        <div class="card-label">Risques identifiés</div>
      </div>
      <div class="card">
        <div class="card-number" style="color: #dc2626">${risquesCritiques}</div>
        <div class="card-label">Risques élevés/critiques</div>
      </div>
      <div class="card">
        <div class="card-number">${doc.plan_action_global.length}</div>
        <div class="card-label">Actions planifiées</div>
      </div>
    </div>
    
    <!-- LÉGENDE -->
    <p style="font-size: 10px; color: #6b7280; margin-bottom: 16px;">
      <strong>P</strong> = Probabilité (1=Rare, 2=Possible, 3=Probable, 4=Certain) | 
      <strong>G</strong> = Gravité (1=Légère, 2=Modérée, 3=Grave, 4=Très grave) | 
      Criticité = P × G
    </p>
    
    <!-- INVENTAIRE DES RISQUES PAR UNITÉ -->
    <h2>Inventaire des risques par unité de travail</h2>
    ${unitesHtml}
    
    <!-- PLAN D'ACTION -->
    <h2>Plan d'action global — Mesures à mettre en œuvre</h2>
    <table>
      <thead>
        <tr>
          <th>#</th>
          <th>Risque concerné</th>
          <th>Action à mettre en œuvre</th>
          <th>Responsable</th>
          <th>Échéance</th>
          <th>Priorité</th>
          <th>Réalisé le</th>
        </tr>
      </thead>
      <tbody>
        ${planHtml}
      </tbody>
    </table>
    
    <!-- RAPPEL LÉGAL -->
    <div class="recall-legal">
      📌 <strong>Rappels réglementaires :</strong>
      Ce document doit être tenu à disposition des salariés, du CSE/CSSCT, de l'inspection du travail et du médecin du travail.
      La mise à jour annuelle est obligatoire (Art. L4121-3-1). Conservez toutes les versions successives.
    </div>
    
    <!-- SIGNATURES -->
    <div class="signature-section">
      <h3>Visa et signatures</h3>
      <div class="signature-grid">
        <div class="sig-box">
          <label>Responsable de l'évaluation</label>
          <p>${doc.company.responsable}</p>
          <p style="margin-top: 20px; color: #9ca3af;">Signature : _______________________</p>
          <p style="color: #9ca3af;">Date : _____________ / _____________ / _______</p>
        </div>
        <div class="sig-box">
          <label>Représentant du personnel (si applicable)</label>
          <p style="margin-top: 20px; color: #9ca3af;">Nom : _________________________</p>
          <p style="color: #9ca3af;">Signature : _______________________</p>
          <p style="color: #9ca3af;">Date : _____________ / _____________ / _______</p>
        </div>
      </div>
    </div>
  </div>
  
  <!-- FOOTER -->
  <div class="footer">
    <span>DUERP v${doc.version} — ${doc.company.nom} — Généré le ${dateCreation}</span>
    <span>DocUnique.fr — Ce document a valeur informative. Faites-le valider par votre médecin du travail ou un conseiller en prévention.</span>
  </div>
</body>
</html>`;
}
