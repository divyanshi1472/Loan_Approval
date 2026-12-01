import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { TrendingUp, Activity } from 'lucide-react';

interface ConfidenceTrendProps {
  baseFormData: any;
  feature: 'Loan_Amount' | 'Credit_Score';
}

export default function ConfidenceTrend({ baseFormData, feature }: ConfidenceTrendProps) {
  const [data, setData] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadTrend() {
      setIsLoading(true);
      
      const steps = [0.5, 0.75, 1, 1.25, 1.5]; // 5 data points around current
      const promises = steps.map(async (multiplier) => {
        let value = baseFormData[feature] * multiplier;
        // Clean bounds for realistic values
        if (feature === 'Credit_Score') value = Math.max(300, Math.min(850, Math.round(value)));
        if (feature === 'Loan_Amount') value = Math.round(value / 1000) * 1000;

        const simulatedData = { ...baseFormData, [feature]: value };
        try {
          const res = await fetch('http://localhost:8000/api/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(simulatedData)
          });
          const json = await res.json();
          return {
            [feature]: value,
            probability: Number((json.probability * 100).toFixed(1)),
          };
        } catch {
          return null;
        }
      });

      const results = await Promise.all(promises);
      if (active) {
        // filter nulls, sort by feature value ascending
        const validResults = results.filter(r => r !== null).sort((a: any, b: any) => a[feature] - b[feature]);
        
        // Remove duplicates if credit score hit bounds multiple times
        const uniqueResults = validResults.filter((v: any, i: number, a: any) => a.findIndex((t: any) => (t[feature] === v[feature])) === i);
        
        setData(uniqueResults);
        setIsLoading(false);
      }
    }

    loadTrend();

    return () => { active = false; };
  }, [baseFormData, feature]);

  return (
    <div className="bg-slate-900 rounded-3xl p-6 md:p-8 text-white relative overflow-hidden shadow-2xl mt-8">
      <div className="absolute -top-40 -left-40 w-80 h-80 bg-primary-500 rounded-full blur-3xl opacity-20 pointer-events-none" />
      
      <div className="flex justify-between items-center mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-white/10 rounded-xl">
            <TrendingUp className="w-5 h-5 text-primary-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold">Confidence Trend</h3>
            <p className="text-slate-400 text-sm">See how altering your {feature === 'Loan_Amount' ? 'Loan Amount' : 'Credit Score'} shifts probability.</p>
          </div>
        </div>
      </div>

      <div className="h-[250px] w-full relative z-10">
        {isLoading ? (
           <div className="h-full w-full flex flex-col items-center justify-center text-slate-500 gap-3">
             <Activity className="w-8 h-8 animate-spin text-primary-500" />
             <span className="text-sm font-medium">Predicting curve points...</span>
           </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis 
                dataKey={feature} 
                stroke="#64748b" 
                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                tickFormatter={(val) => feature === 'Loan_Amount' ? `$${val/1000}k` : val}
                tickMargin={10}
              />
              <YAxis 
                stroke="#64748b" 
                tick={{ fill: '#94a3b8', fontSize: 12 }} 
                tickFormatter={(val) => `${val}%`}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                itemStyle={{ color: '#bae6fd', fontWeight: 'bold' }}
                formatter={(val: any) => [`${val}%`, 'Approval Prob']}
                labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
                labelFormatter={(val: any) => `${feature.replace('_', ' ')}: ${feature === 'Loan_Amount' ? '$'+val.toLocaleString() : val}`}
              />
              <Line 
                type="monotone" 
                dataKey="probability" 
                stroke="#3b82f6" 
                strokeWidth={4} 
                dot={{ fill: '#3b82f6', stroke: '#0f172a', strokeWidth: 2, r: 6 }} 
                activeDot={{ r: 8, fill: '#60a5fa' }} 
                animationDuration={2000}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
