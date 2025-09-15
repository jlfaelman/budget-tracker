import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useBudget } from '../context/BudgetContext';

interface DashboardProps {
  navigation?: any;
}

export const MinimalDashboard: React.FC<DashboardProps> = ({ navigation }) => {
  const { state, getMonthlyStats } = useBudget();
  const stats = getMonthlyStats();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Budget</Text>
        <Text style={styles.subtitle}>
          {new Date().toLocaleDateString('en-US', { 
            month: 'long', 
            year: 'numeric' 
          })}
        </Text>
      </View>

      {/* Summary Cards */}
      <View style={styles.summaryContainer}>
        <View style={styles.cardRow}>
          <View style={[styles.summaryCard, styles.incomeCard]}>
            <Text style={styles.cardLabel}>Income</Text>
            <Text style={styles.cardAmount}>{formatCurrency(stats.totalIncome)}</Text>
          </View>

          <View style={[styles.summaryCard, styles.expenseCard]}>
            <Text style={styles.cardLabel}>Expenses</Text>
            <Text style={styles.cardAmount}>{formatCurrency(stats.totalExpenses)}</Text>
          </View>
        </View>

        <View style={[styles.summaryCard, styles.netCard]}>
          <Text style={styles.cardLabel}>Net Income</Text>
          <Text style={[
            styles.netAmount,
            { color: stats.netIncome >= 0 ? '#059669' : '#DC2626' }
          ]}>
            {formatCurrency(stats.netIncome)}
          </Text>
        </View>
      </View>

      {/* Top Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        
        <View style={styles.categoriesCard}>
          {stats.topCategories.length > 0 ? (
            stats.topCategories.map((category, index) => (
              <View key={index} style={styles.categoryItem}>
                <View style={styles.categoryInfo}>
                  <Text style={styles.categoryName}>{category.category}</Text>
                  <Text style={styles.categoryAmount}>{formatCurrency(category.amount)}</Text>
                </View>
                <View style={styles.progressContainer}>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill,
                        { width: `${Math.min(category.percentage, 100)}%` }
                      ]}
                    />
                  </View>
                </View>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No expenses this month</Text>
            </View>
          )}
        </View>
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent</Text>
          <TouchableOpacity
            onPress={() => navigation?.navigate?.('Transactions')}
            style={styles.viewAllButton}
          >
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.transactionsCard}>
          {state.transactions.slice(0, 5).map((transaction, index) => (
            <View key={transaction.id}>
              <View style={styles.transactionItem}>
                <View style={styles.transactionInfo}>
                  <Text style={styles.transactionDescription}>{transaction.description}</Text>
                  <Text style={styles.transactionDetails}>
                    {transaction.category} • {transaction.date.toLocaleDateString()}
                  </Text>
                </View>
                
                <Text style={[
                  styles.transactionAmount,
                  { color: transaction.type === 'income' ? '#059669' : '#DC2626' }
                ]}>
                  {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </Text>
              </View>
              {index < state.transactions.slice(0, 5).length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsRow}>
          <TouchableOpacity
            onPress={() => navigation?.navigate?.('AddTransaction')}
            style={[styles.actionButton, styles.incomeButton]}
          >
            <Text style={styles.actionText}>Add Income</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={() => navigation?.navigate?.('AddTransaction', { type: 'expense' })}
            style={[styles.actionButton, styles.expenseButton]}
          >
            <Text style={styles.actionText}>Add Expense</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 32,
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
  summaryContainer: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  cardRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  incomeCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#059669',
  },
  expenseCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#DC2626',
  },
  netCard: {
    borderLeftWidth: 4,
    borderLeftColor: '#6B7280',
  },
  cardLabel: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
    marginBottom: 8,
  },
  cardAmount: {
    color: '#111827',
    fontSize: 24,
    fontWeight: '700',
  },
  netAmount: {
    fontSize: 28,
    fontWeight: '700',
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
  viewAllButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
  },
  viewAllText: {
    color: '#374151',
    fontSize: 14,
    fontWeight: '500',
  },
  categoriesCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryItem: {
    marginBottom: 16,
  },
  categoryInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: '#E5E7EB',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6B7280',
    borderRadius: 2,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  emptyText: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  transactionsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  transactionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 4,
  },
  transactionDetails: {
    fontSize: 14,
    color: '#6B7280',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 20,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  incomeButton: {
    backgroundColor: '#FFFFFF',
    borderColor: '#059669',
  },
  expenseButton: {
    backgroundColor: '#FFFFFF',
    borderColor: '#DC2626',
  },
  actionText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
