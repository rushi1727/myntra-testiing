import { useCallback, useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ADMIN_CREDENTIALS, discountOf, money, useStore } from '../store/StoreContext'
import {
  CLOTHING_SIZES,
  COLOR_SWATCHES,
  FREE_SIZE,
  ORDER_STATUSES,
  SHOE_SIZES,
} from '../data/products'
import {
  ArrowRight,
  BagIcon,
  BoxIcon,
  BrandLogo,
  CloseIcon,
  EditIcon,
  GridIcon,
  ImageIcon,
  LogoutIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  StarIcon,
  TrashIcon,
  TruckIcon,
} from '../components/Icons'

/* ------------------------------------------------------------------ login */
function AdminLogin() {
  const { loginAdmin } = useStore()
  const [email, setEmail] = useState(ADMIN_CREDENTIALS.email)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (loginAdmin(email, password)) {
      setError('')
    } else {
      setError('Incorrect email or password. Use the demo credentials below.')
    }
  }

  return (
    <div className="admin-login">
      <div className="login-card">
        <Link to="/" className="admin-logo" aria-label="Myntra home">
          <BrandLogo />
          <span>Myntra</span>
        </Link>
        <h1>Myntra Admin</h1>
        <p>Sign in to manage the home banners, catalogue and orders</p>

        <form onSubmit={submit}>
          <div className="login-field">
            <label htmlFor="admin-email">Email</label>
            <input
              id="admin-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              required
            />
          </div>
          <div className="login-field">
            <label htmlFor="admin-password">Password</label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              placeholder="Enter password"
              required
            />
          </div>
          {error && <div className="login-error">{error}</div>}
          <button className="btn btn-primary btn-block" type="submit">
            Sign in
          </button>
        </form>

        <div className="demo-note">
          <b>Demo credentials</b>
          <br />
          Email: <b>{ADMIN_CREDENTIALS.email}</b>
          <br />
          Password: <b>{ADMIN_CREDENTIALS.password}</b>
        </div>
        <div style={{ textAlign: 'center', marginTop: 14 }}>
          <Link to="/" className="muted" style={{ fontSize: 12.5 }}>
            ← Back to store
          </Link>
        </div>
      </div>
    </div>
  )
}

/* --------------------------------------------------------------- dashboard */
function StatCard({ label, value, delta, icon, warn }) {
  return (
    <div className="stat-card">
      <div className="sc-top">
        <span className="label">{label}</span>
        <span className="sc-icon">{icon}</span>
      </div>
      <span className="value">{value}</span>
      <span className={`delta ${warn ? 'warn' : ''}`}>{delta}</span>
    </div>
  )
}

