import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export default function Hero() {
  const scrollToForm = () => {
    document.getElementById('form-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative py-12 md:py-20 lg:py-24 text-center px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto flex flex-col items-center"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-300 text-sm font-medium mb-6">
          <Zap className="w-4 h-4" />
          <span>Powered by Explainable AI</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white leading-tight tracking-tight mb-6">
          Instant Loan Decisions with <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600 dark:from-primary-400 dark:to-indigo-400">
            Absolute Transparency
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-10 max-w-2xl leading-relaxed">
          Our advanced machine learning model doesn't just approve or reject. It provides clear, understandable reasons for every financial decision.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 items-center mb-16">
          <button 
            onClick={scrollToForm}
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold rounded-2xl hover:bg-slate-800 dark:hover:bg-slate-100 transition-all shadow-xl hover:shadow-2xl overflow-hidden"
          >
            <span className="relative z-10">Check Eligibility</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-indigo-600 opacity-0 group-hover:opacity-10 dark:opacity-0 dark:group-hover:opacity-20 transition-opacity"></div>
          </button>
          
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium px-4">
            <ShieldCheck className="w-5 h-5 text-emerald-500" />
            <span>Bank-level secure & private</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
