import React, { useState } from 'react';
import { View, Text, TouchableOpacity, SafeAreaView, StyleSheet } from 'react-native';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

// Import components
import { ModernDashboard } from '../components/ModernDashboard';
import { MinimalTransactions } from '../components/MinimalTransactions';
import { MinimalCategories } from '../components/MinimalCategories';
import { MinimalAddTransaction } from '../components/MinimalAddTransaction';
import { Settings } from '../components/Settings';
import { BudgetCalendar } from '../components/BudgetCalendar';
import { AdjustBudget } from '../components/AdjustBudget';

type Screen = 'Dashboard' | 'Transactions' | 'Categories' | 'AddTransaction' | 'Settings' | 'BudgetCalendar' | 'AdjustBudget';

interface SimpleNavigatorProps {
  initialScreen?: Screen;
}

export const SimpleNavigator: React.FC<SimpleNavigatorProps> = ({ 
  initialScreen = 'Dashboard' 
}) => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(initialScreen);
  const [navigationStack, setNavigationStack] = useState<Screen[]>([initialScreen]);

  const navigate = (screen: Screen) => {
    setCurrentScreen(screen);
    setNavigationStack(prev => [...prev, screen]);
  };

  const goBack = () => {
    if (navigationStack.length > 1) {
      const newStack = navigationStack.slice(0, -1);
      setNavigationStack(newStack);
      setCurrentScreen(newStack[newStack.length - 1]);
    }
  };

  const renderScreen = () => {
    const navigation = {
      navigate,
      goBack,
      push: navigate,
    };

    switch (currentScreen) {
      case 'Dashboard':
        return <ModernDashboard navigation={navigation} />;
      case 'Transactions':
        return <MinimalTransactions navigation={navigation} />;
      case 'Categories':
        return <MinimalCategories navigation={navigation} />;
      case 'AddTransaction':
        return <MinimalAddTransaction navigation={navigation} />;
      case 'Settings':
        return <Settings navigation={navigation} />;
      case 'BudgetCalendar':
        return <BudgetCalendar navigation={navigation} />;
      case 'AdjustBudget':
        return <AdjustBudget navigation={navigation} />;
      default:
        return <ModernDashboard navigation={navigation} />;
    }
  };

  const TabIcon = ({ name, focused }: { name: string; focused: boolean }) => {
    const iconColor = focused ? '#20B2AA' : '#9CA3AF';
    const iconSize = 24;

    switch (name) {
      case 'Dashboard':
        return <Ionicons name="home" size={iconSize} color={iconColor} />;
      case 'Transactions':
        return <MaterialIcons name="add" size={iconSize} color={iconColor} />;
      case 'Categories':
        return <MaterialIcons name="bar-chart" size={iconSize} color={iconColor} />;
      default:
        return <Ionicons name="ellipse-outline" size={iconSize} color={iconColor} />;
    }
  };

  const showBottomTabs = !['AddTransaction', 'Settings', 'BudgetCalendar', 'AdjustBudget'].includes(currentScreen);

  return (
    <SafeAreaView style={styles.container}>
      {/* Modern Header */}
      {!showBottomTabs && (
        <View style={styles.header}>
          <TouchableOpacity
            onPress={goBack}
            style={styles.backButton}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>
            {currentScreen === 'AddTransaction' ? 'Add Transaction' : 
             currentScreen === 'Settings' ? 'Settings' :
             currentScreen === 'BudgetCalendar' ? 'Budget Calendar' :
             currentScreen === 'AdjustBudget' ? 'Adjust Budget' : currentScreen}
          </Text>
        </View>
      )}

      {/* Main Content */}
      <View style={styles.content}>
        {renderScreen()}
      </View>


      {/* Modern Bottom Navigation */}
      {showBottomTabs && (
        <View style={styles.bottomNav}>
          <View style={styles.navContent}>
            <TouchableOpacity
              onPress={() => navigate('Dashboard')}
              style={[
                styles.navItem,
                currentScreen === 'Dashboard' && styles.navItemActive
              ]}
            >
              <TabIcon name="Dashboard" focused={currentScreen === 'Dashboard'} />
              <Text style={[
                styles.navText,
                currentScreen === 'Dashboard' && styles.navTextActive
              ]}>
                Dashboard
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigate('Transactions')}
              style={[
                styles.navItem,
                currentScreen === 'Transactions' && styles.navItemActive
              ]}
            >
              <TabIcon name="Transactions" focused={currentScreen === 'Transactions'} />
              <Text style={[
                styles.navText,
                currentScreen === 'Transactions' && styles.navTextActive
              ]}>
                Transactions
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => navigate('Categories')}
              style={[
                styles.navItem,
                currentScreen === 'Categories' && styles.navItemActive
              ]}
            >
              <TabIcon name="Categories" focused={currentScreen === 'Categories'} />
              <Text style={[
                styles.navText,
                currentScreen === 'Categories' && styles.navTextActive
              ]}>
                Categories
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  backButton: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    marginRight: 16,
  },
  backButtonText: {
    color: '#6B7280',
    fontWeight: '500',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  content: {
    flex: 1,
  },
  bottomNav: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingHorizontal: 24,
    paddingVertical: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  navContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  navItem: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 12,
  },
  navItemActive: {
    backgroundColor: '#F0FDFA',
  },
  navText: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 4,
    color: '#9CA3AF',
  },
  navTextActive: {
    color: '#20B2AA',
  },
});
