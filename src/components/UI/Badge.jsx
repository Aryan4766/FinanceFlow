const variantClasses = {
  income: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400',
  expense: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400',
  category: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-400',
  default: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300',
};

const Badge = ({ text, variant = 'default', className = '' }) => {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${variantClasses[variant] ?? variantClasses.default} ${className}`}
    >
      {text}
    </span>
  );
};

export default Badge;
