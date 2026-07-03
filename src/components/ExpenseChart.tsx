import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell
} from 'recharts';
import { DailyExpense } from '../types';
import { formatCurrency } from '../lib/utils';
import { ChevronDown } from 'lucide-react';

interface ExpenseChartProps {
  data: DailyExpense[];
}

export const ExpenseChart: React.FC<ExpenseChartProps> = ({ data }) => {
  // Take last 7 days for a cleaner look like in mockup
  const chartData = data.slice(-7);

  return (
    <div className="bg-[#151921] p-6 rounded-2xl shadow-xl border border-white/5 h-full">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-bold text-white tracking-tight">Evolución de Gastos Diarios</h3>
        <button className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg text-xs font-semibold text-gray-400 border border-white/5 hover:bg-white/10 transition-colors">
          Junio 2026 <ChevronDown className="w-4 h-4" />
        </button>
      </div>
      
      <div className="h-[340px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ top: 0, right: 0, left: -15, bottom: 0 }}>
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f43f5e" stopOpacity={1} />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.8} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }}
              tickFormatter={(day) => `${day} Jun`}
              dy={10}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 11, fill: '#64748b', fontWeight: 500 }}
              tickFormatter={(value) => `$${(value / 1000)}k`}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(255,255,255,0.03)' }}
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-[#1c222d] p-3 border border-white/10 shadow-2xl rounded-xl backdrop-blur-sm">
                      <p className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-1">
                        {payload[0].payload.day} de junio
                      </p>
                      <p className="text-sm font-extrabold text-white">
                        {formatCurrency(payload[0].value as number)}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar 
              dataKey="amount" 
              radius={[6, 6, 0, 0]}
              animationDuration={1500}
              barSize={32}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill="url(#barGradient)" />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
