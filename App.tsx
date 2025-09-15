import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { BudgetProvider } from './src/context/BudgetContext';
import { SimpleNavigator } from './src/navigation/SimpleNavigator';

export default function App() {
  return (
    <BudgetProvider>
      <SimpleNavigator />
      <StatusBar style="auto" />
    </BudgetProvider>
  );
}
