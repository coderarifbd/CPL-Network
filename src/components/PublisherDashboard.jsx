import React, { useState } from 'react';
import { 
  Users, 
  DollarSign, 
  CheckCircle2, 
  TrendingUp, 
  Terminal, 
  Copy, 
  Check, 
  Filter, 
  Search, 
  ExternalLink,
  ShieldCheck,
  Zap,
  Building2,
  Lock
} from 'lucide-react';
import { MOCK_CAMPAIGN_DIRECTORY } from '../data/mockData';

export default function PublisherDashboard() {
  const [apiKeyCopied, setApiKeyCopied] = useState(false);
  const [selectedVerticalFilter, setSelectedVerticalFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedCampaigns, setAppliedCampaigns] = useState({});

  const publisherStats = {
    pendingEarnings: 1420.00,
    approvedBalance: 3850.00,
    paidBalance: 14900.00,
    leadsGenerated: 142,
    acceptanceRate: 95.8
  };

  const handleCopyApiKey = () => {
    navigator.clipboard.writeText('hexapub_live_98a72b1c4d5e6f7a8b9c0d1e2f3a4b5c');
    setApiKeyCopied(true);
    setTimeout(() => setApiKeyCopied(false), 2000);
  };

  const handleApplyCampaign = (id) => {
    setAppliedCampaigns(prev => ({ ...prev, [id]: true }));
  };

  const filteredCampaigns = MOCK_CAMPAIGN_DIRECTORY.filter(cmp => {
    const matchesVertical = selectedVerticalFilter === 'ALL' || cmp.verticalId === selectedVerticalFilter;
    const matchesSearch = cmp.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          cmp.advertiser.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesVertical && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 rounded-2xl border-l-4 border-emerald-500">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
              Espace Éditeur Média & Affilié
            </span>
            <span className="text-xs text-slate-400">Raison Sociale: B2B Media Performance Ltd</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">Catalogue de Campagnes CPL & Solde des Gains</h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white shadow-lg shadow-emerald-600/20">
            Demander un Virement SEPA (Dès 250 €)
          </button>
        </div>
      </div>

      {/* Financial Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-xl space-y-1">
          <div className="text-slate-400 text-xs font-medium">Solde Approuvé (En Attente de Virement)</div>
          <div className="text-2xl font-black text-emerald-400 font-mono">{publisherStats.approvedBalance.toFixed(2)} €</div>
          <div className="text-[11px] text-slate-400">Paiement SEPA sous 15 jours</div>
        </div>

        <div className="glass-panel p-5 rounded-xl space-y-1">
          <div className="text-slate-400 text-xs font-medium">Gains En cours de Qualification</div>
          <div className="text-2xl font-black text-blue-400 font-mono">{publisherStats.pendingEarnings.toFixed(2)} €</div>
          <div className="text-[11px] text-slate-400">28 leads en cours de contrôle</div>
        </div>

        <div className="glass-panel p-5 rounded-xl space-y-1">
          <div className="text-slate-400 text-xs font-medium">Cumul Déjà Payé</div>
          <div className="text-2xl font-black text-slate-200 font-mono">{publisherStats.paidBalance.toFixed(2)} €</div>
          <div className="text-[11px] text-slate-400">12 virements effectués</div>
        </div>

        <div className="glass-panel p-5 rounded-xl space-y-1">
          <div className="text-slate-400 text-xs font-medium">Taux d'Acceptation Moyen</div>
          <div className="text-2xl font-black text-emerald-400 font-mono">{publisherStats.acceptanceRate}%</div>
          <div className="text-[11px] text-slate-400">Réseau France B2B</div>
        </div>
      </div>

      {/* API Key Credentials */}
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-400" />
            Clé d'API & Endpoint Ingestion Live
          </h2>
          <span className="text-xs text-slate-400">Authentification HTTP Header : X-Publisher-API-Key</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="bg-slate-900 p-4 rounded-xl space-y-2 border border-slate-800">
            <div className="text-slate-400 font-semibold">Votre Clé d'API Éditeur Secrète :</div>
            <div className="flex items-center justify-between bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono text-emerald-400">
              <span>hexapub_live_98a72b1c4d5e6f7a8b9c0d1e2f3a4b5c</span>
              <button onClick={handleCopyApiKey} className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300">
                {apiKeyCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="bg-slate-900 p-4 rounded-xl space-y-2 border border-slate-800">
            <div className="text-slate-400 font-semibold">URL Endpoint POST Ingestion :</div>
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 font-mono text-blue-400 truncate">
              https://api.hexalead-performance.fr/v1/leads/ingest
            </div>
          </div>
        </div>
      </div>

      {/* Campaign Directory */}
      <div className="glass-panel rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-400" />
              Catalogue de Campagnes Disponibles (Offres CPL France)
            </h2>
            <p className="text-xs text-slate-400">Consultez les conditions de conversion, règles d'éligibilité et rémunération au CPL</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Rechercher une campagne..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="pl-9 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <select
              value={selectedVerticalFilter}
              onChange={e => setSelectedVerticalFilter(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
            >
              <option value="ALL">Tous les secteurs</option>
              <option value="lld-utilitaires">LLD Utilitaires</option>
              <option value="materiel-industriel">Matériel BTP</option>
              <option value="stockage-logistique">Stockage Logistique</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCampaigns.map(cmp => {
            const isApplied = appliedCampaigns[cmp.id];
            return (
              <div key={cmp.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 font-semibold text-[10px] border border-blue-500/30">
                      ID: {cmp.id}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Acceptation: {cmp.approvalRate}%</span>
                  </div>

                  <h3 className="text-sm font-bold text-white leading-snug">{cmp.title}</h3>
                  <div className="text-xs text-slate-400">Annonceur : <strong className="text-slate-200">{cmp.advertiser}</strong></div>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-900 text-xs space-y-1.5">
                    <div className="flex justify-between font-mono">
                      <span className="text-slate-400">Tarif CPL :</span>
                      <strong className="text-emerald-400 font-bold text-sm">{cmp.cplPrice.toFixed(2)} € / lead</strong>
                    </div>
                    <div className="text-[11px] text-slate-400">
                      <strong>Sources autorisées :</strong> {cmp.allowedTraffic.join(', ')}
                    </div>
                  </div>

                  <div className="text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800">
                    <strong>Règles de qualification :</strong> {cmp.qualificationRules}
                  </div>
                </div>

                <button
                  onClick={() => handleApplyCampaign(cmp.id)}
                  disabled={isApplied}
                  className={`w-full py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center justify-center gap-1.5 ${
                    isApplied 
                      ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20'
                  }`}
                >
                  {isApplied ? (
                    <><Check className="w-4 h-4" /> Accès Autorisé (Flux API Ouvert)</>
                  ) : (
                    'Postuler à cette Campagne →'
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
