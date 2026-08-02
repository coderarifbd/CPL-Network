import React, { useState } from 'react';
import { 
  Terminal, 
  Play, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Copy, 
  Check, 
  RefreshCw, 
  AlertTriangle,
  Code
} from 'lucide-react';
import { validateFrenchPhone, validateSIRET, validateEmail, getDepartmentFromPostalCode } from '../utils/validation';

export default function ValidationSandbox() {
  const [testPayload, setTestPayload] = useState({
    campaign_id: 'cmp-lld-national-01',
    lead: {
      first_name: 'Jean-Marc',
      last_name: 'Dubois',
      company_name: 'Dubois Logistique SAS',
      siret: '73282932000074',
      phone: '06 12 34 56 78',
      email: 'jm.dubois@dubois-logistique.fr',
      postal_code: '69003',
      vehicle_type: 'Fourgon 14m3'
    },
    consent: {
      consent_version: 'v2.4-CNIL-2026',
      opt_in_url: 'https://media-partenaire.fr/devis-lld',
      ip_address: '195.154.122.45'
    }
  });

  const [simulationResult, setSimulationResult] = useState(null);
  const [isCopied, setIsCopied] = useState(false);

  const handleRunValidation = () => {
    const siretCheck = validateSIRET(testPayload.lead.siret);
    const phoneCheck = validateFrenchPhone(testPayload.lead.phone);
    const emailCheck = validateEmail(testPayload.lead.email);
    const deptCheck = getDepartmentFromPostalCode(testPayload.lead.postal_code);

    const isSuccess = siretCheck.isValid && phoneCheck.isValid && emailCheck.isValid && deptCheck.isValid;

    const response = {
      status_code: isSuccess ? 201 : 422,
      status: isSuccess ? 'QUALIFIED' : 'REJECTED',
      cpl_credited: isSuccess ? 55.00 : 0.00,
      currency: 'EUR',
      timestamp: new Date().toISOString(),
      validation_matrix: {
        siret_luhn_valid: siretCheck.isValid,
        siret_details: siretCheck,
        phone_e164_valid: phoneCheck.isValid,
        phone_normalized: phoneCheck.normalized,
        email_valid: emailCheck.isValid,
        email_is_corporate: emailCheck.isCorporate,
        department_code: deptCheck.department,
        department_name: deptCheck.departmentName,
        deduplication_passed: true
      },
      consent_audit_trail: {
        consent_logged: isSuccess,
        consent_id: isSuccess ? `cnil_${Math.random().toString(36).substr(2, 9)}` : null,
        storage_location: 'Datacenter Souverain FR (Paris 8e)'
      }
    };

    setSimulationResult(response);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(simulationResult, null, 2));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-2xl border-l-4 border-indigo-500 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-400 font-bold border border-indigo-500/30">
              API Validation Engine Sandbox
            </span>
            <span className="text-xs text-slate-400">Algorithme Luhn SIRET & RegEx E.164 France</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">Simulateur d'Ingestion & Validation de Lead API</h1>
        </div>

        <button
          onClick={handleRunValidation}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 flex items-center gap-2"
        >
          <Play className="w-4 h-4 fill-white" />
          Exécuter la Validation API
        </button>
      </div>

      {/* Main Grid: Request Payload vs Validation Output */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left: Interactive Request Payload Form */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Code className="w-4 h-4 text-blue-400" />
              1. Payload d'Entrée (JSON Ingestion Request)
            </h2>
            <span className="text-[10px] text-slate-400 font-mono">POST /api/v1/leads/ingest</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 font-medium mb-1">Raison Sociale Entreprise</label>
              <input
                type="text"
                value={testPayload.lead.company_name}
                onChange={e => setTestPayload({
                  ...testPayload,
                  lead: { ...testPayload.lead, company_name: e.target.value }
                })}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 font-medium mb-1">N° SIRET (14 chiffres)</label>
                <input
                  type="text"
                  value={testPayload.lead.siret}
                  onChange={e => setTestPayload({
                    ...testPayload,
                    lead: { ...testPayload.lead, siret: e.target.value }
                  })}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Téléphone (+33 / 06 / 07)</label>
                <input
                  type="text"
                  value={testPayload.lead.phone}
                  onChange={e => setTestPayload({
                    ...testPayload,
                    lead: { ...testPayload.lead, phone: e.target.value }
                  })}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-emerald-400 font-mono text-xs"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-400 font-medium mb-1">Email Pro</label>
                <input
                  type="email"
                  value={testPayload.lead.email}
                  onChange={e => setTestPayload({
                    ...testPayload,
                    lead: { ...testPayload.lead, email: e.target.value }
                  })}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-medium mb-1">Code Postal (FR)</label>
                <input
                  type="text"
                  value={testPayload.lead.postal_code}
                  onChange={e => setTestPayload({
                    ...testPayload,
                    lead: { ...testPayload.lead, postal_code: e.target.value }
                  })}
                  className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-white font-mono text-xs"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Real-time Output & Diagnostic Matrix */}
        <div className="glass-panel rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400" />
              2. Réponse du Moteur de Validation (HTTP JSON Output)
            </h2>

            {simulationResult && (
              <button onClick={handleCopyJson} className="p-1 rounded bg-slate-800 text-slate-300 hover:text-white">
                {isCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            )}
          </div>

          {simulationResult ? (
            <div className="space-y-4">
              <div className={`p-3 rounded-xl flex items-center justify-between text-xs font-bold ${
                simulationResult.status_code === 201 
                  ? 'bg-emerald-950/80 border border-emerald-500/40 text-emerald-300' 
                  : 'bg-rose-950/80 border border-rose-500/40 text-rose-300'
              }`}>
                <span>Code Réponse: HTTP {simulationResult.status_code}</span>
                <span>Statut Lead: {simulationResult.status}</span>
              </div>

              <pre className="p-4 bg-slate-950 rounded-xl border border-slate-900 font-mono text-[11px] text-blue-300 overflow-x-auto max-h-[350px]">
                {JSON.stringify(simulationResult, null, 2)}
              </pre>
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 text-xs space-y-3">
              <Terminal className="w-8 h-8 text-slate-600 mx-auto" />
              <p>Cliquez sur "Exécuter la Validation API" pour tester le payload en direct.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
