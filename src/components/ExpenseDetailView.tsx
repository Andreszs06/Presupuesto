import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Edit2, Calendar, Tag, CreditCard, Info } from 'lucide-react';
import { Expense } from '../types';
import { formatCurrency } from '../lib/utils';

interface ExpenseDetailViewProps {
  expense: Expense | null;
  onBack: () => void;
}

export const ExpenseDetailView: React.FC<ExpenseDetailViewProps> = ({ expense, onBack }) => {
  if (!expense) {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-md mx-auto text-center py-20"
      >
        <button onClick={onBack} className="mb-8 p-2 hover:bg-white/5 rounded-full transition-colors flex items-center gap-2 text-gray-400 mx-auto">
          <ArrowLeft className="w-6 h-6" />
          <span className="font-bold text-sm">Volver a movimientos</span>
        </button>
        <p className="text-gray-500 font-medium italic">Selecciona un gasto en Movimientos para ver el detalle</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-colors flex items-center gap-2 text-gray-400">
          <ArrowLeft className="w-6 h-6" />
          <span className="font-bold text-sm">Volver</span>
        </button>
        <h2 className="text-xl font-bold">Detalle del Gasto</h2>
        <button className="p-2 bg-indigo-600/10 hover:bg-indigo-600/20 rounded-full transition-colors group">
          <Edit2 className="w-5 h-5 text-indigo-400 group-hover:scale-110 transition-transform" />
        </button>
      </div>

      <div className="bg-[#151921] rounded-3xl border border-white/5 shadow-2xl overflow-hidden">
        <div className="p-8 text-center bg-white/[0.02] border-b border-white/5">
          <div className="w-16 h-16 bg-rose-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-rose-500/20">
            <CreditCard className="w-8 h-8 text-rose-500" />
          </div>
          <h3 className="text-3xl font-black text-rose-500 mb-1">
            - $ {expense.amount.toLocaleString('es-CO')}
          </h3>
          <p className="text-gray-400 font-bold tracking-widest text-xs uppercase">COP</p>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-white/5 rounded-lg">
              <Info className="w-5 h-5 text-gray-400" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Descripción</p>
              <p className="text-lg font-bold text-white">{expense.description}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/5 rounded-lg">
                <Tag className="w-5 h-5 text-gray-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Categoría</p>
                <p className="text-sm font-bold text-white">{expense.category}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-2 bg-white/5 rounded-lg">
                <Calendar className="w-5 h-5 text-gray-400" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Fecha</p>
                <p className="text-sm font-bold text-white">{expense.date}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 bg-white/[0.01] border-t border-white/5">
          <button 
            disabled
            className="w-full bg-white/5 text-gray-500 py-3 rounded-xl font-bold text-sm cursor-not-allowed border border-white/5"
          >
            Editar sin funcionalidad
          </button>
        </div>
      </div>
    </motion.div>
  );
};
