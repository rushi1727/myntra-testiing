import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useStore, money, discountOf } from '../store/StoreContext'
import ProductCard from '../components/ProductCard'
import { formatCount } from '../components/ProductCard'
import {
  BagIcon,
  CheckIcon,
  HeartIcon,
  RefreshIcon,
  ShieldIcon,
  StarIcon,
  TruckIcon,
} from '../components/Icons'

const VIEWS = [
  { label: 'Front view', style: {} },
  { label: 'Detail', style: { transform: 'scale(1.75)', transformOrigin: '50% 26%' } },
  { label: 'Fabric', style: { transform: 'scale(1.75)', transformOrigin: '50% 74%' } },
]

const SIZE_CHART = {
  clothing: [
    ['Size', 'Chest (in)', 'Waist (in)', 'Length (in)'],
    ['XS', '34', '28', '26'],
    ['S', '36', '30', '27'],
    ['M', '38', '32', '28'],
    ['L', '40', '34', '29'],
    ['XL', '42', '36', '30'],
    ['XXL', '44', '38', '31'],
  ],
  footwear: [
    ['UK Size', 'EU Size', 'Foot length (cm)'],
    ['6', '40', '24.5'],
    ['7', '41', '25.4'],
    ['8', '42', '26.2'],
    ['9', '43', '27.1'],
    ['10', '44', '27.9'],
  ],
}

