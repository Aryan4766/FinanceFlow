import { useAppContext } from '../../context/AppContext.jsx';
import Badge from '../UI/Badge.jsx';
import Button from '../UI/Button.jsx';

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
}

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
}

const TransactionItem = ({ transaction, onEdit }) => {
  const { role } = useAppContext();
  const { date, amount, category, type, description } = transaction;
  const isIncome = type === 'Income';

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-150 rounded-lg">
      {/* Left: date + description + category */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
        <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap shrink-0 w-28">
          {formatDate(date)}
        </span>
        <div className="flex flex-col gap-1 min-w-0">
          <span className="text-sm font-medium text-gray-800 dark:text-gray-100 truncate">
            {description}
          </span>
          <Badge text={category} variant="category" />
        </div>
      </div>

      {/* Right: amount + type badge + edit */}
      <div className="flex items-center gap-3 shrink-0">
        <span
          className={`text-sm font-semibold tabular-nums ${
            isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
          }`}
        >
          {isIncome ? '+' : '-'}{formatCurrency(amount)}
        </span>
        <Badge text={type} variant={isIncome ? 'income' : 'expense'} />
        {role === 'Admin' && (
          <Button
            variant="secondary"
            onClick={() => onEdit(transaction)}
            className="px-2 py-1 text-xs"
          >
            Edit
          </Button>
        )}
      </div>
    </div>
  );
};

export default TransactionItem;
