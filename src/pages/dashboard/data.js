// Dashboard data helpers — always computed from the shop's OWN store data
// (products + orders in localStorage). Nothing here is copied from LineOne:
// LineOne's figures were randomised per reload, so this dashboard never
// invents numbers — sample figures only appear behind an explicit,
// clearly-labelled "নমুনা ডেটা" toggle, and are deterministic.
import { SEED_PRODUCTS } from '../../data/products'

const DAY = 24 * 60 * 60 * 1000
const atDaysAgo = (n, h = 12) => {
  const d = new Date(Date.now() - n * DAY)
  d.setHours(h, 15, 0, 0)
  return d.toISOString()
}

// Fixed sample orders (deterministic amounts, dates relative to today).
// Used ONLY when the user turns on the "নমুনা ডেটা" preview toggle.
export const SAMPLE_ORDERS = [
  { id: 'SP-904211', customer: { name: 'রাহিম উদ্দিন', phone: '01712345678', address: 'ধানমন্ডি, ঢাকা', district: 'ঢাকা' }, items: [{ productId: 1, name: 'প্রিমিয়াম কটন শার্ট', variant: 'L', price: 1450, qty: 2 }, { productId: 8, name: 'ক্যাজুয়াল স্নিকার্স', variant: '42', price: 2200, qty: 1 }], total: 5100, deliveryCharge: 60, payment: 'bkash', transactionId: 'BKX9A1C2D3', status: 'Delivered', createdAt: atDaysAgo(0, 11) },
  { id: 'SP-904198', customer: { name: 'ফাতেমা বেগম', phone: '01823456789', address: 'আগ্রাবাদ, চট্টগ্রাম', district: 'চট্টগ্রাম' }, items: [{ productId: 9, name: 'জর্জেট শাড়ি', variant: 'ফ্রি সাইজ', price: 2450, qty: 1 }], total: 2450, deliveryCharge: 60, payment: 'cod', transactionId: '', status: 'Shipped', createdAt: atDaysAgo(1, 14) },
  { id: 'SP-904187', customer: { name: 'তানভীর হাসান', phone: '01934567890', address: 'বনানী, ঢাকা', district: 'ঢাকা' }, items: [{ productId: 22, name: 'ফ্লিস হুডি', variant: 'XL', price: 1450, qty: 1 }, { productId: 3, name: 'পোলো টি-শার্ট', variant: 'M', price: 650, qty: 2 }], total: 2750, deliveryCharge: 0, payment: 'nagad', transactionId: 'NGD7B2E8F1', status: 'Confirmed', createdAt: atDaysAgo(2, 10) },
  { id: 'SP-904175', customer: { name: 'নুসরাত জাহান', phone: '01645678901', address: 'সিলেট সদর', district: 'সিলেট' }, items: [{ productId: 12, name: 'থ্রি-পিস সেট', variant: 'L', price: 2150, qty: 1 }], total: 2150, deliveryCharge: 60, payment: 'cod', transactionId: '', status: 'Pending', createdAt: atDaysAgo(3, 16) },
  { id: 'SP-904162', customer: { name: 'সাকিব আলম', phone: '01556789012', address: 'খুলনা সদর', district: 'খুলনা' }, items: [{ productId: 20, name: 'প্রিমিয়াম পাঞ্জাবি', variant: 'XL', price: 1950, qty: 2 }, { productId: 5, name: 'স্লিম ফিট জিন্স', variant: '32', price: 1650, qty: 1 }], total: 5550, deliveryCharge: 60, payment: 'bkash', transactionId: 'BKX4F6G9H2', status: 'Delivered', createdAt: atDaysAgo(4, 13) },
  { id: 'SP-904150', customer: { name: 'মিম আক্তার', phone: '01367890123', address: 'রাজশাহী সদর', district: 'রাজশাহী' }, items: [{ productId: 11, name: 'প্রিন্টেড কুর্তি', variant: 'M', price: 1250, qty: 1 }], total: 1250, deliveryCharge: 60, payment: 'cod', transactionId: '', status: 'Cancelled', createdAt: atDaysAgo(5, 9) },
  { id: 'SP-904141', customer: { name: 'ইমরান খান', phone: '01478901234', address: 'মিরপুর, ঢাকা', district: 'ঢাকা' }, items: [{ productId: 23, name: 'উইন্টার জ্যাকেট', variant: 'L', price: 2950, qty: 1 }, { productId: 17, name: 'কিডস টি-শার্ট সেট', variant: '4-5 বছর', price: 700, qty: 2 }], total: 4350, deliveryCharge: 60, payment: 'nagad', transactionId: 'NGD2K5M8P4', status: 'Delivered', createdAt: atDaysAgo(6, 15) },
  { id: 'SP-904133', customer: { name: 'সুমাইয়া রহমান', phone: '01789012345', address: 'কুমিল্লা সদর', district: 'কুমিল্লা' }, items: [{ productId: 14, name: 'লং গাউন', variant: 'M', price: 2850, qty: 1 }], total: 2850, deliveryCharge: 60, payment: 'bkash', transactionId: 'BKX8Q3W6E9', status: 'Delivered', createdAt: atDaysAgo(8, 12) },
]

