import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useStore, money } from '../store/StoreContext'
import { NAV_ITEMS, POPULAR_SEARCHES } from '../data/site'
import {
  BagIcon,
  BrandLogo,
  ChevronRight,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from './Icons'

export default function Header() {
  const { products, cartCount, wishlistCount, admin, categoryTree } = useStore()
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const [openNav, setOpenNav] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()
  const searchWrap = useRef(null)
  const profileWrap = useRef(null)

  const term = query.trim().toLowerCase()
  const results = term
    ? products
        .filter((p) =>
          [p.name, p.brand, p.category, p.subCategory].join(' ').toLowerCase().includes(term)
        )
        .slice(0, 5)
    : []

  const activeNav = NAV_ITEMS.find((item) => item.label === openNav) || null
  const megaBrands = useMemo(() => {
    if (!activeNav?.category) return []
    return [
      ...new Set(products.filter((p) => p.category === activeNav.category).map((p) => p.brand)),
    ].slice(0, 7)
  }, [activeNav, products])
  const megaImage =
    products.find((p) => p.category === activeNav?.category)?.image || '/images/banner-01.jpg'

  useEffect(() => {
    const onClick = (e) => {
      if (searchWrap.current && !searchWrap.current.contains(e.target)) setFocused(false)
      if (profileWrap.current && !profileWrap.current.contains(e.target)) setProfileOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  useEffect(() => {
    setDrawer(false)
    setProfileOpen(false)
    setFocused(false)
    setOpenNav(null)
  }, [location.pathname, location.search])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [drawer])

  const submit = (e) => {
    e.preventDefault()
    const q = query.trim()
    setFocused(false)
    navigate(q ? `/products?q=${encodeURIComponent(q)}` : '/products')
  }

  const searchChip = (q) => {
    setQuery('')
    setFocused(false)
    navigate(`/products?q=${encodeURIComponent(q)}`)
  }

  const isActive = (to) => {
    const [path, qs] = to.split('?')
    if (location.pathname !== path) return false
    if (!qs) return location.pathname === '/'
    const want = new URLSearchParams(qs)
    const have = new URLSearchParams(location.search)
    for (const [key, value] of want.entries()) {
      if (have.get(key) !== value) return false
    }
    return true
  }

  return (
    <header className="hdr" onMouseLeave={() => setOpenNav(null)}>
      <div className="container hdr-inner">
        <button className="mob-toggle action" aria-label="Open menu" onClick={() => setDrawer(true)}>
          <MenuIcon size={22} />
        </button>

        <Link to="/" className="logo" aria-label="Myntra home">
          <BrandLogo />
        </Link>

        <nav className="hdr-nav" aria-label="Shop by category">
          {NAV_ITEMS.map((item) => (
            <div
              className={`nav-item ${openNav === item.label ? 'open' : ''}`}
              key={item.label}
              onMouseEnter={() => {
                setOpenNav(item.category ? item.label : null)
              }}
            >
              <Link
                to={item.to}
                className={`nav-link ${isActive(item.to) ? 'active' : ''}`}
                style={{ '--accent': item.accent }}
                onFocus={() => setOpenNav(item.category ? item.label : null)}
                aria-haspopup={item.category ? 'true' : undefined}
                aria-expanded={item.category ? openNav === item.label : undefined}
              >
                {item.label}
                {item.isNew && <sup>New</sup>}
              </Link>
            </div>
          ))}
        </nav>

        <div className="hdr-search" ref={searchWrap}>
          <form className="search-box" onSubmit={submit} role="search">
            <SearchIcon size={17} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => setFocused(true)}
              placeholder="Search for products, brands and more"
              aria-label="Search for products, brands and more"
            />
            {query && (
              <button type="button" aria-label="Clear search" onClick={() => setQuery('')}>
                <CloseIcon size={15} />
              </button>
            )}
          </form>

          {focused && (
            <div className="suggest">
              {term ? (
                results.length ? (
                  <>
                    <div className="suggest-label">Products</div>
                    {results.map((p) => (
                      <button
                        key={p.id}
                        className="suggest-item"
                        onClick={() => {
                          setFocused(false)
                          setQuery('')
                          navigate(`/product/${p.id}`)
                        }}
                      >
                        <img src={p.image} alt="" />
                        <span style={{ minWidth: 0 }}>
                          <span className="si-brand">{p.brand}</span>
                          <span className="si-name">{p.name}</span>
                        </span>
                        <span className="si-price">{money(p.price)}</span>
                      </button>
                    ))}
                    <button className="suggest-item" onClick={submit}>
                      <SearchIcon size={16} />
                      <span className="si-name">View all results for “{query.trim()}”</span>
                    </button>
                  </>
                ) : (
                  <div className="suggest-empty">
                    No results for “{query.trim()}”. Try a brand, category or product name.
                  </div>
                )
              ) : (
                <>
                  <div className="suggest-label">Popular searches</div>
                  <div className="chip-row">
                    {POPULAR_SEARCHES.slice(0, 8).map((p) => (
                      <button key={p} className="chip" onClick={() => searchChip(p)}>
                        {p}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        <div className="hdr-actions">
          <div className="profile-wrap" ref={profileWrap}>
            <button className="action" onClick={() => setProfileOpen((v) => !v)} aria-expanded={profileOpen}>
              <UserIcon size={20} />
              <span>Profile</span>
            </button>
            {profileOpen && (
              <div className="profile-menu">
                <div className="pm-head">
                  <strong>Welcome</strong>
                  <span>To access account and manage orders</span>
                </div>
                <Link to="/orders">Orders</Link>
                <Link to="/wishlist">Wishlist</Link>
                <Link to="/info/myntra-insider">Myntra Insider</Link>
                <Link to="/info/gift-cards">Gift Cards</Link>
                <Link to="/info/contact-us">Contact Us</Link>
                {admin && <Link to="/admin">Admin Dashboard</Link>}
              </div>
            )}
          </div>

          <Link to="/wishlist" className="action" aria-label="Wishlist">
            <HeartIcon size={20} />
            <span>Wishlist</span>
            {wishlistCount > 0 && <span className="badge">{wishlistCount}</span>}
          </Link>

          <Link to="/bag" className="action" aria-label="Bag">
            <BagIcon size={20} />
            <span>Bag</span>
            {cartCount > 0 && <span className="badge">{cartCount}</span>}
          </Link>
        </div>
      </div>

      {activeNav && (
        <div className="mega" style={{ '--accent': activeNav.accent }}>
          <div className="container mega-inner">
            <div>
              <h5>Shop by category</h5>
              <ul className="mega-list">
                {(categoryTree[activeNav.category] || []).map((sub) => (
                  <li key={sub}>
                    <Link
                      to={`/products?category=${encodeURIComponent(activeNav.category)}&sub=${encodeURIComponent(sub)}`}
                    >
                      {sub}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link className="mega-all" to={activeNav.to}>
                View all {activeNav.label} <ChevronRight size={13} />
              </Link>
            </div>

            <div>
              <h5>Top brands</h5>
              {megaBrands.length ? (
                <ul className="mega-list">
                  {megaBrands.map((brand) => (
                    <li key={brand}>
                      <Link to={`/products?brand=${encodeURIComponent(brand)}`}>{brand}</Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <ul className="mega-list">
                  <li>
                    <Link to={activeNav.to}>New arrivals</Link>
                  </li>
                  <li>
                    <Link to="/products?sort=discount">Biggest discounts</Link>
                  </li>
                  <li>
                    <Link to="/products?sort=rating">Top rated</Link>
                  </li>
                </ul>
              )}
              <h5 className="mega-sub-head">Quick links</h5>
              <ul className="mega-list">
                <li>
                  <Link to="/products?sort=new">New arrivals</Link>
                </li>
                <li>
                  <Link to="/products?sort=discount">Best discounts</Link>
                </li>
                <li>
                  <Link to="/wishlist">My wishlist</Link>
                </li>
              </ul>
            </div>

            <Link className="mega-promo" to={activeNav.to}>
              <img src={megaImage} alt="" />
              <span>{activeNav.label}’s latest edit</span>
            </Link>
          </div>
        </div>
      )}

      {drawer && (
        <div className="mob-drawer">
          <div className="scrim" onClick={() => setDrawer(false)} />
          <div className="mob-panel">
            <div className="mp-head">
              <Link to="/" className="logo">
                <BrandLogo />
              </Link>
              <button onClick={() => setDrawer(false)} aria-label="Close menu">
                <CloseIcon />
              </button>
            </div>
            <div className="mp-group">
              <h5>Shop by category</h5>
              {NAV_ITEMS.map((n) => (
                <Link key={n.label} to={n.to}>
                  {n.label}
                </Link>
              ))}
            </div>
            <div className="mp-group">
              <h5>My account</h5>
              <Link to="/orders">My Orders</Link>
              <Link to="/wishlist">Wishlist ({wishlistCount})</Link>
              <Link to="/bag">Bag ({cartCount})</Link>
              <Link to="/admin">Admin Panel</Link>
            </div>
            <div className="mp-group">
              <h5>Need help?</h5>
              <Link to="/info/contact-us">Contact Us</Link>
              <Link to="/info/faq">FAQ</Link>
              <Link to="/info/shipping">Shipping</Link>
              <Link to="/info/cancellation">Returns &amp; cancellation</Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
