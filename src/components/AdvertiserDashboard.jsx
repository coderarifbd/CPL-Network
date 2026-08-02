import React, { useState } from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  PauseCircle, 
  PlayCircle, 
  Download, 
  FileText, 
  ShieldAlert, 
  Eye, 
  Filter, 
  Clock, 
  Calendar,
  Building2,
  Phone,
  Mail,
  Check
} from 'lucide-react';
import { INITIAL_LEAD_STREAM, MOCK_CAMPAIGN_DIRECTORY, MOCK_INVOICES } from '../data/mockData';
import { calculateVatAndTotal } from '../utils/validation';

export default function AdvertiserDashboard() {
  const [leads, setLeads] = useState(INITIAL_LEAD_STREAM);
  const [campaigns, setCampaigns] = useState(MOCK_CAMPAIGN_DIRECTORY);
  const [selectedLead, setSelectedLead] = useState(null);
  const [disputeModalOpen, setDisputeModalOpen] = useState(false);
  const [disputeReason, setDisputeReason] = useState('DUPLICATE');
  const [disputeDetails, setDisputeDetails] = useState('');
  const [filterStatus, setFilterStatus] = useState('ALL');

  // Stats calculation
  const totalLeads = leads.length;
  const acceptedLeads = leads.filter(l => l.status === 'ACCEPTED').length;
  const rejectedLeads = leads.filter(l => l.status === 'REJECTED').length;
  const acceptanceRate = totalLeads > 0 ? ((acceptedLeads / totalLeads) * 100).toFixed(1) : 0;
  const totalSpent = leads
    .filter(l => l.status === 'ACCEPTED')
    .reduce((acc, l) => acc + l.cplAmount, 0);

  const handleToggleCampaignStatus = (id) => {
    setCampaigns(campaigns.map(c => {
      if (c.id === id) {
        const nextStatus = c.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
        return { ...c, status: nextStatus };
      }
      return c;
    }));
  };

  const handleOpenDispute = (lead) => {
    setSelectedLead(lead);
    setDisputeModalOpen(true);
  };

  const handleConfirmDispute = () => {
    if (!selectedLead) return;
    setLeads(leads.map(l => {
      if (l.id === selectedLead.id) {
        return {
          ...l,
          status: 'REJECTED',
          rejectionReason: disputeReason,
          rejectionDetails: disputeDetails || 'Contestation manuelle formulée par l\'annonceur.'
        };
      }
      return l;
    }));
    setDisputeModalOpen(false);
    setSelectedLead(null);
    setDisputeDetails('');
  };

  const filteredLeads = filterStatus === 'ALL' 
    ? leads 
    : leads.filter(l => l.status === filterStatus);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 glass-panel p-6 rounded-2xl border-l-4 border-blue-600">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-400 font-bold border border-blue-500/30">
              Espace Annonceur B2B
            </span>
            <span className="text-xs text-slate-400">Raison Sociale: LocaFleet France SAS</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">Tableau de Bord Acheteur & Flux de Leads Live</h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 flex items-center gap-2">
            <Download className="w-3.5 h-3.5" />
            Exporter CSV (Leads)
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-5 rounded-xl space-y-1">
          <div className="text-slate-400 text-xs font-medium">Total Leads Ingestés</div>
          <div className="text-2xl font-black text-white font-mono">{totalLeads}</div>
          <div className="text-[11px] text-emerald-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" /> +12% cette semaine
          </div>
        </div>

        <div className="glass-panel p-5 rounded-xl space-y-1">
          <div className="text-slate-400 text-xs font-medium">Taux d'Acceptation Réseau</div>
          <div className="text-2xl font-black text-emerald-400 font-mono">{acceptanceRate}%</div>
          <div className="text-[11px] text-slate-400">{acceptedLeads} validés / {rejectedLeads} rejetés</div>
        </div>

        <div className="glass-panel p-5 rounded-xl space-y-1">
          <div className="text-slate-400 text-xs font-medium">Budget Validé (CPL HT)</div>
          <div className="text-2xl font-black text-blue-400 font-mono">{totalSpent.toFixed(2)} €</div>
          <div className="text-[11px] text-slate-400">Période : Août 2026</div>
        </div>

        <div className="glass-panel p-5 rounded-xl space-y-1">
          <div className="text-slate-400 text-xs font-medium">Plafond Quotidien Cap</div>
          <div className="text-2xl font-black text-amber-400 font-mono">18 / 50</div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-amber-400 h-full w-[36%] rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Active Campaigns Management */}
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Building2 className="w-4 h-4 text-blue-400" />
            Mes Campagnes Actives & Cap Budgétaire
          </h2>
          <span className="text-xs text-slate-400">Mise en pause automatique dès atteinte du cap</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {campaigns.map(cmp => (
            <div key={cmp.id} className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xs font-bold text-white line-clamp-1">{cmp.title}</h3>
                  <span className="text-[10px] text-slate-400">{cmp.pricingType}</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  cmp.status === 'ACTIVE' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-amber-500/20 text-amber-400'
                }`}>
                  {cmp.status}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">Tarif CPL :</span>
                <strong className="text-emerald-400">{cmp.cplPrice.toFixed(2)} €</strong>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Volume mensuel :</span>
                  <span>{cmp.currentMonthlyLeads} / {cmp.monthlyCap}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(cmp.currentMonthlyLeads / cmp.monthlyCap) * 100}%` }}></div>
                </div>
              </div>

              <button
                onClick={() => handleToggleCampaignStatus(cmp.id)}
                className={`w-full py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                  cmp.status === 'ACTIVE'
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                }`}
              >
                {cmp.status === 'ACTIVE' ? (
                  <><PauseCircle className="w-3.5 h-3.5 text-amber-400" /> Mettre en Pause (Auto-Cap)</>
                ) : (
                  <><PlayCircle className="w-3.5 h-3.5" /> Activer la Campagne</>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Real-time Lead Stream Table */}
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              Flux de Leads en Temps Réel
            </h2>
            <p className="text-xs text-slate-400">Détails des prospects, validation SIRET & traçabilité CNIL</p>
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            {['ALL', 'ACCEPTED', 'REJECTED'].map(st => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium ${
                  filterStatus === st ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {st === 'ALL' ? 'Tous' : st === 'ACCEPTED' ? 'Acceptés' : 'Rejetés'}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Date / Heure</th>
                <th className="py-3 px-4">Prospect / SIRET</th>
                <th className="py-3 px-4">Coordonnées</th>
                <th className="py-3 px-4">Département</th>
                <th className="py-3 px-4">CPL</th>
                <th className="py-3 px-4">Statut</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredLeads.map((lead) => (
                <tr key={lead.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3 px-4 font-mono text-[11px] text-slate-400">
                    {new Date(lead.createdAt).toLocaleString('fr-FR')}
                  </td>

                  <td className="py-3 px-4">
                    <div className="font-bold text-white">{lead.companyName}</div>
                    <div className="text-[11px] text-slate-400 font-mono">SIRET: {lead.siret}</div>
                  </td>

                  <td className="py-3 px-4">
                    <div className="text-slate-200">{lead.firstName} {lead.lastName}</div>
                    <div className="text-[11px] text-slate-400 font-mono">{lead.phone} • {lead.email}</div>
                  </td>

                  <td className="py-3 px-4 text-slate-300 font-medium">
                    {lead.department}
                  </td>

                  <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                    {lead.cplAmount.toFixed(2)} €
                  </td>

                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      lead.status === 'ACCEPTED' 
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                        : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                    }`}>
                      {lead.status === 'ACCEPTED' ? 'VALIDÉ' : `REJETÉ (${lead.rejectionReason})`}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right space-x-2">
                    <button
                      onClick={() => setSelectedLead(lead)}
                      className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                      title="Inspecter le Registre de Consentement CNIL"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    {lead.status === 'ACCEPTED' && (
                      <button
                        onClick={() => handleOpenDispute(lead)}
                        className="px-2 py-1 rounded-lg bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-800 text-[11px] font-semibold"
                      >
                        Contester
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoicing & SEPA Mandates */}
      <div className="glass-panel rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <FileText className="w-4 h-4 text-blue-400" />
          Facturation Mensuelle & Mandat SEPA
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_INVOICES.map(inv => {
            const vatCalc = calculateVatAndTotal(inv.subtotal);
            return (
              <div key={inv.id} className="bg-slate-900/90 border border-slate-800 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-white text-sm">{inv.invoiceNumber}</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    inv.status === 'PAID' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'
                  }`}>
                    {inv.status === 'PAID' ? 'PAYÉE (SEPA)' : 'À PEYER'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs font-mono bg-slate-950 p-3 rounded-lg border border-slate-800">
                  <div>
                    <span className="text-slate-400 text-[10px]">HT :</span>
                    <div className="text-white font-bold">{inv.subtotal.toFixed(2)} €</div>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px]">TVA 20% :</span>
                    <div className="text-slate-300 font-bold">{vatCalc.vatAmount} €</div>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[10px]">TTC :</span>
                    <div className="text-emerald-400 font-bold">{vatCalc.total} €</div>
                  </div>
                </div>

                <div className="text-[11px] text-slate-400 flex items-center justify-between">
                  <span>Période : {inv.period}</span>
                  <span>Échéance : {inv.dueDate}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Inspect Lead Detail / CNIL Audit Modal */}
      {selectedLead && !disputeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-xl w-full rounded-2xl p-6 space-y-6 border border-slate-700">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-emerald-400" />
                Détail Lead & Registre CNIL Horodaté
              </h3>
              <button onClick={() => setSelectedLead(null)} className="text-slate-400 hover:text-white text-xs">Fermer</button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-900 p-4 rounded-xl space-y-2 border border-slate-800">
                <div className="font-bold text-white text-sm">{selectedLead.companyName}</div>
                <div><strong className="text-slate-400">SIRET :</strong> <span className="font-mono text-slate-200">{selectedLead.siret}</span></div>
                <div><strong className="text-slate-400">Prospect :</strong> {selectedLead.firstName} {selectedLead.lastName}</div>
                <div><strong className="text-slate-400">Téléphone :</strong> <span className="font-mono text-emerald-400">{selectedLead.phone}</span></div>
                <div><strong className="text-slate-400">Email :</strong> <span className="font-mono text-slate-200">{selectedLead.email}</span></div>
                <div><strong className="text-slate-400">Besoin exprimé :</strong> {selectedLead.details}</div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl space-y-2 border border-slate-800 font-mono text-[11px]">
                <div className="text-xs font-bold text-blue-400 font-sans border-b border-slate-800 pb-1">Preuve d'Opt-in CNIL</div>
                <div><strong>Consent Version :</strong> {selectedLead.consentVersion}</div>
                <div><strong>Opt-in URL :</strong> {selectedLead.optInUrl}</div>
                <div><strong>IP Address :</strong> {selectedLead.ipAddress}</div>
                <div><strong>Horodatage UTC :</strong> {selectedLead.createdAt}</div>
              </div>
            </div>

            <button onClick={() => setSelectedLead(null)} className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs">
              Fermer l'Inspection
            </button>
          </div>
        </div>
      )}

      {/* Dispute Modal */}
      {disputeModalOpen && selectedLead && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-md w-full rounded-2xl p-6 space-y-6 border border-rose-900/50">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400" />
                Contester un Lead ({selectedLead.companyName})
              </h3>
              <button onClick={() => setDisputeModalOpen(false)} className="text-slate-400 hover:text-white text-xs">Annuler</button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Motif du Rejet (Conforme CGV HexaLead)</label>
                <select
                  value={disputeReason}
                  onChange={(e) => setDisputeReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                >
                  <option value="DUPLICATE">Doublon interne (Prospect déjà contacté sous 60j)</option>
                  <option value="INVALID_PHONE">Numéro de téléphone inassigné / Invalide</option>
                  <option value="INVALID_SIRET">Numéro SIRET fermé ou inexistant</option>
                  <option value="OUT_OF_GEO">Hors Zone Géographique ciblée</option>
                  <option value="UNREACHABLE">Injoignable après 5 tentatives téléphoniques</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Précisions complémentaires</label>
                <textarea
                  rows={3}
                  value={disputeDetails}
                  onChange={(e) => setDisputeDetails(e.target.value)}
                  placeholder="Expliquez brièvement le motif du rejet..."
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"
                ></textarea>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button onClick={() => setDisputeModalOpen(false)} className="w-1/2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs">
                Annuler
              </button>
              <button onClick={handleConfirmDispute} className="w-1/2 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs shadow-lg shadow-rose-600/30">
                Confirmer le Rejet
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
