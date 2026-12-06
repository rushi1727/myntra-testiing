import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useStore, discountOf } from '../store/StoreContext'
import ProductCard from '../components/ProductCard'
import { COLOR_SWATCHES } from '../data/products'
import { CheckIcon, ChevronDown, CloseIcon, FilterIcon, StarIcon } from '../components/Icons'

const SORTS = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'new', label: "What's New" },
  { id: 'popularity', label: 'Popularity' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'discount', label: 'Better Discount' },
  { id: 'rating', label: 'Customer Rating' },
]

const PRICE_RANGES = [
  { id: 'p1', label: 'Under ₹500', test: (p) => p.price < 500 },
  { id: 'p2', label: '₹500 - ₹1000', test: (p) => p.price >= 500 && p.price <= 1000 },
  { id: 'p3', label: '₹1000 - ₹2000', test: (p) => p.price > 1000 && p.price <= 2000 },
  { id: 'p4', label: '₹2000 - ₹3000', test: (p) => p.price > 2000 && p.price <= 3000 },
  { id: 'p5', label: '₹3000 and above', test: (p) => p.price > 3000 },
]

const DISCOUNTS = [
  { id: 'd30', label: '30% and above', min: 30 },
  { id: 'd40', label: '40% and above', min: 40 },
  { id: 'd50', label: '50% and above', min: 50 },
  { id: 'd60', label: '60% and above', min: 60 },
]

function FilterGroup({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className={`filter-group ${open ? '' : 'closed'}`}>
      <button className="fg-head" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
        {title}
        <ChevronDown size={14} />
      </button>
      <div className="fg-body">{children}</div>
    </div>
  )
}

function CheckOption({ checked, onChange, label, count }) {
  return (
    <label className="fopt">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="box">
        <CheckIcon size={11} strokeWidth={3} />
      </span>
      <span>{label}</span>
      {count != null && <span className="cnt">({count})</span>}
    </label>
  )
}

