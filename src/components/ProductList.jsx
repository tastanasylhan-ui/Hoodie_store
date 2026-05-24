import ProductCard from './ProductCard.jsx'

export default function ProductList({ products, onDelete, search, isFiltered, showDelete = false }) {
  if (!products.length) {
    return (
      <div className="emptyState" role="status" aria-live="polite">
        <h3 className="emptyTitle">No products found</h3>
        <p className="emptyText">Try a different search term or category.</p>
      </div>
    )
  }

  return (
    <div className="grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onDelete={onDelete}
          search={search}
          isFiltered={isFiltered}
          showDelete={showDelete}
        />
      ))}
    </div>
  )
}
