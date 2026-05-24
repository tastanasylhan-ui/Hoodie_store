import { useLocalStorage } from './useLocalStorage'

const MAX_ITEMS = 6

export function useRecentlyViewed() {
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage('recentlyViewed', [])

  const addToRecentlyViewed = (product) => {
    if (!product?.id) return
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => String(p.id) !== String(product.id))
      const updated = [
        { id: product.id, name: product.name, price: product.price, category: product.category, image: product.image },
        ...filtered,
      ]
      return updated.slice(0, MAX_ITEMS)
    })
  }

  const clearRecentlyViewed = () => setRecentlyViewed([])

  return { recentlyViewed, addToRecentlyViewed, clearRecentlyViewed }
}
