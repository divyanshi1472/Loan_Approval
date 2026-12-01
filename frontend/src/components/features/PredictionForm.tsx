import { useState } from 'react';
import { Info, Briefcase, AlertTriangle, ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';

interface PredictionFormProps {
  onSubmit: (data: any) => void;
  isLoading: boolean;
  onHoverFeature?: (feature: string | null) => void;
}

const TooltipLabel = ({ 
  fieldName, 
  label, 
  tooltip, 
  activeTooltip, 
  setActiveTooltip 
}: { 
  fieldName: string, 
  label: string, 
  tooltip: string, 
  activeTooltip: string | null, 
  setActiveTooltip: (name: string | null) => void 
}) => (
  <label className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2 relative">
    {label}
    <button 
      type="button" 
      className="text-slate-400 hover:text-primary-500 transition-colors"
      onMouseEnter={() => setActiveTooltip(fieldName)}
      onMouseLeave={() => setActiveTooltip(null)}
    >
      <Info className="w-4 h-4" />
    </button>
    <AnimatePresence>
      {activeTooltip === fieldName && (
        <motion.div 
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="absolute bottom-full left-0 mb-2 w-56 p-3 bg-slate-800 text-white text-xs rounded-xl shadow-xl z-20 pointer-events-none"
        >
          {tooltip}
        </motion.div>
      )}
    </AnimatePresence>
  </label>
);

export default function PredictionForm({ onSubmit, isLoading, onHoverFeature }: PredictionFormProps) {
  const [formData, setFormData] = useState({
    Age: 35,
    Income: 65000,
    Credit_Score: 720,
    Loan_Amount: 20000,
    Employment_Status: 2,
    Previous_Defaults: 0
  });

  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (name: string, value: number) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const sliders = [
    { name: 'Income', label: 'Annual Income', min: 10000, max: 200000, step: 1000, prefix: '$', tooltip: 'Higher income generally increases approval odds and allows for larger loan amounts.' },
    { name: 'Loan_Amount', label: 'Loan Amount', min: 1000, max: 100000, step: 1000, prefix: '$', tooltip: 'The total capital you are requesting. High requests with low income increase risk.' },
    { name: 'Credit_Score', label: 'Credit Score', min: 300, max: 850, step: 1, prefix: '', tooltip: 'Essential metric of past credit behavior. Aim for 700+ for the best rates.' },
    { name: 'Age', label: 'Age', min: 18, max: 100, step: 1, prefix: '', tooltip: 'Your age. Must be at least 18.' },
  ];

  const handleDemoScenario = () => {
    const demoData = {
      Age: 42,
      Income: 120000,
      Credit_Score: 810,
      Loan_Amount: 15000,
      Employment_Status: 2,
      Previous_Defaults: 0
    };
    setFormData(demoData);
    onSubmit(demoData);
  };

  return (
    <div className="glass rounded-3xl p-6 md:p-8 relative">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-2xl font-bold text-slate-800 dark:text-white">Applicant Profile</h3>
        <button
          type="button"
          onClick={handleDemoScenario}
          className="text-xs font-bold text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/30 hover:bg-primary-100 dark:hover:bg-primary-900/60 px-3 py-1.5 rounded-lg transition-colors border border-primary-200 dark:border-primary-800/50"
        >
          Try Demo Scenario
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-8">
        
        {/* Sliders */}
        <div className="space-y-6">
          {sliders.map(slider => (
            <div key={slider.name} className="relative" onMouseEnter={() => onHoverFeature && onHoverFeature(slider.name)} onMouseLeave={() => onHoverFeature && onHoverFeature(null)}>
              <div className="flex justify-between items-end mb-2">
                <TooltipLabel fieldName={slider.name} label={slider.label} tooltip={slider.tooltip} activeTooltip={activeTooltip} setActiveTooltip={setActiveTooltip} />
                <span className="text-xl font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-lg">
                  {slider.prefix}{(formData as any)[slider.name].toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                name={slider.name}
                min={slider.min}
                max={slider.max}
                step={slider.step}
                value={(formData as any)[slider.name]}
                onChange={(e) => handleChange(slider.name, Number(e.target.value))}
                className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-primary-600 dark:accent-primary-400"
                style={{
                  background: `linear-gradient(to right, var(--tw-colors-primary-500, #3b82f6) 0%, var(--tw-colors-primary-500, #3b82f6) ${(( (formData as any)[slider.name] - slider.min ) / (slider.max - slider.min)) * 100}%, var(--tw-colors-slate-200, #e2e8f0) ${(( (formData as any)[slider.name] - slider.min ) / (slider.max - slider.min)) * 100}%, var(--tw-colors-slate-200, #e2e8f0) 100%)`
                }}
              />
              <div className="flex justify-between text-xs text-slate-400 mt-2">
                <span>{slider.prefix}{slider.min.toLocaleString()}</span>
                <span>{slider.prefix}{slider.max.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>

        <hr className="border-slate-200 dark:border-slate-800" />

        {/* Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="relative">
            <TooltipLabel fieldName="Employment_Status" label="Employment Status" tooltip="Stable, full-time employment is viewed favorably." activeTooltip={activeTooltip} setActiveTooltip={setActiveTooltip} />
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Briefcase className="h-5 w-5 text-slate-400" />
              </div>
              <select
                name="Employment_Status"
                value={formData.Employment_Status}
                onChange={(e) => handleChange("Employment_Status", Number(e.target.value))}
                className="w-full pl-12 pr-10 py-3.5 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:border-primary-500 dark:focus:border-primary-500 rounded-xl outline-none transition-all dark:text-white shadow-sm focus:ring-4 focus:ring-primary-500/10 appearance-none font-medium"
              >
                <option value={0}>Unemployed</option>
                <option value={1}>Part-time</option>
                <option value={2}>Full-time</option>
                <option value={3}>Self-employed</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </div>
            </div>
          </div>

          <div className="relative">
            <TooltipLabel fieldName="Previous_Defaults" label="Previous Defaults" tooltip="Past defaults critically harm approval chances." activeTooltip={activeTooltip} setActiveTooltip={setActiveTooltip} />
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <AlertTriangle className="h-5 w-5 text-slate-400" />
              </div>
              <select
                name="Previous_Defaults"
                value={formData.Previous_Defaults}
                onChange={(e) => handleChange("Previous_Defaults", Number(e.target.value))}
                className="w-full pl-12 pr-10 py-3.5 bg-white/50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700 focus:border-primary-500 dark:focus:border-primary-500 rounded-xl outline-none transition-all dark:text-white shadow-sm focus:ring-4 focus:ring-primary-500/10 appearance-none font-medium"
              >
                <option value={0}>No (0 defaults)</option>
                <option value={1}>Yes (1+ defaults)</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                <ChevronDown className="h-4 w-4 text-slate-400" />
              </div>
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className={clsx(
            "w-full py-4 mt-4 rounded-xl font-bold text-white text-lg transition-all shadow-xl flex items-center justify-center gap-3",
            isLoading 
              ? "bg-slate-400 dark:bg-slate-700 cursor-not-allowed" 
              : "bg-gradient-to-r from-primary-600 to-indigo-600 hover:from-primary-500 hover:to-indigo-500 hover:shadow-primary-500/25 active:scale-[0.98]"
          )}
        >
          {isLoading && (
             <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
               <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
               <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
             </svg>
          )}
          {isLoading ? "Analyzing Profile..." : "Calculate Approval Odds"}
        </button>
      </form>
    </div>
  );
}
