import { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import HowItWorks from './components/sections/HowItWorks';
import PredictionForm from './components/features/PredictionForm';
import ResultsDashboard from './components/features/ResultsDashboard';
import InsightsCard from './components/features/InsightsCard';
import HistoryPanel, { type HistoryItem } from './components/features/HistoryPanel';
import WhatIfAnalysis from './components/features/WhatIfAnalysis';
import LoanAdviceEngine from './components/features/LoanAdviceEngine';
import DownloadReportButton from './components/features/DownloadReportButton';
import ConfidenceTrend from './components/charts/ConfidenceTrend';
import AuthModal, { type User } from './components/features/AuthModal';
import { motion } from 'framer-motion';

export default function App() {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('loan_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [predictionResult, setPredictionResult] = useState<any>(null);
  const [currentFormData, setCurrentFormData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('loan_history');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const handlePredict = async (formData: any) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:8000/api/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to fetch prediction');
      }

      const data = await response.json();
      setPredictionResult(data);
      setCurrentFormData(formData);
      
      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        timestamp: Date.now(),
        formData,
        result: data
      };
      const newHistory = [newItem, ...history].slice(0, 5);
      setHistory(newHistory);
      localStorage.setItem('loan_history', JSON.stringify(newHistory));
      
      setTimeout(() => {
        document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 300);
      
    } catch (err: any) {
      setError(err.message || 'An error occurred. Check if the backend is running.');
    } finally {
      setIsLoading(false);
    }
  };

  const loadFromHistory = (item: HistoryItem) => {
    setCurrentFormData(item.formData);
    setPredictionResult(item.result);
    setTimeout(() => {
      document.getElementById('result-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('loan_history');
  };

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    localStorage.setItem('loan_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('loan_user');
  };

  return (
    <div className="min-h-screen font-sans transition-colors duration-300">
      <Navbar 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
        user={user}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />
      
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onLogin={handleLogin}
      />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <main className="space-y-24 mb-32">
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Hero />
          </motion.section>
          
          <motion.section
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <HowItWorks />
          </motion.section>
          
          <motion.section
            id="predict-section" 
            className="grid lg:grid-cols-[1fr_1.3fr] gap-8 lg:gap-12 items-start"
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex flex-col gap-6">
              <PredictionForm 
                key={currentFormData ? JSON.stringify(currentFormData) : 'default'} 
                onSubmit={handlePredict} 
                isLoading={isLoading} 
                onHoverFeature={setHoveredFeature}
              />
              
              {currentFormData && predictionResult && (
                <InsightsCard formData={currentFormData} />
              )}

              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 text-red-600 dark:text-red-400 rounded-2xl shadow-sm"
                >
                  <p className="font-medium">Error</p>
                  <p className="text-sm opacity-90">{error}</p>
                </motion.div>
              )}
            </div>

            <div 
              id="result-section"
              className="h-full flex flex-col"
            >
              {predictionResult && currentFormData ? (
                <motion.div 
                  className="flex flex-col gap-10"
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <div className="flex justify-end pr-2 -mb-2">
                    <DownloadReportButton targetId="ai-report-container" />
                  </div>
                  <div id="ai-report-container" className="flex flex-col gap-12 bg-transparent dark:bg-transparent rounded-3xl pb-4">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5 }}>
                      <ResultsDashboard result={predictionResult} hoveredFeature={hoveredFeature} />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5 }}>
                      <LoanAdviceEngine formData={currentFormData} />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5 }}>
                      <ConfidenceTrend baseFormData={currentFormData} feature="Loan_Amount" />
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 0.5 }}>
                      <WhatIfAnalysis originalData={currentFormData} originalResult={predictionResult} />
                    </motion.div>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full min-h-[600px] glass rounded-3xl flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 p-8 text-center relative overflow-hidden group border border-slate-200 dark:border-slate-800">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-indigo-600/5 group-hover:from-primary-500/10 group-hover:to-indigo-600/10 transition-colors"></div>
                  <div className="w-24 h-24 mb-8 rounded-full border-[6px] border-dashed border-slate-200 dark:border-slate-700/50 animate-[spin_12s_linear_infinite]" />
                  <h3 className="text-xl font-bold mb-2 text-slate-700 dark:text-slate-300">Awaiting Profile Details...</h3>
                  <p className="text-sm max-w-[280px] font-medium leading-relaxed">Complete the application form on the left to instantly receive an AI-powered prediction with a complete breakdown.</p>
                </div>
              )}
            </div>
          </motion.section>

          {history.length > 0 && (
            <motion.section
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <HistoryPanel history={history} onLoadHistory={loadFromHistory} onClearHistory={clearHistory} />
            </motion.section>
          )}

        </main>
      </div>
    </div>
  );
}
