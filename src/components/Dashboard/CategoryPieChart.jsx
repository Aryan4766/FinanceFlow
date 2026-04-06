import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts';
import Card from '../UI/Card.jsx';
import EmptyState from '../UI/EmptyState.jsx';
import { getExpensesByCategory } from '../../utils/helpers.js';

const COLORS = [
  '#6366f1', '#f59e0b', '#10b981', '#ef4444', '#3b82f6',
  '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#84cc16',
];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const { name, value } = payload[0];
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg px-3 py-2 shadow-lg text-sm">
      <p className="font-medium text-gray-700 dark:text-gray-200 mb-0.5">{name}</p>
      <p className="font-semibold text-gray-900 dark:text-white">
        {value.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
      </p>
    </div>
  );
}

const CategoryPieChart = ({ transactions }) => {
  const raw = getExpensesByCategory(transactions);
  const data = raw.map((d) => ({ name: d.category, value: d.total }));

  return (
    <Card className="p-5">
      <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-4">
        Spending by Category
      </h2>
      {data.length === 0 ? (
        <EmptyState
          title="No expense data"
          message="No expenses recorded yet."
          icon="🥧"
        />
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="45%"
              outerRadius={100}
              dataKey="value"
              nameKey="name"
            >
              {data.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={10}
              wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </Card>
  );
};

export default CategoryPieChart;
