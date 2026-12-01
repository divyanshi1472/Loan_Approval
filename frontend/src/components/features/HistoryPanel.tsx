import { Clock, RotateCcw, Trash2 } from 'lucide-react';
import clsx from 'clsx';

export interface HistoryItem {
  id: string;
  timestamp: number;
  formData: any;
  result: any;
}

interface HistoryPanelProps {
  history: HistoryItem[];
  onLoadHistory: (item: HistoryItem) => void;
  onClearHistory: () => void;
}

export default function HistoryPanel({ history, onLoadHistory, onClearHistory }: HistoryPanelProps) {
  if (history.length === 0) {
    return null;
  }

  return (
    <div className="glass rounded-3xl p-6 md:p-8 mt-12 overflow-hidden relative">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary-500" />
          Recent Calculations
        </h3>
        <button 
          onClick={onClearHistory}
          className="text-sm flex items-center gap-1.5 text-slate-500 hover:text-red-500 transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <Trash2 className="w-4 h-4" />
          Clear History
        </button>
      </div>

      <div className="overflow-x-auto pb-4">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="pb-3 pr-4 font-semibold">Time</th>
              <th className="pb-3 px-4 font-semibold">Income</th>
              <th className="pb-3 px-4 font-semibold">Loan Req.</th>
              <th className="pb-3 px-4 font-semibold">Score</th>
              <th className="pb-3 px-4 font-semibold">Status</th>
              <th className="pb-3 pl-4 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50">
            {history.map((item) => (
              <tr key={item.id} className="text-sm hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors group">
                <td className="py-4 pr-4 whitespace-nowrap text-slate-500">
                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </td>
                <td className="py-4 px-4 font-medium">${item.formData.Income.toLocaleString()}</td>
                <td className="py-4 px-4 font-medium">${item.formData.Loan_Amount.toLocaleString()}</td>
                <td className="py-4 px-4">{item.formData.Credit_Score}</td>
                <td className="py-4 px-4">
                  <span className={clsx(
                    "px-2.5 py-1 rounded-full text-xs font-bold",
                    item.result.prediction === 'Approved' 
                      ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" 
                      : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                  )}>
                    {item.result.prediction}
                  </span>
                </td>
                <td className="py-4 pl-4 text-right">
                  <button 
                    onClick={() => onLoadHistory(item)}
                    className="inline-flex items-center gap-1.5 text-primary-600 dark:text-primary-400 font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Load
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
