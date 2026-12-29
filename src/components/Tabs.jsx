// filter buttons with counts, scrolls sideways on phones
const Tabs = ({ label, options, value, onChange }) => (
  <div
    role="group"
    aria-label={label}
    className="flex gap-6 overflow-x-auto overflow-y-hidden border-b [scrollbar-width:none] border-line px-4 md:px-8"
  >
    {options.map((option) => {
      const isActive = option.id === value;
      return (
        <button
          key={option.id}
          aria-pressed={isActive}
          onClick={() => onChange(option.id)}
          className={`flex items-baseline gap-2 border-b-3 py-3 whitespace-nowrap -outline-offset-2 ${
            isActive
              ? "border-brand font-semibold"
              : "border-transparent text-muted hover:text-ink"
          }`}
        >
          {option.label}
          <span className="text-sm text-muted tabular-nums">
            {option.count}
          </span>
        </button>
      );
    })}
  </div>
);

export default Tabs;
