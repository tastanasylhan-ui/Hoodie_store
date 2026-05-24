import { formatUSD } from '../utils/formatters'
import { useI18n } from '../hooks/useI18n'
import { useCart } from '../hooks/useCart'

export default function Header({ totalProducts, totalValue }) {
  const { t } = useI18n()
  const { cartCount } = useCart()
  return (
    <header className="header">
      <div className="container headerInner">
        <div className="brand">
          <div className="brandMark" aria-hidden="true">H</div>
          <div className="brandText">
            <p className="brandTitle">{t.storeTitle}</p>
            <p className="brandSubtitle">{t.storeSubtitle}</p>
          </div>
        </div>
        <div className="stats" role="status" aria-label="Store stats">
          <div className="stat">
            <span className="statLabel">{t.totalProductsLabel}</span>
            <span className="statValue">{totalProducts}</span>
          </div>
          <div className="stat">
            <span className="statLabel">{t.totalValueLabel}</span>
            <span className="statValue">{formatUSD(totalValue)}</span>
          </div>
          {cartCount > 0 && (
            <div className="stat">
              <span className="statLabel">{t.cartLabel}</span>
              <span className="statValue">{cartCount}</span>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
