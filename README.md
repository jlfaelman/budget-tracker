# Budget Tracker App

A comprehensive React Native budgeting application built with Expo, TypeScript, and NativeWind for styling.

## Features

### 📊 Dashboard
- Monthly financial overview with income, expenses, and net income
- Visual progress bars for top spending categories
- Recent transactions list
- Quick action buttons for adding income/expenses

### 📝 Transaction Management
- Add income and expense transactions
- Categorize transactions with custom categories
- View all transactions with filtering options
- Delete transactions with confirmation
- Real-time financial calculations

### 🏷️ Category Management
- Create custom categories with icons and colors
- Edit existing categories
- Delete categories
- Pre-built categories for common expenses

### 🎨 Modern UI/UX
- Clean, modern design with Tailwind CSS
- Intuitive navigation with bottom tabs
- Responsive layout
- Color-coded financial data (green for income, red for expenses)

## Tech Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **NativeWind** (Tailwind CSS for React Native) for styling
- **React Navigation** for navigation
- **React Context** for state management
- **React Hooks** for component logic

## Project Structure

```
src/
├── components/          # React components
│   ├── Dashboard.tsx    # Main dashboard view
│   ├── AddTransaction.tsx # Add/edit transactions
│   ├── Transactions.tsx # Transaction list
│   └── Categories.tsx   # Category management
├── context/            # State management
│   └── BudgetContext.tsx # Global app state
├── navigation/         # Navigation setup
│   └── AppNavigator.tsx # Tab and stack navigation
└── types/              # TypeScript definitions
    └── index.ts        # Type definitions
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on device/simulator:**
   ```bash
   npm run ios     # iOS simulator
   npm run android # Android emulator
   npm run web     # Web browser
   ```

## Usage

### Adding Transactions
1. Navigate to the Dashboard or Transactions tab
2. Tap "Add Income" or "Add Expense"
3. Enter amount, description, and select category
4. Tap "Add" to save

### Managing Categories
1. Go to the Categories tab
2. Tap "Add Category" to create new categories
3. Use the edit/delete buttons to modify existing categories
4. Choose from various icons and colors

### Viewing Financial Data
- Dashboard shows monthly summary and top categories
- Transactions tab shows all transactions with filtering
- Real-time calculations update as you add/modify data

## Data Structure

The app uses the following main data types:

- **Transaction**: Individual income/expense entries
- **Category**: Transaction categories with icons and colors
- **Budget**: Future feature for budget planning
- **MonthlyStats**: Calculated financial summaries

## Future Enhancements

- Budget planning and tracking
- Data persistence with AsyncStorage
- Export functionality (CSV, PDF)
- Charts and graphs for visual analytics
- Recurring transactions
- Multiple currency support
- Dark mode theme

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.
