import { Link } from 'react-router-dom'
import { useStore, money, discountOf } from '../store/StoreContext'
import { HeartIcon, StarIcon } from './Icons'

export const formatCount = (n) => {
  if (!n) return '0'
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
  return String(n)
}

export default function ProductCard({ product, showTag = true }) {
  const { wishlist, toggleWishlist, notify } = useStore()
  const wished = wishlist.includes(product.id)
  const off = discountOf(product.mrp, product.price)

  const onWish = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const added = toggleWishlist(product.id)
    notify(added ? 'Added to wishlist' : 'Removed from wishlist', added ? 'pink' : 'default')
  }

  return (
    <article className="pcard">
      <Link to={`/product/${product.id}`} className="pcard-media" aria-label={product.name}>
        <img src={product.image} alt={`${product.brand} ${product.name}`} loading="lazy" />
        {showTag && off >= 40 && <span className="pcard-tag">{off}% off</span>}
        <span className="pcard-rating">
          <StarIcon size={10} />
          {product.rating}
          <span className="sep">|</span>
          <span className="cnt">{formatCount(product.ratingCount)}</span>
        </span>
      </Link>

      <button
        type="button"
        className={`pcard-wish ${wished ? 'on' : ''}`}
        onClick={onWish}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={wished}
      >
        <HeartIcon size={16} filled={wished} />
      </button>

      <Link to={`/product/${product.id}`} className="pcard-body">
        <div className="pcard-brand">{product.brand}</div>
        <div className="pcard-name">{product.name}</div>
        <div className="pcard-price">
          <span className="price">{money(product.price)}</span>
          {product.mrp > product.price && (
            <>
              <span className="mrp">{money(product.mrp)}</span>
              <span className="off">({off}% OFF)</span>
            </>
          )}
        </div>
      </Link>
    </article>
  )
}