function Dashboard({ onTab }) {
  const { products, orders, categoryTree } = useStore()
  const revenue = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((n, o) => n + o.totals.total, 0)
  const lowStock = products.filter((p) => p.stock <= 5)
  const outOfStock = products.filter((p) => p.stock === 0)
  const recent = orders.slice(0, 5)

  const categories = Object.keys(categoryTree).map((cat) => ({
    cat,
    count: products.filter((p) => p.category === cat).length,
  }))

  return (
    <>
      <div className="stat-grid">
        <StatCard label="Total products" value={products.length} delta={`${categories.length} categories live`} icon={<BoxIcon size={17} />} />
        <StatCard label="Orders" value={orders.length} delta={`${orders.filter((o) => o.status === 'Placed').length} awaiting packing`} icon={<TruckIcon size={17} />} />
        <StatCard label="Revenue" value={money(revenue)} delta="Excludes cancelled orders" icon={<BagIcon size={17} />} />
        <StatCard
          label="Stock alerts"
          value={lowStock.length}
          delta={outOfStock.length ? `${outOfStock.length} out of stock` : 'All sizes available'}
          icon={<RefreshIcon size={17} />}
          warn={lowStock.length > 0}
        />
      </div>

      <div className="admin-two-col">
        <div className="admin-card">
          <div className="admin-card-head">
            <div>
              <h3>Recent orders</h3>
              <div className="sub">Latest activity from the storefront</div>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => onTab('orders')}>
              View all
            </button>
          </div>
          {recent.length === 0 ? (
            <div className="admin-empty">No orders yet. Place an order from the store to see it here.</div>
          ) : (
            <div className="mini-list">
              {recent.map((o) => (
                <div className="mini-row" key={o.id}>
                  <span className="avatar" style={{ width: 32, height: 32, fontSize: 11 }}>
                    {o.customer?.charAt(0) || 'G'}
                  </span>
                  <div className="mr-main">
                    <strong>#{o.id}</strong>
                    <span>
                      {o.items.length} {o.items.length === 1 ? 'item' : 'items'} ·{' '}
                      {new Date(o.placedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>
                  <strong style={{ fontSize: 13 }}>{money(o.totals.total)}</strong>
                  <span className={`pill ${o.status === 'Cancelled' ? 'red' : o.status === 'Delivered' ? 'green' : 'pink'}`}>
                    {o.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="admin-card">
            <div className="admin-card-head">
              <div>
                <h3>Inventory health</h3>
                <div className="sub">Low or out of stock</div>
              </div>
              <button className="btn btn-outline btn-sm" onClick={() => onTab('products')}>
                Manage
              </button>
            </div>
            {lowStock.length === 0 ? (
              <div className="admin-empty">Every product has healthy stock.</div>
            ) : (
              <div className="mini-list">
                {lowStock.slice(0, 5).map((p) => (
                  <div className="mini-row" key={p.id}>
                    <img className="thumb" style={{ width: 32, height: 42 }} src={p.image} alt="" />
                    <div className="mr-main">
                      <strong>{p.name}</strong>
                      <span>{p.brand}</span>
                    </div>
                    <span className={`pill ${p.stock === 0 ? 'red' : 'orange'}`}>
                      {p.stock === 0 ? 'Out of stock' : `${p.stock} left`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="admin-card">
            <div className="admin-card-head">
              <h3>Catalogue by category</h3>
            </div>
            <div className="mini-list">
              {categories.map((c) => (
                <div className="mini-row" key={c.cat}>
                  <div className="mr-main">
                    <strong>{c.cat}</strong>
                  </div>
                  <div className="stock-bar">
                    <i style={{ width: `${Math.min(100, (c.count / Math.max(1, products.length)) * 100 * 2)}%` }} />
                  </div>
                  <span style={{ width: 24, textAlign: 'right' }}>{c.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-head">
          <div>
            <h3>Quick actions</h3>
            <div className="sub">Everything the storefront shows comes from here</div>
          </div>
        </div>
        <div className="mini-list">
          <div className="mini-row">
            <span className="sc-icon" style={{ background: '#ffe9ef', color: '#ff3f6c', width: 32, height: 32, borderRadius: 8, display: 'grid', placeItems: 'center' }}>
              <PlusIcon size={16} />
            </span>
            <div className="mr-main">
              <strong>Add a new product</strong>
              <span>Appears instantly on the home page, listing and search</span>
            </div>
            <button className="btn btn-primary btn-sm" onClick={() => onTab('products', 'new')}>
              Add product
            </button>
          </div>
          <div className="mini-row">
            <div className="mr-main">
              <strong>Home banners</strong>
              <span>Manage the sale carousel at the top of the home page</span>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => onTab('banners')}>
              Manage banners
            </button>
          </div>
          <div className="mini-row">
            <div className="mr-main">
              <strong>Storefront</strong>
              <span>Open the customer-facing site in a new view</span>
            </div>
            <Link className="btn btn-outline btn-sm" to="/" target="_blank">
              Open store <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

/* ---------------------------------------------------------------- products */
const emptyForm = {
  brand: '',
  name: '',
  category: 'Women',
  subCategory: 'Dresses',
  price: '',
  mrp: '',
  stock: '10',
  color: 'Black',
  sizes: 'S, M, L, XL',
  image: '/images/p-01.jpg',
  description: '',
  fabric: 'Cotton',
}

function ProductDrawer({ editing, onClose }) {
  const { products, addProduct, updateProduct, notify, categoryTree } = useStore()
  const [form, setForm] = useState(() =>
    editing
      ? {
          ...editing,
          price: String(editing.price),
          mrp: String(editing.mrp),
          stock: String(editing.stock),
          sizes: editing.sizes.join(', '),
        }
      : emptyForm
  )
  const [error, setError] = useState('')

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const presetImages = useMemo(
    () => [...new Set(products.map((p) => p.image))].slice(0, 12),
    [products]
  )

  const submit = (e) => {
    e.preventDefault()
    const price = Number(form.price)
    const mrp = Number(form.mrp || form.price)
    const stock = Number(form.stock)
    if (!form.brand.trim() || !form.name.trim()) return setError('Brand and product name are required.')
    if (!price || price <= 0) return setError('Enter a valid selling price.')
    if (mrp < price) return setError('MRP cannot be less than the selling price.')
    if (!form.image.trim()) return setError('Add an image URL for the product.')

    const sizes = form.sizes
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)

    const payload = {
      brand: form.brand.trim(),
      name: form.name.trim(),
      category: form.category.trim() || 'Uncategorized',
      subCategory: form.subCategory.trim() || 'Others',
      price,
      mrp,
      stock: Number.isFinite(stock) ? Math.max(0, stock) : 0,
      color: form.color,
      sizes: sizes.length ? sizes : FREE_SIZE,
      image: form.image.trim(),
      description: form.description.trim(),
      fabric: form.fabric.trim(),
    }

    if (editing) {
      updateProduct(editing.id, payload)
      notify('Product updated')
    } else {
      addProduct(payload)
      notify('Product added to the catalogue')
    }
    onClose()
  }

  return (
    <div className="modal-scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="drawer" onSubmit={submit}>
        <div className="drawer-head">
          <h3>{editing ? 'Edit product' : 'Add product'}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {error && <div className="form-error">{error}</div>}
          <div className="form-grid">
            <div className="field">
              <label>Brand</label>
              <input value={form.brand} onChange={set('brand')} placeholder="e.g. Roadster" />
            </div>
            <div className="field">
              <label>Product name</label>
              <input value={form.name} onChange={set('name')} placeholder="e.g. Floral Maxi Dress" />
            </div>

            <div className="field">
              <label>Category</label>
              <input
                list="admin-categories"
                value={form.category}
                onChange={set('category')}
                placeholder="Women"
              />
              <datalist id="admin-categories">
                {Object.keys(categoryTree).map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
              <span className="hint">Type a new name to create a category.</span>
            </div>
            <div className="field">
              <label>Sub category</label>
              <input
                list="admin-subcategories"
                value={form.subCategory}
                onChange={set('subCategory')}
                placeholder="Dresses"
              />
              <datalist id="admin-subcategories">
                {(categoryTree[form.category] || []).map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
            </div>

            <div className="field">
              <label>Selling price (₹)</label>
              <input type="number" min="0" value={form.price} onChange={set('price')} placeholder="1199" />
            </div>
            <div className="field">
              <label>MRP (₹)</label>
              <input type="number" min="0" value={form.mrp} onChange={set('mrp')} placeholder="2999" />
            </div>

            <div className="field">
              <label>Stock</label>
              <input type="number" min="0" value={form.stock} onChange={set('stock')} />
            </div>
            <div className="field">
              <label>Colour</label>
              <select value={form.color} onChange={set('color')}>
                {Object.keys(COLOR_SWATCHES).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="field full">
              <label>Sizes (comma separated)</label>
              <input value={form.sizes} onChange={set('sizes')} placeholder="S, M, L, XL" />
              <span className="hint">
                Use {FREE_SIZE.join(', ')} for bags, watches, beauty and home products.
              </span>
            </div>

            <div className="field full">
              <label>Image URL</label>
              <input value={form.image} onChange={set('image')} placeholder="/images/p-01.jpg or https://…" />
              <div className="image-preview" style={{ marginTop: 6 }}>
                <img src={form.image} alt="" onError={(e) => { e.currentTarget.style.opacity = 0.2 }} />
                <div className="ip-text">
                  Preview · pick a catalogue image below or paste any image URL.
                  <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                    {presetImages.map((src) => (
                      <button
                        type="button"
                        key={src}
                        onClick={() => setForm((f) => ({ ...f, image: src }))}
                        style={{
                          width: 26,
                          height: 34,
                          borderRadius: 2,
                          overflow: 'hidden',
                          border: form.image === src ? '2px solid #ff3f6c' : '1px solid #eaeaec',
                          padding: 0,
                        }}
                        aria-label={`Use image ${src}`}
                      >
                        <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="field full">
              <label>Fabric / material</label>
              <input value={form.fabric} onChange={set('fabric')} placeholder="100% Cotton" />
            </div>

            <div className="field full">
              <label>Description</label>
              <textarea
                value={form.description}
                onChange={set('description')}
                placeholder="Short product description shown on the product page"
              />
            </div>
          </div>
        </div>

        <div className="drawer-foot">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {editing ? 'Save changes' : 'Add product'}
          </button>
        </div>
      </form>
    </div>
  )
}

function ProductsTab({ openNew, clearOpenNew }) {
  const { products, deleteProduct, notify, resetCatalogue, categoryTree } = useStore()
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [editing, setEditing] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => {
    if (openNew) {
      setEditing(null)
      setDrawerOpen(true)
      clearOpenNew()
    }
  }, [openNew, clearOpenNew])

  const filtered = products.filter((p) => {
    if (category && p.category !== category) return false
    const term = search.trim().toLowerCase()
    if (!term) return true
    return [p.name, p.brand, p.subCategory, p.color].join(' ').toLowerCase().includes(term)
  })

  const closeDrawer = () => {
    setDrawerOpen(false)
    setEditing(null)
    clearOpenNew()
  }

  return (
    <>
      <div className="admin-card">
        <div className="admin-card-head">
          <div>
            <h3>Products ({products.length})</h3>
            <div className="sub">Add, edit or remove what shoppers see</div>
          </div>
          <div className="admin-toolbar">
            <div className="row gap-8" style={{ position: 'relative' }}>
              <SearchIcon size={15} style={{ position: 'absolute', left: 10, color: '#94969f' }} />
              <input
                className="admin-input"
                style={{ paddingLeft: 32, minWidth: 190 }}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products"
              />
            </div>
            <select className="admin-select" value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="">All categories</option>
              {Object.keys(categoryTree).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                setEditing(null)
                setDrawerOpen(true)
              }}
            >
              <PlusIcon size={14} /> Add product
            </button>
          </div>
        </div>

        <div className="table-wrap">
          <table className="data">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>MRP</th>
                <th>Discount</th>
                <th>Stock</th>
                <th>Rating</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td>
                    <div className="cell-product">
                      <img className="thumb" src={p.image} alt="" />
                      <div>
                        <strong>{p.name}</strong>
                        <span>
                          {p.brand} · {p.color}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div style={{ fontSize: 12.5 }}>{p.category}</div>
                    <div className="muted" style={{ fontSize: 11.5 }}>
                      {p.subCategory}
                    </div>
                  </td>
                  <td className="num">{money(p.price)}</td>
                  <td className="num muted">{money(p.mrp)}</td>
                  <td className="num" style={{ color: '#ff905a', fontWeight: 600 }}>
                    {discountOf(p.mrp, p.price)}%
                  </td>
                  <td>
                    <span className={`pill ${p.stock === 0 ? 'red' : p.stock <= 5 ? 'orange' : 'green'}`}>
                      {p.stock === 0 ? 'Out of stock' : `${p.stock} in stock`}
                    </span>
                  </td>
                  <td>
                    <span className="pill grey">
                      <StarIcon size={10} /> {p.rating}
                    </span>
                  </td>
                  <td>
                    <div className="row-actions" style={{ justifyContent: 'flex-end' }}>
                      <button
                        className="icon-btn"
                        onClick={() => {
                          setEditing(p)
                          setDrawerOpen(true)
                        }}
                        aria-label={`Edit ${p.name}`}
                      >
                        <EditIcon size={15} />
                      </button>
                      <button
                        className="icon-btn danger"
                        onClick={() => {
                          if (window.confirm(`Delete “${p.name}” from the catalogue?`)) {
                            deleteProduct(p.id)
                            notify('Product deleted')
                          }
                        }}
                        aria-label={`Delete ${p.name}`}
                      >
                        <TrashIcon size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8}>
                    <div className="admin-empty">No products match your search.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="admin-hint">
          <span>
            Changes are saved in this browser and appear on the storefront immediately. Products you
            add here are available on the home page, category pages, search and the product page.
          </span>
          <button
            className="link-pink"
            style={{ marginLeft: 'auto', whiteSpace: 'nowrap', fontSize: 12 }}
            onClick={() => {
              if (window.confirm('Restore the original 18 demo products? Your edits will be lost.')) {
                resetCatalogue()
                notify('Catalogue restored')
              }
            }}
          >
            Reset catalogue
          </button>
        </div>
      </div>

      {drawerOpen && (
        <ProductDrawer
          editing={editing && editing.id ? editing : null}
          onClose={closeDrawer}
        />
      )}
    </>
  )
}

/* ------------------------------------------------------------------ orders */
function OrdersTab() {
  const { orders, setOrderStatus, cancelOrder, notify } = useStore()
  const [filter, setFilter] = useState('')

  const filtered = filter ? orders.filter((o) => o.status === filter) : orders

  return (
    <div className="admin-card">
      <div className="admin-card-head">
        <div>
          <h3>Orders ({orders.length})</h3>
          <div className="sub">Update fulfilment status for each order</div>
        </div>
        <div className="admin-toolbar">
          <select className="admin-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">All statuses</option>
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="table-wrap">
        <table className="data">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id}>
                <td>
                  <strong style={{ fontSize: 12.5 }}>#{o.id}</strong>
                  <div className="muted" style={{ fontSize: 11 }}>
                    {o.payment}
                  </div>
                </td>
                <td className="num">
                  {new Date(o.placedAt).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </td>
                <td>{o.customer}</td>
                <td>
                  <div className="row" style={{ gap: 4 }}>
                    {o.items.slice(0, 3).map((i) => (
                      <img key={`${i.productId}-${i.size}`} className="thumb" style={{ width: 30, height: 40 }} src={i.image} alt="" />
                    ))}
                    <span className="muted" style={{ fontSize: 11.5, marginLeft: 4 }}>
                      ×{o.items.reduce((n, i) => n + i.qty, 0)}
                    </span>
                  </div>
                </td>
                <td className="num" style={{ fontWeight: 600 }}>
                  {money(o.totals.total)}
                </td>
                <td>
                  <select
                    className="admin-select"
                    value={o.status}
                    onChange={(e) => {
                      setOrderStatus(o.id, e.target.value)
                      notify(`Order ${o.id} marked ${e.target.value}`)
                    }}
                  >
                    {ORDER_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <div className="row-actions" style={{ justifyContent: 'flex-end' }}>
                    <button
                      className="icon-btn danger"
                      onClick={() => {
                        if (o.status === 'Cancelled') return
                        if (window.confirm(`Cancel order ${o.id}?`)) {
                          cancelOrder(o.id)
                          notify(`Order ${o.id} cancelled`)
                        }
                      }}
                      aria-label={`Cancel ${o.id}`}
                      disabled={o.status === 'Cancelled'}
                    >
                      <CloseIcon size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7}>
                  <div className="admin-empty">
                    No orders {filter ? `with status “${filter}”` : 'yet'}. Place a test order from the
                    store to see it here.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

/* ----------------------------------------------------------------- banners */
const emptyBanner = {
  image: '/images/banner-01.jpg',
  eyebrow: 'Festive edit',
  brand: 'New season',
  title: 'Flat 50–80% Off',
  sub: 'A short supporting line shown under the headline.',
  cta: 'Shop now',
  to: '/products',
}

const BANNER_PRESETS = [
  '/images/banner-01.jpg',
  '/images/banner-02.jpg',
  '/images/banner-03.jpg',
  '/images/h-01.jpg',
  '/images/h-02.jpg',
  '/images/h-03.jpg',
]

function BannerDrawer({ editing, onClose }) {
  const { addHeroSlide, updateHeroSlide, notify } = useStore()
  const [form, setForm] = useState(() => (editing ? { ...editing } : { ...emptyBanner }))
  const [error, setError] = useState('')
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.brand.trim() || !form.title.trim()) return setError('Add a brand line and an offer headline.')
    if (!form.image.trim()) return setError('Add an image for the banner.')

    const payload = {
      image: form.image.trim(),
      eyebrow: form.eyebrow.trim(),
      brand: form.brand.trim(),
      title: form.title.trim(),
      sub: form.sub.trim(),
      cta: form.cta.trim() || 'Shop now',
      to: form.to.trim() || '/products',
    }

    if (editing) {
      updateHeroSlide(editing.id, payload)
      notify('Banner updated')
    } else {
      addHeroSlide(payload)
      notify('Banner added to the home page')
    }
    onClose()
  }

  return (
    <div className="modal-scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="drawer" onSubmit={submit}>
        <div className="drawer-head">
          <h3>{editing ? 'Edit banner' : 'Add banner'}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {error && <div className="form-error">{error}</div>}
          <div className="form-grid">
            <div className="field full">
              <label>Banner image</label>
              <input
                value={form.image}
                onChange={set('image')}
                placeholder="/images/banner-01.jpg or https://…"
              />
              <div className="image-preview" style={{ marginTop: 6 }}>
                <img
                  src={form.image}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.style.opacity = 0.2
                  }}
                />
                <div className="ip-text">
                  Use a wide 21:9 image with the subject on the left and empty space on the right —
                  the copy panel sits on the right.
                  <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                    {BANNER_PRESETS.map((src) => (
                      <button
                        type="button"
                        key={src}
                        onClick={() => setForm((f) => ({ ...f, image: src }))}
                        style={{
                          width: 52,
                          height: 24,
                          borderRadius: 2,
                          overflow: 'hidden',
                          border: form.image === src ? '2px solid #ff3f6c' : '1px solid #eaeaec',
                          padding: 0,
                        }}
                        aria-label={`Use banner image ${src}`}
                      >
                        <img
                          src={src}
                          alt=""
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="field">
              <label>Eyebrow</label>
              <input value={form.eyebrow} onChange={set('eyebrow')} placeholder="Festive edit 2026" />
            </div>
            <div className="field">
              <label>Brand / campaign line</label>
              <input value={form.brand} onChange={set('brand')} placeholder="Big Fashion Festival" />
            </div>
            <div className="field">
              <label>Offer headline</label>
              <input value={form.title} onChange={set('title')} placeholder="Flat 50–80% Off" />
            </div>
            <div className="field">
              <label>Button label</label>
              <input value={form.cta} onChange={set('cta')} placeholder="Shop women" />
            </div>
            <div className="field full">
              <label>Banner link</label>
              <input value={form.to} onChange={set('to')} placeholder="/products?category=Women" />
              <span className="hint">
                Any storefront path, e.g. /products?category=Men or /products?sort=new.
              </span>
            </div>
            <div className="field full">
              <label>Supporting line</label>
              <textarea
                value={form.sub}
                onChange={set('sub')}
                placeholder="Short line shown under the headline"
              />
            </div>
          </div>
        </div>

        <div className="drawer-foot">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {editing ? 'Save changes' : 'Add banner'}
          </button>
        </div>
      </form>
    </div>
  )
}

function BannersTab() {
  const { heroSlides, deleteHeroSlide, notify, resetHeroSlides } = useStore()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const closeDrawer = () => {
    setDrawerOpen(false)
    setEditing(null)
  }

  return (
    <>
      <div className="admin-card">
        <div className="admin-card-head">
          <div>
            <h3>Home banners ({heroSlides.length})</h3>
            <div className="sub">The carousel at the top of the storefront</div>
          </div>
          <div className="admin-toolbar">
            <Link className="btn btn-outline btn-sm" to="/" target="_blank">
              Preview home
            </Link>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                setEditing(null)
                setDrawerOpen(true)
              }}
            >
              <PlusIcon size={14} /> Add banner
            </button>
          </div>
        </div>

        {heroSlides.length === 0 ? (
          <div className="admin-empty">No banners yet. Add one to fill the home carousel.</div>
        ) : (
          <div className="banner-grid">
            {heroSlides.map((banner) => (
              <div className="banner-card" key={banner.id}>
                <img src={banner.image} alt="" />
                <div className="bc-body">
                  <strong>{banner.title || 'Untitled banner'}</strong>
                  <span>
                    {banner.brand}
                    {banner.to ? ` · ${banner.to}` : ''}
                  </span>
                  <div className="bc-actions">
                    <button
                      className="icon-btn"
                      onClick={() => {
                        setEditing(banner)
                        setDrawerOpen(true)
                      }}
                      aria-label={`Edit ${banner.title}`}
                    >
                      <EditIcon size={15} />
                    </button>
                    <button
                      className="icon-btn danger"
                      onClick={() => {
                        if (window.confirm(`Remove “${banner.title}” from the home carousel?`)) {
                          deleteHeroSlide(banner.id)
                          notify('Banner removed')
                        }
                      }}
                      aria-label={`Delete ${banner.title}`}
                    >
                      <TrashIcon size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="admin-hint">
          <span>Banners appear in the order shown. Each one opens the link you set.</span>
          <button
            className="link-pink"
            style={{ marginLeft: 'auto', whiteSpace: 'nowrap', fontSize: 12 }}
            onClick={() => {
              if (window.confirm('Restore the three default home banners?')) {
                resetHeroSlides()
                notify('Banners restored')
              }
            }}
          >
            Reset banners
          </button>
        </div>
      </div>

      {drawerOpen && (
        <BannerDrawer editing={editing && editing.id ? editing : null} onClose={closeDrawer} />
      )}
    </>
  )
}

/* --------------------------------------------------------------- categories */
function CategoryDrawer({ editing, onClose }) {
  const { saveCategory, notify, categories, products } = useStore()
  const [form, setForm] = useState({ name: editing?.name || '', image: editing?.image || '' })
  const [error, setError] = useState('')

  const presets = useMemo(
    () => [...new Set(products.map((p) => p.image))].slice(0, 10),
    [products]
  )

  const submit = (e) => {
    e.preventDefault()
    const name = form.name.trim()
    if (!name) return setError('Category name is required.')
    const clash = categories.some(
      (c) => c.name !== editing?.name && c.name.toLowerCase() === name.toLowerCase()
    )
    if (clash) return setError(`“${name}” already exists.`)
    saveCategory(editing?.name || '', { name, image: form.image.trim() })
    notify(editing ? 'Category updated' : 'Category added')
    onClose()
  }

  return (
    <div className="modal-scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="drawer drawer-sm" onSubmit={submit}>
        <div className="drawer-head">
          <h3>{editing ? 'Edit category' : 'Add category'}</h3>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            <CloseIcon size={16} />
          </button>
        </div>

        <div className="drawer-body">
          {error && <div className="form-error">{error}</div>}
          <div className="form-grid">
            <div className="field full">
              <label>Category name</label>
              <input
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="Women"
                autoFocus
              />
              <span className="hint">
                Renaming also moves every product in this category to the new name.
              </span>
            </div>
            <div className="field full">
              <label>Tile image</label>
              <input
                value={form.image}
                onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                placeholder="/images/p-01.jpg or https://…"
              />
              <div className="image-preview" style={{ marginTop: 6 }}>
                {form.image ? (
                  <img src={form.image} alt="" onError={(e) => { e.currentTarget.style.opacity = 0.2 }} />
                ) : (
                  <span className="ip-empty">No image — the first product is used</span>
                )}
                <div className="ip-text">
                  Square image for the “Shop by category” tile on the home page.
                  <div style={{ display: 'flex', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                    {presets.map((src) => (
                      <button
                        type="button"
                        key={src}
                        onClick={() => setForm((f) => ({ ...f, image: src }))}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 2,
                          overflow: 'hidden',
                          border: form.image === src ? '2px solid #ff3f6c' : '1px solid #eaeaec',
                          padding: 0,
                        }}
                        aria-label={`Use image ${src}`}
                      >
                        <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="drawer-foot">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            {editing ? 'Save changes' : 'Add category'}
          </button>
        </div>
      </form>
    </div>
  )
}

function CategoriesTab() {
  const { categoryTiles, deleteCategory, moveCategory, resetCategories, notify } = useStore()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const closeDrawer = () => {
    setDrawerOpen(false)
    setEditing(null)
  }

  return (
    <>
      <div className="admin-card">
        <div className="admin-card-head">
          <div>
            <h3>Categories ({categoryTiles.length})</h3>
            <div className="sub">Home page tiles and the storefront navigation menus</div>
          </div>
          <div className="admin-toolbar">
            <Link className="btn btn-outline btn-sm" to="/" target="_blank">
              Preview home
            </Link>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => {
                setEditing(null)
                setDrawerOpen(true)
              }}
            >
              <PlusIcon size={14} /> Add category
            </button>
          </div>
        </div>

        <div className="cat-admin-grid">
          {categoryTiles.map((c, i) => (
            <div className="cat-admin-card" key={c.name}>
              <div className="cac-img">
                {c.image ? <img src={c.image} alt="" /> : <ImageIcon size={22} />}
              </div>
              <div className="cac-body">
                <strong>{c.name}</strong>
                <span>
                  {c.count} {c.count === 1 ? 'product' : 'products'} · {c.subs.length} sub-categories
                </span>
                <div className="cac-subs">
                  {c.subs.slice(0, 4).map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                  {c.subs.length > 4 && <span>+{c.subs.length - 4}</span>}
                </div>
              </div>
              <div className="cac-actions">
                <button
                  className="icon-btn"
                  onClick={() => moveCategory(c.name, -1)}
                  disabled={i === 0}
                  aria-label={`Move ${c.name} up`}
                >
                  ↑
                </button>
                <button
                  className="icon-btn"
                  onClick={() => moveCategory(c.name, 1)}
                  disabled={i === categoryTiles.length - 1}
                  aria-label={`Move ${c.name} down`}
                >
                  ↓
                </button>
                <button
                  className="icon-btn"
                  onClick={() => {
                    setEditing(c)
                    setDrawerOpen(true)
                  }}
                  aria-label={`Edit ${c.name}`}
                >
                  <EditIcon size={15} />
                </button>
                <button
                  className="icon-btn danger"
                  disabled={c.count > 0}
                  title={c.count > 0 ? 'Move or delete its products first' : 'Remove tile'}
                  onClick={() => {
                    if (window.confirm(`Remove the “${c.name}” tile?`)) {
                      deleteCategory(c.name)
                      notify('Category removed')
                    }
                  }}
                  aria-label={`Remove ${c.name}`}
                >
                  <TrashIcon size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="admin-hint">
          <span>
            Categories and sub-categories come from the catalogue — add a product with a new category
            name and it appears here, in the top menu and in the listing filters automatically.
          </span>
          <button
            className="link-pink"
            style={{ marginLeft: 'auto', whiteSpace: 'nowrap', fontSize: 12 }}
            onClick={() => {
              if (window.confirm('Restore the default category order and tiles?')) {
                resetCategories()
                notify('Categories restored')
              }
            }}
          >
            Reset categories
          </button>
        </div>
      </div>

      {drawerOpen && <CategoryDrawer editing={editing} onClose={closeDrawer} />}
    </>
  )
}

/* ------------------------------------------------------------------- shell */
export default function Admin() {
  const { admin, logoutAdmin, products, orders, heroSlides, categoryTree } = useStore()
  const [tab, setTab] = useState('dashboard')
  const [openNew, setOpenNew] = useState(false)
  const clearOpenNew = useCallback(() => setOpenNew(false), [])

  if (!admin) return <AdminLogin />

  const titles = {
    dashboard: ['Dashboard', 'Overview of your store'],
    products: ['Products', 'Manage the catalogue shown on the storefront'],
    orders: ['Orders', 'Fulfilment and status updates'],
    banners: ['Banners', 'Home page carousel content'],
    categories: ['Categories', 'Home page tiles and navigation menus'],
  }

  const goTab = (next, action) => {
    setTab(next)
    setOpenNew(action === 'new')
  }

  return (
    <div className="admin-shell">
      <aside className="admin-side">
        <div className="admin-brand">
          <Link to="/" className="logo" aria-label="Myntra home">
            <BrandLogo />
          </Link>
          <div className="ab-text">
            <strong>Myntra</strong>
            <span>Admin panel</span>
          </div>
        </div>

        <nav className="admin-nav">
          <div className="an-label">Manage</div>
          <a
            href="#dashboard"
            className={tab === 'dashboard' ? 'on' : ''}
            onClick={(e) => {
              e.preventDefault()
              goTab('dashboard')
            }}
          >
            <GridIcon size={16} /> Dashboard
          </a>
          <a
            href="#products"
            className={tab === 'products' ? 'on' : ''}
            onClick={(e) => {
              e.preventDefault()
              goTab('products')
            }}
          >
            <BoxIcon size={16} /> Products
            <span className="nav-count">{products.length}</span>
          </a>
          <a
            href="#orders"
            className={tab === 'orders' ? 'on' : ''}
            onClick={(e) => {
              e.preventDefault()
              goTab('orders')
            }}
          >
            <TruckIcon size={16} /> Orders
            <span className="nav-count">{orders.length}</span>
          </a>
          <a
            href="#banners"
            className={tab === 'banners' ? 'on' : ''}
            onClick={(e) => {
              e.preventDefault()
              goTab('banners')
            }}
          >
            <ImageIcon size={16} /> Banners
            <span className="nav-count">{heroSlides.length}</span>
          </a>
          <a
            href="#categories"
            className={tab === 'categories' ? 'on' : ''}
            onClick={(e) => {
              e.preventDefault()
              goTab('categories')
            }}
          >
            <GridIcon size={16} /> Categories
            <span className="nav-count">{Object.keys(categoryTree).length}</span>
          </a>
        </nav>

        <div className="admin-side-foot">
          <Link className="btn btn-outline" to="/" target="_blank">
            View storefront
          </Link>
          <button className="btn btn-ghost" onClick={logoutAdmin}>
            <LogoutIcon size={15} /> Sign out
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-top">
          <div>
            <h2>{titles[tab][0]}</h2>
            <div className="at-sub">{titles[tab][1]}</div>
          </div>
          <div className="admin-user">
            <span className="avatar">A</span>
            <div className="au-meta">
              <strong>Admin</strong>
              <span>{ADMIN_CREDENTIALS.email}</span>
            </div>
          </div>
        </header>

        <div className="admin-content">
          {tab === 'dashboard' && <Dashboard onTab={goTab} />}
          {tab === 'products' && (
            <ProductsTab openNew={openNew} clearOpenNew={clearOpenNew} />
          )}
          {tab === 'orders' && <OrdersTab />}
          {tab === 'banners' && <BannersTab />}
          {tab === 'categories' && <CategoriesTab />}
        </div>
      </div>
    </div>
  )
}
