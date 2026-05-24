import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore } from '../hooks/useStore'
import { getProductById } from '../services/productsService'
import { formatUSD } from '../utils/formatters'
import { useRecentlyViewed } from '../hooks/useRecentlyViewed'

export default function ProductDetails() {
  const { id } = useParams()
  const { products } = useStore()
  const { addToRecentlyViewed } = useRecentlyViewed()
  const [product, setProduct] = useState(() =>
    products.find((item) => String(item.id) === String(id)) || null,
  )
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const localProduct = products.find((item) => String(item.id) === String(id))
    if (localProduct) {
      setProduct(localProduct)
      addToRecentlyViewed(localProduct)
      return undefined
    }

    const controller = new AbortController()

    const loadProduct = async () => {
      try {
        setLoading(true)
        setError('')
        const data = await getProductById(id, controller.signal)
        setProduct(data)
        addToRecentlyViewed(data)
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError('Product not found or API is unavailable.')
        }
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
    return () => controller.abort()
  }, [id, products])

  return (
    <main className="container routePage">
      <section className="panel">
        <Link className="btn" to="/products">
          Back to products
        </Link>
        {loading ? <p className="muted">Loading product details...</p> : null}
        {error ? <p className="formError">{error}</p> : null}
        {!loading && !error && !product ? <p className="muted">No product data.</p> : null}
        {product ? (
          <article className="detailsCard">
            <img className="detailsImage" src={product.image} alt={product.title || product.name} />
            <div>
              <h1 className="pageTitle">{product.title || product.name}</h1>
              <p className="muted">Category: {product.category}</p>
              <p className="kpiValue">{formatUSD(product.price)}</p>
              {product.description ? <p className="muted">{product.description}</p> : null}
            </div>
          </article>
        ) : null}
      </section>
    </main>
  )
}
