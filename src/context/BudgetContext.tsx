import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Transaction, Category, Budget, AppState, Currency } from '../types';

// Initial state
const initialState: AppState = {
  transactions: [],
  categories: [
    { id: '1', name: 'Income', color: '#10B981', icon: 'cash' },
  ],
  budgets: [],
  currentMonth: new Date().toISOString().slice(0, 7),
  currency: { code: 'USD', symbol: '$', name: 'US Dollar' },
};

// Action types
type BudgetAction =
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'UPDATE_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'SET_CURRENT_MONTH'; payload: string }
  | { type: 'UPDATE_CURRENCY'; payload: Currency };

// Reducer
const budgetReducer = (state: AppState, action: BudgetAction): AppState => {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [...state.transactions, action.payload],
      };
    case 'UPDATE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? action.payload : t
        ),
      };
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };
    case 'ADD_CATEGORY':
      return {
        ...state,
        categories: [...state.categories, action.payload],
      };
    case 'UPDATE_CATEGORY':
      return {
        ...state,
        categories: state.categories.map(c =>
          c.id === action.payload.id ? action.payload : c
        ),
      };
    case 'DELETE_CATEGORY':
      return {
        ...state,
        categories: state.categories.filter(c => c.id !== action.payload),
      };
    case 'SET_CURRENT_MONTH':
      return {
        ...state,
        currentMonth: action.payload,
      };
    case 'UPDATE_CURRENCY':
      return {
        ...state,
        currency: action.payload,
      };
    default:
      return state;
  }
};

// Context
interface BudgetContextType {
  state: AppState;
  dispatch: React.Dispatch<BudgetAction>;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  addCategory: (category: Omit<Category, 'id'>) => void;
  updateCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  updateCurrency: (currency: Currency) => void;
  getMonthlyStats: () => {
    totalIncome: number;
    totalExpenses: number;
    netIncome: number;
    topCategories: Array<{
      category: string;
      amount: number;
      percentage: number;
    }>;
  };
}

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

// Provider
export const BudgetProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(budgetReducer, initialState);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    
    // Check if category exists, if not create it
    const existingCategory = state.categories.find(cat => cat.name === transaction.category);
    if (!existingCategory && transaction.category !== 'Income') {
      const categoryColors = ['#FF6B35', '#FF69B4', '#8B5CF6', '#EC4899', '#EF4444', '#06B6D4', '#84CC16', '#F59E0B', '#8B5A2B', '#6B7280'];
      const categoryIcons = ['restaurant', 'shopping-bag', 'car', 'game-controller', 'medical', 'phone', 'home', 'gift', 'fitness', 'school'];
      
      const randomColor = categoryColors[Math.floor(Math.random() * categoryColors.length)];
      const randomIcon = categoryIcons[Math.floor(Math.random() * categoryIcons.length)];
      
      const newCategory: Category = {
        id: Date.now().toString() + '_cat',
        name: transaction.category,
        color: randomColor,
        icon: randomIcon,
      };
      dispatch({ type: 'ADD_CATEGORY', payload: newCategory });
    }
    
    dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction });
  };

  const updateTransaction = (transaction: Transaction) => {
    dispatch({ type: 'UPDATE_TRANSACTION', payload: transaction });
  };

  const deleteTransaction = (id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  const addCategory = (category: Omit<Category, 'id'>) => {
    const newCategory: Category = {
      ...category,
      id: Date.now().toString(),
    };
    dispatch({ type: 'ADD_CATEGORY', payload: newCategory });
  };

  const updateCategory = (category: Category) => {
    dispatch({ type: 'UPDATE_CATEGORY', payload: category });
  };

  const deleteCategory = (id: string) => {
    dispatch({ type: 'DELETE_CATEGORY', payload: id });
  };

  const updateCurrency = (currency: Currency) => {
    dispatch({ type: 'UPDATE_CURRENCY', payload: currency });
  };

  const getMonthlyStats = () => {
    const currentMonthTransactions = state.transactions.filter(
      t => t.date.toISOString().slice(0, 7) === state.currentMonth
    );

    const totalIncome = currentMonthTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const netIncome = totalIncome - totalExpenses;

    // Calculate top categories
    const categoryTotals = currentMonthTransactions
      .filter(t => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    const topCategories = Object.entries(categoryTotals)
      .map(([category, amount]) => ({
        category,
        amount,
        percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    return {
      totalIncome,
      totalExpenses,
      netIncome,
      topCategories,
    };
  };

  const value: BudgetContextType = {
    state,
    dispatch,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    addCategory,
    updateCategory,
    deleteCategory,
    updateCurrency,
    getMonthlyStats,
  };

  return (
    <BudgetContext.Provider value={value}>
      {children}
    </BudgetContext.Provider>
  );
};

// Hook
export const useBudget = () => {
  const context = useContext(BudgetContext);
  if (context === undefined) {
    throw new Error('useBudget must be used within a BudgetProvider');
  }
  return context;
};
