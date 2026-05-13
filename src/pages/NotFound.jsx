import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'

const NotFound = () => {
  const navigate   = useNavigate()
  const location   = useLocation()
  const [counter, setCounter] = useState(8)

  useEffect(() => {
    if (counter <= 0) {
      navigate('/')
      return
    }
    const timer = setTimeout(() => setCounter(c => c - 1), 1000)
    return () => clearTimeout(timer)
  }, [counter, navigate])

  return (
    <div className="container flex-center" style={{ minHeight: '60vh', flexDirection: 'column', textAlign: 'center' }}>
      <div className="notfound-wrap fade-up">
        <span className="notfound-code">404</span>
        <h2 className="notfound-title">Pagina no encontrada</h2>
        <p className="text-muted" style={{ marginBottom: 8 }}>
          La ruta <code style={{ background: 'var(--surface2)', padding: '2px 8px', borderRadius: 4 }}>
            {location.pathname}
          </code> no existe en esta SPA.
        </p>
        <p className="text-muted" style={{ marginBottom: 28, fontSize: '0.9rem' }}>
          Redirigiendo al inicio en <strong style={{ color: 'var(--accent)' }}>{counter}s</strong>...
        </p>
        <Link to="/" className="btn btn-primary">
          Ir al inicio
        </Link>
      </div>

      <style>{`
        .notfound-wrap { max-width: 480px; }
        .notfound-code {
          display: block;
          font-family: var(--font-display);
          font-size: clamp(5rem, 15vw, 9rem);
          font-weight: 800;
          line-height: 1;
          color: transparent;
          -webkit-text-stroke: 2px var(--border);
          margin-bottom: 16px;
          animation: fadeUp 0.6s ease both;
        }
        .notfound-title {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 700;
          margin-bottom: 12px;
        }
      `}</style>
    </div>
  )
}

export default NotFound
