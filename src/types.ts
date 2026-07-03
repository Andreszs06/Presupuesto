export type Category = 
  | 'Comida' 
  | 'Transporte' 
  | 'Entretenimiento' 
  | 'Salud' 
  | 'Educación' 
  | 'Servicios' 
  | 'Hogar' 
  | 'Ropa' 
  | 'Otro';

export type IncomeCategory = 
  | 'Salario'
  | 'Trabajo independiente'
  | 'Negocio'
  | 'Inversiones'
  | 'Regalo'
  | 'Bonificación'
  | 'Reembolso'
  | 'Otro';

export type View = 'DASHBOARD' | 'MOVEMENTS_LIST' | 'EXPENSE_DETAIL' | 'REGISTER_FORM' | 'REGISTER_INCOME_FORM';

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  date: string;
  description: string;
  type: 'expense';
}

export interface Income {
  id: string;
  amount: number;
  category: IncomeCategory;
  date: string;
  description: string;
  paymentMethod: string;
  observations?: string;
  type: 'income';
}

export type Movement = Expense | Income;

export interface DailyExpense {
  day: number;
  amount: number;
}

export interface BudgetData {
  monthlyBudget: number;
  totalSpent: number;
  availableBalance: number;
  expenses: Expense[];
  incomes?: Income[];
  dailyHistory: DailyExpense[];
}
