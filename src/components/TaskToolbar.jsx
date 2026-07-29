const FILTERS = ["All", "Active", "Completed"];
const SORTS = [
  { value: "createdAt", label: "Date created" },
  { value: "priority", label: "Priority" },
  { value: "dueDate", label: "Due date" },
];

export default function TaskToolbar({
  filter,
  setFilter,
  search,
  setSearch,
  sortBy,
  setSortBy,
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
      <div className="flex gap-1 bg-card border border-border rounded-md p-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
              filter === f
                ? "bg-forest text-paper"
                : "text-ink-soft hover:text-ink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="relative flex-1">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search tasks…"
          className="w-full bg-card border border-border rounded-md pl-3 pr-3 py-1.5 text-sm outline-none focus:border-forest text-ink placeholder:text-ink-soft/50"
        />
      </div>

      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="bg-card border border-border rounded-md px-2 py-1.5 text-xs font-mono text-ink-soft outline-none focus:border-forest"
      >
        {SORTS.map((s) => (
          <option key={s.value} value={s.value}>
            Sort: {s.label}
          </option>
        ))}
      </select>
    </div>
  );
}
