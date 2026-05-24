import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useI18n } from '../hooks/useI18n'
import { formatUSD } from '../utils/formatters'

export default function CartPage() {
  const { items, removeFromCart, updateQty, clearCart, cartTotal } = useCart()
  const { t } = useI18n()
  const [ordered, setOrdered] = useState(false)

  const handleCheckout = () => {
    clearCart()
    setOrdered(true)
  }

  if (ordered) {
    return (
      <main className="container routePage">
        <section className="panel authPanel" style={{ textAlign: 'center' }}>
          <p style={{ fontSize: '3rem', marginBottom: '8px' }}>🎉</p>
          <p className="formSuccess" style={{ fontSize: '1.1rem' }}>{t.orderPlaced}</p>
          <Link className="btn btn--primary" to="/products" style={{ marginTop: '16px', display: 'inline-block' }}>
            {t.continueShopping}
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="container routePage">
      <h1 className="pageTitle">{t.cartTitle}</h1>

      {items.length === 0 ? (
        <section className="panel authPanel" style={{ textAlign: 'center' }}>
          <p className="muted" style={{ fontSize: '1.1rem', marginBottom: '16px' }}>{t.emptyCart}</p>
          <Link className="btn btn--primary" to="/products">{t.continueShopping}</Link>
        </section>
      ) : (
        <div className="cartLayout">
          <section className="cartItems">
            {items.map((item) => (
              <article className="cartRow panel" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                  className="cartRowImg"
                />
                <div className="cartRowInfo">
                  <h3 className="cartRowName">{item.name}</h3>
                  <span className="badge">{item.category}</span>
                  <p className="cartRowPrice">{formatUSD(item.price)}</p>
                </div>
                <div className="cartRowQty">
                  <button
                    className="qtyBtn"
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    aria-label="Decrease"
                  >−</button>
                  <span className="qtyNum">{item.qty}</span>
                  <button
                    className="qtyBtn"
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    aria-label="Increase"
                  >+</button>
                </div>
                <p className="cartRowSubtotal">{formatUSD(item.price * item.qty)}</p>
                <button
                  className="btn btn--danger cartRowRemove"
                  onClick={() => removeFromCart(item.id)}
                >
                  {t.remove}
                </button>
              </article>
            ))}
          </section>

          <aside className="cartSummary panel">
            <h2 className="panelTitle">{t.total}</h2>
            <p className="cartSummaryTotal">{formatUSD(cartTotal)}</p>
            <button className="btn btn--primary cartCheckoutBtn" onClick={handleCheckout}>
              {t.checkout}
            </button>
            <Link className="btn" to="/products" style={{ display: 'block', textAlign: 'center', marginTop: '10px' }}>
              {t.continueShopping}
            </Link>
          </aside>
        </div>
      )}
    </main>
  )
}
