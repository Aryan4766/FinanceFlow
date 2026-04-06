import Card from '../UI/Card.jsx';

const variantStyles = {
  info: {
    accent: 'border-l-4 border-indigo-400 dark:border-indigo-500',
    iconBg: 'bg-indigo-50 dark:bg-indigo-900/30',
    title: 'text-indigo-700 dark:text-indigo-300',
  },
  warning: {
    accent: 'border-l-4 border-amber-400 dark:border-amber-500',
    iconBg: 'bg-amber-50 dark:bg-amber-900/30',
    title: 'text-amber-700 dark:text-amber-300',
  },
  success: {
    accent: 'border-l-4 border-green-400 dark:border-green-500',
    iconBg: 'bg-green-50 dark:bg-green-900/30',
    title: 'text-green-700 dark:text-green-300',
  },
  neutral: {
    accent: 'border-l-4 border-gray-300 dark:border-gray-600',
    iconBg: 'bg-gray-50 dark:bg-gray-700/40',
    title: 'text-gray-600 dark:text-gray-400',
  },
};

const InsightCard = ({ title, message, icon, variant = 'info' }) => {
  const styles = variantStyles[variant] ?? variantStyles.info;

  return (
    <Card className={`${styles.accent} overflow-hidden`}>
      <div className="p-5">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <span
            className={`flex items-center justify-center w-9 h-9 rounded-lg text-lg ${styles.iconBg}`}
            aria-hidden="true"
          >
            {icon}
          </span>
          <h3 className={`text-sm font-semibold uppercase tracking-wide ${styles.title}`}>
            {title}
          </h3>
        </div>

        {/* Body */}
        <p className="text-gray-700 dark:text-gray-200 text-base leading-relaxed">
          {message}
        </p>
      </div>
    </Card>
  );
};

export default InsightCard;
