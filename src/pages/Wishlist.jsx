import { Link } from 'react-router-dom'
import { useStore, money, discountOf } from '../store/StoreContext'
import { HeartIcon, StarIcon, CloseIcon } from '../components/Icons'
import { formatCount } from '../components/ProductCard'

export default function Wishlist() {
  const { products, wishlist, removeFromWishlist, addToBag, notify } = useStore()
  const items = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean)

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="page-head">
          <h1>My wishlist</h1>
          <div className="sub">0 items</div>
        </div>
        <div className="empty-state">
          <div className="es-icon">
            <HeartIcon size={32} />
          </div>
          <h3>Your wishlist is empty</h3>
          <p>Save the things you love and find them here later.</p>
          <Link className="btn btn-primary" to="/products">
            Explore products
          </Link>
        </div>
      </div>
    )
  }

  const moveToBag = (p) => {
    const size = p.sizes[0]
    addToBag(p.id, size, 1)
    removeFromWishlist(p.id)
    notify(`${p.brand} ${p.name} (size ${size}) moved to bag`)
  }

  return (
    <div className="container">
      <div className="page-head">
        <h1>My wishlist</h1>
        <div className="sub">
          {items.length} {items.length === 1 ? 'item' : 'items'} saved
        </div>
      </div>

      <div className="grid-products cols-4" style={{ padding: '20px 0 60px' }}>
        {items.map((p) => {
          const off = discountOf(p.mrp, p.price)
          return (
            <article className="pcard wish-card" key={p.id}>
              <Link to={`/product/${p.id}`} className="pcard-media">
                <img src={p.image} alt={`${p.brand} ${p.name}`} />
                <span className="pcard-rating">
                  <StarIcon size={10} />
                  {p.rating}
                  <span className="sep">|</span>
                  <span className="cnt">{formatCount(p.ratingCount)}</span>
                </span>
              </Link>
              <button className="wish-move" onClick={() => moveToBag(p)}>
                Move to bag
              </button>
              <button
                className="wish-remove"
                onClick={() => {
                  removeFromWishlist(p.id)
                  notify('Removed from wishlist')
                }}
                aria-label="Remove from wishlist"
              >
                <CloseIcon size={15} />
              </button>
              <Link to={`/product/${p.id}`} className="pcard-body">
                <div className="pcard-brand">{p.brand}</div>
                <div className="pcard-name">{p.name}</div>
                <div className="pcard-price">
                  <span className="price">{money(p.price)}</span>
                  {p.mrp > p.price && (
                    <>
                      <span className="mrp">{money(p.mrp)}</span>
                      <span className="off">({off}% OFF)</span>
                    </>
                  )}
                </div>
              </Link>
            </article>
          )
        })}
      </div>
    </div>
  )
}
