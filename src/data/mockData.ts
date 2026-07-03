import { BudgetData, Expense, DailyExpense } from '../types';

const BUDGET = 3500000;

const expenses: Expense[] = [
  {
    id: '1',
    amount: 125000,
    category: 'Comida',
    date: '2026-07-02',
    description: 'Mercado semanal',
    type: 'expense'
  },
  {
    id: '2',
    amount: 45000,
    category: 'Transporte',
    date: '2026-07-01',
    description: 'Recarga tarjeta Transmilenio',
    type: 'expense'
  },
  {
    id: '3',
    amount: 250000,
    category: 'Servicios',
    date: '2026-06-30',
    description: 'Pago luz y agua',
    type: 'expense'
  },
  {
    id: '4',
    amount: 85000,
    category: 'Entretenimiento',
    date: '2026-06-29',
    description: 'Cine y cena',
    type: 'expense'
  },
  {
    id: '5',
    amount: 150000,
    category: 'Ropa',
    date: '2026-06-28',
    description: 'Zapatos nuevos',
    type: 'expense'
  }
];

// Generate realistic daily history for the month
const dailyHistory: DailyExpense[] = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  amount: Math.floor(Math.random() * (150000 - 10000 + 1)) + 10000
}));

const totalSpent = dailyHistory.reduce((acc, curr) => acc + curr.amount, 0);

export const mockBudgetData: BudgetData = {
  monthlyBudget: BUDGET,
  totalSpent: totalSpent,
  availableBalance: BUDGET - totalSpent,
  expenses: expenses,
  dailyHistory: dailyHistory
};
