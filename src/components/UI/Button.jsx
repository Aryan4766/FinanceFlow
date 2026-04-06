const variantClasses = {
  primary:
    'bg-indigo-600 hover:bg-indigo-700 text-white border border-transparent disabled:bg-indigo-300',
  secondary:
    'bg-transparent hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-300 dark:border-gray-600 disabled:text-gray-400 disabled:border-gray-200',
  danger:
    'bg-red-600 hover:bg-red-700 text-white border border-transparent disabled:bg-red-300',
};

const Button = ({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  disabled = false,
  className = '',
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:cursor-not-allowed ${variantClasses[variant] ?? variantClasses.primary} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
