import { useState } from 'react';
import { SlidersHorizontal, ArrowRight, Activity } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

interface WhatIfProps {
  originalData: any;
  originalResult: any;
}

export default function WhatIfAnalysis({ originalData, originalResult }: WhatIfProps) {
  const [formData, setFormData] = useState({ ...originalData });
  const [newResult, setNewResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const prevProb = (originalResult.probability * 100).toFixed(1);
  const prevStatus = originalResult.prediction;

  const handleChange = (name: string, value: number) => {
    setFormData((prev: any) => ({ ...prev, [name]: value }));
  };

  const handleRecalculate = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:8000/api/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) throw new Error('API error');
      const data = await response.json();
      setNewResult(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const sliders = [
    { name: 'Income', label: 'Income', min: 10000, max: 200000, step: 1000, prefix: '$' },
    { name: 'Loan_Amount', label: 'Loan Amount', min: 1000, max: 100000, step: 1000, prefix: '$' },
    { name: 'Credit_Score', label: 'Credit Score', min: 300, max: 850, step: 1, prefix: '' },
  ];

  return (
    <div className="bg-slate-900 dark:bg-slate-800 rounded-3xl p-6 md:p-8 text-white mt-12 relative overflow-hidden shadow-2xl">
      <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full blur-3xl opacity-20 pointer-events-none translate-x-1/2 -translate-y-1/2" />
      
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-white/10 rounded-2xl">
          <SlidersHorizontal className="w-6 h-6 text-indigo-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold">What-If Analysis</h3>
          <p className="text-slate-400 text-sm">Tweak parameters to see how they impact your AI decision</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_1fr] gap-10">
        <div className="space-y-6">
          {sliders.map(slider => (
            <div key={slider.name}>
              <div className="flex justify-between text-sm mb-2 font-medium">
                <span className="text-slate-300">{slider.label}</span>
                <span className="text-white font-bold">{slider.prefix}{(formData as any)[slider.name].toLocaleString()}</span>
              </div>
              <input
                type="range"
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={(formData as any)[slider.name]}
                onChange={(e) => handleChange(slider.name, Number(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer focus:outline-none relative z-10 accent-indigo-500 hover:accent-indigo-400"
                style={{
                  background: `linear-gradient(to right, #6366f1 0%, #6366f1 ${(( (formData as any)[slider.name] - slider.min ) / (slider.max - slider.min)) * 100}%, #334155 ${(( (formData as any)[slider.name] - slider.min ) / (slider.max - slider.min)) * 100}%, #334155 100%)`
                }}
              />
            </div>
          ))}

          <button
            onClick={handleRecalculate}
            disabled={isLoading}
            className="w-full py-4 mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? <Activity className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
            {isLoading ? "Simulating..." : "Recalculate Simulation"}
          </button>
          {error && <p className="text-red-400 text-sm text-center">{error}</p>}
        </div>

        <div className="bg-slate-800/50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-700 relative">
          <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6 text-center">Simulation Results</h4>
          
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1 text-center">
              <p className="text-xs text-slate-500 mb-2">Original</p>
              <p className={clsx("text-xl font-bold mb-1", prevStatus === "Approved" ? "text-emerald-400" : "text-red-400")}>
                {prevStatus}
              </p>
              <p className="text-slate-300 font-medium">{prevProb}%</p>
            </div>
            
            <ArrowRight className="w-6 h-6 text-slate-600 flex-shrink-0" />
            
            <div className="flex-1 text-center relative">
              <p className="text-xs text-slate-500 mb-2">Simulated</p>
              <AnimatePresence mode="wait">
                {newResult ? (
                  <motion.div
                    key="has-result"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10"
                  >
                    <p className={clsx("text-2xl font-black mb-1", newResult.prediction === "Approved" ? "text-emerald-400" : "text-red-400")}>
                      {newResult.prediction}
                    </p>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-white font-bold">{(newResult.probability * 100).toFixed(1)}%</span>
                      {Number((newResult.probability * 100).toFixed(1)) > Number(prevProb) ? (
                        <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full">+{(Number((newResult.probability * 100).toFixed(1)) - Number(prevProb)).toFixed(1)}%</span>
                      ) : Number((newResult.probability * 100).toFixed(1)) < Number(prevProb) ? (
                        <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">{(Number((newResult.probability * 100).toFixed(1)) - Number(prevProb)).toFixed(1)}%</span>
                      ) : null}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="no-result"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-slate-500 italic py-4"
                  >
                    Run simulation
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
