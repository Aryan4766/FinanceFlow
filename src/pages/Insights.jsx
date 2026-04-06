import { useAppContext } from '../context/AppContext.jsx';
import {
  getHighestSpendingCategory,
  getInsightMessage,
  getMonthlyExpenses,
} from '../utils/helpers.js';
import InsightCard from '../components/Insights/InsightCard.jsx';
import EmptyState from '../components/UI/EmptyState.jsx';

const Insights = () => {
  const { transactions } = useAppContext();

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  const prevMonth = currentMonth === 1 ? 12 : currentMonth - 1;
  const prevYear = currentMonth === 1 ? currentYear - 1 : currentYear;

  const highestCategory = getHighestSpendingCategory(transactions);
  const insightMessage = getInsightMessage(transactions);
  const currentMonthExpenses = getMonthlyExpenses(transactions, currentYear, currentMonth);
  const prevMonthExpenses = getMonthlyExpenses(transactions, prevYear, prevMonth);

  const monthlyVariant = insightMessage.includes('more')
    ? 'warning'
    : insightMessage.includes('less')
    ? 'success'
    : 'neutral';

  const highestCategoryMsg = highestCategory === null
    ? 'No expense data available.'
    : `${highestCategory.category} - $${highestCategory.total.toFixed(2)}`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Insights</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Understand your spending patterns
        </p>
      </div>

      {transactions.length === 0 ? (
        <EmptyState
          title="No data available"
          message="Add transactions to see insights."
          icon="💡"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <InsightCard
            title="Highest Spending Category"
            message={highestCategoryMsg}
            icon="🏆"
            variant="warning"
          />
          <InsightCard
            title="Monthly Comparison"
            message={insightMessage}
            icon="📅"
            variant={monthlyVariant}
          />
          <InsightCard
            title="This Month's Expenses"
            message={`Total expenses this month: $${currentMonthExpenses.toFixed(2)}`}
            icon="📊"
            variant="info"
          />
          <InsightCard
            title="Last Month's Expenses"
            message={`Total expenses last month: $${prevMonthExpenses.toFixed(2)}`}
            icon="📆"
            variant="info"
          />
        </div>
      )}
    </div>
  );
};

export default Insights;
