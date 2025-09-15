import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Modal,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useBudget } from '../context/BudgetContext';

interface BudgetCalendarProps {
  navigation?: any;
}

export const BudgetCalendar: React.FC<BudgetCalendarProps> = ({ navigation }) => {
  const { state } = useBudget();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [showMonthYearPicker, setShowMonthYearPicker] = useState(false);
  const [budgetType, setBudgetType] = useState<'monthly' | 'yearly'>('monthly');
  const [budgetAmount, setBudgetAmount] = useState('2500');

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: state.currency?.code || 'USD',
    }).format(amount);
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getTransactionsForDate = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    return state.transactions.filter(transaction => {
      const transactionDate = transaction.date.toISOString().split('T')[0];
      return transactionDate === dateStr;
    });
  };

  const getTotalForDate = (date: Date) => {
    const transactions = getTransactionsForDate(date);
    return transactions.reduce((total, transaction) => {
      return transaction.type === 'expense' 
        ? total - transaction.amount 
        : total + transaction.amount;
    }, 0);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newMonth = new Date(currentMonth);
    if (direction === 'prev') {
      newMonth.setMonth(newMonth.getMonth() - 1);
    } else {
      newMonth.setMonth(newMonth.getMonth() + 1);
    }
    setCurrentMonth(newMonth);
  };

  const selectMonthYear = (month: number, year: number) => {
    const newDate = new Date(year, month, 1);
    setCurrentMonth(newDate);
    setShowMonthYearPicker(false);
  };

  const getCurrentPeriodTransactions = () => {
    if (budgetType === 'yearly') {
      const year = currentMonth.getFullYear();
      return state.transactions.filter(t => 
        t.date.getFullYear() === year
      );
    } else {
      const month = currentMonth.getMonth();
      const year = currentMonth.getFullYear();
      return state.transactions.filter(t => 
        t.date.getMonth() === month && t.date.getFullYear() === year
      );
    }
  };

  const getCurrentPeriodSpending = () => {
    const transactions = getCurrentPeriodTransactions();
    return transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getCurrentPeriodIncome = () => {
    const transactions = getCurrentPeriodTransactions();
    return transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getBudgetProgress = () => {
    const spent = getCurrentPeriodSpending();
    const budget = parseFloat(budgetAmount) || 0;
    return budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString();
  };

  const days = getDaysInMonth(currentMonth);
  const selectedDateTransactions = getTransactionsForDate(selectedDate);
  const selectedDateTotal = getTotalForDate(selectedDate);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Budget Calendar</Text>
        <Text style={styles.subtitle}>Track your daily spending</Text>
      </View>

      {/* Budget Type Selector */}
      <View style={styles.budgetTypeContainer}>
        <View style={styles.budgetTypeSelector}>
          <TouchableOpacity
            onPress={() => setBudgetType('monthly')}
            style={[
              styles.budgetTypeButton,
              budgetType === 'monthly' && styles.budgetTypeButtonActive
            ]}
          >
            <Text style={[
              styles.budgetTypeText,
              budgetType === 'monthly' && styles.budgetTypeTextActive
            ]}>
              Monthly
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => setBudgetType('yearly')}
            style={[
              styles.budgetTypeButton,
              budgetType === 'yearly' && styles.budgetTypeButtonActive
            ]}
          >
            <Text style={[
              styles.budgetTypeText,
              budgetType === 'yearly' && styles.budgetTypeTextActive
            ]}>
              Yearly
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Month Navigation */}
      <View style={styles.monthNavigation}>
        <TouchableOpacity
          onPress={() => navigateMonth('prev')}
          style={styles.navButton}
        >
          <Ionicons name="chevron-back" size={24} color="#6B7280" />
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={() => setShowMonthYearPicker(true)}
          style={styles.monthYearButton}
        >
          <Text style={styles.monthText}>
            {budgetType === 'yearly' 
              ? currentMonth.getFullYear().toString()
              : currentMonth.toLocaleDateString('en-US', { 
                  month: 'long', 
                  year: 'numeric' 
                })
            }
          </Text>
          <Ionicons name="chevron-down" size={16} color="#6B7280" />
        </TouchableOpacity>
        
        <TouchableOpacity
          onPress={() => navigateMonth('next')}
          style={styles.navButton}
        >
          <Ionicons name="chevron-forward" size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* Budget Overview */}
      <View style={styles.budgetOverview}>
        <View style={styles.budgetRow}>
          <View>
            <Text style={styles.budgetLabel}>
              {budgetType === 'yearly' ? 'Yearly' : 'Monthly'} Budget
            </Text>
            <Text style={styles.budgetAmount}>{formatCurrency(parseFloat(budgetAmount) || 0)}</Text>
          </View>
          <View>
            <Text style={styles.spentLabel}>Spent</Text>
            <Text style={styles.spentAmount}>{formatCurrency(getCurrentPeriodSpending())}</Text>
          </View>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressBar, { width: `${getBudgetProgress()}%` }]} />
        </View>
        <Text style={styles.progressText}>
          {getBudgetProgress().toFixed(1)}% of budget used
        </Text>
      </View>

      {/* Calendar Grid */}
      <View style={styles.calendarContainer}>
        {/* Day Headers */}
        <View style={styles.dayHeaders}>
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
            <Text key={day} style={styles.dayHeader}>{day}</Text>
          ))}
        </View>

        {/* Calendar Days */}
        <View style={styles.calendarGrid}>
          {days.map((date, index) => {
            if (!date) {
              return <View key={index} style={styles.dayCell} />;
            }

            const total = getTotalForDate(date);
            const hasTransactions = getTransactionsForDate(date).length > 0;
            
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.dayCell,
                  isToday(date) && styles.todayCell,
                  isSelected(date) && styles.selectedCell,
                ]}
                onPress={() => setSelectedDate(date)}
              >
                <Text style={[
                  styles.dayText,
                  isToday(date) && styles.todayText,
                  isSelected(date) && styles.selectedText,
                ]}>
                  {date.getDate()}
                </Text>
                {hasTransactions && (
                  <View style={[
                    styles.transactionIndicator,
                    total < 0 ? styles.expenseIndicator : styles.incomeIndicator
                  ]} />
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Selected Date Details */}
      <View style={styles.selectedDateContainer}>
        <Text style={styles.selectedDateTitle}>
          {selectedDate.toLocaleDateString('en-US', { 
            weekday: 'long',
            month: 'long', 
            day: 'numeric',
            year: 'numeric'
          })}
        </Text>
        
        <View style={styles.totalContainer}>
          <Text style={styles.totalLabel}>Net Total:</Text>
          <Text style={[
            styles.totalAmount,
            selectedDateTotal < 0 ? styles.expenseAmount : styles.incomeAmount
          ]}>
            {formatCurrency(Math.abs(selectedDateTotal))}
            {selectedDateTotal < 0 ? ' spent' : ' earned'}
          </Text>
        </View>

        {/* Transactions for Selected Date */}
        <ScrollView style={styles.transactionsList}>
          {selectedDateTransactions.length === 0 ? (
            <Text style={styles.noTransactionsText}>No transactions on this date</Text>
          ) : (
            selectedDateTransactions.map((transaction) => (
              <View key={transaction.id} style={styles.transactionItem}>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionDescription}>
                    {transaction.description}
                  </Text>
                  <Text style={styles.transactionCategory}>
                    {transaction.category}
                  </Text>
                </View>
                <Text style={[
                  styles.transactionAmount,
                  transaction.type === 'expense' ? styles.expenseAmount : styles.incomeAmount
                ]}>
                  {transaction.type === 'expense' ? '-' : '+'}
                  {formatCurrency(transaction.amount)}
                </Text>
              </View>
            ))
          )}
        </ScrollView>
      </View>

      {/* Month/Year Picker Modal */}
      <Modal
        visible={showMonthYearPicker}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowMonthYearPicker(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                Select {budgetType === 'yearly' ? 'Year' : 'Month & Year'}
              </Text>
              <TouchableOpacity
                onPress={() => setShowMonthYearPicker(false)}
                style={styles.modalCloseButton}
              >
                <Ionicons name="close" size={24} color="#6B7280" />
              </TouchableOpacity>
            </View>
            
            <ScrollView style={styles.pickerContent}>
              {budgetType === 'yearly' ? (
                // Year picker
                <View style={styles.yearGrid}>
                  {Array.from({ length: 10 }, (_, i) => {
                    const year = new Date().getFullYear() - 5 + i;
                    return (
                      <TouchableOpacity
                        key={year}
                        style={[
                          styles.yearButton,
                          currentMonth.getFullYear() === year && styles.selectedButton
                        ]}
                        onPress={() => selectMonthYear(currentMonth.getMonth(), year)}
                      >
                        <Text style={[
                          styles.yearText,
                          currentMonth.getFullYear() === year && styles.selectedText
                        ]}>
                          {year}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              ) : (
                // Month picker
                <View style={styles.monthGrid}>
                  {Array.from({ length: 12 }, (_, i) => {
                    const monthName = new Date(0, i).toLocaleDateString('en-US', { month: 'long' });
                    return (
                      <TouchableOpacity
                        key={i}
                        style={[
                          styles.monthButton,
                          currentMonth.getMonth() === i && styles.selectedButton
                        ]}
                        onPress={() => selectMonthYear(i, currentMonth.getFullYear())}
                      >
                        <Text style={[
                          styles.monthText,
                          currentMonth.getMonth() === i && styles.selectedText
                        ]}>
                          {monthName}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    paddingHorizontal: 24,
    paddingTop: 80,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 28,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
  },
  budgetTypeContainer: {
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  budgetTypeSelector: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    padding: 4,
  },
  budgetTypeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  budgetTypeButtonActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  budgetTypeText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6B7280',
  },
  budgetTypeTextActive: {
    color: '#111827',
  },
  monthNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  monthYearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
  },
  budgetOverview: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
  },
  budgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  budgetLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  budgetAmount: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  spentLabel: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 4,
  },
  spentAmount: {
    fontSize: 20,
    fontWeight: '600',
    color: '#EF4444',
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#20B2AA',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
  navButton: {
    padding: 8,
  },
  monthText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  calendarContainer: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
  },
  dayHeaders: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  dayHeader: {
    flex: 1,
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    paddingVertical: 8,
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: '14.28%',
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  todayCell: {
    backgroundColor: '#F0FDFA',
    borderRadius: 8,
  },
  selectedCell: {
    backgroundColor: '#20B2AA',
    borderRadius: 8,
  },
  dayText: {
    fontSize: 16,
    color: '#111827',
  },
  todayText: {
    color: '#20B2AA',
    fontWeight: '600',
  },
  selectedText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  transactionIndicator: {
    position: 'absolute',
    bottom: 2,
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  expenseIndicator: {
    backgroundColor: '#EF4444',
  },
  incomeIndicator: {
    backgroundColor: '#10B981',
  },
  selectedDateContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginTop: 16,
    borderRadius: 12,
    padding: 16,
  },
  selectedDateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    marginBottom: 16,
  },
  totalLabel: {
    fontSize: 16,
    color: '#6B7280',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '600',
  },
  expenseAmount: {
    color: '#EF4444',
  },
  incomeAmount: {
    color: '#10B981',
  },
  transactionsList: {
    flex: 1,
  },
  noTransactionsText: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 16,
    marginTop: 32,
  },
  transactionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  transactionCategory: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '90%',
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
  },
  modalCloseButton: {
    padding: 4,
  },
  pickerContent: {
    padding: 20,
  },
  yearGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  yearButton: {
    width: '30%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    alignItems: 'center',
  },
  monthGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  monthButton: {
    width: '30%',
    paddingVertical: 12,
    paddingHorizontal: 8,
    marginBottom: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    alignItems: 'center',
  },
  selectedButton: {
    backgroundColor: '#20B2AA',
  },
  yearText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  selectedText: {
    color: '#FFFFFF',
  },
});
