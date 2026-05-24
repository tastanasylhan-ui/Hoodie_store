import { useMemo, useState } from 'react'
import { CartContext } from './cart-context'

export function CartProvider({ children }) {
  const [items, setItems] = useState([]) // { id, name, price, image, category, qty }

  const addToCart = (product) => {
    setItems((prev) => {
      const existing = prev.find((i) => String(i.id) === String(product.id))
      if (existing) {
        return prev.map((i) =>
          String(i.id) === String(product.id) ? { ...i, qty: i.qty + 1 } : i,
        )
      }
      return [...prev, { ...product, qty: 1 }]
    })
  }

  const removeFromCart = (id) => {
    setItems((prev) => prev.filter((i) => String(i.id) !== String(id)))
  }

  const updateQty = (id, qty) => {
    if (qty < 1) return removeFromCart(id)
    setItems((prev) =>
      prev.map((i) => (String(i.id) === String(id) ? { ...i, qty } : i)),
    )
  }

  const clearCart = () => setItems([])

  const cartCount = items.reduce((sum, i) => sum + i.qty, 0)
  const cartTotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  const value = useMemo(
    () => ({ items, addToCart, removeFromCart, updateQty, clearCart, cartCount, cartTotal }),
    [items],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
