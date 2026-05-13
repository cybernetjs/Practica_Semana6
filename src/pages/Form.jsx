import { useState, useEffect } from 'react'
import useForm from '../hooks/useForm'
import { createProduct, getCategories } from '../services/api'

const INITIAL_VALUES = {
  title: '',
  price: '',
  description: '',
  category: '',
  stock: '',
  brand: '',
}

const validate = (values) => {
  const errors = {}

  if (!values.title.trim()) {
    errors.title = 'El nombre del producto es obligatorio'
  } else if (values.title.trim().length < 3) {
    errors.title = 'Minimo 3 caracteres'
  }

  if (!values.price) {
    errors.price = 'El precio es obligatorio'
  } else if (isNaN(values.price) || Number(values.price) <= 0) {
    errors.price = 'Ingrese un precio valido mayor a 0'
  }

  if (!values.description.trim()) {
    errors.description = 'La descripcion es obligatoria'
  } else if (values.description.trim().length < 10) {
    errors.description = 'Minimo 10 caracteres'
  }

  if (!values.category) {
    errors.category = 'Seleccione una categoria'
  }

  if (!values.stock) {
    errors.stock = 'El stock es obligatorio'
  } else if (!Number.isInteger(Number(values.stock)) || Number(values.stock) < 0) {
    errors.stock = 'Ingrese un numero entero positivo'
  }

  return errors
}

