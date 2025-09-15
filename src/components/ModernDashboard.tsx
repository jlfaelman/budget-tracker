import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';
import { useBudget } from '../context/BudgetContext';

interface DashboardProps {
  navigation?: any;
}

export const ModernDashboard: React.FC<DashboardProps> = ({ navigation }) => {
  const { state, getMonthlyStats } = useBudget();
  const stats = getMonthlyStats();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: state.currency?.code || 'USD',
    }).format(amount);
  };

  // Calculate budget progress
  const budgetAmount = 2500; // Example budget
  const spentAmount = stats.totalExpenses;
  const progressPercentage = Math.min((spentAmount / budgetAmount) * 100, 100);

  // Calculate today's expenses from actual transactions
  const today = new Date().toISOString().split('T')[0];
  const todaysExpenses = state.transactions
    .filter(t => t.date.toISOString().split('T')[0] === today && t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  // Calculate category data from actual transactions
  const categoryTotals = state.transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, transaction) => {
      const category = state.categories.find(c => c.name === transaction.category);
      if (category) {
        if (!acc[transaction.category]) {
          acc[transaction.category] = {
            name: transaction.category,
            amount: 0,
            icon: category.icon,
            color: category.color,
          };
        }
        acc[transaction.category].amount += transaction.amount;
      }
      return acc;
    }, {} as Record<string, { name: string; amount: number; icon: string; color: string }>);

  const categories = Object.values(categoryTotals).sort((a, b) => b.amount - a.amount);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <TouchableOpacity
          onPress={() => navigation?.navigate?.('Settings')}
          style={styles.settingsButton}
        >
          <Ionicons name="settings" size={24} color="#6B7280" />
        </TouchableOpacity>
      </View>

      {/* My Budget Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>My Budget</Text>
        <View style={styles.budgetRow}>
          <View style={styles.budgetLeft}>
            <Text style={styles.budgetAmount}>{formatCurrency(budgetAmount)}</Text>
            <Text style={styles.budgetLabel}>Amount Spent</Text>
          </View>
          <View style={styles.budgetRight}>
            <Text style={styles.spentAmount}>{formatCurrency(spentAmount)}</Text>
          </View>
        </View>
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill,
                { width: `${progressPercentage}%` }
              ]}
            />
          </View>
        </View>
      </View>

      {/* Expenses Card */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>Expenses</Text>
          <TouchableOpacity onPress={() => navigation?.navigate?.('Transactions')}>
            <Text style={styles.viewAllText}>View All</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.todayLabel}>Today's Expenses</Text>
        <Text style={styles.todayAmount}>{formatCurrency(todaysExpenses)}</Text>
      </View>

          {/* Categories Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Categories</Text>
            <View style={styles.categoriesList}>
              {categories.length === 0 ? (
                <View style={styles.emptyState}>
                  <Ionicons name="receipt-outline" size={48} color="#9CA3AF" />
                  <Text style={styles.emptyStateText}>No expense categories yet</Text>
                  <Text style={styles.emptyStateSubtext}>Add transactions to see your spending by category</Text>
                </View>
              ) : (
                categories.map((category, index) => (
                  <View key={index} style={styles.categoryItem}>
                    <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                      {category.icon === 'restaurant' && <Ionicons name="restaurant" size={20} color="white" />}
                      {category.icon === 'shopping-bag' && <FontAwesome5 name="shopping-bag" size={16} color="white" />}
                      {category.icon === 'card' && <Ionicons name="card" size={20} color="white" />}
                      {category.icon === 'airplane' && <Ionicons name="airplane" size={20} color="white" />}
                      {category.icon === 'car' && <Ionicons name="car" size={20} color="white" />}
                      {category.icon === 'home' && <Ionicons name="home" size={20} color="white" />}
                      {category.icon === 'medical' && <Ionicons name="medical" size={20} color="white" />}
                      {category.icon === 'game-controller' && <Ionicons name="game-controller" size={20} color="white" />}
                      {category.icon === 'fitness' && <Ionicons name="fitness" size={20} color="white" />}
                      {category.icon === 'school' && <Ionicons name="school" size={20} color="white" />}
                      {category.icon === 'cash' && <Ionicons name="cash" size={20} color="white" />}
                      {category.icon === 'gift' && <Ionicons name="gift" size={20} color="white" />}
                    </View>
                    <View style={styles.categoryInfo}>
                      <Text style={styles.categoryName}>{category.name}</Text>
                      <Text style={styles.categoryAmount}>{formatCurrency(category.amount)}</Text>
                    </View>
                  </View>
                ))
              )}
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Quick Actions</Text>
            <View style={styles.quickActions}>
              <TouchableOpacity
                onPress={() => navigation?.navigate?.('BudgetCalendar')}
                style={styles.quickActionButton}
              >
                <Ionicons name="calendar" size={24} color="#20B2AA" />
                <Text style={styles.quickActionText}>Calendar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={() => navigation?.navigate?.('AdjustBudget')}
                style={styles.quickActionButton}
              >
                <Ionicons name="settings" size={24} color="#20B2AA" />
                <Text style={styles.quickActionText}>Adjust Budget</Text>
              </TouchableOpacity>
            </View>
          </View>

        </ScrollView>
      );
    };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  settingsButton: {
    padding: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 24,
    marginBottom: 16,
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  budgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  budgetLeft: {
    flex: 1,
  },
  budgetAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  budgetLabel: {
    fontSize: 14,
    color: '#666666',
  },
  budgetRight: {
    alignItems: 'flex-end',
  },
  spentAmount: {
    fontSize: 28,
    fontWeight: '700',
    color: '#20B2AA',
  },
  progressContainer: {
    marginTop: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: '#E5E5E5',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#20B2AA',
    borderRadius: 4,
  },
  viewAllText: {
    fontSize: 14,
    color: '#20B2AA',
    fontWeight: '500',
  },
  todayLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  todayAmount: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  categoriesList: {
    gap: 16,
  },
  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  categoryIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  categoryInfo: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1A1A1A',
  },
  categoryAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 8,
  },
  quickActionButton: {
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#F0FDFA',
    borderRadius: 12,
    minWidth: 100,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#20B2AA',
    marginTop: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6B7280',
    marginTop: 12,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    marginTop: 4,
    textAlign: 'center',
  },
});