type FilterProps<T extends string> = {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
};

export function FilterOptions<T extends string>({
  label, options, value, onChange,
}: FilterProps<T>) {
  return (
    <>
      <select
        aria-label={label}
        value={value}
        onChange={event => {
          const option = options.find(item => item.id === event.target.value);
          if (option) onChange(option.id);
        }}
        className="h-11 w-[42%] max-w-48 rounded-md border border-[#D4D3D0] bg-white px-2 py-2 lg:hidden"
      >
        {options.map(item => (
          <option key={item.id} value={item.id}>{item.label}</option>
        ))}
      </select>
      <div role="group" aria-label={label} className="hidden flex-wrap gap-1.5 lg:flex">
        {options.map(item => (
          <button
            key={item.id}
            type="button"
            aria-pressed={value === item.id}
            onClick={() => onChange(item.id)}
            className={`border-b-2 px-2.5 py-2 text-sm font-semibold ${
              value === item.id
                ? "border-[#0066C4] text-[#0059A9]"
                : "border-transparent text-[#615D59] hover:border-[#D4D3D0] hover:text-[#191918]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </>
  );
}
