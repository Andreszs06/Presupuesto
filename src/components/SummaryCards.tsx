import React from 'react';
import { motion } from 'motion/react';
import { Landmark, TrendingUp, Wallet, Edit2 } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

interface SummaryCardsProps {
  budget: number;
  spent: number;
  available: number;
}

export const SummaryCards: React.FC<SummaryCardsProps & { onUpdateBudget?: (newBudget: number) => void }> = ({ budget, spent, available, onUpdateBudget }) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [editValue, setEditValue] = React.useState(budget.toString());

  React.useEffect(() => {
    if (!isEditing) {
      setEditValue(budget.toString());
    }
  }, [budget, isEditing]);

  const handleUpdate = () => {
    const val = parseFloat(editValue.replace(/\D/g, ''));
    if (!isNaN(val) && val > 0) {
      onUpdateBudget?.(val);
      setIsEditing(false);
    } else {
      setIsEditing(false);
      setEditValue(budget.toString());
    }
  };

  const cards = [
    {
      id: 'budget',
      title: 'PRESUPUESTO MENSUAL',
      subtitle: 'Haz clic para editar',
      value: budget,
      icon: <Landmark className="w-5 h-5 text-indigo-400" />,
      color: 'bg-[#151921]',
      textColor: 'text-white',
      iconBg: 'bg-indigo-500/10',
      editable: true
    },
    {
      id: 'spent',
      title: 'TOTAL GASTADO',
      subtitle: 'Gastos acumulados',
      value: spent,
      icon: <TrendingUp className="w-5 h-5 text-rose-400" />,
      color: 'bg-[#151921]',
      textColor: 'text-rose-500',
      iconBg: 'bg-rose-500/10',
      editable: false
    },
    {
      id: 'available',
      title: 'SALDO DISPONIBLE',
      subtitle: 'Disponible para gastar',
      value: available,
      icon: <Wallet className="w-5 h-5 text-emerald-400" />,
      color: 'bg-[#151921]',
      textColor: available >= 0 ? 'text-emerald-500' : 'text-rose-500',
      iconBg: available >= 0 ? 'bg-emerald-500/10' : 'bg-rose-500/10',
      editable: false
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <motion.div
          key={card.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={card.color + " p-8 rounded-2xl border border-white/5 shadow-xl group relative overflow-hidden"}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-2.5 ${card.iconBg} rounded-lg`}>
              {card.icon}
            </div>
            <span className="text-[11px] font-bold tracking-widest text-gray-400 uppercase">
              {card.title}
            </span>
          </div>
          <div className="space-y-1">
            {card.editable && isEditing ? (
              <div className="flex items-center gap-2">
                <input 
                  autoFocus
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onBlur={handleUpdate}
                  onKeyDown={(e) => e.key === 'Enter' && handleUpdate()}
                  className="bg-white/5 border border-indigo-500/50 rounded-lg py-1 px-2 text-2xl font-extrabold text-white w-full outline-none"
                />
              </div>
            ) : (
              <p 
                onClick={() => card.editable && setIsEditing(true)}
                className={"text-3xl font-extrabold tracking-tight cursor-pointer " + card.textColor}
              >
                $ {card.value.toLocaleString('es-CO')} COP
              </p>
            )}
            <p className="text-xs text-gray-500 font-medium">{card.subtitle}</p>
          </div>
          {card.editable && !isEditing && (
            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="bg-white/5 p-1 rounded-md">
                <Edit2 className="w-3 h-3 text-gray-400" />
              </div>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
};
