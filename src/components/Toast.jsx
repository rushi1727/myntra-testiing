import { Link } from 'react-router-dom'
import { useStore } from '../store/StoreContext'
import { CheckIcon } from './Icons'

export default function Toast() {
  const { toast } = useStore()
  if (!toast) return null
  return (
    <div className={`toast ${toast.tone === 'pink' ? 'pink' : ''}`} role="status" aria-live="polite">
      <CheckIcon size={16} />
      <span>{toast.message}</span>
      {toast.link && <Link to={toast.link}>View</Link>}
    </div>
  )
}
