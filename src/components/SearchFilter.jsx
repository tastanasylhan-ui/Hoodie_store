export default function SearchFilter({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  sort,
  onSortChange,
  categories,
  resultsCount,
}) {
  const active = search.trim() || (category && category !== 'All')

  return (
    <div className={`searchFilter ${active ? 'searchFilter--active' : ''}`}>
      <div className="field">
        <label className="label" htmlFor="searchInput">
          Search by name
        </label>
        <input
          id="searchInput"
          className="input"
          type="text"
          value={search}
          placeholder="e.g., black, oversized..."
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="fieldRow">
        <div className="field">
          <label className="label" htmlFor="categorySelect">
            Category
          </label>
          <select
            id="categorySelect"
            className="select"
            value={category}
            onChange={(e) => onCategoryChange(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label className="label" htmlFor="sortSelect">
            Sort
          </label>
          <select
            id="sortSelect"
            className="select"
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name-asc">Name: A → Z</option>
          </select>
        </div>
      </div>

      <div className="resultsMeta" aria-live="polite">
        <span className="pill">{resultsCount} results</span>
        {active ? (
          <span className="pill pill--active">Filtered</span>
        ) : (
          <span className="pill">All</span>
        )}
      </div>
    </div>
  )
}