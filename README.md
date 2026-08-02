# HexaLead Performance | Réseau B2B de Génération de Leads au CPL (France)

[![France-First](https://img.shields.io/badge/Market-France--First-blue.svg)](https://hexalead-performance.fr)
[![CNIL & RGPD](https://img.shields.io/badge/Compliance-CNIL%20%26%20RGPD-emerald.svg)](https://hexalead-performance.fr)
[![License](https://img.shields.io/badge/License-Proprietary-slate.svg)]()

**HexaLead Performance** est une plateforme B2B d'acquisition de prospects qualifiés et un réseau de performance au Coût Par Lead (CPL) spécialement conçue pour le marché français.

> *"Nous connectons les entreprises en quête d'opportunités clients qualifiées avec des éditeurs capables de les générer. Facturation uniquement au prospect validé (CPL)."*

---

## 🚀 Fonctionnalités Clés

- **France-First & 100% Conforme CNIL 2026** :
  - Collecte avec opt-in strict (aucune case pré-cochée).
  - Registre d'audit horodaté (IP, User-Agent, version exacte du consentement, URL d'opt-in).
  - Hébergement souverain des données en France.

- **Moteur de Tarification & Logique CPL** :
  - CPL fixe et variable par campagne, secteur et département.
  - Grille dégressive par palier de volume (Tiered Pricing).
  - Plafonnement quotidien et mensuel avec pause automatique (Auto-Cap).

- **Secteurs d'Activité Multi-Attributs** :
  - **LLD & Véhicules Utilitaires PME** (Fourgons, camionnettes, durée 12-60 mois).
  - **Location Matériel BTP & Industriel** (Mini-pelles, nacelles, CACES avec/sans chauffeur).
  - **Entreposage & Logistique B2B** (Surfaces en m², palettes, fulfillment).
  - **Autoconsommation Solaire B2B** (Toitures industrielles, ombrières).

- **Validation Temps Réel & API Ingestion** :
  - Contrôle SIREN / SIRET via l'algorithme de clé Luhn INSEE.
  - Validation et normalisation au format E.164 (+33 6 / 06 / 07 / 01-05 / 09).
  - Géolocalisation par extrait de code postal (Départements 01-95, DOM-TOM).
  - Fenêtre de dédoublonnage de 30/60/90 jours par hash SHA-256.

- **Interfaces Utilisateurs** :
  - **Site Corporate Public** (12 pages en français natif).
  - **Espace Annonceur** (Flux de leads live, gestion du cap, litiges CNIL, factures SEPA avec TVA 20%).
  - **Espace Éditeur** (Catalogue de campagnes, clés API, virements SEPA).
  - **Simulateur API Sandbox** (Testeur d'ingestion JSON en direct).

---

## 🛠️ Stack Technique

- **Frontend** : React 18, Vite 5, Tailwind CSS, Lucide Icons, Modern Glassmorphism.
- **Validation Engine** : Javascript E.164 Regex, SIRET Luhn Validation, Department Postal Mapper.
- **Backend Architecture** : REST API Specifications, Node.js / PostgreSQL Schema (DDL incluse).

---

## 📦 Installation & Développement Local

```bash
# Cloner le dépôt
git clone https://github.com/coderarifbd/CPL-Network.git
cd CPL-Network

# Installer les dépendances
npm install

# Lancer le serveur de développement Vite
npm run dev

# Compiler pour la production
npm run build
```

---

## ⚖️ Conformité & Sécurité

- **Hébergement Souverain** : Datacenters français certifiés ISO 27001.
- **Exercice des Droits (DSAR)** : Traitement des demandes d'accès et d'effacement sous 72h ouvrées (`dpo@hexalead-performance.fr`).
