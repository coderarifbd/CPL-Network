import React from 'react';
import { ShieldCheck, MapPin, Mail, Phone, Lock, FileText, Globe } from 'lucide-react';

export default function Footer({ setActiveTab }) {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 text-xs">
      {/* Top Footer Banner */}
      <div className="border-b border-slate-900 bg-slate-900/40 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">Engagement Qualité & Conformité CNIL 2026</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Collecte 100% Opt-in explicite. Horodatage des consentements et traçabilité IP sur chaque lead transmis.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono text-[11px]">
              TVA FR 48 912 345 678
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-300 font-mono text-[11px]">
              SIREN 912 345 678
            </span>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Col 1: Identity */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-white text-base">H</div>
            <span className="font-bold text-base text-white">HEXALEAD</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 font-semibold border border-blue-500/30">FRANCE</span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            Réseau français d'acquisition de leads B2B qualifiés et de marketing à la performance (CPL). Facturation exclusive au prospect validé.
          </p>
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-4 h-4 text-blue-400 shrink-0" />
              <span>42 Rue du Faubourg Saint-Honoré, 75008 Paris, France</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Phone className="w-4 h-4 text-blue-400 shrink-0" />
              <span>+33 (0)1 89 71 00 40 (Lundi-Vendredi 9h-18h)</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <span>contact@hexalead-performance.fr</span>
            </div>
          </div>
        </div>

        {/* Col 2: Verticals */}
        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Secteurs Clés</h5>
          <ul className="space-y-2.5">
            <li>
              <button onClick={() => setActiveTab('secteurs')} className="hover:text-white transition-colors">
                LLD & Véhicules Utilitaires PME
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('secteurs')} className="hover:text-white transition-colors">
                Location Matériel Industriel & Engins BTP
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('secteurs')} className="hover:text-white transition-colors">
                Entreposage & Logistique B2B (m²)
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('secteurs')} className="hover:text-white transition-colors">
                Autoconsommation Solaire B2B
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('secteurs')} className="hover:text-white transition-colors text-slate-500">
                Télécom & Fibre Pro (Bientôt)
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Platform & Tech */}
        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Plateforme & API</h5>
          <ul className="space-y-2.5">
            <li>
              <button onClick={() => setActiveTab('technologie')} className="hover:text-white transition-colors">
                Documentation API Lead Ingestion
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('technologie')} className="hover:text-white transition-colors">
                Moteur de Validation SIRET / Phone
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('technologie')} className="hover:text-white transition-colors">
                Intégrations CRM (HubSpot & Salesforce)
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('comment-ca-marche')} className="hover:text-white transition-colors">
                Procédure de Dédoublonnage 60j
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('conformite')} className="hover:text-white transition-colors">
                Registre de Consentement CNIL
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Legal & Compliance */}
        <div>
          <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Zone Légale & RGPD</h5>
          <ul className="space-y-2.5">
            <li>
              <button onClick={() => setActiveTab('legale')} className="hover:text-white transition-colors flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                Mentions Légales
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('legale')} className="hover:text-white transition-colors flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-slate-400" />
                Politique de Confidentialité RGPD
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('legale')} className="hover:text-white transition-colors flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                Conditions Générales (CGU / CGV)
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('legale')} className="hover:text-white transition-colors flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                Data Processing Agreement (DPA)
              </button>
            </li>
            <li>
              <button onClick={() => setActiveTab('legale')} className="hover:text-white transition-colors flex items-center gap-1.5 text-blue-400">
                <Globe className="w-3.5 h-3.5" />
                Exercer vos Droits (DSAR / Effacement)
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-slate-900 bg-slate-950 py-6 px-4 sm:px-6 lg:px-8 text-center text-slate-500 text-[11px]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 HexaLead Performance SAS. Tous droits réservés. Plateforme conçue et hébergée en France (Paris / Datacenter souverain).</p>
          <div className="flex items-center gap-4">
            <span>Code NAF : 6311Z</span>
            <span>•</span>
            <span>Protection des données : dpo@hexalead-performance.fr</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
