import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore, money, discountOf } from '../store/StoreContext'
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, RefreshIcon, ShieldIcon, TruckIcon } from '../components/Icons'

export default function Bag() {
  const {
    cartItems,
    updateQty,
    removeFromBag,
    toggleWishlist,
    notify,
    totals,
    placeOrder,
  } = useStore()
  const navigate = useNavigate()
  const [couponInput, setCouponInput] = useState('')
  const [coupon, setCoupon] = useState('')
  const [couponMsg, setCouponMsg] = useState(null)

  const t = totals(coupon)

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase()
    const result = totals(code)
    if (!code) return
    if (!result.coupon) {
      setCouponMsg({ ok: false, text: `“${code}” is not a valid coupon` })
      return
    }
    if (result.couponDiscount === 0) {
      setCouponMsg({ ok: false, text: `Add items worth ${money(result.coupon.min)} to use ${code}` })
      return
    }
    setCoupon(code)
    setCouponMsg({ ok: true, text: `${code} applied — you saved ${money(result.couponDiscount)}` })
  }

  const removeCoupon = () => {
    setCoupon('')
    setCouponMsg(null)
    setCouponInput('')
  }

  const checkout = () => {
    if (cartItems.length === 0) return
    const order = placeOrder({
      items: cartItems.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        brand: i.product.brand,
        image: i.product.image,
        price: i.product.price,
        mrp: i.product.mrp,
        size: i.size,
        qty: i.qty,
      })),
      totals: {
        mrp: t.mrp,
        discount: t.productDiscount,
        coupon: t.couponDiscount,
        couponCode: t.couponDiscount ? coupon : '',
        delivery: 0,
        total: t.total,
      },
      customer: 'Guest User',
      address: '42, Indiranagar 100 Ft Road, Bengaluru, Karnataka 560038',
      payment: 'Cash on Delivery',
    })
    notify(`Order ${order.id} placed successfully`)
    navigate('/orders')
  }

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <div className="page-head">
          <h1>Shopping bag</h1>
          <div className="sub">0 items</div>
        </div>
        <div className="empty-state">
          <div className="es-icon">
            <BagIcon size={32} />
          </div>
          <h3>Your bag is empty</h3>
          <p>There is nothing in your bag. Let’s add some items.</p>
          <Link className="btn btn-primary" to="/products">
            Start shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="page-head">
        <h1>Shopping bag</h1>
        <div className="sub">
          {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your bag
        </div>
      </div>

      <div className="bag-grid">
        <div>
          <div className="bag-list">
            {cartItems.map((item) => {
              const p = item.product
              const off = discountOf(p.mrp, p.price)
              return (
                <div className="bag-item" key={`${p.id}-${item.size}`}>
                  <Link to={`/product/${p.id}`}>
                    <img src={p.image} alt={`${p.brand} ${p.name}`} />
                  </Link>
                  <div className="bi-main">
                    <div className="bi-brand">{p.brand}</div>
                    <div className="bi-name">{p.name}</div>
                    <div className="bi-meta">
                      <span>
                        Size: <b>{item.size}</b>
                      </span>
                      <span>
                        Colour: <b>{p.color}</b>
                      </span>
                      <span>
                        Seller: <b>Myntra Retail</b>
                      </span>
                    </div>

                    <div className="qty" aria-label="Quantity">
                      <button
                        onClick={() => updateQty(p.id, item.size, item.qty - 1)}
                        disabled={item.qty <= 1}
                        aria-label="Decrease quantity"
                      >
                        <MinusIcon size={13} />
                      </button>
                      <span>{item.qty}</span>
                      <button
                        onClick={() => updateQty(p.id, item.size, item.qty + 1)}
                        aria-label="Increase quantity"
                      >
                        <PlusIcon size={13} />
                      </button>
                    </div>

                    <div className="bi-price">
                      <span className="now">{money(p.price * item.qty)}</span>
                      {p.mrp > p.price && (
                        <>
                          <span className="was">{money(p.mrp * item.qty)}</span>
                          <span className="off">({off}% OFF)</span>
                        </>
                      )}
                    </div>

                    <div className="bi-actions">
                      <button
                        onClick={() => {
                          const added = toggleWishlist(p.id)
                          if (added) removeFromBag(p.id, item.size)
                          notify(added ? 'Moved to wishlist' : 'Removed from wishlist', added ? 'pink' : 'default')
                        }}
                      >
                        Move to wishlist
                      </button>
                      <button onClick={() => removeFromBag(p.id, item.size)}>Remove</button>
                    </div>
                  </div>
                  <button
                    className="bi-remove"
                    onClick={() => removeFromBag(p.id, item.size)}
                    aria-label="Remove item"
                  >
                    <CloseIcon size={16} />
                  </button>
                </div>
              )
            })}
          </div>

          <div className="pdp-delivery" style={{ marginTop: 16 }}>
            <TruckIcon size={18} />
            <span style={{ flex: 1 }}>
              Delivery in 3–5 days · <b style={{ color: '#282c3f' }}>Free</b> on this order
            </span>
          </div>

          <div className="row gap-16" style={{ marginTop: 18, flexWrap: 'wrap' }}>
            <span className="row gap-8 muted" style={{ fontSize: 12 }}>
              <ShieldIcon size={15} /> 100% Original
            </span>
            <span className="row gap-8 muted" style={{ fontSize: 12 }}>
              <RefreshIcon size={15} /> Easy 14-day returns
            </span>
          </div>
        </div>

        <aside className="price-card">
          <h4>Price details ({cartItems.length} items)</h4>

          <div className="coupon-row">
            <input
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              placeholder="Enter coupon code"
              aria-label="Coupon code"
            />
            {coupon ? (
              <button onClick={removeCoupon}>Remove</button>
            ) : (
              <button onClick={applyCoupon}>Apply</button>
            )}
          </div>
          {couponMsg ? (
            <div className="coupon-hint">
              <span className={couponMsg.ok ? '' : 'err'}>{couponMsg.text}</span>
            </div>
          ) : (
            <div className="coupon-hint">
              Try <b>MYNTRA200</b> on orders above ₹1499 or <b>FESTIVE10</b> for 10% off
            </div>
          )}

          <div className="price-row">
            <span>Total MRP</span>
            <span>{money(t.mrp)}</span>
          </div>
          <div className="price-row discount">
            <span>Discount on MRP</span>
            <span>− {money(t.productDiscount)}</span>
          </div>
          {t.couponDiscount > 0 && (
            <div className="price-row discount">
              <span>Coupon ({coupon})</span>
              <span>− {money(t.couponDiscount)}</span>
            </div>
          )}
          <div className="price-row">
            <span>Delivery fee</span>
            <span style={{ color: '#03a685', fontWeight: 700 }}>FREE</span>
          </div>
          <div className="price-row total">
            <span>Total amount</span>
            <span>{money(t.total)}</span>
          </div>

          <button className="btn btn-primary btn-block" onClick={checkout}>
            Place order
          </button>
          <div className="price-note">
            By placing this order you agree to the Terms of Use and Privacy Policy.
          </div>
        </aside>
      </div>
    </div>
  )
}
