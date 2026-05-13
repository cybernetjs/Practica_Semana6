export const Loader = ({ message = 'Cargando datos...' }) => (
  <div className="spinner-wrap">
    <div className="spinner" />
    <p className="text-muted">{message}</p>
  </div>
)

export const ErrorAlert = ({ message, onRetry }) => (
  <div className="state-box">
    <span className="state-icon">!</span>
    <h3>Algo salió mal</h3>
    <p style={{ marginBottom: 20 }}>{message}</p>
    {onRetry && (
      <button className="btn btn-primary" onClick={onRetry}>
        Reintentar
      </button>
    )}
  </div>
)

export const EmptyState = ({ message = 'No hay datos disponibles' }) => (
  <div className="state-box">
    <span className="state-icon">-</span>
    <h3>{message}</h3>
  </div>
)
