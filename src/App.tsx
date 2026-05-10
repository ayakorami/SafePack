/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Layout } from './components/Layout';
import { HomeSection } from './components/HomeSection';
import { ScannerSection } from './components/ScannerSection';
import { ResultsSection } from './components/ResultsSection';
import { HistorySection } from './components/HistorySection';
import { ProfileSection } from './components/ProfileSection';
import { ScanResult } from './types';
import { analyzePackaging } from './services/geminiService';
import './i18n';

export default function App() {
  const { i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('home');
  const [currentResult, setCurrentResult] = useState<ScanResult | null>(null);
  const [history, setHistory] = useState<ScanResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Load history from localStorage on mount
  useEffect(() => {
    const savedHistory = localStorage.getItem('safepack_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        console.error('Failed to parse history', e);
      }
    }
  }, []);

  // Save history to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('safepack_history', JSON.stringify(history));
  }, [history]);

  const handleScanComplete = async (imageBase64: string) => {
    setIsAnalyzing(true);
    try {
      const result = await analyzePackaging(imageBase64, i18n.language);
      // Add image to result for history display
      const resultWithImage = { ...result, image: `data:image/jpeg;base64,${imageBase64}` };
      setCurrentResult(resultWithImage);
      setHistory(prev => [resultWithImage, ...prev]);
      setActiveTab('results');
    } catch (error) {
      console.error('Analysis failed', error);
      alert('Erreur lors de l\'analyse. Veuillez réessayer.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleClearHistory = () => {
    if (confirm('Voulez-vous vraiment effacer votre historique ?')) {
      setHistory([]);
    }
  };

  const renderContent = () => {
    if (activeTab === 'results' && currentResult) {
      return <ResultsSection result={currentResult} onBack={() => setActiveTab('home')} />;
    }

    switch (activeTab) {
      case 'home':
        return <HomeSection onScanClick={() => setActiveTab('scanner')} />;
      case 'scanner':
        return <ScannerSection onScanComplete={handleScanComplete} />;
      case 'history':
        return (
          <HistorySection 
            history={history} 
            onItemClick={(item) => {
              setCurrentResult(item);
              setActiveTab('results');
            }} 
            onClear={handleClearHistory}
          />
        );
      case 'profile':
        return <ProfileSection />;
      case 'favorites':
        return (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
             <div className="text-stone-300 font-bold italic">En cours de développement...</div>
          </div>
        );
      default:
        return <HomeSection onScanClick={() => setActiveTab('scanner')} />;
    }
  };

  return (
    <Layout activeTab={activeTab === 'results' ? 'scanner' : activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </Layout>
  );
}

