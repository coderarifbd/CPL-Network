import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PublicSite from './components/PublicSite';
import AdvertiserDashboard from './components/AdvertiserDashboard';
import PublisherDashboard from './components/PublisherDashboard';
import ValidationSandbox from './components/ValidationSandbox';

export default function App() {
  // Modes: 'public' (Corporate Site), 'advertiser' (Buyer Dashboard), 'publisher' (Affiliate Dashboard), 'sandbox' (API Sandbox)
  const [currentMode, setCurrentMode] = useState('public');
  
  // Public site tabs: 'accueil', 'annonceurs', 'editeurs', 'solutions', 'secteurs', 'comment-ca-marche', 'conformite', 'technologie', 'a-propos', 'contact', 'onboarding-annonceur', 'onboarding-editeur', 'legale'
  const [activeTab, setActiveTab] = useState('accueil');

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#080D1A] text-slate-100 font-sans antialiased selection:bg-blue-600 selection:text-white">
      
      {/* Platform Header Navigation & Workspace Selector */}
      <Header 
        currentMode={currentMode} 
        setCurrentMode={setCurrentMode} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
      />

      {/* Main Content View Switcher */}
      <main className="flex-grow">
        {currentMode === 'public' && (
          <PublicSite 
            activeTab={activeTab} 
            setActiveTab={setActiveTab} 
            setCurrentMode={setCurrentMode} 
          />
        )}

        {currentMode === 'advertiser' && (
          <AdvertiserDashboard />
        )}

        {currentMode === 'publisher' && (
          <PublisherDashboard />
        )}

        {currentMode === 'sandbox' && (
          <ValidationSandbox />
        )}
      </main>

      {/* Platform Corporate Footer */}
      <Footer setActiveTab={(tab) => {
        setCurrentMode('public');
        setActiveTab(tab);
      }} />

    </div>
  );
}
