import { Link } from 'react-router-dom'
import { useStore, money } from '../store/StoreContext'
import { BagIcon, TruckIcon } from '../components/Icons'

const STEPS = ['Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered']

const statusClass = (status) => {
  switch (status) {
    case 'Delivered':
      return 'st-green'
    case 'Cancelled':
      return 'st-red'
    case 'Shipped':
    case 'Out for Delivery':
      return 'st-blue'
    default:
      return 'st-pink'
  }
}

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

export default function Orders() {
  const { orders, cancelOrder, notify, addToBag } = useStore()

  if (orders.length === 0) {
    return (
      <div className="container">
        <div className="page-head">
          <h1>My orders</h1>
          <div className="sub">Track, return or buy things again</div>
        </div>
        <div className="empty-state">
          <div className="es-icon">
            <TruckIcon size={32} />
          </div>
          <h3>No orders yet</h3>
          <p>When you place an order it will show up here with live tracking.</p>
          <Link className="btn btn-primary" to="/products">
            Start shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container" style={{ paddingBottom: 60 }}>
      <div className="page-head">
        <h1>My orders</h1>
        <div className="sub">
          {orders.length} {orders.length === 1 ? 'order' : 'orders'} placed
        </div>
      </div>

      <div style={{ paddingTop: 18 }}>
        {orders.map((order) => {
          const stepIndex = STEPS.indexOf(order.status)
          return (
            <article className="order-card" key={order.id}>
              <div className="order-head">
                <div className="oh-left">
                  <div>
                    <span>Order ID</span>
                    <strong>{order.id}</strong>
                  </div>
                  <div>
                    <span>Placed on</span>
                    <strong>{formatDate(order.placedAt)}</strong>
                  </div>
                  <div>
                    <span>Items</span>
                    <strong>{order.items.reduce((n, i) => n + i.qty, 0)}</strong>
                  </div>
                  <div>
                    <span>Payment</span>
                    <strong>{order.payment}</strong>
                  </div>
                </div>
                <span className={`status-pill ${statusClass(order.status)}`}>{order.status}</span>
              </div>

              <div className="order-items">
                {order.items.map((item) => (
                  <div className="order-item" key={`${item.productId}-${item.size}`}>
                    <img src={item.image} alt={`${item.brand} ${item.name}`} />
                    <div className="oi-main">
                      <div className="bi-brand">{item.brand}</div>
                      <div className="bi-name">{item.name}</div>
                      <div className="bi-meta">
                        <span>
                          Size: <b>{item.size}</b>
                        </span>
                        <span>
                          Qty: <b>{item.qty}</b>
                        </span>
                      </div>
                      <div className="bi-price">
                        <span className="now">{money(item.price * item.qty)}</span>
                        {item.mrp > item.price && (
                          <span className="was">{money(item.mrp * item.qty)}</span>
                        )}
                      </div>
                    </div>
                    <div className="row gap-8" style={{ alignSelf: 'center', flexWrap: 'wrap' }}>
                      <Link className="btn btn-outline btn-sm" to={`/product/${item.productId}`}>
                        View product
                      </Link>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => {
                          addToBag(item.productId, item.size, 1)
                          notify('Added to bag again')
                        }}
                      >
                        Buy again
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {order.status !== 'Cancelled' && (
                <div className="track">
                  {STEPS.map((step, i) => (
                    <div
                      key={step}
                      className={`track-step ${i <= stepIndex ? 'done' : ''} ${i === stepIndex ? 'on' : ''}`}
                    >
                      {step}
                    </div>
                  ))}
                </div>
              )}

              <div className="order-foot">
                <span className="of-total">
                  Total paid <b>{money(order.totals.total)}</b>
                  {order.totals.coupon > 0 && (
                    <span className="muted"> · coupon {order.totals.couponCode}</span>
                  )}
                </span>
                <div className="row gap-8">
                  {['Placed', 'Packed'].includes(order.status) && (
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => {
                        cancelOrder(order.id)
                        notify(`Order ${order.id} cancelled`)
                      }}
                    >
                      Cancel order
                    </button>
                  )}
                  <span className="muted" style={{ fontSize: 12 }}>
                    Delivering to: {order.address}
                  </span>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="empty-state" style={{ padding: '30px 0' }}>
        <Link className="btn btn-outline" to="/products">
          <BagIcon size={16} /> Continue shopping
        </Link>
      </div>
    </div>
  )
}
