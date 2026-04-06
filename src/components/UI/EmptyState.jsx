const EmptyState = ({ title, message = '', icon = '📭' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="text-4xl mb-3" aria-hidden="true">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-gray-700 dark:text-gray-200 mb-1">
        {title}
      </h3>
      {message && (
        <p className="text-sm text-gray-400 dark:text-gray-500 max-w-xs">
          {message}
        </p>
      )}
    </div>
  );
};

export default EmptyState;
