import { AlertCircle, CheckCircle, TrendingUp } from 'lucide-react';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface Props {
  formData: any;
  result?: any;
}

export default function LoanAdviceEngine({ formData }: Props) {
  const suggestions = [];

  // Generate suggestions dynamically based on input vs probability heuristics
  if (formData.Credit_Score < 650) {
    suggestions.push({
      type: 'critical',
      title: 'Improve Credit Score',
      desc: 'Your credit score is sub-optimal. Consider checking your credit report for errors and paying down outstanding balances to push this above 700.',
      icon: AlertCircle
    });
  } else if (formData.Credit_Score >= 750) {
    suggestions.push({
      type: 'positive',
      title: 'Maintain Credit Habits',
      desc: 'Your exceptional credit score heavily boosts your application. Keeping your utilization low will maintain it.',
      icon: CheckCircle
    });
  }

  if (formData.Loan_Amount > formData.Income * 0.4) {
    suggestions.push({
      type: 'warning',
      title: 'Reduce Loan Amount',
      desc: 'You are requesting a loan amount >= 40% of your annual income. Reducing your requested amount significantly improves your AI risk rating.',
      icon: TrendingUp
    });
  }

  if (formData.Previous_Defaults > 0) {
    suggestions.push({
      type: 'critical',
      title: 'Clear Past Defaults',
      desc: 'Past defaults trigger high-risk flags in the AI model. Resolving collections or waiting for them to age off your report is essential.',
      icon: AlertCircle
    });
  }

  if (formData.Employment_Status < 2) {
    suggestions.push({
      type: 'warning',
      title: 'Stabilize Employment Context',
      desc: 'Part-time or unemployed status correlates strongly with rejections. Securing full-time employment will shift your SHAP contribution positively.',
      icon: TrendingUp
    });
  }
  
  if (suggestions.length === 0) {
    suggestions.push({
      type: 'positive',
      title: 'Strong Financial Profile',
      desc: 'The algorithm detected no major red flags. Your input parameters map to a high-probability vector of success.',
      icon: CheckCircle
    });
  }

  return (
    <div className="space-y-4">
      <h4 className="text-xl font-bold text-slate-800 dark:text-white mb-4">How to Improve Your Odds</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {suggestions.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * idx }}
              key={idx}
              className={clsx(
                "p-5 border rounded-2xl flex flex-col gap-3 shadow-sm",
                s.type === 'critical' ? 'bg-red-50/50 dark:bg-red-900/10 border-red-200 dark:border-red-800/60' :
                s.type === 'warning' ? 'bg-amber-50/50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-800/60' :
                'bg-emerald-50/50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800/60'
              )}
            >
              <div className="flex items-center gap-2">
                <Icon className={clsx(
                  "w-5 h-5",
                  s.type === 'critical' ? 'text-red-500' :
                  s.type === 'warning' ? 'text-amber-500' :
                  'text-emerald-500'
                )} />
                <h5 className={clsx(
                  "font-bold text-sm",
                  s.type === 'critical' ? 'text-red-900 dark:text-red-400' :
                  s.type === 'warning' ? 'text-amber-900 dark:text-amber-400' :
                  'text-emerald-900 dark:text-emerald-400'
                )}>{s.title}</h5>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                {s.desc}
              </p>
            </motion.div>
          )
        })}
      </div>
    </div>
  );
}
