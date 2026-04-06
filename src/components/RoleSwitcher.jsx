import { useAppContext } from '../context/AppContext.jsx';

const roles = [
  { value: 'Viewer', icon: '👁️', label: 'Viewer' },
  { value: 'Admin', icon: '⚙️', label: 'Admin' },
];

export default function RoleSwitcher() {
  const { role, setRole } = useAppContext();

  return (
    <div
      role="group"
      aria-label="Switch role"
      className="flex items-center gap-1 rounded-full border border-gray-200 dark:border-gray-700 p-0.5 bg-gray-100 dark:bg-gray-800"
    >
      {roles.map(({ value, icon, label }) => {
        const isActive = role === value;
        return (
          <button
            key={value}
            onClick={() => setRole(value)}
            aria-pressed={isActive}
            aria-label={`Switch to ${label} role`}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              isActive
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
            }`}
          >
            <span aria-hidden="true">{icon}</span>
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
