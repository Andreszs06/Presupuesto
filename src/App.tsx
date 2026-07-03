/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { SummaryCards } from './components/SummaryCards';
import { ExpenseChart } from './components/ExpenseChart';
import { RecentTransactions } from './components/RecentTransactions';
import { MovementsListView } from './components/MovementsListView';
import { ExpenseDetailView } from './components/ExpenseDetailView';
import { RegisterExpenseForm } from './components/RegisterExpenseForm';
import { RegisterIncomeForm } from './components/RegisterIncomeForm';
import { AssistantDrawer } from './components/AssistantDrawer';
import { mockBudgetData } from './data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { Wallet, Plus, AlertCircle, CheckCircle2, TrendingUp, Bot } from 'lucide-react';
import { formatCurrency } from './lib/utils';
import { View, Expense, Income, Movement } from './types';

export default function App() {
  const [view, setView] = useState<View>('DASHBOARD');
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [incomes, setIncomes] = useState<Income[]>([]);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const [initialMonthlyBudget, setInitialMonthlyBudget] = useState(mockBudgetData.monthlyBudget);
  
  const totalSpent = useMemo(() => expenses.reduce((acc, curr) => acc + curr.amount, 0), [expenses]);
  const totalIncomes = useMemo(() => incomes.reduce((acc, curr) => acc + curr.amount, 0), [incomes]);
  
  const monthlyBudget = initialMonthlyBudget + totalIncomes;
  const availableBalance = monthlyBudget - totalSpent;
  const spentPercentage = (totalSpent / monthlyBudget) * 100;

  // Unified movements list sorted by date
  const allMovements = useMemo(() => {
    const combined: Movement[] = [...expenses, ...incomes];
    return combined.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [expenses, incomes]);

  const handleSaveExpense = (newExpense: Omit<Expense, 'id' | 'type'>) => {
    const expense: Expense = {
      ...newExpense,
      id: Math.random().toString(36).substr(2, 9),
      type: 'expense'
    };
    setExpenses([expense, ...expenses]);
    setView('DASHBOARD');
  };

  const handleAssistantRegisterExpense = (newExpense: Omit<Expense, 'id' | 'type'>) => {
    const expense: Expense = {
      ...newExpense,
      id: Math.random().toString(36).substr(2, 9),
      type: 'expense'
    };
    setExpenses(prev => [expense, ...prev]);
  };

  const handleSaveIncome = (newIncome: Omit<Income, 'id' | 'type'>) => {
    const income: Income = {
      ...newIncome,
      id: Math.random().toString(36).substr(2, 9),
      type: 'income'
    };
    setIncomes([income, ...incomes]);
    setView('DASHBOARD');
  };

  const handleSelectExpense = (expense: Expense) => {
    setSelectedExpense(expense);
    setView('EXPENSE_DETAIL');
  };

  return (
    <div className="min-h-screen bg-[#0B0E14] text-white py-12 px-4 sm:px-6 lg:px-8 font-sans selection:bg-[#5B3DF5]/30">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div 
            className="flex items-center gap-5 cursor-pointer group" 
            onClick={() => setView('DASHBOARD')}
          >
            <div className="w-14 h-14 bg-[#5B3DF5] rounded-2xl flex items-center justify-center shadow-2xl shadow-[#5B3DF5]/20 group-hover:scale-105 transition-all duration-300">
              <Wallet className="text-white w-8 h-8" />
            </div>
            <div className="space-y-1">
              <h1 className="text-3xl font-black tracking-tight text-white leading-none">Mi Presupuesto</h1>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.2em]">Sincronizado • Control Total</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <AnimatePresence mode="wait">
              {view === 'DASHBOARD' && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-2 bg-white/[0.03] p-1.5 rounded-2xl border border-white/5"
                >
                  <button
                    onClick={() => setIsAssistantOpen(true)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all active:scale-95"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    Asistente
                  </button>
                  <button
                    onClick={() => setView('REGISTER_INCOME_FORM')}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 transition-all active:scale-95"
                  >
                    <TrendingUp className="w-3.5 h-3.5" />
                    Ingreso
                  </button>
                  <button
                    onClick={() => setView('REGISTER_FORM')}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-bold bg-[#5B3DF5] hover:bg-[#4a32c8] text-white shadow-xl shadow-[#5B3DF5]/20 transition-all active:scale-95"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Registrar Gasto
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex items-center gap-3">
              <div className={`px-4 py-2 rounded-xl flex items-center gap-2 border transition-all ${
                availableBalance >= 0 
                  ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-500/70' 
                  : 'bg-rose-500/5 border-rose-500/10 text-rose-500/70'
              }`}>
                {availableBalance >= 0 ? (
                  <CheckCircle2 className="w-3.5 h-3.5" />
                ) : (
                  <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
                )}
                <span className="text-[10px] font-black uppercase tracking-widest">
                  {availableBalance >= 0 ? 'Balance Positivo' : 'Balance Negativo'}
                </span>
              </div>
            </div>
          </div>
        </header>

        <main className="min-h-[600px]">
          <AnimatePresence mode="wait">
            {view === 'DASHBOARD' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <SummaryCards 
                  budget={monthlyBudget} 
                  spent={totalSpent} 
                  available={availableBalance}
                  onUpdateBudget={setInitialMonthlyBudget}
                />

                <div className="bg-[#151921] p-6 rounded-2xl border border-white/5">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">Progreso del Presupuesto</h3>
                    <span className={`text-sm font-bold ${spentPercentage > 100 ? 'text-rose-500' : 'text-white'}`}>
                      {spentPercentage.toFixed(1)}% gastado
                    </span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-4 overflow-hidden shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: Math.min(spentPercentage, 100) + '%' }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className={`${spentPercentage > 100 ? 'bg-rose-500' : 'bg-emerald-500'} h-full rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)]`}
                    />
                  </div>
                  <div className="flex justify-between mt-3 text-xs text-gray-500 font-medium">
                    <span>Gastado: {formatCurrency(totalSpent)}</span>
                    <span className={availableBalance < 0 ? 'text-rose-400 font-bold' : ''}>
                      {availableBalance < 0 ? 'Excedido: ' : 'Restante: '} 
                      {formatCurrency(Math.abs(availableBalance))}
                    </span>
                  </div>
                </div>

                {expenses.length === 0 ? (
                  <div className="bg-[#151921] p-12 rounded-2xl border border-white/5 border-dashed flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                      <Plus className="w-8 h-8 text-gray-600" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Aún no hay gastos este mes</h3>
                    <p className="text-gray-500 text-sm mb-8 max-w-xs">
                      Registra el primero y empieza a ver en qué se va la plata
                    </p>
                    <button 
                      onClick={() => setView('REGISTER_FORM')}
                      className="bg-[#5B3DF5] hover:bg-[#4a32c8] text-white px-8 py-3 rounded-xl font-bold shadow-xl shadow-[#5B3DF5]/20 transition-all active:scale-95"
                    >
                      Registrar tu primer gasto
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <ExpenseChart data={mockBudgetData.dailyHistory} />
                    </div>
                    <div className="lg:col-span-1">
                      <RecentTransactions 
                        movements={allMovements} 
                        onSeeAll={() => setView('MOVEMENTS_LIST')}
                        onSelectExpense={handleSelectExpense}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {view === 'MOVEMENTS_LIST' && (
              <MovementsListView 
                movements={allMovements}
                onBack={() => setView('DASHBOARD')}
                onSelectExpense={handleSelectExpense}
                onGoToRegister={() => setView('REGISTER_FORM')}
              />
            )}

            {view === 'EXPENSE_DETAIL' && (
              <ExpenseDetailView 
                expense={selectedExpense}
                onBack={() => setView('MOVEMENTS_LIST')}
              />
            )}

            {view === 'REGISTER_FORM' && (
              <RegisterExpenseForm 
                onSave={handleSaveExpense}
                onCancel={() => setView('DASHBOARD')}
              />
            )}

            {view === 'REGISTER_INCOME_FORM' && (
              <RegisterIncomeForm 
                onSave={handleSaveIncome}
                onCancel={() => setView('DASHBOARD')}
              />
            )}
          </AnimatePresence>
        </main>

        <footer className="mt-12 pt-8 border-t border-white/5 text-center text-gray-500 text-xs">
          <p>© 2026 Mi Presupuesto Mensual • Finanzas personales simplificadas</p>
        </footer>
      </div>

      <AssistantDrawer 
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        onRegisterExpense={handleAssistantRegisterExpense}
        userName="Andrés"
        availableBalance={availableBalance}
      />
    </div>
  );
}

