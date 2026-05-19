const filters = [
  ["All", "42", true],
  ["Polls", "28", false],
  ["Topics", "8", false],
  ["People", "6", false],
] as const;

export default function BookmarkFilters() {
  return (
    <div className="mt-7 flex flex-col gap-5 border-b border-[#E8ECF7] pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap gap-3 text-sm font-extrabold">
        {filters.map(([label, count, active]) => (
          <button
            key={label}
            className={`h-10 rounded-full px-5 ${
              active
                ? "bg-[#005dff] text-white shadow-lg shadow-[#005dff]/25"
                : "border border-[#E8ECF7] bg-white text-[#101735]"
            }`}
          >
            {label}
            <span
              className={`ml-3 rounded-full px-2 py-0.5 ${
                active ? "bg-white/20" : "bg-[#F1F4FF] text-[#63709A]"
              }`}
            >
              {count}
            </span>
          </button>
        ))}
      </div>

      <div className="text-sm font-extrabold text-[#63709A]">
        Sort by: <span className="ml-2 text-[#101735]">Recent⌄</span>
      </div>
    </div>
  );
}