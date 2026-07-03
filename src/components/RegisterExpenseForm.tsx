import React, { useState } from 'react';
import { motion } from 'motion/react';
import { X, Check, Utensils, Bus, Zap, ShoppingBag, Film, ArrowLeft, Heart, Book, Home, Plus } from 'lucide-react';
import { Category, Expense } from '../types';

interface RegisterExpenseFormProps {
  onSave: (expense: Omit<Expense, 'id'>) => void;
  onCancel: () => void;
}

const categories: { label: Category; icon: React.ReactNode; color: string }[] = [
  { label: 'Comida', icon: <Utensils className="w-5 h-5" />, color: 'bg-purple-500/20 text-purple-300' },
  { label: 'Transporte', icon: <Bus className="w-5 h-5" />, color: 'bg-blue-500/20 text-blue-300' },
  { label: 'Entretenimiento', icon: <Film className="w-5 h-5" />, color: 'bg-rose-500/20 text-rose-300' },
  { label: 'Salud', icon: <Heart className="w-5 h-5" />, color: 'bg-emerald-500/20 text-emerald-300' },
  { label: 'Educación', icon: <Book className="w-5 h-5" />, color: 'bg-cyan-500/20 text-cyan-300' },
  { label: 'Servicios', icon: <Zap className="w-5 h-5" />, color: 'bg-indigo-500/20 text-indigo-300' },
  { label: 'Hogar', icon: <Home className="w-5 h-5" />, color: 'bg-orange-500/20 text-orange-300' },
  { label: 'Ropa', icon: <ShoppingBag className="w-5 h-5" />, color: 'bg-amber-500/20 text-amber-300' },
  { label: 'Otro', icon: <Plus className="w-5 h-5" />, color: 'bg-gray-500/20 text-gray-300' },
];

export const RegisterExpenseForm: React.FC<RegisterExpenseFormProps> = ({ onSave, onCancel }) => {
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category | ''>('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!amount || !category || !description) {
      setError('Por favor completa todos los campos');
      return;
    }
    
    const amountNum = parseFloat(amount.replace(/\D/g, ''));
    if (isNaN(amountNum) || amountNum <= 0) {
      setError('Monto inválido');
      return;
    }

    onSave({
      amount: amountNum,
      category: category as Category,
      date: new Date().toISOString().split('T')[0],
      description
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <button onClick={onCancel} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-400" />
        </button>
        <h2 className="text-xl font-bold">Registrar Gasto</h2>
        <div className="w-10" /> {/* Spacer */}
      </div>

      <div className="bg-[#151921] p-6 rounded-2xl border border-white/5 shadow-2xl space-y-6">
        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Monto (COP)</label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-emerald-500">$</span>
            <input 
              type="text"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-10 pr-4 text-2xl font-extrabold focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Categoría</label>
          <div className="grid grid-cols-3 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.label}
                onClick={() => setCategory(cat.label)}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                  category === cat.label 
                    ? 'bg-indigo-500/20 border-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.2)]' 
                    : 'bg-white/5 border-white/5 hover:border-white/20'
                }`}
              >
                <div className={`p-2 rounded-lg mb-2 ${cat.color}`}>
                  {cat.icon}
                </div>
                <span className="text-[10px] font-bold text-center leading-tight">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Descripción</label>
          <input 
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="¿En qué gastaste?"
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
          />
        </div>

        {error && (
          <p className="text-xs font-bold text-rose-500 animate-pulse">{error}</p>
        )}

        <button 
          onClick={handleSave}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          <Check className="w-5 h-5" />
          Guardar Gasto
        </button>
      </div>
    </motion.div>
  );
};
