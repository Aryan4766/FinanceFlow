import { useAppContext } from '../../context/AppContext.jsx';
import { filterTransactions, sortTransactions } from '../../utils/helpers.js';
import TransactionItem from './TransactionItem.jsx';
import EmptyState from '../UI/EmptyState.jsx';

const TransactionList = ({ sortBy, onEdit }) => {
  const { transactions, searchQuery, typeFilter } = useAppContext();

  const filtered = filterTransactions(transactions, searchQuery, typeFilter);
  const sorted = sortTransactions(filtered, sortBy);
  const hasActiveFilter = searchQuery || typeFilter !== 'All';

  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs text-gray-500 dark:text-gray-400 px-4 py-2 border-b border-gray-100 dark:border-gray-700">
        Showing {sorted.length} of {transactions.length} transactions
      </p>
      {sorted.length === 0 ? (
        hasActiveFilter ? (
          <EmptyState title="No results found" message="Try adjusting your search or filters." icon="🔍" />
        ) : (
          <EmptyState title="No transactions" message="Add your first transaction to get started." icon="💸" />
        )
      ) : (
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {sorted.map((tx) => (
            <TransactionItem key={tx.id} transaction={tx} onEdit={onEdit} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;
