import { useMemo, useState } from 'react'
import SearchFilter from '../components/SearchFilter.jsx'
import ProductList from '../components/ProductList.jsx'
import { useStore } from '../hooks/useStore.js'
import { useDebounce } from '../hooks/useDebounce'
import { useI18n } from '../hooks/useI18n'

export default function Store() {
  const { products, deleteProduct, categories, loading, error } = useStore()
  const { t } = useI18n()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('featured')
  const debouncedSearch = useDebounce(search, 350)

  const filteredProducts = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase()
    const base = products
      .filter((p) => (category === 'All' ? true : p.category === category))
      .filter((p) => (q ? p.name.toLowerCase().includes(q) : true))
    if (sort === 'price-asc') return [...base].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...base].sort((a, b) => b.price - a.price)
    if (sort === 'name-asc') return [...base].sort((a, b) => a.name.localeCompare(b.name))
    return base
  }, [products, debouncedSearch, category, sort])

  const isFiltered = search.trim().length > 0 || category !== 'All'

  return (
    <main className="container storePage">
      {/* Search + Filter панелі */}
      <section className="panel storeSearchPanel">
        <SearchFilter
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          sort={sort}
          onSortChange={setSort}
          categories={categories}
          resultsCount={filteredProducts.length}
        />
      </section>

      {/* Тауарлар тізімі */}
      <section className="listSection" id="products">
        <div className="sectionHeader">
          <h2 className="sectionTitle">{t.productsTitle}</h2>
          <p className="sectionMeta">
            {t.showing} <strong>{filteredProducts.length}</strong> {t.of}{' '}
            <strong>{products.length}</strong>
          </p>
        </div>

        {loading && <div className="panel">{t.loading}</div>}
        {!loading && error && <div className="formError">{error}</div>}

        {!loading && (
          <ProductList
            products={filteredProducts}
            onDelete={deleteProduct}
            search={debouncedSearch}
            isFiltered={isFiltered}
            showDelete={false}
          />
        )}
      </section>
    </main>
  )
}
