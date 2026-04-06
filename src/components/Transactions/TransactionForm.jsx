import { useState, useEffect } from 'react';
import { useAppContext } from '../../context/AppContext.jsx';
import Input from '../UI/Input.jsx';
import Select from '../UI/Select.jsx';
import Button from '../UI/Button.jsx';
import Card from '../UI/Card.jsx';

const TYPE_OPTIONS = [
  { value: '', label: 'Select type...' },
  { value: 'Income', label: 'Income' },
  { value: 'Expense', label: 'Expense' },
];

const EMPTY_FORM = { date: '', amount: '', category: '', type: '', description: '' };
const EMPTY_ERRORS = { date: '', amount: '', category: '', type: '', description: '' };

function validate(formData) {
  const errors = { ...EMPTY_ERRORS };
  let valid = true;
  if (!formData.date.trim()) { errors.date = 'Date is required.'; valid = false; }
  const parsed = parseFloat(formData.amount);
  if (!formData.amount || isNaN(parsed) || parsed <= 0) { errors.amount = 'Amount must be a positive number.'; valid = false; }
  if (!formData.category.trim()) { errors.category = 'Category is required.'; valid = false; }
  if (formData.type !== 'Income' && formData.type !== 'Expense') { errors.type = 'Type must be Income or Expense.'; valid = false; }
  if (!formData.description.trim()) { errors.description = 'Description is required.'; valid = false; }
  return { errors, valid };
}

const TransactionForm = ({ editingTransaction, onClose }) => {
  const { addTransaction, updateTransaction } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const isEditing = editingTransaction != null;

  useEffect(() => {
    if (isEditing) {
      setFormData({
        date: editingTransaction.date ?? '',
        amount: String(editingTransaction.amount ?? ''),
        category: editingTransaction.category ?? '',
        type: editingTransaction.type ?? '',
        description: editingTransaction.description ?? '',
      });
      setErrors(EMPTY_ERRORS);
      setIsOpen(true);
    } else {
      setFormData(EMPTY_FORM);
      setErrors(EMPTY_ERRORS);
    }
  }, [editingTransaction]);

  function handleChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const { errors: newErrors, valid } = validate(formData);
    if (!valid) { setErrors(newErrors); return; }
    const payload = {
      date: formData.date.trim(),
      amount: parseFloat(formData.amount),
      category: formData.category.trim(),
      type: formData.type,
      description: formData.description.trim(),
    };
    if (isEditing) {
      updateTransaction(editingTransaction.id, payload);
      onClose();
    } else {
      const id = crypto?.randomUUID ? crypto.randomUUID() : Date.now().toString();
      addTransaction({ ...payload, id });
      setFormData(EMPTY_FORM);
      setErrors(EMPTY_ERRORS);
      setIsOpen(false);
    }
  }

  function handleCancel() {
    setFormData(EMPTY_FORM);
    setErrors(EMPTY_ERRORS);
    if (isEditing) { onClose(); } else { setIsOpen(false); }
  }

  return (
    <div className="mt-4">
      {!isEditing && !isOpen && (
        <Button variant="primary" onClick={() => setIsOpen(true)}>+ Add Transaction</Button>
      )}
      {(isOpen || isEditing) && (
        <Card className="p-5">
          <h2 className="text-base font-semibold text-gray-800 dark:text-gray-100 mb-4">
            {isEditing ? 'Edit Transaction' : 'Add Transaction'}
          </h2>
          <form onSubmit={handleSubmit} noValidate>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input id="tx-date" label="Date" type="date" value={formData.date} onChange={(e) => handleChange('date', e.target.value)} error={errors.date} />
              <Input id="tx-amount" label="Amount" type="number" value={formData.amount} onChange={(e) => handleChange('amount', e.target.value)} placeholder="0.00" error={errors.amount} />
              <Input id="tx-category" label="Category" value={formData.category} onChange={(e) => handleChange('category', e.target.value)} placeholder="e.g. Food, Salary" error={errors.category} />
              <div className="flex flex-col gap-1">
                <Select id="tx-type" label="Type" value={formData.type} onChange={(e) => handleChange('type', e.target.value)} options={TYPE_OPTIONS} />
                {errors.type && <p className="text-xs text-red-500 dark:text-red-400">{errors.type}</p>}
              </div>
              <div className="sm:col-span-2">
                <Input id="tx-description" label="Description" value={formData.description} onChange={(e) => handleChange('description', e.target.value)} placeholder="Brief description of the transaction" error={errors.description} />
              </div>
            </div>
            <div className="flex gap-3 mt-5 justify-end">
              <Button variant="secondary" type="button" onClick={handleCancel}>Cancel</Button>
              <Button variant="primary" type="submit">{isEditing ? 'Save Changes' : 'Add Transaction'}</Button>
            </div>
          </form>
        </Card>
      )}
    </div>
  );
};

export default TransactionForm;
