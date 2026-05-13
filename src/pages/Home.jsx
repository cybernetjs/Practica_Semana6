import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getProducts } from '../services/api'

const FEATURES = [
  {
    icon: '01',
    title: 'Client-Side Routing',
    desc: 'Navegación SPA con react-router-dom v6. BrowserRouter + Routes + NavLink sin recarga de página.',
  },
  {
    icon: '02',
    title: 'Async / Await + Axios',
    desc: 'Consumo de API REST con axios, manejo de estados loading/data/error y cancelación con AbortController.',
  },
  {
    icon: '03',
    title: 'Renderizado Iterativo',
    desc: 'Listas generadas con .map() usando keys únicas y estables. Renderizado condicional con && y ternarios.',
  },
  {
    icon: '04',
    title: 'Formularios Controlados',
    desc: 'Inputs gestionados con useState. Validación en tiempo real, manejo de errores y feedback visual.',
  },
]

const STATS = [
  { label: 'Componentes', value: '8+' },
  { label: 'Custom Hooks', value: '2' },
  { label: 'Rutas SPA',   value: '4'  },
  { label: 'API Calls',   value: 'REST' },
]

const Home = () => {
  const [productCount, setProductCount] = useState(null)
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    const fetchCount = async () => {
      try {
        const data = await getProducts(1, 0)
        if (!controller.signal.aborted) {
          setProductCount(data.total)
        }
      } catch {
      } finally {
        if (!controller.signal.aborted) setLoadingStats(false)
      }
    }

    fetchCount()
    return () => controller.abort()
  }, [])

  return (
    <div className="container fade-up">
      <section className="home-hero">
        <div className="accent-line" />
        <div className="badge badge-accent" style={{ marginBottom: 16 }}>
          Software - Semana 06
        </div>
        <h1 className="page-header" style={{ marginBottom: 0 }}>
          <span className="text-accent">SPA</span> con React,<br />
          Routing & APIs
        </h1>
        <p style={{ color: 'var(--text2)', fontSize: '1.1rem', margin: '20px 0 32px', maxWidth: 520 }}>
          Aplicación de página única construida con <strong>Vite + React + react-router-dom + Axios</strong>.
          Demuestra componentes, hooks, consumo de APIs y formularios controlados.
        </p>
        <div className="flex gap-3" style={{ flexWrap: 'wrap' }}>
          <Link to="/list" className="btn btn-primary">
            Ver productos
          </Link>
          <Link to="/form" className="btn btn-secondary">
            Agregar producto
          </Link>
        </div>
      </section>

      <hr className="divider" />

      <section className="home-stats fade-up fade-up-2">
        <div className="stats-grid">
          {STATS.map((stat) => (
            <div key={stat.label} className="stat-card">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
          <div className="stat-card stat-card-accent">
            <span className="stat-value">
              {loadingStats ? '...' : (productCount ?? 'N/A')}
            </span>
            <span className="stat-label">Productos en API</span>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="fade-up fade-up-3">
        <h2 className="section-title">Conceptos implementados</h2>
        <div className="grid-2" style={{ marginTop: 24 }}>
          {FEATURES.map((f) => (
            <div key={f.title} className="card feature-card">
              <span className="feature-icon">{f.icon}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: 8 }}>{f.title}</h3>
              <p className="text-muted" style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .home-hero {
          padding: 56px 0 36px;
          background: linear-gradient(145deg, rgba(20, 184, 166, 0.08), rgba(245, 158, 11, 0.06));
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding-left: 32px;
          padding-right: 32px;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
          gap: 16px;
        }
        .stat-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          padding: 24px 16px;
          text-align: center;
          transition: var(--transition);
        }
        .stat-card:hover { border-color: var(--accent); transform: translateY(-3px); }
        .stat-card-accent { border-color: rgba(20, 184, 166, 0.35); background: rgba(20, 184, 166, 0.08); }
        .stat-value {
          display: block;
          font-family: var(--font-display);
          font-size: 2rem;
          font-weight: 800;
          color: var(--accent);
          line-height: 1;
          margin-bottom: 8px;
        }
        .stat-label {
          font-size: 0.78rem;
          color: var(--text2);
          font-family: var(--font-display);
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .section-title {
          font-family: var(--font-display);
          font-size: 1.5rem;
          font-weight: 700;
        }
        .feature-card { cursor: default; }
        .feature-icon {
          width: 44px;
          height: 44px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-display);
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text);
          background: var(--surface2);
          border: 1px solid var(--border);
          margin-bottom: 12px;
        }
      `}</style>
    </div>
  )
}

export default Home