export default function Product() {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    products,
    wishlist,
    toggleWishlist,
    addToBag,
    notify,
    cartItems,
  } = useStore()

  const product = products.find((p) => p.id === id)
  const [size, setSize] = useState('')
  const [view, setView] = useState(0)
  const [sizeError, setSizeError] = useState(false)
  const [pincode, setPincode] = useState('')
  const [delivery, setDelivery] = useState(null)
  const [chart, setChart] = useState(false)

  useEffect(() => {
    setSize(product && product.sizes.length === 1 ? product.sizes[0] : '')
    setView(0)
    setSizeError(false)
    setDelivery(null)
    setPincode('')
  }, [id, product])

  const wished = product ? wishlist.includes(product.id) : false
  const inBag = product
    ? cartItems.some((i) => i.productId === product.id && (!size || i.size === size))
    : false

  const similar = useMemo(() => {
    if (!product) return []
    const same = products.filter(
      (p) => p.id !== product.id && (p.subCategory === product.subCategory || p.category === product.category)
    )
    return same.slice(0, 5)
  }, [products, product])

  if (!product) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="es-icon">
            <BagIcon size={30} />
          </div>
          <h3>Product not found</h3>
          <p>This product may have been removed from the catalogue.</p>
          <Link className="btn btn-primary" to="/products">
            Continue shopping
          </Link>
        </div>
      </div>
    )
  }

  const off = discountOf(product.mrp, product.price)
  const isShoe = product.sizes.some((s) => ['6', '7', '8', '9', '10'].includes(s))

  const reviews = product.reviews && product.reviews.length ? product.reviews : []
  const dist = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }))
  const totalReviews = reviews.length || 1

  const handleAdd = (goToBag = false) => {
    if (!size) {
      setSizeError(true)
      notify('Please select a size', 'pink')
      return
    }
    addToBag(product.id, size, 1)
    setSizeError(false)
    notify(`${product.brand} ${product.name} added to bag`)
    if (goToBag) navigate('/bag')
  }

  const checkDelivery = () => {
    if (/^\d{6}$/.test(pincode.trim())) {
      const d = new Date()
      d.setDate(d.getDate() + 4)
      setDelivery(
        d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
      )
    } else {
      setDelivery('invalid')
    }
  }

  return (
    <div className="container pdp">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <Link to={`/products?category=${encodeURIComponent(product.category)}`}>{product.category}</Link>
        <span>/</span>
        <Link
          to={`/products?category=${encodeURIComponent(product.category)}&sub=${encodeURIComponent(product.subCategory)}`}
        >
          {product.subCategory}
        </Link>
        <span>/</span>
        <span>{product.brand}</span>
      </nav>

      <div className="pdp-grid">
        <div className="pdp-gallery">
          <div className="pdp-thumbs">
            {VIEWS.map((v, i) => (
              <button
                key={v.label}
                className={`pdp-thumb ${i === view ? 'on' : ''}`}
                onClick={() => setView(i)}
                aria-label={v.label}
              >
                <img src={product.image} alt="" style={v.style} />
              </button>
            ))}
          </div>
          <div className="pdp-main">
            <img src={product.image} alt={`${product.brand} ${product.name}`} style={VIEWS[view].style} />
            <button
              className={`pdp-wish ${wished ? 'on' : ''}`}
              onClick={() => {
                const added = toggleWishlist(product.id)
                notify(added ? 'Added to wishlist' : 'Removed from wishlist', added ? 'pink' : 'default')
              }}
              aria-label="Wishlist"
            >
              <HeartIcon filled={wished} size={20} />
            </button>
          </div>
        </div>

        <div className="pdp-info">
          <h1 className="pdp-brand">{product.brand}</h1>
          <p className="pdp-title">{product.name}</p>

          <div className="pdp-rating-row">
            <span className="rating-pill">
              {product.rating} <StarIcon size={11} />
              <span className="count">| {formatCount(product.ratingCount)} Ratings</span>
            </span>
            <a className="rev-link" href="#reviews">
              {reviews.length} Reviews
            </a>
            <span className="muted" style={{ fontSize: 12.5 }}>
              {product.stock > 0 ? 'In stock' : 'Out of stock'}
            </span>
          </div>

          <div className="pdp-price">
            <div className="price-line">
              <span className="now">{money(product.price)}</span>
              {product.mrp > product.price && (
                <>
                  <span className="was">{money(product.mrp)}</span>
                  <span className="pct">({off}% OFF)</span>
                </>
              )}
            </div>
            <div className="price-save">
              <span className="tax">inclusive of all taxes</span>
              {product.mrp > product.price && (
                <> · You save {money(product.mrp - product.price)}</>
              )}
            </div>
          </div>

          <div className="pdp-size">
            <div className="size-head">
              <h4>Select size</h4>
              <button onClick={() => setChart((v) => !v)}>
                {chart ? 'Hide size chart' : 'Size chart'}
              </button>
            </div>
            <div className="size-list">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  className={`size-option ${size === s ? 'on' : ''}`}
                  onClick={() => {
                    setSize(s)
                    setSizeError(false)
                  }}
                >
                  {s}
                </button>
              ))}
            </div>
            {sizeError && <div className="size-error">Please select a size to continue</div>}
            {chart && (
              <table className="size-chart-table">
                <thead>
                  <tr>
                    {(isShoe ? SIZE_CHART.footwear : SIZE_CHART.clothing)[0].map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {(isShoe ? SIZE_CHART.footwear : SIZE_CHART.clothing)
                    .slice(1)
                    .map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, i) => (
                          <td key={i}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="pdp-actions">
            <button className="btn btn-primary" onClick={() => handleAdd(false)}>
              <BagIcon size={17} /> {inBag ? 'Add another' : 'Add to bag'}
            </button>
            <button className="btn btn-outline" onClick={() => handleAdd(true)}>
              Go to bag
            </button>
          </div>

          <div className="pdp-delivery">
            <TruckIcon size={18} />
            <input
              value={pincode}
              onChange={(e) => {
                setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))
                setDelivery(null)
              }}
              placeholder="Enter delivery pincode"
              aria-label="Delivery pincode"
            />
            {delivery === 'invalid' ? (
              <span style={{ color: '#ff3f6c', fontSize: 12, fontWeight: 600 }}>
                Enter a valid 6-digit pincode
              </span>
            ) : delivery ? (
              <span className="checking">
                <CheckIcon size={13} /> Delivery by {delivery} · Free
              </span>
            ) : (
              <button onClick={checkDelivery}>Check</button>
            )}
          </div>

          <div className="pdp-block">
            <h4>Product details</h4>
            <p>{product.description || 'A wardrobe essential from ' + product.brand + '.'}</p>
            <dl className="pdp-specs" style={{ marginTop: 12 }}>
              <dt>Colour</dt>
              <dd>{product.color}</dd>
              <dt>Material</dt>
              <dd>{product.fabric || 'Cotton blend'}</dd>
              <dt>Category</dt>
              <dd>
                {product.category} / {product.subCategory}
              </dd>
              <dt>Available sizes</dt>
              <dd>{product.sizes.join(', ')}</dd>
              <dt>Country of origin</dt>
              <dd>India</dd>
            </dl>
          </div>

          <div className="pdp-perks">
            <div>
              <ShieldIcon size={17} /> 100% Original
            </div>
            <div>
              <RefreshIcon size={17} /> 14-day returns
            </div>
            <div>
              <TruckIcon size={17} /> Free delivery above ₹999
            </div>
          </div>
        </div>
      </div>

      <section id="reviews">
        <div className="section-head" style={{ marginTop: 10 }}>
          <div>
            <h2>Ratings &amp; reviews</h2>
            <div className="sub">Verified buyers from across India</div>
          </div>
        </div>
        <div className="reviews-wrap">
          <div className="rating-summary">
            <div className="rating-big">
              <strong>{product.rating}</strong>
              <span>
                <StarIcon size={13} /> {formatCount(product.ratingCount)} ratings
              </span>
            </div>
            <div className="rating-bars">
              {dist.map((d) => (
                <div className="rating-bar" key={d.star}>
                  <span>{d.star}</span>
                  <StarIcon size={10} />
                  <span className="bar">
                    <i style={{ width: `${Math.round((d.count / totalReviews) * 100)}%` }} />
                  </span>
                  <span>{d.count}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="review-list">
            {reviews.length === 0 && (
              <p className="muted">No written reviews yet for this product.</p>
            )}
            {reviews.map((r, i) => (
              <article className="review-item" key={i}>
                <div className="review-top">
                  <span className="rating-pill">
                    {r.rating} <StarIcon size={10} />
                  </span>
                  <strong>{r.user}</strong>
                  <span className="verified">
                    <CheckIcon size={11} /> Verified Buyer
                  </span>
                  <time>{r.date}</time>
                </div>
                <h5>{r.title}</h5>
                <p>{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section>
          <div className="section-head">
            <h2>Similar products</h2>
            <Link className="view-all" to={`/products?category=${encodeURIComponent(product.category)}`}>
              View all
            </Link>
          </div>
          <div className="grid-products">
            {similar.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
