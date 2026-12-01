import { motion } from 'framer-motion';
import { FileText, Cpu, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: FileText,
    title: 'Input Details',
    description: 'Provide your basic financial profile securely.',
    color: 'text-blue-500',
    bg: 'bg-blue-100 dark:bg-blue-900/40',
  },
  {
    icon: Cpu,
    title: 'AI Processing',
    description: 'Our ML model evaluates your capability instantly.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-100 dark:bg-indigo-900/40',
  },
  {
    icon: CheckCircle,
    title: 'Transparent Result',
    description: 'Get your decision and understand exactly why.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-100 dark:bg-emerald-900/40',
  }
];

export default function HowItWorks() {
  return (
    <section className="py-12 md:py-16">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-slate-100">How It Works</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2">A simple, transparent process from application to decision.</p>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-blue-200 via-indigo-200 to-emerald-200 dark:from-blue-800/50 dark:via-indigo-800/50 dark:to-emerald-800/50 -z-10"></div>
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex flex-col items-center text-center max-w-[250px] mb-8 md:mb-0 bg-white/40 dark:bg-slate-900/40 backdrop-blur-md p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${step.bg} mb-4 relative z-10`}>
                  <Icon className={`w-8 h-8 ${step.color}`} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">{step.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
