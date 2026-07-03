import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Check, 
  ArrowLeft, 
  DollarSign, 
  Briefcase, 
  TrendingUp, 
  Gift, 
  Wallet, 
  CreditCard,
  Banknote,
  Smartphone,
  Calendar as CalendarIcon,
  Plus
} from 'lucide-react';
import { IncomeCategory, Income } from '../types';

interface RegisterIncomeFormProps {
  onSave: (income: Omit<Income, 'id' | 'type'>) => void;
  onCancel: () => void;
}

const incomeCategories: { label: IncomeCategory; icon: React.ReactNode; color: string }[] = [
  { label: 'Salario', icon: <DollarSign className="w-5 h-5" />, color: 'bg-emerald-500/20 text-emerald-300' },
  { label: 'Trabajo independiente', icon: <Briefcase className="w-5 h-5" />, color: 'bg-blue-500/20 text-blue-300' },
  { label: 'Negocio', icon: <TrendingUp className="w-5 h-5" />, color: 'bg-indigo-500/20 text-indigo-300' },
  { label: 'Inversiones', icon: <Wallet className="w-5 h-5" />, color: 'bg-purple-500/20 text-purple-300' },
  { label: 'Regalo', icon: <Gift className="w-5 h-5" />, color: 'bg-pink-500/20 text-pink-300' },
  { label: 'Bonificación', icon: <Plus className="w-5 h-5" />, color: 'bg-yellow-500/20 text-yellow-300' },
  { label: 'Reembolso', icon: <ArrowLeft className="w-5 h-5" />, color: 'bg-orange-500/20 text-orange-300' },
  { label: 'Otro', icon: <Plus className="w-5 h-5" />, color: 'bg-gray-500/20 text-gray-300' },
];

const paymentMethods = [
  { label: 'Efectivo', icon: <Banknote className="w-4 h-4" /> },
  { label: 'Cuenta bancaria', icon: <Landmark className="w-4 h-4" /> },
  { label: 'Nequi', icon: <Smartphone className="w-4 h-4 text-[#FF0080]" /> },
  { label: 'Daviplata', icon: <Smartphone className="w-4 h-4 text-rose-500" /> },
  { label: 'Tarjeta', icon: <CreditCard className="w-4 h-4" /> },
  { label: 'Otro', icon: <Plus className="w-4 h-4" /> },
];

import { Landmark } from 'lucide-react';

export const RegisterIncomeForm: React.FC<RegisterIncomeFormProps> = ({ onSave, onCancel }) => {
  const [amount, setAmount] = useState('');
  const [displayAmount, setDisplayAmount] = useState('');
  const [category, setCategory] = useState<IncomeCategory | ''>('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [paymentMethod, setPaymentMethod] = useState('');
  const [observations, setObservations] = useState('');
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const formatCOP = (value: string) => {
    const number = value.replace(/\D/g, '');
    if (!number) return '';
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(parseInt(number));
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const numericValue = value.replace(/\D/g, '');
    setAmount(numericValue);
    setDisplayAmount(formatCOP(numericValue));
  };

  const handleSave = () => {
    if (!amount || !category || !description || !paymentMethod) {
      setError('Por favor completa todos los campos obligatorios');
      return;
    }
    
    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      setError('El valor del ingreso debe ser mayor a cero');
      return;
    }

    setShowSuccess(true);
    
    // Slight delay to show success animation before switching
    setTimeout(() => {
      onSave({
        amount: amountNum,
        category: category as IncomeCategory,
        date,
        description,
        paymentMethod,
        observations
      });
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <button onClick={onCancel} className="p-2 hover:bg-white/5 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-400" />
        </button>
        <h2 className="text-xl font-bold">Registrar Nuevo Ingreso</h2>
        <div className="w-10" />
      </div>

      <div className="bg-[#151921] p-8 rounded-3xl border border-white/5 shadow-2xl space-y-8 relative overflow-hidden">
        <AnimatePresence>
          {showSuccess && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute inset-0 bg-emerald-600/90 backdrop-blur-sm z-50 flex flex-col items-center justify-center text-white"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 12 }}
                className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4"
              >
                <Check className="w-10 h-10 text-emerald-600" />
              </motion.div>
              <h3 className="text-2xl font-black mb-2">¡Éxito!</h3>
              <p className="font-bold">Ingreso registrado correctamente</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Valor del ingreso *</label>
              <div className="relative">
                <input 
                  type="text"
                  value={displayAmount}
                  onChange={handleAmountChange}
                  placeholder="$ 0 COP"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-2xl font-extrabold text-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all placeholder:text-gray-700"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Descripción *</label>
              <input 
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Ej. Salario quincena"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Fecha *</label>
              <div className="relative">
                <input 
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none"
                />
                <CalendarIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Medio de pago *</label>
              <div className="grid grid-cols-2 gap-2">
                {paymentMethods.map((method) => (
                  <button
                    key={method.label}
                    onClick={() => setPaymentMethod(method.label)}
                    className={`flex items-center gap-3 p-3 rounded-xl border text-xs font-bold transition-all ${
                      paymentMethod === method.label 
                        ? 'bg-indigo-500/20 border-indigo-500 text-white' 
                        : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'
                    }`}
                  >
                    {method.icon}
                    {method.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Categoría *</label>
              <div className="grid grid-cols-2 gap-2">
                {incomeCategories.map((cat) => (
                  <button
                    key={cat.label}
                    onClick={() => setCategory(cat.label)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all ${
                      category === cat.label 
                        ? 'bg-[#5B3DF5]/20 border-[#5B3DF5] shadow-[0_0_15px_rgba(91,61,245,0.2)]' 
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
              <label className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">Observaciones (Opcional)</label>
              <textarea 
                value={observations}
                onChange={(e) => setObservations(e.target.value)}
                placeholder="Detalles adicionales..."
                rows={4}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 px-5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none"
              />
            </div>
          </div>
        </div>

        {error && (
          <motion.p 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-xs font-bold text-rose-500 bg-rose-500/10 p-3 rounded-xl border border-rose-500/20"
          >
            {error}
          </motion.p>
        )}

        <div className="flex flex-col sm:flex-row gap-4 pt-4">
          <button 
            onClick={handleSave}
            className="flex-1 bg-[#5B3DF5] hover:bg-[#4a32c8] text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-[#5B3DF5]/20 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <Check className="w-6 h-6" />
            Guardar ingreso
          </button>
          <button 
            onClick={onCancel}
            className="sm:w-1/3 bg-white/5 hover:bg-white/10 text-gray-400 py-4 rounded-2xl font-bold text-lg border border-white/5 transition-all"
          >
            Cancelar
          </button>
        </div>
      </div>
    </motion.div>
  );
};
