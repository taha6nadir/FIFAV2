const asOption = (option) =>
  typeof option === "string" ? { value: option, label: option } : option;

export default function ListToolbar({
  search,
  onSearchChange,
  searchPlaceholder = "Rechercher...",
  filters = [],
  onFilterChange,
  onReset,
  count,
  total,
  sort,
  onSortChange,
  sortOptions = [],
}) {
  return (
    <div className="toolbar">
      <div className="toolbar-search">
        <label htmlFor="list-search" className="sr-only">Rechercher</label>
        <input
          id="list-search"
          type="search"
          value={search}
          placeholder={searchPlaceholder}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      {sortOptions.length > 0 && onSortChange && (
        <select
          aria-label="Trier par"
          name="sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
        >
          {sortOptions.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
      )}

      <div className="toolbar-filters">
        {filters.map((filter) => (
          <select
            key={filter.name}
            aria-label={filter.label}
            name={filter.name}
            value={filter.value}
            onChange={(event) => onFilterChange(filter.name, event.target.value)}
          >
            {filter.options.map((option) => {
              const { value, label } = asOption(option);
              return (
                <option key={value} value={value}>
                  {label}
                </option>
              );
            })}
          </select>
        ))}
      </div>

      <button type="button" className="btn btn-secondary btn-sm" onClick={onReset}>
        Réinitialiser
      </button>

      <span className="toolbar-count">{count} / {total}</span>
    </div>
  );
}