export const activeOrders = (orders) => orders.filter((o) => o.status !== 'Cancelled')
export const orderTotal = (o) => (o.total || 0) + (o.deliveryCharge || 0)
export const revenueOf = (orders) => activeOrders(orders).reduce((s, o) => s + orderTotal(o), 0)
export const deliveryCostOf = (orders) => activeOrders(orders).reduce((s, o) => s + (o.deliveryCharge || 0), 0)
export const upcomingOf = (orders) => orders.filter((o) => o.status === 'Pending' || o.status === 'Confirmed').reduce((s, o) => s + orderTotal(o), 0)

// Week-over-week change, computed from real order dates. null = no prior data.
export function pctChange(orders, valueFn) {
  const now = Date.now()
  const thisWeek = orders.filter((o) => now - new Date(o.createdAt).getTime() < 7 * DAY).reduce((s, o) => s + valueFn(o), 0)
  const lastWeek = orders.filter((o) => {
    const t = now - new Date(o.createdAt).getTime()
    return t >= 7 * DAY && t < 14 * DAY
  }).reduce((s, o) => s + valueFn(o), 0)
  if (lastWeek === 0) return thisWeek > 0 ? null : 0
  return Math.round(((thisWeek - lastWeek) / lastWeek) * 100)
}

// Revenue per day for the last `days` days (oldest → newest).
export function dailySeries(orders, days = 14) {
  const out = []
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(start.getTime() - i * DAY)
    const next = new Date(d.getTime() + DAY)
    const value = activeOrders(orders)
      .filter((o) => { const t = new Date(o.createdAt).getTime(); return t >= d.getTime() && t < next.getTime() })
      .reduce((s, o) => s + orderTotal(o), 0)
    out.push({ label: d.toLocaleDateString('bn-BD', { day: 'numeric', month: 'short' }), value })
  }
  return out
}

export function statusCounts(orders) {
  const counts = { Pending: 0, Confirmed: 0, Shipped: 0, Delivered: 0, Cancelled: 0 }
  orders.forEach((o) => { if (o.status in counts) counts[o.status] += 1 })
  return counts
}

// Revenue by product category, from order items (matched to the catalogue).
export function categorySales(products, orders) {
  const byId = new Map(products.map((p) => [p.id, p]))
  const totals = new Map()
  activeOrders(orders).forEach((o) => {
    ;(o.items || []).forEach((it) => {
      const p = byId.get(it.productId)
      const cat = p ? p.category : 'অন্যান্য'
      totals.set(cat, (totals.get(cat) || 0) + (it.price || 0) * (it.qty || 1))
    })
  })
  return [...totals.entries()].map(([slug, value]) => ({ slug, value })).sort((a, b) => b.value - a.value)
}

export function topProducts(products, orders, n = 5) {
  const qty = new Map()
  const rev = new Map()
  activeOrders(orders).forEach((o) => {
    ;(o.items || []).forEach((it) => {
      qty.set(it.productId, (qty.get(it.productId) || 0) + (it.qty || 1))
      rev.set(it.productId, (rev.get(it.productId) || 0) + (it.price || 0) * (it.qty || 1))
    })
  })
  return products
    .map((p) => ({ ...p, sold: qty.get(p.id) || 0, revenue: rev.get(p.id) || 0 }))
    .sort((a, b) => b.sold - a.sold || b.revenue - a.revenue)
    .slice(0, n)
}

export function customersFromOrders(orders) {
  const map = new Map()
  orders.forEach((o) => {
    const key = (o.customer?.phone || '').replace(/[^0-9]/g, '').slice(-11) || o.customer?.name
    if (!key) return
    const cur = map.get(key) || { name: o.customer.name, phone: o.customer.phone, district: o.customer.district || '', orders: 0, spent: 0, lastAt: '' }
    cur.orders += 1
    cur.spent += orderTotal(o)
    if (!cur.lastAt || o.createdAt > cur.lastAt) cur.lastAt = o.createdAt
    map.set(key, cur)
  })
  return [...map.values()].sort((a, b) => b.spent - a.spent)
}

export const SEED_BY_ID = new Map(SEED_PRODUCTS.map((p) => [p.id, p]))
