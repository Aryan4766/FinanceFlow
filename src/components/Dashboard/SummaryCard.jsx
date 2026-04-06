import Card from '../UI/Card.jsx';

const colorMap = {
  green: {
    bg: 'bg-green-100 dark:bg-green-900/30',
    text: 'text-green-600 dark:text-green-400',
  },
  red: {
    bg: 'bg-red-100 dark:bg-red-900/30',
    text: 'text-red-600 dark:text-red-400',
  },
  blue: {
    bg: 'bg-blue-100 dark:bg-blue-900/30',
    text: 'text-blue-600 dark:text-blue-400',
  },
  default: {
    bg: 'bg-gray-100 dark:bg-gray-700',
    text: 'text-gray-600 dark:text-gray-300',
  },
};

const trendIcon = {
  up: '↑',
  down: '↓',
  neutral: '→',
};

function formatCurrency(value) {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  });
}

const SummaryCard = ({ label, value, icon, trend, color = 'default' }) => {
  const colors = colorMap[color] ?? colorMap.default;
  const isNegative = value < 0;
  const valueColor = isNegative
    ? 'text-red-600 dark:text-red-400'
    : 'text-gray-900 dark:text-white';

  return (
    <Card className="p-5 transition-all duration-200 hover:shadow-md hover:scale-[1.02] w-full">
      <div className="flex items-center gap-4">
        {/* Icon circle */}
        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-2xl ${colors.bg}`}>
          <span role="img" aria-hidden="true">{icon}</span>
        </div>

        {/* Label + Value */}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
            {label}
          </p>
          <p className={`text-2xl font-bold mt-0.5 ${valueColor}`}>
            {formatCurrency(value)}
          </p>
        </div>

        {/* Trend indicator */}
        {trend && trend !== 'neutral' && (
          <div className={`text-sm font-semibold ${colors.text}`}>
            {trendIcon[trend]}
          </div>
        )}
      </div>
    </Card>
  );
};

export default SummaryCard;
