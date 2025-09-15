import { StyleSheet } from 'react-native';

export const globalStyles = StyleSheet.create({
  // Background colors
  backgroundGradient: {
    backgroundColor: '#f8fafc', // slate-50
  },
  
  // Card styles
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  
  // Button styles
  primaryButton: {
    backgroundColor: '#3b82f6', // blue-500
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 24,
    shadowColor: '#3b82f6',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  
  // Text styles
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0f172a', // slate-900
  },
  
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#475569', // slate-600
  },
  
  // Income/Expense colors
  incomeColor: {
    color: '#10b981', // emerald-500
  },
  
  expenseColor: {
    color: '#ef4444', // red-500
  },
  
  // Spacing
  container: {
    padding: 24,
  },
  
  section: {
    marginBottom: 32,
  },
});
