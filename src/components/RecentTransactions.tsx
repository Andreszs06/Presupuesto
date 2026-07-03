import React from 'react';
import { 
  Utensils, 
  Bus, 
  Zap, 
  ShoppingBag, 
  Film, 
  Heart,
  Book,
  Home,
  DollarSign, 
  Briefcase, 
  TrendingUp, 
  Gift, 
  Wallet, 
  Plus, 
  ArrowLeft 
} from 'lucide-react';
import { Expense, Category, Movement, IncomeCategory } from '../types';
import { formatCurrency } from '../lib/utils';

interface RecentTransactionsProps {
  movements: Movement[];
  onSeeAll: () => void;
  onSelectExpense: (expense: Expense) => void;
}

const expenseIcons: Record<Category, React.ReactNode> = {
  'Comida': <Utensils className="w-5 h-5 text-purple-300" />,
  'Transporte': <Bus className="w-5 h-5 text-blue-300" />,
  'Servicios': <Zap className="w-5 h-5 text-indigo-300" />,
  'Ropa': <ShoppingBag className="w-5 h-5 text-amber-300" />,
  'Entretenimiento': <Film className="w-5 h-5 text-rose-300" />,
  'Salud': <Heart className="w-5 h-5 text-emerald-300" />,
  'Educación': <Book className="w-5 h-5 text-cyan-300" />,
  'Hogar': <Home className="w-5 h-5 text-orange-300" />,
  'Otro': <Plus className="w-5 h-5 text-gray-300" />,
};

const incomeIcons: Record<IncomeCategory, React.ReactNode> = {
  'Salario': <DollarSign className="w-5 h-5 text-emerald-300" />,
  'Trabajo independiente': <Briefcase className="w-5 h-5 text-blue-300" />,
  'Negocio': <TrendingUp className="w-5 h-5 text-indigo-300" />,
  'Inversiones': <Wallet className="w-5 h-5 text-purple-300" />,
  'Regalo': <Gift className="w-5 h-5 text-pink-300" />,
  'Bonificación': <Plus className="w-5 h-5 text-yellow-300" />,
  'Reembolso': <ArrowLeft className="w-5 h-5 text-orange-300" />,
  'Otro': <Plus className="w-5 h-5 text-gray-300" />,
};

const expenseColors: Record<Category, string> = {
  'Comida': 'bg-purple-500/10',
  'Transporte': 'bg-blue-500/10',
  'Servicios': 'bg-indigo-500/10',
  'Ropa': 'bg-amber-500/10',
  'Entretenimiento': 'bg-rose-500/10',
  'Salud': 'bg-emerald-500/10',
  'Educación': 'bg-cyan-500/10',
  'Hogar': 'bg-orange-500/10',
  'Otro': 'bg-gray-500/10'
};

const incomeColors: Record<IncomeCategory, string> = {
  'Salario': 'bg-emerald-500/10',
  'Trabajo independiente': 'bg-blue-500/10',
  'Negocio': 'bg-indigo-500/10',
  'Inversiones': 'bg-purple-500/10',
  'Regalo': 'bg-pink-500/10',
  'Bonificación': 'bg-yellow-500/10',
  'Reembolso': 'bg-orange-500/10',
  'Otro': 'bg-gray-500/10',
};

export const RecentTransactions: React.FC<RecentTransactionsProps> = ({ movements, onSeeAll, onSelectExpense }) => {
  return (
    <div className="bg-[#151921] p-6 rounded-2xl shadow-xl border border-white/5 h-full">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-bold text-white tracking-tight">Últimos Movimientos</h3>
        <button 
          onClick={onSeeAll}
          className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest"
        >
          Ver todos
        </button>
      </div>
      <div className="space-y-2">
        {movements.slice(0, 5).map((movement) => (
          <div 
            key={movement.id} 
            onClick={() => movement.type === 'expense' && onSelectExpense(movement)}
            className={`flex items-center justify-between p-4 rounded-xl hover:bg-white/[0.03] transition-all group ${movement.type === 'expense' ? 'cursor-pointer' : 'cursor-default'}`}
          >
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl transition-transform border border-white/5 ${
                movement.type === 'expense' 
                  ? expenseColors[movement.category] 
                  : incomeColors[movement.category]
              } group-hover:scale-105`}>
                {movement.type === 'expense' 
                  ? expenseIcons[movement.category] 
                  : incomeIcons[movement.category]}
              </div>
              <div>
                <h4 className="text-[13px] font-bold text-white tracking-wide">{movement.description}</h4>
                <p className="text-[11px] text-gray-500 font-medium">{movement.date} • {movement.type === 'expense' ? 'Gasto' : 'Ingreso'}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-[13px] font-bold ${movement.type === 'expense' ? 'text-rose-500' : 'text-emerald-500'}`}>
                {movement.type === 'expense' ? '- ' : '+ '} 
                $ {movement.amount.toLocaleString('es-CO')}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
