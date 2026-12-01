import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface RiskMeterProps {
  probability: number; // 0 to 1
  isApproved: boolean;
}

export default function RiskMeter({ probability, isApproved }: RiskMeterProps) {
  // If approved, risk is (1 - probability). If rejected, risk is probability (since prob is confidence in prediction).
  // Actually, wait: probability is usually the probability of the *prediction*. 
  // Let's assume probability > 0.5 means Approved. If so, Risk = 1 - probability.
  // We will map probability (0-100%) to risk. 
  // High approval prob = Low Risk. High rejection prob = High Risk.
  
  const approvalProb = isApproved ? probability : (1 - probability);
  const riskValue = 1 - approvalProb; // 0 to 1
  const riskPercentage = Math.round(riskValue * 100);

  let riskLabel = 'Low Risk';
  let riskColor = '#10b981'; // emerald-500
  if (riskPercentage > 33 && riskPercentage <= 66) {
    riskLabel = 'Medium Risk';
    riskColor = '#f59e0b'; // amber-500
  } else if (riskPercentage > 66) {
    riskLabel = 'High Risk';
    riskColor = '#ef4444'; // red-500
  }

  const data = [
    { name: 'Risk', value: riskPercentage, color: riskColor },
    { name: 'Safe', value: 100 - riskPercentage, color: '#e2e8f0' } // slate-200
  ];

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className="h-40 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="100%"
              startAngle={180}
              endAngle={0}
              innerRadius={70}
              outerRadius={90}
              paddingAngle={0}
              dataKey="value"
              stroke="none"
              cornerRadius={5}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-[120%] text-center">
          <p className="text-3xl font-black text-slate-800 dark:text-white">{riskPercentage}%</p>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{riskLabel}</p>
        </div>
      </div>
    </div>
  );
}
