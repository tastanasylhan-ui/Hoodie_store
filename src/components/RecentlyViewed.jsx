import { Link } from 'react-router-dom'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'
import { useI18n } from '../hooks/useI18n'

export default function RecentlyViewed() {
  const { recentlyViewed, clearRecentlyViewed } = useRecentlyViewed()
  const { t } = useI18n()

  if (recentlyViewed.length === 0) return null

  return (
    <section className="panel recentlyViewedSection">
      <div className="recentlyViewedHeader">
        <h2 className="sectionTitle">{t.recentlyViewed || 'Recently Viewed'}</h2>
        <button className="btn btn--ghost btn--sm" onClick={clearRecentlyViewed} type="button">
          {t.clearAll || 'Clear'}
        </button>
      </div>
      <div className="recentlyViewedGrid">
        {recentlyViewed.map((product) => (
          <Link key={product.id} to={`/products/${product.id}`} className="recentCard">
            <div className="recentCardBody">
              <span className="recentCardCategory">{product.category}</span>
              <p className="recentCardName">{product.name}</p>
              <p className="recentCardPrice">${Number(product.price).toFixed(2)}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
