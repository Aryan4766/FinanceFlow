import { useState } from 'react';
import { useAppContext } from '../context/AppContext.jsx';
import SearchBar from '../components/Transactions/SearchBar.jsx';
import FilterBar from '../components/Transactions/FilterBar.jsx';
import TransactionList from '../components/Transactions/TransactionList.jsx';
import TransactionForm from '../components/Transactions/TransactionForm.jsx';
import Card from '../components/UI/Card.jsx';

const Transactions = () => {
  const { role } = useAppContext();
  const [sortBy, setSortBy] = useState('date');
  const [editingTransaction, setEditingTransaction] = useState(null);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Transactions</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Manage and browse your transactions
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="flex-1">
          <SearchBar />
        </div>
        <FilterBar sortBy={sortBy} onSortChange={setSortBy} />
      </div>

      <Card className="overflow-hidden">
        <TransactionList
          sortBy={sortBy}
          onEdit={(tx) => setEditingTransaction(tx)}
        />
      </Card>

      {role === 'Admin' && (
        <TransactionForm
          editingTransaction={editingTransaction}
          onClose={() => setEditingTransaction(null)}
        />
      )}
    </div>
  );
};

export default Transactions;
