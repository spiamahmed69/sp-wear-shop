// SP Wear Shop — local store (localStorage-backed).
// Structure is deliberately Firebase-ready: products / orders / settings are
// plain collections with id keys, so swapping the storage layer later does
// not change the panel or shop components.
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { SEED_PRODUCTS } from '../data/products'

const LS = {
  cart: 'sp-wear-shop-cart',
  user: 'sp-wear-shop-user',
  users: 'sp-wear-shop-users',
  orders: 'sp-wear-shop-orders',
  products: 'sp-wear-shop-products',
  settings: 'sp-wear-shop-settings',
  wishlist: 'sp-wear-shop-wishlist',
  reviews: 'sp-wear-shop-reviews',
  returns: 'sp-wear-shop-returns',
  addresses: 'sp-wear-shop-addresses',
  paymentMethods: 'sp-wear-shop-payment-methods',
  pwOverrides: 'sp-wear-shop-pw-overrides',
  readNotifications: 'sp-wear-shop-read-notifications',
}

function load(key, fallback) {
  if (typeof window === 'undefined') return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function save(key, value) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch { /* storage full / private mode — ignore */ }
}

export const DEFAULT_SETTINGS = {
  shopName: 'SP Wear Shop',
  deliveryCharge: 60,
  freeDeliveryAbove: 6500,
  bkashNumber: '',
  nagadNumber: '',
  whatsappNumber: '',
}

export const ADMIN_EMAIL = 'admin@spwearshop.com'
export const DEMO_CUSTOMER = { email: 'demo@sp.com', password: 'demo123', name: 'ডেমো কাস্টমার' }
export const ADMIN_PASSWORD = 'admin123' // DEMO ONLY — change before live use

const StoreCtx = createContext(null)

