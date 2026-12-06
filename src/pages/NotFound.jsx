import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container">
      <div className="empty-state">
        <div className="es-icon" style={{ fontSize: 28, fontWeight: 700, color: '#ff3f6c' }}>
          404
        </div>
        <h3>Page not found</h3>
        <p>The page you are looking for doesn’t exist or has moved.</p>
        <Link className="btn btn-primary" to="/">
          Back to home
        </Link>
      </div>
    </div>
  )
}
