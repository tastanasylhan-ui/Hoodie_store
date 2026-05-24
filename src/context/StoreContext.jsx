import { useEffect, useMemo, useState } from 'react'
import { StoreContext } from './store-context.js'
import { useLocalStorage } from '../hooks/useLocalStorage'

function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID()
  return `hd-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function StoreProvider({ children }) {
  const [storedProducts, setStoredProducts] = useLocalStorage('products', [])
  const [products, setProducts] = useState(storedProducts)
  const [loading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const storageVersion = localStorage.getItem('productsStorageVersion')
    if (storageVersion !== 'custom-only-v1') {
      setProducts([])
      setStoredProducts([])
      localStorage.setItem('productsStorageVersion', 'custom-only-v1')
    }
  }, [setStoredProducts])

  const addProduct = async (newProduct) => {
    try {
      setSubmitting(true)
      setError('')
      const productToAdd = { ...newProduct, id: createId() }
      setProducts((prev) => {
        const next = [productToAdd, ...prev]
        setStoredProducts(next)
        return next
      })
      return { ok: true }
    } catch {
      setError('Unable to create product. Please try again.')
      return { ok: false }
    } finally {
      setSubmitting(false)
    }
  }

  const deleteProduct = async (id) => {
    try {
      setSubmitting(true)
      setError('')
      setProducts((prev) => {
        const next = prev.filter((p) => String(p.id) !== String(id))
        setStoredProducts(next)
        return next
      })
      return { ok: true }
    } catch {
      setError('Unable to delete product. Please try again.')
      return { ok: false }
    } finally {
      setSubmitting(false)
    }
  }

  const updateProduct = async (id, updated) => {
    try {
      setSubmitting(true)
      setError('')
      setProducts((prev) => {
        const next = prev.map((p) =>
          String(p.id) === String(id) ? { ...p, ...updated } : p,
        )
        setStoredProducts(next)
        return next
      })
      return { ok: true }
    } catch {
      setError('Unable to update product. Please try again.')
      return { ok: false }
    } finally {
      setSubmitting(false)
    }
  }

  const categories = useMemo(() => {
    const unique = products.reduce((acc, p) => {
      if (!acc.includes(p.category)) acc.push(p.category)
      return acc
    }, [])
    return ['All', ...unique]
  }, [products])

  const totalProducts = products.reduce((count) => count + 1, 0)
  const totalValue = products.reduce((sum, p) => sum + p.price, 0)

  const value = {
    products,
    addProduct,
    deleteProduct,
    updateProduct,
    loading,
    submitting,
    error,
    categories,
    totalProducts,
    totalValue,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}