export function StoreProvider({ children }) {
  const [cart, setCart] = useState(() => load(LS.cart, []))
  const [user, setUser] = useState(() => load(LS.user, null))
  const [orders, setOrders] = useState(() => load(LS.orders, []))
  const [productOverrides, setProductOverrides] = useState(() => load(LS.products, null))
  const [settings, setSettings] = useState(() => load(LS.settings, DEFAULT_SETTINGS))
  const [wishlist, setWishlist] = useState(() => load(LS.wishlist, []))
  const [reviews, setReviews] = useState(() => load(LS.reviews, []))
  const [returns, setReturns] = useState(() => load(LS.returns, []))
  const [addresses, setAddresses] = useState(() => load(LS.addresses, []))
  const [paymentMethods, setPaymentMethods] = useState(() => load(LS.paymentMethods, []))
  const [readNotifications, setReadNotifications] = useState(() => load(LS.readNotifications, []))
  const [cartOpen, setCartOpen] = useState(false)
  const openCart = () => setCartOpen(true)
  const closeCart = () => setCartOpen(false)

  useEffect(() => save(LS.cart, cart), [cart])
  useEffect(() => save(LS.user, user), [user])
  useEffect(() => save(LS.orders, orders), [orders])
  useEffect(() => { if (productOverrides) save(LS.products, productOverrides) }, [productOverrides])
  useEffect(() => save(LS.settings, settings), [settings])
  useEffect(() => save(LS.wishlist, wishlist), [wishlist])
  useEffect(() => save(LS.reviews, reviews), [reviews])
  useEffect(() => save(LS.returns, returns), [returns])
  useEffect(() => save(LS.addresses, addresses), [addresses])
  useEffect(() => save(LS.paymentMethods, paymentMethods), [paymentMethods])
  useEffect(() => save(LS.readNotifications, readNotifications), [readNotifications])

  // Products: seed data, overridden by admin edits in localStorage.
  const products = useMemo(() => {
    if (!productOverrides) return SEED_PRODUCTS
    const map = new Map(productOverrides.map((pr) => [pr.id, pr]))
    const merged = SEED_PRODUCTS.map((pr) => map.get(pr.id) || pr)
    const added = productOverrides.filter((pr) => !SEED_PRODUCTS.some((s) => s.id === pr.id))
    return [...merged, ...added].filter((pr) => !pr._deleted)
  }, [productOverrides])

  const persistProducts = (next) => setProductOverrides(next)

  const addProduct = (data) => {
    const nextId = Math.max(0, ...products.map((pr) => pr.id)) + 1
    const slug = (data.slug || data.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') + '-' + nextId
    const fresh = { ...data, id: nextId, slug, rating: 5.0, views: 0, stock: data.stock || 'স্টকে আছে' }
    const base = productOverrides || SEED_PRODUCTS
    persistProducts([...base.filter((pr) => pr.id !== nextId), fresh])
    return fresh
  }
  const updateProduct = (id, patch) => {
    const base = productOverrides || SEED_PRODUCTS
    persistProducts(base.map((pr) => (pr.id === id ? { ...pr, ...patch } : pr)))
  }
  const deleteProduct = (id) => {
    const base = productOverrides || SEED_PRODUCTS
    // Mark seed products deleted; drop admin-added ones entirely.
    if (SEED_PRODUCTS.some((s) => s.id === id)) {
      persistProducts(base.map((pr) => (pr.id === id ? { ...pr, _deleted: true } : pr)))
    } else {
      persistProducts(base.filter((pr) => pr.id !== id))
    }
  }
  const resetProducts = () => {
    setProductOverrides(null)
    if (typeof window !== 'undefined') window.localStorage.removeItem(LS.products)
  }

  const addToCart = (product, variant, qty = 1) => {
    setCart((prev) => {
      const key = `${product.id}:${variant.label}`
      const found = prev.find((i) => i.key === key)
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i))
      return [...prev, { key, productId: product.id, name: product.name, colors: product.colors, short: product.short, img: product.img || null, slug: product.slug, variant: variant.label, price: variant.price ?? product.price, qty }]
    })
  }
  const updateQty = (key, qty) => {
    setCart((prev) => (qty <= 0 ? prev.filter((i) => i.key !== key) : prev.map((i) => (i.key === key ? { ...i, qty } : i))))
  }
  const removeFromCart = (key) => setCart((prev) => prev.filter((i) => i.key !== key))
  const clearCart = () => setCart([])

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0)

  // --- Auth (demo, local only) ---
  // Demo accounts have fixed passwords, but a changed password is stored as
  // an override in localStorage so "change password" works for them too.
  const effectivePassword = (email, fallback) => {
    const overrides = load(LS.pwOverrides, {})
    return overrides[email.trim().toLowerCase()] || fallback
  }
  const login = (email, password) => {
    const em = email.trim().toLowerCase()
    if (em === DEMO_CUSTOMER.email && password === effectivePassword(em, DEMO_CUSTOMER.password)) {
      const demo = { name: DEMO_CUSTOMER.name, email: DEMO_CUSTOMER.email, role: 'customer' }
      setUser(demo)
      return { ok: true, user: demo }
    }
    if (em === ADMIN_EMAIL && password === effectivePassword(em, ADMIN_PASSWORD)) {
      const admin = { name: 'অ্যাডমিন', email: ADMIN_EMAIL, role: 'admin' }
      setUser(admin)
      return { ok: true, user: admin }
    }
    const users = load(LS.users, [])
    const found = users.find((u) => u.email === em && u.password === password)
    if (!found) return { ok: false, error: 'ইমেইল বা পাসওয়ার্ড সঠিক নয়।' }
    const u = { name: found.name, email: found.email, phone: found.phone || '', role: 'customer' }
    setUser(u)
    return { ok: true, user: u }
  }
  const register = (name, email, password) => {
    const users = load(LS.users, [])
    const em = email.trim().toLowerCase()
    if (users.some((u) => u.email === em)) return { ok: false, error: 'এই ইমেইলে already অ্যাকাউন্ট আছে।' }
    users.push({ name, email: em, password })
    save(LS.users, users)
    const u = { name, email: em, role: 'customer' }
    setUser(u)
    return { ok: true, user: u }
  }
  const logout = () => setUser(null)

  // --- My Account: profile + password (local only) ---
  const updateProfile = ({ name, phone }) => {
    if (!user) return { ok: false }
    const next = { ...user, name: name.trim(), phone: (phone || '').trim() }
    setUser(next)
    const users = load(LS.users, [])
    save(LS.users, users.map((u) => (u.email === user.email ? { ...u, name: next.name, phone: next.phone } : u)))
    return { ok: true, user: next }
  }
  const changePassword = (current, nextPw) => {
    if (!user) return { ok: false, error: 'লগ ইন করা নেই।' }
    const em = user.email.toLowerCase()
    const users = load(LS.users, [])
    const found = users.find((u) => u.email === em)
    const currentOk = found
      ? found.password === current
      : current === effectivePassword(em, em === ADMIN_EMAIL ? ADMIN_PASSWORD : DEMO_CUSTOMER.password)
    if (!currentOk) return { ok: false, error: 'বর্তমান পাসওয়ার্ড সঠিক নয়।' }
    if (found) {
      save(LS.users, users.map((u) => (u.email === em ? { ...u, password: nextPw } : u)))
    } else {
      const overrides = load(LS.pwOverrides, {})
      save(LS.pwOverrides, { ...overrides, [em]: nextPw })
    }
    return { ok: true }
  }

  // --- My Account: wishlist / reviews / returns / addresses / payments ---
  const toggleWishlist = (productId) => {
    setWishlist((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }
  const addReview = ({ productId, rating, text }) => {
    const review = { id: `RV-${Date.now()}`, productId, rating, text: text.trim(), email: user?.email || '', createdAt: new Date().toISOString() }
    setReviews((prev) => [review, ...prev])
    return review
  }
  const addReturn = ({ orderId, reason, note }) => {
    const req = { id: `RT-${Date.now()}`, orderId, reason, note: (note || '').trim(), status: 'Pending', createdAt: new Date().toISOString() }
    setReturns((prev) => [req, ...prev])
    return req
  }
  const saveAddress = (data) => {
    if (data.id) {
      setAddresses((prev) => prev.map((a) => (a.id === data.id ? { ...a, ...data } : a)))
      return data.id
    }
    const id = `AD-${Date.now()}`
    setAddresses((prev) => [...prev, { ...data, id, isDefault: prev.length === 0 ? true : !!data.isDefault }])
    return id
  }
  const deleteAddress = (id) => setAddresses((prev) => prev.filter((a) => a.id !== id))
  const setDefaultAddress = (id) => setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })))
  const savePaymentMethod = ({ type, number }) => {
    const id = `PM-${Date.now()}`
    setPaymentMethods((prev) => [...prev, { id, type, number: number.trim(), createdAt: new Date().toISOString() }])
    return id
  }
  const deletePaymentMethod = (id) => setPaymentMethods((prev) => prev.filter((m) => m.id !== id))
  const markNotificationRead = (id) => setReadNotifications((prev) => (prev.includes(id) ? prev : [...prev, id]))
  const markAllNotificationsRead = (ids) => setReadNotifications((prev) => [...new Set([...prev, ...ids])])

  // --- Orders (local only; Firebase can replace this later) ---
  const placeOrder = ({ customer, items, total, deliveryCharge, payment, transactionId }) => {
    const id = `SP-${Math.floor(100000 + Math.random() * 900000)}`
    const order = {
      id, customer, items, total, deliveryCharge, payment, transactionId: transactionId || '',
      status: 'Pending', createdAt: new Date().toISOString(),
    }
    setOrders((prev) => [order, ...prev])
    clearCart()
    return order
  }
  const updateOrderStatus = (id, status) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)))
  }
  const findOrder = (id, phone) => {
    const norm = (s) => String(s || '').replace(/[^0-9]/g, '').slice(-11)
    return orders.find((o) => o.id.toUpperCase() === String(id).trim().toUpperCase() && norm(o.customer.phone) === norm(phone))
  }

  const updateSettings = (patch) => setSettings((prev) => ({ ...prev, ...patch }))

  const value = {
    cart, cartCount, cartTotal, addToCart, updateQty, removeFromCart, clearCart,
    cartOpen, openCart, closeCart, onCartOpen: openCart,
    user, login, register, logout, updateProfile, changePassword,
    orders, placeOrder, updateOrderStatus, findOrder,
    wishlist, toggleWishlist, reviews, addReview, returns, addReturn,
    addresses, saveAddress, deleteAddress, setDefaultAddress,
    paymentMethods, savePaymentMethod, deletePaymentMethod,
    readNotifications, markNotificationRead, markAllNotificationsRead,
    products, addProduct, updateProduct, deleteProduct, resetProducts,
    settings, updateSettings,
  }
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>
}

export function useStore() {
  const ctx = useContext(StoreCtx)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}

export const ORDER_STATUSES = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled']
export const ORDER_STATUS_BN = {
  Pending: 'অপেক্ষমাণ',
  Confirmed: 'নিশ্চিত হয়েছে',
  Shipped: 'পাঠানো হয়েছে',
  Delivered: 'ডেলিভারি সম্পন্ন',
  Cancelled: 'বাতিল',
}
