import { useAppContext } from '../context/AppContext.jsx';
import { getTotalBalance, getTotalIncome, getTotalExpenses } from '../utils/helpers.js';
import SummaryCard from '../components/Dashboard/SummaryCard.jsx';
import BalanceLineChart from '../components/Dashboard/BalanceLineChart.jsx';
import CategoryPieChart from '../components/Dashboard/CategoryPieChart.jsx';

const Dashboard = () => {
  const { transactions } = useAppContext();

  const totalBalance = getTotalBalance(transactions);
  const totalIncome = getTotalIncome(transactions);
  const totalExpenses = getTotalExpenses(transactions);

  const balanceColor = totalBalance >= 0 ? 'blue' : 'red';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Your financial overview</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <SummaryCard
          label="Total Balance"
          value={totalBalance}
          icon="💰"
          color={balanceColor}
          trend={totalBalance >= 0 ? 'up' : 'down'}
        />
        <SummaryCard
          label="Total Income"
          value={totalIncome}
          icon="📈"
          color="green"
          trend="up"
        />
        <SummaryCard
          label="Total Expenses"
          value={totalExpenses}
          icon="📉"
          color="red"
          trend="down"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceLineChart transactions={transactions} />
        <CategoryPieChart transactions={transactions} />
      </div>
    </div>
  );
};

export default Dashboard;
