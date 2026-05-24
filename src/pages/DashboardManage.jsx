import { useState } from 'react'
import { useStore } from '../hooks/useStore.js'
import { useI18n } from '../hooks/useI18n'
import { formatUSD } from '../utils/formatters'

const EMPTY_FORM = { name: '', price: '', image: '', category: '' }

function toPrice(v) {
  const n = Number(v)
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : null
}

// ── Inline Edit Form ──────────────────────────────────────────────
function EditForm({ product, onSave, onCancel, submitting }) {
  const { t } = useI18n()
  const [form, setForm] = useState({
    name: product.name,
    price: String(product.price),
    image: product.image,
    category: product.category,
  })
  const [err, setErr] = useState('')

  const handle = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))
    setErr('')
  }

  const submit = async () => {
    const price = toPrice(form.price)
    if (!form.name.trim() || !form.image.trim() || !form.category.trim() || !price) {
      setErr('Please fill in all fields correctly.')
      return
    }
    await onSave({ name: form.name.trim(), price, image: form.image.trim(), category: form.category.trim() })
  }

  return (
    <div className="editForm">
      <div className="fieldRow">
        <div className="field">
          <label className="label">{t.productName}</label>
          <input className="input" name="name" value={form.name} onChange={handle} />
        </div>
        <div className="field" style={{ maxWidth: 110 }}>
          <label className="label">{t.price}</label>
          <input className="input" name="price" type="number" min="0" step="0.01" value={form.price} onChange={handle} />
        </div>
        <div className="field" style={{ maxWidth: 120 }}>
          <label className="label">{t.category}</label>
          <input className="input" name="category" value={form.category} onChange={handle} />
        </div>
      </div>
      <div className="field">
        <label className="label">{t.imageUrl}</label>
        <input className="input" name="image" type="url" value={form.image} onChange={handle} />
      </div>
      {err && <p className="formError">{err}</p>}
      <div className="editFormActions">
        <button className="btn btn--primary" type="button" onClick={submit} disabled={submitting}>
          {submitting ? '...' : '✓ ' + t.save}
        </button>
        <button className="btn" type="button" onClick={onCancel}>✕ {t.cancel}</button>
      </div>
    </div>
  )
}

// ── Add Product Form ──────────────────────────────────────────────
function AddForm({ onAdd, submitting }) {
  const { t } = useI18n()
  const [form, setForm] = useState(EMPTY_FORM)
  const [err, setErr] = useState('')

  const handle = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }))
    setErr('')
  }

  const submit = async () => {
    const price = toPrice(form.price)
    if (!form.name.trim() || !form.image.trim() || !form.category.trim() || !price) {
      setErr('Please fill in all fields correctly.')
      return
    }
    const result = await onAdd({ name: form.name.trim(), price, image: form.image.trim(), category: form.category.trim() })
    if (result?.ok) setForm(EMPTY_FORM)
  }

  return (
    <div className="panel addFormPanel">
      <h3 className="panelTitle">{t.addNewProduct}</h3>
      <div className="fieldRow">
        <div className="field">
          <label className="label">{t.productName}</label>
          <input className="input" name="name" value={form.name} onChange={handle} placeholder="Black Minimal Hoodie" />
        </div>
        <div className="field" style={{ maxWidth: 120 }}>
          <label className="label">{t.price}</label>
          <input className="input" name="price" type="number" min="0" step="0.01" value={form.price} onChange={handle} placeholder="59.99" />
        </div>
        <div className="field" style={{ maxWidth: 130 }}>
          <label className="label">{t.category}</label>
          <input className="input" name="category" value={form.category} onChange={handle} placeholder="Black" />
        </div>
      </div>
      <div className="field">
        <label className="label">{t.imageUrl}</label>
        <input className="input" name="image" type="url" value={form.image} onChange={handle} placeholder="https://..." />
      </div>
      {err && <p className="formError">{err}</p>}
      <button className="btn btn--primary" type="button" onClick={submit} disabled={submitting}>
        {submitting ? t.adding : '+ ' + t.addProduct}
      </button>
    </div>
  )
}

// ── Main Component ────────────────────────────────────────────────
export default function DashboardManage() {
  const { products, addProduct, deleteProduct, updateProduct, submitting } = useStore()
  const { t } = useI18n()
  const [editingId, setEditingId] = useState(null)
  const [success, setSuccess] = useState('')

  const flash = (msg) => {
    setSuccess(msg)
    setTimeout(() => setSuccess(''), 2200)
  }

  const handleAdd = async (data) => {
    const result = await addProduct(data)
    if (result.ok) flash(t.productAdded)
    return result
  }

  const handleDelete = async (id) => {
    const result = await deleteProduct(id)
    if (result.ok) {
      flash(t.productDeleted)
      if (editingId === id) setEditingId(null)
    }
  }

  const handleSave = async (id, data) => {
    const result = await updateProduct(id, data)
    if (result.ok) {
      flash(t.productUpdated)
      setEditingId(null)
    }
  }

  return (
    <div className="managePageWrap">
      {/* Add form top */}
      <AddForm onAdd={handleAdd} submitting={submitting} />

      {/* Flash message */}
      {success && <div className="formSuccess manageFlash">{success}</div>}

      {/* Product table */}
      <section className="panel">
        <h3 className="panelTitle">{t.manageTab} — {products.length} {t.totalProducts}</h3>
        {products.length === 0 ? (
          <p className="muted">{t.noData}</p>
        ) : (
          <div className="manageList">
            {products.map((p) => (
              <div key={p.id}>
                <article className="manageItem">
                  <img src={p.image} alt={p.name} className="manageThumb" />
                  <div className="manageInfo">
                    <p className="manageName">{p.name}</p>
                    <p className="muted">{p.category} · {formatUSD(p.price)}</p>
                  </div>
                  <div className="manageActions">
                    <button
                      className={`btn ${editingId === p.id ? 'btn--active' : ''}`}
                      type="button"
                      onClick={() => setEditingId(editingId === p.id ? null : p.id)}
                    >
                      {editingId === p.id ? t.cancel : '✏️ ' + t.edit}
                    </button>
                    <button
                      className="btn btn--danger"
                      type="button"
                      onClick={() => handleDelete(p.id)}
                      disabled={submitting}
                    >
                      🗑 {t.delete}
                    </button>
                  </div>
                </article>

                {/* Inline edit form */}
                {editingId === p.id && (
                  <EditForm
                    product={p}
                    onSave={(data) => handleSave(p.id, data)}
                    onCancel={() => setEditingId(null)}
                    submitting={submitting}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
