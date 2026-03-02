# 📋 DocUnique — DUERP conforme en 5 minutes

> Générez votre Document Unique d'Évaluation des Risques Professionnels (DUERP) en 5 minutes, gratuitement, sans inscription.

**🌐 Live** : _À déployer sur Vercel_ | **Stack** : Next.js 15, TypeScript, Tailwind CSS

---

## Pourquoi DocUnique ?

**Le problème** : 1,5 million de TPE françaises n'ont pas de DUERP à jour. C'est une obligation légale depuis 2001 dès le premier salarié (Art. R4121-1 du Code du Travail). L'amende sans DUERP peut atteindre **3 750 €** par infraction.

**La solution** : DocUnique guide l'employeur en 4 étapes simples (10 questions) et génère un document HTML complet, prêt à imprimer et signer, adapté à son secteur d'activité.

---

## Fonctionnalités

### 🎯 Questionnaire en 4 étapes
1. **Informations entreprise** — Nom, SIREN, adresse, effectif, responsable
2. **Risques physiques** — Hauteur, charges, bruit, chimique, écran, conduite...
3. **Risques psychosociaux** — Pression, horaires atypiques, relations difficiles...
4. **EPI existants** — Inventaire des équipements de protection fournis

### 📊 Génération intelligente
- **9 secteurs couverts** avec bibliothèque de risques INRS :
  - Bâtiment & BTP
  - Restauration
  - Commerce de détail
  - Bureau & Services
  - Transport & Logistique
  - Santé & Paramédical
  - Agriculture
  - Industrie
  - Services à la personne
- **5 risques communs** inclus dans tous les DUERP (incendie, chute de plain-pied, TMS, RPS, électrique)
- **Probabilité × Gravité** calculés automatiquement (échelle 1-4 conforme INRS)
- **Plan d'action** généré avec priorités URGENT / IMPORTANT / NORMAL
- **Score de conformité** calculé sur 9 critères légaux

### 📄 Export
- **HTML** — Téléchargeable pour archivage
- **Impression PDF** — Via la fenêtre d'impression du navigateur
- **JSON** — Pour réédition l'année suivante
- Document complet avec : en-tête légal, notice, tableau des risques par unité, plan d'action, zones de signature

---

## Architecture

```
src/
├── app/
│   ├── page.tsx              # Landing page (hero, stats, FAQ, secteurs)
│   ├── generer/
│   │   ├── page.tsx          # Shell avec Suspense
│   │   └── GenerateurClient.tsx  # Formulaire multi-step (client)
│   └── resultat/
│       └── page.tsx          # Preview DUERP + téléchargement
├── lib/
│   ├── duerp-templates.ts    # Bibliothèque de risques par secteur (INRS)
│   ├── duerp-generator.ts    # Assemblage du document DUERP
│   └── duerp-export.ts       # Génération HTML complet
└── types/
    └── duerp.ts              # Types TypeScript complets
```

**Flow** :
```
/generer → questionnaire → sessionStorage → /resultat
→ generateDuerp() → generateDuerpHtml() → téléchargement/impression
```

---

## Déploiement Vercel

1. Fork ou importer le repo dans Vercel
2. **Aucune variable d'environnement requise** pour la v1
3. Build command : `npm run build`
4. Framework : Next.js (auto-détecté)

```bash
# Ou via CLI
npx vercel --prod
```

---

## Dev

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # Build production
npm run typecheck  # Vérification TypeScript
```

---

## Roadmap

### V1 (actuelle) — DUERP basique gratuit
- [x] 9 secteurs d'activité couverts
- [x] 60+ risques professionnels catalogués
- [x] Export HTML + PDF via impression
- [x] Score de conformité

### V2 — Compte + Rappels (payant ~9.90€/mois)
- [ ] Authentification Supabase
- [ ] Sauvegarde et historique des versions
- [ ] Rappels email annuels de mise à jour
- [ ] Suivi du plan d'action (cases à cocher)
- [ ] Multi-établissements

### V3 — Entreprise (~49€/mois)
- [ ] Gestion multi-utilisateurs (RH + managers)
- [ ] Export Word éditable
- [ ] Connexion avec le Registre du Commerce
- [ ] API pour les experts-comptables

---

## Sources légales

- **Art. R4121-1 à R4121-4** du Code du Travail
- **Circulaire DRT 2002/06** du 18 avril 2002 (DUERP)
- **INRS** (Institut National de Recherche et de Sécurité) — fiches risques professionnels
- **CARSAT** — Caisses d'Assurance Retraite et de la Santé au Travail

---

## Avertissement légal

Ce document a valeur informative. Il couvre les exigences de forme du Code du Travail mais ne remplace pas l'expertise d'un conseiller en prévention (médecin du travail, IPRP, CARSAT, OPPBTP). Les entreprises avec activités à haut risque ou plus de 50 salariés sont invitées à faire valider leur DUERP par un professionnel.

---

*Généré par [Kal](https://github.com/lucasbonmarin) — Nuit du 2 mars 2026 🌙*
