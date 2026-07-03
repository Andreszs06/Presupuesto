import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeft, 
  ChevronRight, 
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
  ArrowLeft as ArrowLeftIcon 
} from 'lucide-react';
import { Category, Expense, Movement, IncomeCategory } from '../types';
import { formatCurrency } from '../lib/utils';

interface MovementsListViewProps {
  movements: Movement[];
  onBack: () => void;
  onSelectExpense: (expense: Expense) => void;
  onGoToRegister: () => void;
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
  'Reembolso': <ArrowLeftIcon className="w-5 h-5 text-orange-300" />,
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

export const MovementsListView: React.FC<MovementsListViewProps> = ({ movements, onBack, onSelectExpense, onGoToRegister }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-2xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-colors flex items-center gap-2 text-gray-400">
          <ArrowLeft className="w-6 h-6" />
          <span className="font-bold text-sm">Dashboard</span>
        </button>
        <h2 className="text-xl font-bold">Mis Movimientos</h2>
        <div className="w-10" />
      </div>

      <div className="bg-[#151921] rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-white/5 bg-white/[0.02]">
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Historial de Movimientos</p>
        </div>
        
        <div className="divide-y divide-white/5">
          {movements.length === 0 ? (
            <div className="p-16 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <Plus className="w-8 h-8 text-gray-600" />
              </div>
              <h3 className="text-lg font-bold mb-2 text-white">Tus gastos van a vivir aquí</h3>
              <p className="text-gray-500 text-sm mb-8 max-w-xs">
                Cada vez que pagues algo, lo registras y aparece en esta lista
              </p>
              <button 
                onClick={onGoToRegister}
                className="bg-[#5B3DF5] hover:bg-[#4a32c8] text-white px-8 py-3 rounded-xl font-bold shadow-xl shadow-[#5B3DF5]/20 transition-all active:scale-95"
              >
                Registrar gasto
              </button>
            </div>
          ) : (
            movements.map((movement, index) => (
              <motion.button
                key={movement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => movement.type === 'expense' && onSelectExpense(movement)}
                className={`w-full flex items-center justify-between p-4 hover:bg-white/[0.03] transition-all group ${movement.type === 'expense' ? 'cursor-pointer' : 'cursor-default'}`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl border border-white/5 transition-transform group-hover:scale-105 ${
                    movement.type === 'expense' 
                      ? expenseColors[movement.category] 
                      : incomeColors[movement.category]
                  }`}>
                    {movement.type === 'expense' 
                      ? expenseIcons[movement.category] 
                      : incomeIcons[movement.category]}
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-white tracking-wide">{movement.description}</h4>
                    <p className="text-[11px] text-gray-500 font-medium">
                      {movement.date} • {movement.category} • {movement.type === 'expense' ? 'Gasto' : 'Ingreso'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className={`text-sm font-extrabold ${movement.type === 'expense' ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {movement.type === 'expense' ? '- ' : '+ '} 
                    $ {movement.amount.toLocaleString('es-CO')}
                  </p>
                  {movement.type === 'expense' && <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" />}
                </div>
              </motion.button>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
};
