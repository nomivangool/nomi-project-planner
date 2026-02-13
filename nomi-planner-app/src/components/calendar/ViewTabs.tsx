interface ViewTabsProps {
  activeView: 'week' | 'month';
  onViewChange: (view: 'week' | 'month') => void;
}

export function ViewTabs({ activeView, onViewChange }: ViewTabsProps) {
  return (
    <div className="flex gap-1 bg-gray-100 rounded-custom-sm p-1">
      <button
        onClick={() => onViewChange('week')}
        className={`
          px-4 py-1.5 rounded-custom-sm text-sm font-medium transition-all
          ${
            activeView === 'week'
              ? 'bg-white text-primary shadow-custom'
              : 'text-text-light hover:text-text'
          }
        `}
      >
        Week
      </button>
      <button
        onClick={() => onViewChange('month')}
        className={`
          px-4 py-1.5 rounded-custom-sm text-sm font-medium transition-all
          ${
            activeView === 'month'
              ? 'bg-white text-primary shadow-custom'
              : 'text-text-light hover:text-text'
          }
        `}
      >
        Month
      </button>
    </div>
  );
}