const Form = () => {
  const [categories, setCategories] = useState([])
  const [lastCreated, setLastCreated] = useState(null)

  useEffect(() => {
    const controller = new AbortController()

    const fetchCats = async () => {
      try {
        const data = await getCategories()
        if (!controller.signal.aborted) setCategories(data)
      } catch {
      }
    }

    fetchCats()
    return () => controller.abort()
  }, [])

  const handleFormSubmit = async (values) => {
    const payload = {
      title: values.title.trim(),
      price: Number(values.price),
      description: values.description.trim(),
      category: values.category,
      stock: Number(values.stock),
      brand: values.brand.trim() || 'Sin marca',
    }

    const created = await createProduct(payload)
    setLastCreated(created)
  }

  const {
    values,
    errors,
    touched,
    submitting,
    submitSuccess,
    submitError,
    handleChange,
    handleBlur,
    handleSubmit,
    reset,
  } = useForm(INITIAL_VALUES, validate, handleFormSubmit)

  const fieldError = (name) => touched[name] && errors[name] ? errors[name] : null

  return (
    <div className="container">
      <div className="page-header fade-up">
        <div className="accent-line" />
        <h1>Agregar <span className="text-accent">Producto</span></h1>
        <p>Formulario controlado con validacion en tiempo real y envio a API REST.</p>
      </div>

      <div className="form-layout fade-up fade-up-1">
        <div className="form-panel card">
          {submitSuccess && (
            <div className="alert alert-success">
              <span>OK</span>
              <div>
                <strong>Producto creado exitosamente</strong>
                {lastCreated && (
                  <p style={{ marginTop: 4, fontSize: '0.85rem' }}>
                    ID asignado: <code>{lastCreated.id}</code> - {lastCreated.title}
                  </p>
                )}
              </div>
            </div>
          )}

          {submitError && (
            <div className="alert alert-error">
              <span>Error</span>
              <span>{submitError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="title">
                Nombre del producto *
              </label>
              <input
                id="title"
                name="title"
                type="text"
                className={`form-input ${fieldError('title') ? 'error' : ''}`}
                placeholder="Ej: Laptop Gaming Pro"
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {fieldError('title') && (
                <span className="form-error">! {fieldError('title')}</span>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="price">Precio (USD) *</label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  min="0"
                  step="0.01"
                  className={`form-input ${fieldError('price') ? 'error' : ''}`}
                  placeholder="29.99"
                  value={values.price}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {fieldError('price') && (
                  <span className="form-error">! {fieldError('price')}</span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="stock">Stock *</label>
                <input
                  id="stock"
                  name="stock"
                  type="number"
                  min="0"
                  className={`form-input ${fieldError('stock') ? 'error' : ''}`}
                  placeholder="100"
                  value={values.stock}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                {fieldError('stock') && (
                  <span className="form-error">! {fieldError('stock')}</span>
                )}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="category">Categoria *</label>
              <select
                id="category"
                name="category"
                className={`form-select ${fieldError('category') ? 'error' : ''}`}
                value={values.category}
                onChange={handleChange}
                onBlur={handleBlur}
              >
                <option value="">Seleccione una categoria</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
                  </option>
                ))}
              </select>
              {fieldError('category') && (
                <span className="form-error">! {fieldError('category')}</span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="brand">
                Marca <span style={{ color: 'var(--text3)' }}>(opcional)</span>
              </label>
              <input
                id="brand"
                name="brand"
                type="text"
                className="form-input"
                placeholder="Ej: Samsung"
                value={values.brand}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">Descripcion *</label>
              <textarea
                id="description"
                name="description"
                className={`form-textarea ${fieldError('description') ? 'error' : ''}`}
                placeholder="Describe las caracteristicas del producto..."
                rows={4}
                value={values.description}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {fieldError('description') ? (
                  <span className="form-error">! {fieldError('description')}</span>
                ) : <span />}
                <span style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>
                  {values.description.length} caracteres
                </span>
              </div>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={reset}
                disabled={submitting}
              >
                Limpiar
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? 'Enviando...' : 'Crear producto'}
              </button>
            </div>
          </form>
        </div>

        <div className="form-preview">
          <h3 className="preview-title">Vista previa</h3>
          <div className="card preview-card">
            <div className="preview-img">
              {values.title ? (
                <span style={{ fontSize: '0.85rem', letterSpacing: '0.08em' }}>IMG</span>
              ) : (
                <span style={{ fontSize: '1.2rem', opacity: 0.3 }}>?</span>
              )}
            </div>

            <p className="preview-name">
              {values.title || <span className="preview-empty">Nombre del producto</span>}
            </p>
            <p className="preview-price">
              {values.price
                ? `$${Number(values.price).toFixed(2)}`
                : <span className="preview-empty">$0.00</span>
              }
            </p>
            {values.category && (
              <span className="badge badge-accent">{values.category}</span>
            )}
            {values.brand && (
              <p className="preview-brand">{values.brand}</p>
            )}
            {values.stock && (
              <p className={`product-stock ${Number(values.stock) < 10 ? 'stock-low' : 'stock-ok'}`}>
                {Number(values.stock) < 10 ? `Stock bajo: ${values.stock}` : `Stock: ${values.stock}`} en stock
              </p>
            )}
          </div>

          <div className="form-progress">
            <p style={{ fontSize: '0.8rem', color: 'var(--text2)', marginBottom: 8 }}>
              Completitud del formulario
            </p>
            {(() => {
              const required = ['title', 'price', 'description', 'category', 'stock']
              const filled = required.filter(k => values[k]).length
              const pct = Math.round((filled / required.length) * 100)
              return (
                <>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600, marginTop: 6 }}>
                    {pct}%
                  </p>
                </>
              )
            })()}
          </div>
        </div>
      </div>

      <style>{`
        .form-layout {
          display: grid;
          grid-template-columns: 1fr 280px;
          gap: 24px;
          align-items: start;
        }
        @media (max-width: 768px) {
          .form-layout { grid-template-columns: 1fr; }
          .form-preview { order: -1; }
        }
        .form-panel { padding: 32px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 480px) { .form-row { grid-template-columns: 1fr; } }
        .form-actions { display: flex; gap: 12px; justify-content: flex-end; margin-top: 8px; }
        .form-preview { position: sticky; top: 80px; }
        .preview-title {
          font-family: var(--font-display);
          font-size: 0.8rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text2);
          margin-bottom: 12px;
        }
        .preview-card { padding: 20px; text-align: center; cursor: default; }
        .preview-img {
          width: 64px; height: 64px;
          background: var(--surface2);
          border-radius: var(--radius-sm);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto 12px;
        }
        .preview-name { font-family: var(--font-display); font-weight: 600; font-size: 0.95rem; margin-bottom: 6px; }
        .preview-price { font-size: 1.2rem; font-weight: 700; color: var(--accent3); margin-bottom: 8px; }
        .preview-brand { font-size: 0.8rem; color: var(--text2); margin-top: 6px; }
        .preview-empty { color: var(--text3); font-weight: 400; font-style: italic; }
        .product-stock { font-size: 0.78rem; margin-top: 6px; }
        .stock-ok  { color: var(--success); }
        .stock-low { color: var(--warning); }
        .form-progress { margin-top: 16px; }
        .progress-bar { height: 6px; background: var(--border); border-radius: 3px; overflow: hidden; }
        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent), var(--accent3));
        }
      `}</style>
    </div>
  )
}

export default Form
