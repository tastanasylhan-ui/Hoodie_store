import { useState } from 'react'

const defaultForm = {
  name: '',
  price: '',
  image: '',
  category: '',
}

function toMoneyNumber(value) {
  const n = Number(value)
  if (!Number.isFinite(n)) return NaN
  return Math.round(n * 100) / 100
}

export default function AddProductForm({ onAdd, isSubmitting }) {
  const [form, setForm] = useState(defaultForm)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const name = form.name.trim()
    const image = form.image.trim()
    const category = form.category.trim()
    const priceNum = toMoneyNumber(form.price)

    if (!name || !image || !category || !form.price) {
      setError('Please fill in all fields.')
      return
    }
    if (!Number.isFinite(priceNum) || priceNum <= 0) {
      setError('Price must be a number greater than 0.')
      return
    }

    const result = await onAdd({
      name,
      image,
      category,
      price: priceNum,
    })

    if (result?.ok) {
      setForm(defaultForm)
      setError('')
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <div className="field">
        <label className="label" htmlFor="nameInput">
          Name
        </label>
        <input
          id="nameInput"
          className="input"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g., Black Minimal Logo Hoodie"
        />
      </div>

      <div className="fieldRow">
        <div className="field">
          <label className="label" htmlFor="priceInput">
            Price
          </label>
          <input
            id="priceInput"
            className="input"
            name="price"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="e.g., 59.99"
          />
        </div>

        <div className="field">
          <label className="label" htmlFor="categoryInput">
            Color
          </label>
          <input
            id="categoryInput"
            className="input"
            name="category"
            type="text"
            value={form.category}
            onChange={handleChange}
            placeholder="e.g., White"
          />
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="imageInput">
          Image URL
        </label>
        <input
          id="imageInput"
          className="input"
          name="image"
          type="url"
          value={form.image}
          onChange={handleChange}
          placeholder="https://images.unsplash.com/..."
        />
      </div>

      {error ? (
        <div className="formError" role="alert">
          {error}
        </div>
      ) : null}

      <button className="btn btn--primary" type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Add Product'}
      </button>
    </form>
  )
}

