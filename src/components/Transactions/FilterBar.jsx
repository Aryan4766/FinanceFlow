import { useAppContext } from '../../context/AppContext.jsx';
import Select from '../UI/Select.jsx';

const TYPE_OPTIONS = [
  { value: 'All', label: 'All Types' },
  { value: 'Income', label: 'Income' },
  { value: 'Expense', label: 'Expense' },
];

const SORT_OPTIONS = [
  { value: 'date', label: 'Sort by Date' },
  { value: 'amount', label: 'Sort by Amount' },
];

const FilterBar = ({ sortBy, onSortChange }) => {
  const { typeFilter, setTypeFilter } = useAppContext();

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Select
        id="type-filter"
        label=""
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        options={TYPE_OPTIONS}
        className="sm:w-44"
      />
      <Select
        id="sort-by"
        label=""
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        options={SORT_OPTIONS}
        className="sm:w-44"
      />
    </div>
  );
};

export default FilterBar;
