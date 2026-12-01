import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Activity, ShieldAlert, Zap, BarChart2 } from 'lucide-react';
import clsx from 'clsx';
import RiskMeter from '../charts/RiskMeter';
import FeatureContribution from '../charts/FeatureContribution';
import AnimatedCounter from '../ui/AnimatedCounter';

interface DashboardProps {
  result: any;
  hoveredFeature: string | null;
}

export default function ResultsDashboard({ result, hoveredFeature }: DashboardProps) {
  const [isTechnical, setIsTechnical] = useState(false);
  const isApproved = result.prediction === 'Approved';
  const probability = result.probability; // Assuming 0-1
  const probabilityPercent = (probability * 100);

  // Generate textual explanation based on SHAP values
  const positiveFactors = result.shap_values.filter((s: any) => s.contribution > 0).sort((a: any, b: any) => b.contribution - a.contribution);
  const negativeFactors = result.shap_values.filter((s: any) => s.contribution < 0).sort((a: any, b: any) => a.contribution - b.contribution);
  
  const mainPositive = positiveFactors.length > 0 ? positiveFactors[0] : null;
  const mainNegative = negativeFactors.length > 0 ? negativeFactors[0] : null;

  let riskCategory = "High Risk";
  let riskColor = "bg-red-500 text-white shadow-red-500/30";
  if (probabilityPercent > 80) { riskCategory = "Strong Applicant"; riskColor = "bg-emerald-500 text-white shadow-emerald-500/30"; }
  else if (probabilityPercent >= 50) { riskCategory = "Moderate Risk"; riskColor = "bg-amber-500 text-white shadow-amber-500/30"; }

  return (
    <div className="glass rounded-3xl p-6 md:p-10 relative overflow-hidden shadow-2xl border border-white/50 dark:border-slate-700/50">
      <div className={clsx(
        "absolute -top-40 -right-40 w-80 h-80 rounded-full blur-3xl opacity-20 pointer-events-none transition-colors duration-1000",
        isApproved ? "bg-emerald-500" : "bg-red-500"
      )} />

      <div className="flex justify-between items-center mb-8">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-500" />
          AI Decision Results
        </h3>
        <span className={clsx("px-3 py-1 text-xs font-bold uppercase rounded-full shadow-sm", riskColor)}>
          {riskCategory}
        </span>
      </div>

      <div className="flex flex-col md:flex-row gap-8 mb-10">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className={clsx(
            "flex-1 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden",
            isApproved 
              ? "bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/40 dark:to-emerald-800/20 border border-emerald-200 dark:border-emerald-800/50" 
              : "bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/40 dark:to-red-800/20 border border-red-200 dark:border-red-800/50"
          )}
        >
          {isApproved ? (
            <CheckCircle className="w-16 h-16 text-emerald-500 mb-4" />
          ) : (
            <XCircle className="w-16 h-16 text-red-500 mb-4" />
          )}
          <h4 className={clsx(
            "text-3xl font-black mb-1",
            isApproved ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400"
          )}>
            {result.prediction}
          </h4>
          <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
            AI Confidence: <AnimatedCounter to={probabilityPercent} decimals={1} suffix="%" duration={1.5} />
          </p>
        </motion.div>

        <div className="flex-1 rounded-2xl bg-white/40 dark:bg-slate-900/40 p-4 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col">
          <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 text-center flex items-center justify-center gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-500" />
            Risk Assessment
          </h4>
          <div className="flex-1 flex items-center justify-center">
            <RiskMeter probability={probability} isApproved={isApproved} />
          </div>
        </div>
      </div>

      <div className="bg-white/60 dark:bg-slate-900/60 rounded-2xl p-6 mb-8 border border-white/80 dark:border-slate-700/80 shadow-sm relative">
        <div className="flex justify-between items-start mb-3">
          <h4 className="text-base font-bold text-slate-800 dark:text-white flex items-center gap-2">
            <Zap className="w-4 h-4 text-primary-500" />
            Why this decision?
          </h4>
          <div className="flex bg-slate-200 dark:bg-slate-800 rounded-lg p-1">
            <button onClick={() => setIsTechnical(false)} className={clsx("px-3 py-1 text-xs font-bold rounded-md transition-colors", !isTechnical ? "bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm" : "text-slate-500")}>Simple</button>
            <button onClick={() => setIsTechnical(true)} className={clsx("px-3 py-1 text-xs font-bold rounded-md transition-colors", isTechnical ? "bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm" : "text-slate-500")}>Technical</button>
          </div>
        </div>
        
        {isTechnical ? (
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
            Model output probability: {(probability * 100).toFixed(2)}%. 
            <br/>SHAP analysis indicates {mainPositive?.feature.replace('_', ' ')} contributes +{mainPositive?.contribution.toFixed(3)} towards the log-odds.
            {mainNegative && ` Conversely, ${mainNegative.feature.replace('_', ' ')} holds a negative SHAP value of ${mainNegative.contribution.toFixed(3)}.`}
          </p>
        ) : (
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
            Your loan application was <strong className={isApproved ? "text-emerald-600" : "text-red-600"}>{result.prediction.toLowerCase()}</strong>. 
            {mainPositive && ` This was largely supported by your ${mainPositive.feature.replace('_', ' ')}.`}
            {mainNegative && ` However, your ${mainNegative.feature.replace('_', ' ')} had a negative impact on the decision.`}
          </p>
        )}
      </div>

      <div className="mt-4">
        <h4 className="text-sm md:text-base font-bold text-slate-700 dark:text-slate-300 mb-6 px-2 flex items-center gap-2">
          <BarChart2 className="w-5 h-5 text-primary-500" /> 
          Top Insight Drivers
        </h4>
        <div className="h-[280px] w-full bg-white/40 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800/50 shadow-inner">
          <FeatureContribution shapData={result.shap_values} hoveredFeature={hoveredFeature} />
        </div>
      </div>
    </div>
  );
}
