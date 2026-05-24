import { Link } from 'react-router-dom'
import { formatUSD } from '../utils/formatters'
import { useCart } from '../hooks/useCart'
import { useI18n } from '../hooks/useI18n'

function highlightMatch(text, query) {
  const q = query.trim()
  if (!q) return text
  const lower = text.toLowerCase()
  const idx = lower.indexOf(q.toLowerCase())
  if (idx === -1) return text
  const before = text.slice(0, idx)
  const match = text.slice(idx, idx + q.length)
  const after = text.slice(idx + q.length)
  return (
    <>
      {before}
      <mark className="highlight">{match}</mark>
      {after}
    </>
  )
}

export default function ProductCard({ product, onDelete, search, isFiltered, showDelete = false }) {
  const { id, name, price, image, category } = product
  const { addToCart, items } = useCart()
  const { t } = useI18n()

  const inCart = items.some((i) => String(i.id) === String(id))

  return (
    <article className={`card ${isFiltered ? 'card--filtered' : ''}`}>
      <div className="cardImgWrap">
        <img className="cardImg" src={image} alt={name} loading="lazy" />
        <span className="badge">{category}</span>
      </div>

      <div className="cardBody">
        <h3 className="cardTitle">{highlightMatch(name, search)}</h3>
        <p className="cardPrice">{formatUSD(price)}</p>
        <div className="cardActions">
          <Link className="btn" to={`/products/${id}`}>{t.details}</Link>
          <button
            className={`btn ${inCart ? 'btn--inCart' : 'btn--primary'}`}
            type="button"
            onClick={() => addToCart(product)}
          >
            {inCart ? '✓ ' + t.cart : t.addToCart}
          </button>
          {showDelete && (
            <button className="btn btn--danger" type="button" onClick={() => onDelete(id)}>
              {t.delete}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}
