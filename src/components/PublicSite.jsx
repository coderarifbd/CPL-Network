import React, { useState } from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Building2, 
  Truck, 
  HardHat, 
  Warehouse, 
  Sun, 
  Zap, 
  Lock, 
  Sliders, 
  TrendingUp, 
  Users, 
  ChevronRight, 
  FileText, 
  Terminal, 
  Send,
  HelpCircle,
  Clock,
  Sparkles,
  BarChart3,
  Check
} from 'lucide-react';
import { INITIAL_VERTICALS } from '../data/mockData';
import { validateFrenchPhone, validateSIRET, validateEmail } from '../utils/validation';

export default function PublicSite({ activeTab, setActiveTab, setCurrentMode }) {
  // Dynamic Quote / Lead Form Simulator state for Public Landing Page
  const [selectedVertical, setSelectedVertical] = useState('lld-utilitaires');
  const [formData, setFormData] = useState({
    companyName: '',
    siret: '',
    fullName: '',
    email: '',
    phone: '',
    postalCode: '',
    vehicleType: 'Fourgon compact (3-5 m³)',
    fleetSize: '2 à 5 véhicules',
    durationMonths: '36 mois',
    equipmentType: 'Mini-pelle / Pelleteuse (> 8T)',
    surfaceRequired: '200 à 500 m²',
    consentChecked: true
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formValidationErrors, setFormValidationErrors] = useState({});

  const currentVerticalObj = INITIAL_VERTICALS.find(v => v.id === selectedVertical) || INITIAL_VERTICALS[0];

  const handleSimulateSubmit = (e) => {
    e.preventDefault();
    const errors = {};
    
    if (!formData.companyName) errors.companyName = 'Nom d\'entreprise requis';
    
    const siretRes = validateSIRET(formData.siret);
    if (!siretRes.isValid) errors.siret = siretRes.reason;

    const phoneRes = validateFrenchPhone(formData.phone);
    if (!phoneRes.isValid) errors.phone = phoneRes.reason;

    const emailRes = validateEmail(formData.email);
    if (!emailRes.isValid) errors.email = emailRes.reason;

    if (!formData.postalCode || formData.postalCode.length !== 5) errors.postalCode = 'Code postal à 5 chiffres attendu';

    if (Object.keys(errors).length > 0) {
      setFormValidationErrors(errors);
      return;
    }

    setFormValidationErrors({});
    setFormSubmitted(true);
  };

  return (
    <div className="min-h-screen space-y-16 py-8">

      {/* 1. HOMEPAGE (ACCUEIL) */}
      {activeTab === 'accueil' && (
        <>
          {/* HERO SECTION */}
          <section className="relative overflow-hidden pt-8 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            {/* Background Glow */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Value Prop */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Nouveau Réseau de Performance B2B France</span>
                </div>

                <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
                  Le premier réseau français d'acquisition de leads B2B au <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400 bg-clip-text text-transparent">Coût Par Lead (CPL)</span>.
                </h1>

                <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
                  "Nous connectons les entreprises en quête d'opportunités clients qualifiées avec des éditeurs capables de les générer. <strong className="text-white font-semibold">Facturation uniquement au prospect validé (CPL).</strong>"
                </p>

                {/* Key Benefits Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="glass-panel p-4 rounded-xl space-y-1">
                    <div className="text-emerald-400 font-extrabold text-xl">100% CPL</div>
                    <div className="text-xs font-medium text-slate-300">Aucun frais fixe ni abonnement</div>
                  </div>
                  <div className="glass-panel p-4 rounded-xl space-y-1">
                    <div className="text-blue-400 font-extrabold text-xl">CNIL 2026</div>
                    <div className="text-xs font-medium text-slate-300">Opt-in strict & traçabilité IP</div>
                  </div>
                  <div className="glass-panel p-4 rounded-xl space-y-1">
                    <div className="text-indigo-400 font-extrabold text-xl">API Live</div>
                    <div className="text-xs font-medium text-slate-300">Contrôle SIRET & Dédoublonnage</div>
                  </div>
                </div>

                {/* Hero Actions */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                  <button
                    onClick={() => setActiveTab('onboarding-annonceur')}
                    className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-semibold text-sm shadow-xl shadow-blue-600/25 flex items-center justify-center gap-2 transition-all"
                  >
                    Demander un Accès Annonceur
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentMode('sandbox')}
                    className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-sm flex items-center justify-center gap-2 transition-all"
                  >
                    <Terminal className="w-4 h-4 text-blue-400" />
                    Tester le Moteur de Validation API
                  </button>
                </div>
              </div>

              {/* Right Column: Live Interactive Vertical Form Simulator */}
              <div className="lg:col-span-5">
                <div className="glass-panel rounded-2xl p-6 sm:p-8 shadow-2xl relative">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                    <div>
                      <h3 className="text-base font-bold text-white flex items-center gap-2">
                        <Sliders className="w-4 h-4 text-blue-400" />
                        Simulateur de Qualification Lead
                      </h3>
                      <p className="text-xs text-slate-400">Démonstration de formulaire dynamique B2B</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-semibold border border-emerald-500/30">
                      Conforme CNIL
                    </span>
                  </div>

                  {/* Vertical Selector Tabs */}
                  <div className="grid grid-cols-3 gap-2 mb-6">
                    {INITIAL_VERTICALS.slice(0, 3).map(v => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => { setSelectedVertical(v.id); setFormSubmitted(false); setFormValidationErrors({}); }}
                        className={`p-2 rounded-xl text-xs font-semibold transition-all text-center ${
                          selectedVertical === v.id
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                            : 'bg-slate-800/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                        }`}
                      >
                        {v.name.split(' ')[0]}
                      </button>
                    ))}
                  </div>

                  {/* Dynamic Form */}
                  {formSubmitted ? (
                    <div className="bg-emerald-950/60 border border-emerald-500/40 rounded-xl p-6 text-center space-y-4">
                      <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h4 className="text-base font-bold text-white">Prospect Qualifié avec Succès !</h4>
                      <div className="text-xs text-slate-300 space-y-1 text-left bg-slate-900/80 p-3 rounded-lg border border-slate-800">
                        <div><strong className="text-slate-400">Entreprise :</strong> {formData.companyName}</div>
                        <div><strong className="text-slate-400">SIRET Validé :</strong> {formData.siret}</div>
                        <div><strong className="text-slate-400">Téléphone E.164 :</strong> {formData.phone}</div>
                        <div><strong className="text-slate-400">Statut Lead :</strong> <span className="text-emerald-400 font-semibold">VALIDÉ (CPL 55.00 €)</span></div>
                      </div>
                      <button
                        onClick={() => setFormSubmitted(false)}
                        className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                      >
                        Tester une autre demande
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSimulateSubmit} className="space-y-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1">Raison Sociale (Nom Entreprise)</label>
                        <input
                          type="text"
                          placeholder="ex: BTP Bâtiment SAS"
                          value={formData.companyName}
                          onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                        />
                        {formValidationErrors.companyName && <p className="text-[11px] text-rose-400 mt-1">{formValidationErrors.companyName}</p>}
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-slate-300 mb-1">N° SIRET (14 chiffres)</label>
                          <input
                            type="text"
                            placeholder="73282932000074"
                            value={formData.siret}
                            onChange={e => setFormData({ ...formData, siret: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                          />
                          {formValidationErrors.siret && <p className="text-[11px] text-rose-400 mt-1">{formValidationErrors.siret}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-300 mb-1">Téléphone Pro (+33)</label>
                          <input
                            type="text"
                            placeholder="06 12 34 56 78"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                          />
                          {formValidationErrors.phone && <p className="text-[11px] text-rose-400 mt-1">{formValidationErrors.phone}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-slate-300 mb-1">Email Professionnel</label>
                          <input
                            type="email"
                            placeholder="dirigeant@societe.fr"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
                          />
                          {formValidationErrors.email && <p className="text-[11px] text-rose-400 mt-1">{formValidationErrors.email}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-300 mb-1">Code Postal</label>
                          <input
                            type="text"
                            placeholder="69003"
                            value={formData.postalCode}
                            onChange={e => setFormData({ ...formData, postalCode: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono"
                          />
                          {formValidationErrors.postalCode && <p className="text-[11px] text-rose-400 mt-1">{formValidationErrors.postalCode}</p>}
                        </div>
                      </div>

                      {/* Opt-in Consent Box (Strict un-ticked by default / CNIL rule) */}
                      <div className="pt-2">
                        <label className="flex items-start gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={formData.consentChecked}
                            onChange={e => setFormData({ ...formData, consentChecked: e.target.checked })}
                            className="mt-0.5 rounded bg-slate-900 border-slate-700 text-blue-600 focus:ring-blue-500"
                          />
                          <span className="text-[11px] text-slate-400 leading-snug">
                            J'accepte d'être recontacté par HexaLead Performance et ses partenaires agréés. Traçabilité Horodatée & IP enregistrée conformément au RGPD.
                          </span>
                        </label>
                      </div>

                      <button
                        type="submit"
                        disabled={!formData.consentChecked}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-blue-600/20 disabled:opacity-50 transition-all"
                      >
                        Soumettre et Tester la Validation en Direct →
                      </button>
                    </form>
                  )}
                </div>
              </div>

            </div>
          </section>

          {/* VERTICALS ARCHITECTURE OVERVIEW */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-slate-800/60">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">Secteurs B2B Stratégiques</span>
              <h2 className="text-3xl font-extrabold text-white">Des formulaires multi-attributs adaptés à vos métiers.</h2>
              <p className="text-sm text-slate-400">
                Nos formulaires capturent exactement les critères de qualification requis par votre force commerciale.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {INITIAL_VERTICALS.map((vertical) => (
                <div key={vertical.id} className="glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                        {vertical.id === 'lld-utilitaires' && <Truck className="w-5 h-5" />}
                        {vertical.id === 'materiel-industriel' && <HardHat className="w-5 h-5" />}
                        {vertical.id === 'stockage-logistique' && <Warehouse className="w-5 h-5" />}
                        {vertical.id === 'solaire-photovoltaique-b2b' && <Sun className="w-5 h-5" />}
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {vertical.badge}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white mb-2">{vertical.name}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">{vertical.description}</p>
                  </div>

                  <div className="border-t border-slate-800/80 pt-4 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Tarif CPL moyen :</span>
                      <strong className="text-emerald-400 font-mono font-bold">{vertical.cplRange}</strong>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Taux d'acceptation :</span>
                      <strong className="text-blue-400 font-mono font-bold">{vertical.avgConversionRate}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CPL PRICING ENGINE & BUSINESS LOGIC SECTION */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-blue-900/40 relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
                    Moteur de Tarification CPL Flexible
                  </div>
                  <h2 className="text-3xl font-extrabold text-white">
                    Modèles de prix sur-mesure pour chaque campagne.
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    Ajustez votre coût d'acquisition en fonction de la maturité des prospects et de vos exigences géographiques.
                  </p>

                  <div className="space-y-4 pt-2">
                    {[
                      { title: 'Fixed & Variable CPL', desc: 'Tarif fixe par lead qualifié ou ajusté selon le volume d\'informations collectées.' },
                      { title: 'Grille par Palier (Tiered Pricing)', desc: 'Tarif dégressif ou incitatif par tranche de volume (ex: 1-100 leads = 55€, 101-500 leads = 45€).' },
                      { title: 'Contrôle par Région & Département', desc: 'Ciblage précis au département français près pour optimiser vos équipes commerciales terrain.' },
                      { title: 'Plafonnement Cap Quotidien & Mensuel', desc: 'Mise en pause automatique des campagnes dès que votre budget maximal est atteint.' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white">{item.title}</h4>
                          <p className="text-xs text-slate-400">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-900/90 rounded-2xl p-6 border border-slate-800 space-y-6">
                  <h3 className="text-sm font-bold text-white flex items-center justify-between">
                    <span>Simulateur de Budget CPL Mensuel</span>
                    <BarChart3 className="w-4 h-4 text-blue-400" />
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs text-slate-300 mb-1">
                        <span>Volume de Leads Visé :</span>
                        <strong className="text-blue-400 font-mono">150 leads / mois</strong>
                      </div>
                      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="w-[60%] h-full bg-blue-600 rounded-full"></div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                        <div className="text-slate-400">Prix Moyen par Lead</div>
                        <div className="text-lg font-bold text-white font-mono mt-1">55.00 €</div>
                      </div>
                      <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                        <div className="text-slate-400">Budget HT Mensuel</div>
                        <div className="text-lg font-bold text-emerald-400 font-mono mt-1">8 250.00 €</div>
                      </div>
                    </div>

                    <div className="text-[11px] text-slate-400 bg-blue-950/40 border border-blue-900/50 p-3 rounded-xl">
                      💡 <strong>Garantie HexaLead :</strong> Seuls les leads vérifiés et libres de tout doublon sous 60 jours sont facturés. Facture mensuelle avec TVA 20% amortissable.
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </section>
        </>
      )}

      {/* 2. POUR LES ANNONCEURS */}
      {activeTab === 'annonceurs' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">Pour les Acheteurs de Leads & Annonceurs B2B</span>
            <h1 className="text-4xl font-extrabold text-white">Développez vos ventes avec des prospects 100% qualifiés et exclusifs.</h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Dites adieu aux budgets média gaspillés au CPC ou au CPM. Avec HexaLead Performance, vous ne payez que lorsque nous vous fournissons une opportunité commerciale réelle et conforme.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-6 rounded-2xl space-y-3">
              <div className="w-12 h-12 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center font-bold text-lg">01</div>
              <h3 className="text-base font-bold text-white">0 Commitment & Total Control</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Définissez vos plafonds quotidiens et mensuels. Mettez en pause vos campagnes en un clic à tout moment depuis votre dashboard.
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-600/10 text-emerald-400 flex items-center justify-center font-bold text-lg">02</div>
              <h3 className="text-base font-bold text-white">Garantie Anti-Doublon 60 Jours</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Notre algorithme de dédoublonnage en temps réel vérifie l'email et le téléphone par rapport à votre historique de campagne.
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl space-y-3">
              <div className="w-12 h-12 rounded-xl bg-indigo-600/10 text-indigo-400 flex items-center justify-center font-bold text-lg">03</div>
              <h3 className="text-base font-bold text-white">Interface de Contestation Simplifiée</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Un lead ne respecte pas les critères d'éligibilité définis ? Contestez-le sous 5 jours ouvrés directement depuis votre espace annonceur.
              </p>
            </div>
          </div>

          <div className="text-center pt-6">
            <button
              onClick={() => setActiveTab('onboarding-annonceur')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600 text-white font-bold text-sm shadow-xl shadow-blue-600/30 transition-all"
            >
              Ouvrir un Compte Annonceur →
            </button>
          </div>
        </section>
      )}

      {/* 3. POUR LES ÉDITEURS */}
      {activeTab === 'editeurs' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase">Pour les Éditeurs, Médias & Affiliés B2B</span>
            <h1 className="text-4xl font-extrabold text-white">Monétisez votre trafic B2B aux meilleurs tarifs CPL de France.</h1>
            <p className="text-slate-300 text-sm leading-relaxed">
              Accédez directement aux budgets d'annonceurs premium dans l'automobile, le BTP et la logistique. API temps réel, taux de validation transparents et virements bancaires garantis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-6 rounded-2xl space-y-3">
              <Zap className="w-8 h-8 text-emerald-400" />
              <h3 className="text-base font-bold text-white">Paiements Rapides SEPA</h3>
              <p className="text-xs text-slate-400">
                Facturation automatisée et règlements par virement bancaire sous 15 jours fin de mois dès 250 € validés.
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl space-y-3">
              <Terminal className="w-8 h-8 text-blue-400" />
              <h3 className="text-base font-bold text-white">Webhooks & API REST Native</h3>
              <p className="text-xs text-slate-400">
                Poussez vos leads en direct via nos endpoints REST sécurisés avec retour immédiat des erreurs de validation (format téléphone, SIRET).
              </p>
            </div>
            <div className="glass-card p-6 rounded-2xl space-y-3">
              <ShieldCheck className="w-8 h-8 text-indigo-400" />
              <h3 className="text-base font-bold text-white">Transparence des Rejets</h3>
              <p className="text-xs text-slate-400">
                Chaque rejet fait l'objet d'un motif précis (doublon, SIRET invalide). Taux de validation réseau moyen de 94.8%.
              </p>
            </div>
          </div>

          <div className="text-center pt-6">
            <button
              onClick={() => setActiveTab('onboarding-editeur')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 transition-all"
            >
              Rejoindre le Réseau Éditeurs →
            </button>
          </div>
        </section>
      )}

      {/* 4. SOLUTIONS DE GÉNÉRATION DE LEADS */}
      {activeTab === 'solutions' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">Solutions Technologiques</span>
            <h1 className="text-3xl font-extrabold text-white">Une suite d'outils d'acquisition conçue pour l'entreprise.</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-panel p-8 rounded-2xl space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-blue-400" />
                Formulaires Multi-Attributs Sur-Mesure
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Nos formulaires dynamically s'adaptent à votre verticale métiers : type de véhicules utilitaires, surface m² d'entrepôt logistique ou tonnage d'engins de chantier.
              </p>
            </div>
            <div className="glass-panel p-8 rounded-2xl space-y-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-emerald-400" />
                Routage & Synchronisation CRM Temps Réel
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Livraison instantanée dans votre CRM (HubSpot, Salesforce, Pipedrive) par Webhook sécurisé dès la validation du consentement du prospect.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* 5. SECTEURS D'ACTIVITÉ */}
      {activeTab === 'secteurs' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">Secteurs B2B Prioritaires</span>
            <h1 className="text-3xl font-extrabold text-white">Expertise sectorielle France-First.</h1>
          </div>

          <div className="space-y-8">
            {INITIAL_VERTICALS.map((v, i) => (
              <div key={v.id} className="glass-panel rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-3 max-w-2xl">
                  <span className="px-2.5 py-1 rounded bg-blue-500/20 text-blue-400 font-semibold text-xs border border-blue-500/30">
                    Verticale #{i + 1}
                  </span>
                  <h3 className="text-xl font-bold text-white">{v.name}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{v.description}</p>
                </div>
                <div className="text-right space-y-2 shrink-0">
                  <div className="text-xs text-slate-400">Fourchette CPL Validé</div>
                  <div className="text-2xl font-black text-emerald-400 font-mono">{v.cplRange}</div>
                  <button
                    onClick={() => setActiveTab('onboarding-annonceur')}
                    className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
                  >
                    Lancer une Campagne
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. COMMENT ÇA MARCHE */}
      {activeTab === 'comment-ca-marche' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">Processus de Qualité en 4 Étapes</span>
            <h1 className="text-3xl font-extrabold text-white">Du clic sur l'offre au prospect dans votre CRM.</h1>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { num: '01', title: 'Capture Opt-in', desc: 'Formulaire conforme CNIL hébergé sur média partenaire autorisé.' },
              { num: '02', title: 'Validation API', desc: 'Contrôle immédiat du SIRET INSEE, téléphone français E.164 et email.' },
              { num: '03', title: 'Dédoublonnage', desc: 'Vérification dans la fenêtre de 60 jours pour éliminer les récurrences.' },
              { num: '04', title: 'Livraison CRM', desc: 'Transmission instantanée par Webhook et attribution au CPL agréé.' }
            ].map(step => (
              <div key={step.num} className="glass-card p-6 rounded-2xl space-y-3 relative">
                <div className="text-3xl font-black text-blue-500/40">{step.num}</div>
                <h3 className="text-base font-bold text-white">{step.title}</h3>
                <p className="text-xs text-slate-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 7. QUALITÉ & CONFORMITÉ CNIL / RGPD */}
      {activeTab === 'conformite' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          <div className="glass-panel p-8 sm:p-12 rounded-3xl space-y-6">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-10 h-10 text-emerald-400" />
              <div>
                <h1 className="text-3xl font-extrabold text-white">100% Conforme aux Directives CNIL & RGPD</h1>
                <p className="text-xs text-slate-400">Transparence absolue et traçabilité pour chaque lead généré</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 text-xs text-slate-300">
              <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-white text-sm">✓ Opt-in Strict Explicite</h4>
                <p className="text-slate-400">Aucune case pré-cochée. Consentement recueilli avec le texte exact précisant le destinataire des données.</p>
              </div>
              <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-white text-sm">✓ Registre d'Audit Horodaté</h4>
                <p className="text-slate-400">Chaque lead enregistre l'adresse IP source, l'User-Agent, l'URL exacte d’opt-in et l'horodatage UTC ISO-8601.</p>
              </div>
              <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-white text-sm">✓ Gestion des Droits (DSAR)</h4>
                <p className="text-slate-400">Processus automatisé d'exercice du droit d'accès et du droit à l'oubli sous 72h ouvrées.</p>
              </div>
              <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-white text-sm">✓ Hébergement Souverain</h4>
                <p className="text-slate-400">Bases de données et sauvegardes hébergées exclusivement en France (Datacenters certifiés ISO 27001).</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 8. TECHNOLOGIE & API */}
      {activeTab === 'technologie' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-bold text-blue-400 tracking-wider uppercase">Infrastructure & API</span>
            <h1 className="text-3xl font-extrabold text-white">Une API REST conçue pour les développeurs.</h1>
          </div>

          <div className="glass-panel p-6 sm:p-8 rounded-2xl font-mono text-xs space-y-4">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-3">
              <span>POST /api/v1/leads/ingest</span>
              <span className="text-emerald-400 font-bold">HTTPS REST API</span>
            </div>
            <pre className="text-blue-300 overflow-x-auto p-4 bg-slate-950 rounded-xl border border-slate-900">
{`{
  "campaign_id": "cmp_8f9a2b1c-4d5e-6f7a-8b9c-0d1e2f3a4b5c",
  "lead": {
    "first_name": "Jean-Pierre",
    "last_name": "Dupont",
    "email": "jp.dupont@construction-batiment.fr",
    "phone": "0612345678",
    "company_name": "Dupont Bâtiment SAS",
    "siret": "73282932000074",
    "postal_code": "69003"
  },
  "consent": {
    "consent_version": "v2.4-CNIL-2026",
    "opt_in_url": "https://media-partenaire.fr/devis",
    "ip_address": "195.154.122.45"
  }
}`}
            </pre>
          </div>
        </section>
      )}

      {/* 9. À PROPOS */}
      {activeTab === 'a-propos' && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-center max-w-3xl">
          <h1 className="text-3xl font-extrabold text-white">À Propos d'HexaLead Performance</h1>
          <p className="text-slate-300 text-sm leading-relaxed">
            Fondé à Paris en 2026, HexaLead Performance est un réseau d'acquisition client B2B indépendant dédié aux entreprises françaises. Notre mission est de simplifier l'accès aux opportunités d'affaires qualifiées avec un modèle fondé à 100% sur la confiance et la rémunération au résultat (CPL).
          </p>
        </section>
      )}

      {/* 10. CONTACT */}
      {activeTab === 'contact' && (
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-extrabold text-white">Contactez nos Équipes</h1>
            <p className="text-slate-400 text-xs">Basés à Paris 8e • Réponse garantie sous 4 heures ouvrées</p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); alert('Message transmis avec succès à l\'équipe HexaLead !'); }} className="glass-panel p-8 rounded-2xl space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Prénom & Nom</label>
                <input type="text" required className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white" />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Email Pro</label>
                <input type="email" required className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white" />
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">Sujet de votre demande</label>
              <select className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white">
                <option>Ouverture Compte Annonceur</option>
                <option>Candidature Réseau Éditeur</option>
                <option>Question Conformité RGPD / CNIL</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-slate-300 mb-1">Message</label>
              <textarea rows={4} required className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white"></textarea>
            </div>
            <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs">
              Envoyer le Message →
            </button>
          </form>
        </section>
      )}

      {/* 11. FORMULAIRES D'INSCRIPTION (ONBOARDING) */}
      {(activeTab === 'onboarding-annonceur' || activeTab === 'onboarding-editeur') && (
        <section className="max-w-2xl mx-auto px-4 py-12">
          <div className="glass-panel p-8 rounded-3xl space-y-6">
            <div className="text-center space-y-2">
              <span className="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold border border-blue-500/30">
                {activeTab === 'onboarding-annonceur' ? 'Compte Annonceur' : 'Candidature Éditeur'}
              </span>
              <h1 className="text-2xl font-extrabold text-white">
                {activeTab === 'onboarding-annonceur' ? 'Inscrire votre Entreprise' : 'Devenir Éditeur Partenaire'}
              </h1>
              <p className="text-xs text-slate-400">Validation des accès sous 24h ouvrées après vérification SIRET</p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); alert('Candidature enregistrée ! Notre équipe vous recontactera sous 24h.'); }} className="space-y-4">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Raison Sociale Entreprise *</label>
                <input type="text" required placeholder="Societe SAS" className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">SIRET / SIREN *</label>
                  <input type="text" required placeholder="14 chiffres" className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white font-mono" />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">N° TVA Intracommunautaire</label>
                  <input type="text" placeholder="FR12345678901" className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white font-mono" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Nom du Responsable *</label>
                  <input type="text" required className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white" />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Téléphone Direct *</label>
                  <input type="text" required placeholder="06 12 34 56 78" className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-white font-mono" />
                </div>
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 text-white text-xs font-bold shadow-lg shadow-blue-600/30">
                Soumettre la Candidature →
              </button>
            </form>
          </div>
        </section>
      )}

      {/* 12. ZONE LÉGALE */}
      {activeTab === 'legale' && (
        <section className="max-w-4xl mx-auto px-4 py-12 space-y-8 text-xs text-slate-300">
          <div className="glass-panel p-8 rounded-3xl space-y-6">
            <h1 className="text-2xl font-extrabold text-white border-b border-slate-800 pb-4">Zone Légale & Directives CNIL</h1>
            
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white">1. Mentions Légales</h3>
              <p className="text-slate-400">
                HexaLead Performance SAS, Société par Actions Simplifiée au capital de 50 000 €, immatriculée au RCS de Paris sous le numéro 912 345 678. Siège social : 42 Rue du Faubourg Saint-Honoré, 75008 Paris. Directrice de la publication : Équipe de Direction HexaLead.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-white">2. Politique de Confidentialité & DPA</h3>
              <p className="text-slate-400">
                Conformément au Règlement Général sur la Protection des Données (RGPD - UE 2016/679) et à la loi Informatique et Libertés du 6 janvier 1978 modifiée, les données à caractère personnel collectées font l'objet d'un traitement automatisé aux fins d'intermédiation commerciale B2B.
              </p>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