export default function Listing() {
  const { products, categoryTree } = useStore()
  const [params, setParams] = useSearchParams()

  const category = params.get('category') || ''
  const subCategory = params.get('sub') || ''
  const q = params.get('q') || ''
  const brandFromUrl = params.get('brand') || ''
  const sort = params.get('sort') || 'recommended'

  const [brands, setBrands] = useState(brandFromUrl ? [brandFromUrl] : [])
  const [colors, setColors] = useState([])
  const [sizes, setSizes] = useState([])
  const [prices, setPrices] = useState([])
  const [discounts, setDiscounts] = useState([])
  const [sortOpen, setSortOpen] = useState(false)
  const [mobileFilters, setMobileFilters] = useState(false)

  useEffect(() => {
    setBrands(brandFromUrl ? [brandFromUrl] : [])
    setColors([])
    setSizes([])
    setPrices([])
    setDiscounts([])
  }, [category, subCategory, q, brandFromUrl])

  useEffect(() => {
    document.body.style.overflow = mobileFilters ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileFilters])

  const scoped = useMemo(() => {
    const term = q.trim().toLowerCase()
    return products.filter((p) => {
      if (category && p.category !== category) return false
      if (subCategory && p.subCategory !== subCategory) return false
      if (term) {
        const hay = [p.name, p.brand, p.category, p.subCategory, p.color].join(' ').toLowerCase()
        if (!hay.includes(term)) return false
      }
      return true
    })
  }, [products, category, subCategory, q])

  const brandCounts = useMemo(() => {
    const map = new Map()
    scoped.forEach((p) => map.set(p.brand, (map.get(p.brand) || 0) + 1))
    return [...map.entries()].sort((a, b) => b[1] - a[1])
  }, [scoped])

  const colorCounts = useMemo(() => {
    const map = new Map()
    scoped.forEach((p) => map.set(p.color, (map.get(p.color) || 0) + 1))
    return [...map.entries()]
  }, [scoped])

  const allSizes = useMemo(() => {
    const set = new Set()
    scoped.forEach((p) => p.sizes.forEach((s) => set.add(s)))
    return [...set]
  }, [scoped])

  const filtered = useMemo(() => {
    let list = scoped.filter((p) => {
      if (brands.length && !brands.includes(p.brand)) return false
      if (colors.length && !colors.includes(p.color)) return false
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false
      if (prices.length) {
        const ok = PRICE_RANGES.filter((r) => prices.includes(r.id)).some((r) => r.test(p))
        if (!ok) return false
      }
      if (discounts.length) {
        const off = discountOf(p.mrp, p.price)
        const min = Math.min(...discounts.map((id) => DISCOUNTS.find((d) => d.id === id).min))
        if (off < min) return false
      }
      return true
    })

    switch (sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price)
        break
      case 'discount':
        list = [...list].sort((a, b) => discountOf(b.mrp, b.price) - discountOf(a.mrp, a.price))
        break
      case 'rating':
        list = [...list].sort((a, b) => b.rating - a.rating)
        break
      case 'popularity':
        list = [...list].sort((a, b) => b.ratingCount - a.ratingCount)
        break
      case 'new':
        list = [...list].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
        break
      default:
        break
    }
    return list
  }, [scoped, brands, colors, sizes, prices, discounts, sort])

  const toggle = (setter) => (value) =>
    setter((list) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]))

  const clearAll = () => {
    setBrands([])
    setColors([])
    setSizes([])
    setPrices([])
    setDiscounts([])
  }

  const activeCount = brands.length + colors.length + sizes.length + prices.length + discounts.length
  const chips = [
    ...brands.map((b) => ({ label: b, clear: () => toggle(setBrands)(b) })),
    ...colors.map((c) => ({ label: c, clear: () => toggle(setColors)(c) })),
    ...sizes.map((s) => ({ label: `Size ${s}`, clear: () => toggle(setSizes)(s) })),
    ...prices.map((id) => ({
      label: PRICE_RANGES.find((r) => r.id === id).label,
      clear: () => toggle(setPrices)(id),
    })),
    ...discounts.map((id) => ({
      label: DISCOUNTS.find((d) => d.id === id).label,
      clear: () => toggle(setDiscounts)(id),
    })),
  ]

  const updateParams = (updates) => {
    const next = new URLSearchParams(params)
    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value)
      else next.delete(key)
    })
    setParams(next, { replace: true })
  }

  const heading = q
    ? `Search results for “${q}”`
    : subCategory
      ? `${category} ${subCategory}`
      : category || 'All products'

  const filterPanel = (
    <>
      <div className="filters-head">
        <h3>Filters</h3>
        {activeCount > 0 && <button onClick={clearAll}>Clear all</button>}
      </div>

      <FilterGroup title="Category">
        <label className="fopt" style={{ fontWeight: 600, color: '#282c3f' }}>
          <input
            type="checkbox"
            checked={!category}
            onChange={() => updateParams({ category: '', sub: '' })}
          />
          <span className="box">
            <CheckIcon size={11} strokeWidth={3} />
          </span>
          <span>All categories</span>
        </label>
        {Object.keys(categoryTree).map((cat) => (
          <div key={cat}>
            <label className="fopt" style={{ fontWeight: 600, color: '#282c3f' }}>
              <input
                type="checkbox"
                checked={category === cat}
                onChange={() => updateParams({ category: category === cat ? '' : cat, sub: '' })}
              />
              <span className="box">
                <CheckIcon size={11} strokeWidth={3} />
              </span>
              <span>{cat}</span>
            </label>
            {category === cat && (
              <div style={{ paddingLeft: 24, display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8 }}>
                {categoryTree[cat].map((sub) => (
                  <label key={sub} className="fopt">
                    <input
                      type="checkbox"
                      checked={subCategory === sub}
                      onChange={() => updateParams({ sub: subCategory === sub ? '' : sub })}
                    />
                    <span className="box">
                      <CheckIcon size={11} strokeWidth={3} />
                    </span>
                    <span>{sub}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </FilterGroup>

      <FilterGroup title="Brand">
        {brandCounts.length === 0 && <span className="muted" style={{ fontSize: 12 }}>No brands</span>}
        {brandCounts.map(([brand, count]) => (
          <CheckOption
            key={brand}
            label={brand}
            count={count}
            checked={brands.includes(brand)}
            onChange={() => toggle(setBrands)(brand)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Price">
        {PRICE_RANGES.map((r) => (
          <CheckOption
            key={r.id}
            label={r.label}
            checked={prices.includes(r.id)}
            onChange={() => toggle(setPrices)(r.id)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Color">
        {colorCounts.map(([color, count]) => (
          <label key={color} className="fopt swatch-opt">
            <input
              type="checkbox"
              checked={colors.includes(color)}
              onChange={() => toggle(setColors)(color)}
            />
            <span
              className="sw"
              style={{ background: COLOR_SWATCHES[color] || '#ddd', boxShadow: 'none' }}
            />
            <span>{color}</span>
            <span className="cnt">({count})</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Size">
        <div className="size-opt-grid">
          {allSizes.map((s) => (
            <button
              key={s}
              className={`size-chip ${sizes.includes(s) ? 'on' : ''}`}
              onClick={() => toggle(setSizes)(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterGroup>

      <FilterGroup title="Discount range">
        {DISCOUNTS.map((d) => (
          <CheckOption
            key={d.id}
            label={d.label}
            checked={discounts.includes(d.id)}
            onChange={() => toggle(setDiscounts)(d.id)}
          />
        ))}
      </FilterGroup>

      <div className="filter-done">
        <button className="btn btn-primary btn-block" onClick={() => setMobileFilters(false)}>
          Show {filtered.length} items
        </button>
      </div>
    </>
  )

  return (
    <div className="container plp">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        {category ? (
          <>
            <Link to={`/products?category=${encodeURIComponent(category)}`}>{category}</Link>
            {subCategory && (
              <>
                <span>/</span>
                <span>{subCategory}</span>
              </>
            )}
          </>
        ) : (
          <span>Products</span>
        )}
      </nav>

      <div className="plp-head">
        <div>
          <h1>{heading}</h1>
          <div className="count">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            {category ? ` in ${category}` : ''}
          </div>
        </div>
        <button className="filter-fab" onClick={() => setMobileFilters(true)}>
          <FilterIcon size={15} /> Filter {activeCount > 0 ? `(${activeCount})` : ''}
        </button>
      </div>

      <div className="plp-body">
        <aside className={`filters ${mobileFilters ? 'mobile-open' : ''}`}>{filterPanel}</aside>
        {mobileFilters && <div className="filter-scrim" onClick={() => setMobileFilters(false)} />}

        <div className="plp-main">
          <div className="plp-toolbar">
            <div className="active-chips">
              {chips.map((chip, i) => (
                <span className="active-chip" key={`${chip.label}-${i}`}>
                  {chip.label}
                  <button onClick={chip.clear} aria-label={`Remove ${chip.label} filter`}>
                    <CloseIcon size={12} />
                  </button>
                </span>
              ))}
              {activeCount > 1 && (
                <button className="link-pink" style={{ fontSize: 12 }} onClick={clearAll}>
                  Clear all
                </button>
              )}
            </div>

            <div className="sort-wrap">
              <button className="sort-btn" onClick={() => setSortOpen((v) => !v)}>
                Sort by: {SORTS.find((s) => s.id === sort)?.label || 'Recommended'}
                <ChevronDown size={13} />
              </button>
              {sortOpen && (
                <div className="sort-menu">
                  {SORTS.map((s) => (
                    <button
                      key={s.id}
                      className={sort === s.id ? 'on' : ''}
                      onClick={() => {
                        updateParams({ sort: s.id === 'recommended' ? '' : s.id })
                        setSortOpen(false)
                      }}
                    >
                      {s.label}
                      {sort === s.id && <CheckIcon size={14} />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="es-icon">
                <StarIcon size={30} />
              </div>
              <h3>No products found</h3>
              <p>Try removing a filter or searching for something else.</p>
              <button className="btn btn-primary" onClick={clearAll}>
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid-products cols-4">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
