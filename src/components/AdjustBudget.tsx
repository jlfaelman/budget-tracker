import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StyleSheet,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useBudget } from '../context/BudgetContext';

interface AdjustBudgetProps {
  navigation?: any;
}

export const AdjustBudget: React.FC<AdjustBudgetProps> = ({ navigation }) => {
  const { state, updateCurrency } = useBudget();
  const [monthlyBudget, setMonthlyBudget] = useState('2500');
  const [selectedCurrency, setSelectedCurrency] = useState(state.currency);

  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'JPY', symbol: '¥', name: 'Japanese Yen' },
    { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar' },
  ];

  const handleSaveBudget = () => {
    if (!monthlyBudget || parseFloat(monthlyBudget) <= 0) {
      Alert.alert('Error', 'Please enter a valid budget amount');
      return;
    }

    // Here you would typically save the budget to your state/context
    Alert.alert('Success', 'Budget updated successfully!');
    navigation?.goBack?.();
  };

  const handleCurrencyChange = (currency: any) => {
    setSelectedCurrency(currency);
    updateCurrency(currency);
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Adjust Budget</Text>
        <Text style={styles.subtitle}>Set your monthly budget and preferences</Text>
      </View>

      {/* Monthly Budget Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Monthly Budget</Text>
        <View style={styles.inputContainer}>
          <Text style={styles.currencySymbol}>{selectedCurrency.symbol}</Text>
          <TextInput
            style={styles.budgetInput}
            value={monthlyBudget}
            onChangeText={setMonthlyBudget}
            placeholder="0.00"
            keyboardType="numeric"
            placeholderTextColor="#9CA3AF"
          />
        </View>
        <Text style={styles.helpText}>
          Set your total monthly budget for all expenses
        </Text>
      </View>

      {/* Currency Selection */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Currency</Text>
        <View style={styles.currencyList}>
          {currencies.map((currency) => (
            <TouchableOpacity
              key={currency.code}
              style={[
                styles.currencyOption,
                selectedCurrency.code === currency.code && styles.currencyOptionSelected
              ]}
              onPress={() => handleCurrencyChange(currency)}
            >
              <View style={styles.currencyInfo}>
                <Text style={styles.currencySymbol}>{currency.symbol}</Text>
                <View>
                  <Text style={styles.currencyCode}>{currency.code}</Text>
                  <Text style={styles.currencyName}>{currency.name}</Text>
                </View>
              </View>
              {selectedCurrency.code === currency.code && (
                <Ionicons name="checkmark-circle" size={24} color="#20B2AA" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Budget Categories */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Category Budgets</Text>
        <Text style={styles.helpText}>
          Set individual budgets for each category (optional)
        </Text>
        
        {state.categories.filter(cat => cat.name !== 'Income').map((category) => (
          <View key={category.id} style={styles.categoryBudgetItem}>
            <View style={styles.categoryInfo}>
              <View style={[styles.categoryIcon, { backgroundColor: category.color }]}>
                <Ionicons name="ellipse" size={16} color="white" />
              </View>
              <Text style={styles.categoryName}>{category.name}</Text>
            </View>
            <View style={styles.categoryBudgetInput}>
              <Text style={styles.currencySymbol}>{selectedCurrency.symbol}</Text>
              <TextInput
                style={styles.categoryInput}
                placeholder="0"
                keyboardType="numeric"
                placeholderTextColor="#9CA3AF"
              />
            </View>
          </View>
        ))}
      </View>

      {/* Save Button */}
      <View style={styles.section}>
        <TouchableOpacity
          onPress={handleSaveBudget}
          style={styles.saveButton}
        >
          <Text style={styles.saveButtonText}>Save Budget Settings</Text>
        </TouchableOpacity>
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
    paddingTop: 80,
    paddingBottom: 32,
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
  section: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  currencySymbol: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginRight: 8,
  },
  budgetInput: {
    flex: 1,
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    paddingVertical: 16,
  },
  helpText: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  currencyList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    overflow: 'hidden',
  },
  currencyOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  currencyOptionSelected: {
    backgroundColor: '#F0FDFA',
  },
  currencyInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  currencyCode: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  currencyName: {
    fontSize: 14,
    color: '#6B7280',
  },
  categoryBudgetItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  categoryName: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '500',
  },
  categoryBudgetInput: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  categoryInput: {
    fontSize: 14,
    color: '#111827',
    minWidth: 60,
    textAlign: 'right',
  },
  saveButton: {
    backgroundColor: '#111827',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
