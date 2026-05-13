import { useState, useEffect, useCallback, useRef } from 'react'
import { getProducts, getCategories, getProductsByCategory } from '../services/api'
import ProductCard from '../components/ProductCard'
import { Loader, ErrorAlert, EmptyState } from '../components/UIStates'

const PAGE_SIZE = 12

const List = () => {
  const [products, setProducts]     = useState([])
  const [total, setTotal]           = useState(0)
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)

  const [search, setSearch]         = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [categories, setCategories] = useState([])
  const [selectedCat, setSelectedCat] = useState('')
  const [page, setPage]             = useState(0)

  const debounceTimer = useRef(null)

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

  const handleSearchChange = (e) => {
    const val = e.target.value
    setSearch(val)
    clearTimeout(debounceTimer.current)
    debounceTimer.current = setTimeout(() => {
      setDebouncedSearch(val)
      setPage(0)
    }, 300)
  }

  const fetchProducts = useCallback(async (signal) => {
    setLoading(true)
    setError(null)

    try {
      let data
      if (selectedCat) {
        data = await getProductsByCategory(selectedCat, PAGE_SIZE, page * PAGE_SIZE)
      } else {
        data = await getProducts(PAGE_SIZE, page * PAGE_SIZE, debouncedSearch)
      }

      if (signal?.aborted) return

      setProducts(data.products || [])
      setTotal(data.total || 0)
    } catch (err) {
      if (signal?.aborted) return
      setError(err.message)
    } finally {
      if (!signal?.aborted) setLoading(false)
    }
  }, [debouncedSearch, selectedCat, page])

  useEffect(() => {
    const controller = new AbortController()
    fetchProducts(controller.signal)
    return () => controller.abort()
  }, [fetchProducts])

  const handleCategoryChange = (e) => {
    setSelectedCat(e.target.value)
    setPage(0)
    setSearch('')
    setDebouncedSearch('')
  }

  const totalPages = Math.ceil(total / PAGE_SIZE)

  return (
    <div className="container">
      <div className="page-header fade-up">
        <div className="accent-line" />
        <h1>Catálogo de <span className="text-accent">Productos</span></h1>
        <p>
          {loading
            ? 'Cargando productos...'
            : `${total} productos encontrados${debouncedSearch ? ` para "${debouncedSearch}"` : ''}`
          }
        </p>
      </div>

      <div className="list-filters fade-up fade-up-1">
        <div className="search-wrap">
          <span className="search-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
              <path d="M13.5 13.5L18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </span>
          <input
            type="text"
            className="form-input search-input"
            placeholder="Buscar producto..."
            value={search}
            onChange={handleSearchChange}
          />
          {search && (
            <button
              className="search-clear"
              onClick={() => { setSearch(''); setDebouncedSearch(''); setPage(0); }}
            >
              x
            </button>
          )}
        </div>

        <select
          className="form-select cat-select"
          value={selectedCat}
          onChange={handleCategoryChange}
        >
          <option value="">Todas las categorías</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loader message="Obteniendo productos desde la API..." />
      ) : error ? (
        <ErrorAlert message={error} onRetry={() => fetchProducts()} />
      ) : products.length === 0 ? (
        <EmptyState message="No se encontraron productos" />
      ) : (
        <>
          <div className="grid-3 fade-up fade-up-2">
            {products.map((product) => (
              <ProductCard key={product.id} product={product}>
                <button
                  className="btn btn-secondary"
                  style={{ width: '100%', marginTop: 12, fontSize: '0.8rem' }}
                  onClick={() => alert(`Producto: ${product.title}\nID: ${product.id}`)}
                >
                  Ver detalles
                </button>
              </ProductCard>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="pagination fade-up fade-up-3">
              <button
                className="btn btn-secondary"
                onClick={() => setPage(p => p - 1)}
                disabled={page === 0}
              >
                Anterior
              </button>
              <span className="page-info">
                Pagina <strong>{page + 1}</strong> de <strong>{totalPages}</strong>
              </span>
              <button
                className="btn btn-secondary"
                onClick={() => setPage(p => p + 1)}
                disabled={page >= totalPages - 1}
              >
                Siguiente
              </button>
            </div>
          )}
        </>
      )}

      <style>{`
        .list-filters {
          display: flex;
          gap: 12px;
          margin-bottom: 32px;
          flex-wrap: wrap;
        }
        .search-wrap {
          position: relative;
          flex: 1;
          min-width: 200px;
        }
        .search-icon {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text3);
          display: inline-flex;
          pointer-events: none;
        }
        .search-input { padding-left: 38px !important; }
        .search-clear {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          background: none;
          border: none;
          color: var(--text2);
          cursor: pointer;
          font-size: 0.85rem;
          padding: 4px;
        }
        .search-clear:hover { color: var(--text); }
        .cat-select { max-width: 260px; }
        .product-img-wrap {
          position: relative;
          height: 160px;
          background: var(--surface2);
          border-radius: var(--radius-sm);
          overflow: hidden;
          margin-bottom: 16px;
        }
        .product-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 8px;
        }
        .product-img-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.8rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text3);
        }
        .product-discount-badge {
          position: absolute;
          top: 8px;
          right: 8px;
        }
        .product-title {
          font-family: var(--font-display);
          font-size: 0.95rem;
          font-weight: 600;
          margin-bottom: 10px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .product-rating { display: flex; align-items: center; gap: 2px; margin-bottom: 10px; }
        .star { font-size: 0.85rem; }
        .star-filled { color: #f5a623; }
        .star-empty  { color: var(--border); }
        .rating-value { font-size: 0.78rem; color: var(--text2); margin-left: 4px; }
        .product-prices { display: flex; align-items: baseline; gap: 8px; margin-bottom: 8px; }
        .price-current { font-family: var(--font-display); font-size: 1.2rem; font-weight: 700; color: var(--accent3); }
        .price-original { font-size: 0.82rem; color: var(--text3); text-decoration: line-through; }
        .product-stock { font-size: 0.78rem; margin-bottom: 4px; }
        .stock-ok  { color: var(--success); }
        .stock-low { color: var(--warning); }
        .product-card { display: flex; flex-direction: column; }
        .product-info { flex: 1; display: flex; flex-direction: column; }
        .pagination {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          margin-top: 40px;
          flex-wrap: wrap;
        }
        .page-info { color: var(--text2); font-size: 0.9rem; }
      `}</style>
    </div>
  )
}

export default List
