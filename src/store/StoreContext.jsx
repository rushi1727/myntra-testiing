import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { SEED_PRODUCTS, COUPONS, HERO_SLIDES, CATEGORY_TREE, CATEGORY_CIRCLES } from '../data/products'

const STORAGE_KEY = 'myntra.store.v1'
const ADMIN_KEY = 'myntra.admin.v1'

export const ADMIN_CREDENTIALS = { email: 'admin@myntra.com', password: 'admin123' }

const StoreContext = createContext(null)

/* Home “Shop by category” tiles. Products decide which categories exist;
   this list decides their order and tile image. */
const seedCategories = () =>
  Object.keys(CATEGORY_TREE).map((name) => ({
    name,
    image: (CATEGORY_CIRCLES.find((c) => c.category === name) || {}).image || '',
  }))

const freshState = () => ({
  products: SEED_PRODUCTS.map((p) => ({ ...p })),
  heroSlides: HERO_SLIDES.map((s) => ({ ...s })),
  categories: seedCategories(),
  cart: [],
  wishlist: [],
  orders: [],
})

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return freshState()
    const parsed = JSON.parse(raw)
    if (!parsed || !Array.isArray(parsed.products) || parsed.products.length === 0) return freshState()
    return {
      products: parsed.products,
      heroSlides:
        Array.isArray(parsed.heroSlides) && parsed.heroSlides.length
          ? parsed.heroSlides
          : HERO_SLIDES.map((s) => ({ ...s })),
      categories:
        Array.isArray(parsed.categories) && parsed.categories.length
          ? parsed.categories
          : seedCategories(),
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    }
  } catch {
    return freshState()
  }
}

export const money = (n) => '₹' + Number(n || 0).toLocaleString('en-IN')

