import React, { useState } from 'react';
import { 
  Building2, 
  ShieldCheck, 
  Terminal, 
  TrendingUp, 
  Users, 
  ChevronDown, 
  Menu, 
  X, 
  Sparkles,
  ArrowRight,
  Monitor
} from 'lucide-react';

export default function Header({ 
  currentMode, 
  setCurrentMode, 
  activeTab, 
  setActiveTab 
}) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isWorkspaceDropdownOpen, setIsWorkspaceDropdownOpen] = useState(false);

  const workspaceModes = [
    {
      id: 'public',
      label: 'Site Corporate Public',
      sublabel: 'Présentation, Offres CPL, Conformité CNIL',
      icon: Building2,
      badge: 'Public'
    },
    {
      id: 'advertiser',
      label: 'Espace Annonceur',
      sublabel: 'Flux de leads live, budgets & litiges',
      icon: TrendingUp,
      badge: 'Client B2B'
    },
    {
      id: 'publisher',
      label: 'Espace Éditeur',
      sublabel: 'Catalogue de campagnes & virements SEPA',
      icon: Users,
      badge: 'Média'
    },
    {
      id: 'sandbox',
      label: 'Simulateur API Validation',
      sublabel: 'Testeur SIRET, Téléphone E.164 & CNIL',
      icon: Terminal,
      badge: 'API Sandbox'
    }
  ];

  const currentModeInfo = workspaceModes.find(m => m.id === currentMode);

  const navItems = [
    { id: 'accueil', label: 'Accueil' },
    { id: 'annonceurs', label: 'Annonceurs' },
    { id: 'editeurs', label: 'Éditeurs' },
    { id: 'solutions', label: 'Solutions' },
    { id: 'secteurs', label: 'Secteurs' },
    { id: 'conformite', label: 'Qualité CNIL' },
    { id: 'technologie', label: 'Technologie & API' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#080D1A]/90 backdrop-blur-md border-b border-slate-800/80">
      
      {/* Top Announcement Bar */}
      <div className="bg-slate-950/80 border-b border-slate-800/50 py-1.5 px-4 text-[11px] text-slate-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-semibold text-blue-400">
              <span className="text-xs">🇫🇷</span> France-First Network
            </span>
            <span className="text-slate-700">•</span>
            <span className="inline-flex items-center gap-1 text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              100% Conforme RGPD & Directives CNIL 2026
            </span>
          </div>

          <div className="hidden md:flex items-center gap-4 text-slate-400">
            <span>Réseau Exclusif B2B</span>
            <span className="text-slate-700">•</span>
            <span className="text-emerald-400 font-medium flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              Facturation uniquement au Lead Qualifié (CPL)
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        
        {/* Brand Logo */}
        <button 
          onClick={() => { setCurrentMode('public'); setActiveTab('accueil'); }}
          className="flex items-center gap-3 focus:outline-none shrink-0 group text-left"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-700 via-blue-600 to-indigo-500 p-0.5 shadow-md group-hover:shadow-blue-500/25 transition-all">
            <div className="w-full h-full bg-[#0B132B] rounded-[10px] flex items-center justify-center font-black text-white text-lg">
              H
            </div>
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-base text-white tracking-tight">HEXALEAD</span>
              <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30 uppercase tracking-wide">
                PERFORMANCE
              </span>
            </div>
            <span className="text-[10px] text-slate-400 font-medium tracking-wide">Réseau Lead B2B France</span>
          </div>
        </button>

        {/* Main Navigation (Single line, no text wrapping) */}
        {currentMode === 'public' && (
          <nav className="hidden xl:flex items-center gap-1">
            {navItems.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id 
                    ? 'text-white bg-blue-600/20 border border-blue-500/30 shadow-sm' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        )}

        {/* Right Section: Workspace Selector Pill & Auth CTAs */}
        <div className="flex items-center gap-3 shrink-0">
          
          {/* Sleek Workspace / Demo Mode Switcher Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsWorkspaceDropdownOpen(!isWorkspaceDropdownOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 text-xs font-semibold text-slate-200 transition-colors shadow-sm"
              title="Changer de mode d'accès / démo"
            >
              <Monitor className="w-3.5 h-3.5 text-blue-400" />
              <span className="hidden sm:inline">{currentModeInfo?.label}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isWorkspaceDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isWorkspaceDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl bg-slate-900 border border-slate-700/80 shadow-2xl p-2 space-y-1 z-50">
                <div className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800 mb-1">
                  Vues Plateforme & Démonstration
                </div>
                {workspaceModes.map((mode) => {
                  const Icon = mode.icon;
                  const isSelected = currentMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => {
                        setCurrentMode(mode.id);
                        setIsWorkspaceDropdownOpen(false);
                      }}
                      className={`w-full flex items-center gap-2.5 p-2 rounded-lg text-left transition-all ${
                        isSelected 
                          ? 'bg-blue-600/20 border border-blue-500/40 text-white' 
                          : 'hover:bg-slate-800/80 text-slate-300'
                      }`}
                    >
                      <div className={`p-1.5 rounded-md ${isSelected ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'}`}>
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold text-white">{mode.label}</span>
                          <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-slate-800 text-slate-400 border border-slate-700">{mode.badge}</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Action CTAs */}
          {currentMode === 'public' ? (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => { setCurrentMode('public'); setActiveTab('onboarding-annonceur'); }}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all"
              >
                Annonceurs
              </button>
              <button 
                onClick={() => { setCurrentMode('public'); setActiveTab('onboarding-editeur'); }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-600/20 transition-all"
              >
                Devenir Éditeur
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setCurrentMode('public')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-semibold text-slate-200 transition-all"
            >
              ← Site Corporate
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-slate-900/95 border-b border-slate-800 p-4 space-y-3">
          {currentMode === 'public' && (
            <div className="grid grid-cols-2 gap-1.5">
              {navItems.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`text-left px-3 py-2 rounded-lg text-xs font-medium ${
                    activeTab === tab.id ? 'bg-blue-600 text-white font-semibold' : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </header>
  );
}
