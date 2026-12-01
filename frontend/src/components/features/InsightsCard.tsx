import { Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

export default function InsightsCard({ formData }: { formData: any }) {
  const insights = [];

  if (formData.Income > 80000) {
    insights.push("Your high income significantly increases approval chances and allows for better rates.");
  } else if (formData.Income < 30000) {
    insights.push("Lower income might require a higher credit score to secure this loan.");
  }

  if (formData.Credit_Score >= 750) {
    insights.push("Excellent credit score! You're in the top tier for loan approvals.");
  } else if (formData.Credit_Score < 600) {
    insights.push("Your credit score might be a limiting factor. Consider checking for credit report errors.");
  }

  if (formData.Previous_Defaults > 0) {
    insights.push("Previous defaults heavily impact trust. You may be classified as high risk.");
  } else {
    insights.push("No history of defaults builds strong trust for your application.");
  }

  if (formData.Loan_Amount > formData.Income * 0.5) {
    insights.push("Your requested loan is more than 50% of your annual income, which could increase rejection risk.");
  }

  return (
    <div className="bg-slate-50 dark:bg-slate-800/40 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 mt-6 lg:mt-0">
      <h3 className="text-xl font-bold mb-4 text-slate-800 dark:text-white flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-amber-500" />
        Smart Insights
      </h3>
      <ul className="space-y-3">
        {insights.map((insight, index) => (
          <motion.li 
            key={index} 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-900/40 p-3 rounded-xl border border-slate-100 dark:border-slate-800/50"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-1.5 flex-shrink-0" />
            <p leading-relaxed>{insight}</p>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