export const discountOf = (mrp, price) =>
  mrp > price ? Math.round(((mrp - price) / mrp) * 100) : 0

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadState)
  const [toast, setToast] = useState(null)
  const [admin, setAdmin] = useState(() => sessionStorage.getItem(ADMIN_KEY) === '1')

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      /* storage full – keep in memory */
    }
  }, [state])

  const notify = useCallback((message, tone = 'default') => {
    setToast({ message, tone, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(null), 2600)
    return () => clearTimeout(t)
  }, [toast])

  /* ---------------------------------------------------------------- products */
  const addProduct = useCallback((data) => {
    const product = {
      id: 'p-' + Math.random().toString(36).slice(2, 8),
      rating: 4.2,
      ratingCount: 0,
      stock: 10,
      reviews: [],
      createdAt: Date.now(),
      ...data,
    }
    setState((s) => ({ ...s, products: [product, ...s.products] }))
    return product
  }, [])

  const updateProduct = useCallback((id, patch) => {
    setState((s) => ({
      ...s,
      products: s.products.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }))
  }, [])

  const deleteProduct = useCallback((id) => {
    setState((s) => ({
      ...s,
      products: s.products.filter((p) => p.id !== id),
      cart: s.cart.filter((c) => c.productId !== id),
      wishlist: s.wishlist.filter((w) => w !== id),
    }))
  }, [])

  /* -------------------------------------------------------------------- bag */
  const addToBag = useCallback((productId, size, qty = 1) => {
    setState((s) => {
      const existing = s.cart.find((c) => c.productId === productId && c.size === size)
      if (existing) {
        return {
          ...s,
          cart: s.cart.map((c) =>
            c === existing ? { ...c, qty: Math.min(c.qty + qty, 9) } : c
          ),
        }
      }
      return { ...s, cart: [...s.cart, { productId, size, qty }] }
    })
  }, [])

  const updateQty = useCallback((productId, size, qty) => {
    setState((s) => ({
      ...s,
      cart: s.cart.map((c) =>
        c.productId === productId && c.size === size
          ? { ...c, qty: Math.max(1, Math.min(9, qty)) }
          : c
      ),
    }))
  }, [])

  const removeFromBag = useCallback((productId, size) => {
    setState((s) => ({ ...s, cart: s.cart.filter((c) => !(c.productId === productId && c.size === size)) }))
  }, [])

  const clearBag = useCallback(() => setState((s) => ({ ...s, cart: [] })), [])

  /* --------------------------------------------------------------- wishlist */
  const toggleWishlist = useCallback((productId) => {
    let added = false
    setState((s) => {
      const exists = s.wishlist.includes(productId)
      added = !exists
      return {
        ...s,
        wishlist: exists ? s.wishlist.filter((w) => w !== productId) : [productId, ...s.wishlist],
      }
    })
    return added
  }, [])

  const removeFromWishlist = useCallback((productId) => {
    setState((s) => ({ ...s, wishlist: s.wishlist.filter((w) => w !== productId) }))
  }, [])

  /* ------------------------------------------------------------------ orders */
  const placeOrder = useCallback((payload) => {
    const order = {
      id: 'MYN' + Math.floor(100000000 + Math.random() * 899999999),
      placedAt: new Date().toISOString(),
      status: 'Placed',
      ...payload,
    }
    setState((s) => ({ ...s, orders: [order, ...s.orders], cart: [] }))
    return order
  }, [])

  const cancelOrder = useCallback((id) => {
    setState((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.id === id ? { ...o, status: 'Cancelled' } : o)),
    }))
  }, [])

  const setOrderStatus = useCallback((id, status) => {
    setState((s) => ({
      ...s,
      orders: s.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }))
  }, [])

  /* ------------------------------------------------------------------- admin */
  const loginAdmin = useCallback((email, password) => {
    const ok = email.trim().toLowerCase() === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password
    if (ok) {
      sessionStorage.setItem(ADMIN_KEY, '1')
      setAdmin(true)
    }
    return ok
  }, [])

  const logoutAdmin = useCallback(() => {
    sessionStorage.removeItem(ADMIN_KEY)
    setAdmin(false)
  }, [])

  const resetCatalogue = useCallback(() => {
    setState((s) => ({ ...s, products: SEED_PRODUCTS.map((p) => ({ ...p })) }))
  }, [])

  /* ----------------------------------------------------------- home banners */
  const addHeroSlide = useCallback((data) => {
    const slide = { id: 'b-' + Math.random().toString(36).slice(2, 8), ...data }
    setState((s) => ({ ...s, heroSlides: [...s.heroSlides, slide] }))
    return slide
  }, [])

  const updateHeroSlide = useCallback((id, patch) => {
    setState((s) => ({
      ...s,
      heroSlides: s.heroSlides.map((slide) => (slide.id === id ? { ...slide, ...patch } : slide)),
    }))
  }, [])

  const deleteHeroSlide = useCallback((id) => {
    setState((s) => ({ ...s, heroSlides: s.heroSlides.filter((slide) => slide.id !== id) }))
  }, [])

  const resetHeroSlides = useCallback(() => {
    setState((s) => ({ ...s, heroSlides: HERO_SLIDES.map((slide) => ({ ...slide })) }))
  }, [])

  /* -------------------------------------------------------------- categories */
  const saveCategory = useCallback((originalName, patch) => {
    const nextName = (patch.name || originalName || '').trim()
    setState((s) => {
      const exists = s.categories.some((c) => c.name === originalName)
      const categories = exists
        ? s.categories.map((c) => (c.name === originalName ? { ...c, ...patch, name: nextName } : c))
        : [...s.categories, { image: '', ...patch, name: nextName }]
      return {
        ...s,
        categories,
        products:
          originalName && nextName && originalName !== nextName
            ? s.products.map((p) => (p.category === originalName ? { ...p, category: nextName } : p))
            : s.products,
      }
    })
  }, [])

  const deleteCategory = useCallback((name) => {
    setState((s) => ({ ...s, categories: s.categories.filter((c) => c.name !== name) }))
  }, [])

  const moveCategory = useCallback((name, direction) => {
    setState((s) => {
      const index = s.categories.findIndex((c) => c.name === name)
      const target = index + direction
      if (index < 0 || target < 0 || target >= s.categories.length) return s
      const categories = [...s.categories]
      ;[categories[index], categories[target]] = [categories[target], categories[index]]
      return { ...s, categories }
    })
  }, [])

  const resetCategories = useCallback(() => {
    setState((s) => ({ ...s, categories: seedCategories() }))
  }, [])

  /* -------------------------------------------------------------- computed */
  /* The live category tree: every category and sub-category that actually has
     products, in the order set from the admin panel. */
  const categoryTree = useMemo(() => {
    const tree = {}
    const ensure = (name) => {
      if (!tree[name]) tree[name] = []
      return tree[name]
    }
    state.categories.forEach((c) => ensure(c.name))
    state.products.forEach((p) => {
      if (!p.category) return
      const subs = ensure(p.category)
      if (p.subCategory && !subs.includes(p.subCategory)) subs.push(p.subCategory)
    })
    const ordered = {}
    state.categories.forEach((c) => {
      if (tree[c.name]) ordered[c.name] = tree[c.name]
    })
    Object.keys(tree).forEach((name) => {
      if (!ordered[name]) ordered[name] = tree[name]
    })
    return ordered
  }, [state.categories, state.products])

  const categoryTiles = useMemo(
    () =>
      Object.keys(categoryTree).map((name) => {
        const meta = state.categories.find((c) => c.name === name)
        const items = state.products.filter((p) => p.category === name)
        return {
          name,
          image: meta?.image || items[0]?.image || '',
          subs: categoryTree[name],
          count: items.length,
        }
      }),
    [categoryTree, state.categories, state.products]
  )

  const cartItems = useMemo(
    () =>
      state.cart
        .map((c) => {
          const product = state.products.find((p) => p.id === c.productId)
          return product ? { ...c, product } : null
        })
        .filter(Boolean),
    [state.cart, state.products]
  )

  const cartCount = cartItems.reduce((n, i) => n + i.qty, 0)
  const wishlistCount = state.wishlist.length

  const totals = useCallback(
    (couponCode, items = cartItems) => {
      const mrp = items.reduce((n, i) => n + i.product.mrp * i.qty, 0)
      const subtotal = items.reduce((n, i) => n + i.product.price * i.qty, 0)
      const productDiscount = mrp - subtotal
      const coupon = couponCode ? COUPONS[couponCode] : null
      let couponDiscount = 0
      if (coupon && subtotal >= coupon.min) {
        couponDiscount = coupon.type === 'flat' ? coupon.value : Math.round((subtotal * coupon.value) / 100)
        couponDiscount = Math.min(couponDiscount, subtotal)
      }
      const total = subtotal - couponDiscount
      return { mrp, subtotal, productDiscount, couponDiscount, total, coupon }
    },
    [cartItems]
  )

  const value = {
    ...state,
    products: state.products,
    categoryTree,
    categoryTiles,
    cartItems,
    cartCount,
    wishlistCount,
    totals,
    toast,
    notify,
    addProduct,
    updateProduct,
    deleteProduct,
    addToBag,
    updateQty,
    removeFromBag,
    clearBag,
    toggleWishlist,
    removeFromWishlist,
    placeOrder,
    cancelOrder,
    setOrderStatus,
    admin,
    loginAdmin,
    logoutAdmin,
    resetCatalogue,
    addHeroSlide,
    updateHeroSlide,
    deleteHeroSlide,
    resetHeroSlides,
    saveCategory,
    deleteCategory,
    moveCategory,
    resetCategories,
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
