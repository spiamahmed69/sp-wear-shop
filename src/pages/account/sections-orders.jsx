import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore, ORDER_STATUS_BN } from '../../lib/store'
import { CATEGORY_MAP, fmt } from '../../data/products'
import { ProductTile } from '../../components/ProductCard'
import { myOrdersFor } from './AccountLayout'
import { IconBox, IconCart, IconGift, IconHeart, IconTag, IconTruck } from '../../components/icons'

export const fmtDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString('bn-BD', { day: 'numeric', month: 'long', year: 'numeric' })
  } catch { return '' }
}

export const pointsForOrders = (orders) => {
  const spent = orders.filter((o) => o.status !== 'Cancelled').reduce((s, o) => s + (o.total || 0) + (o.deliveryCharge || 0), 0)
  return { spent, points: Math.floor(spent / 100) }
}

const STATUS_STYLE = {
  Pending: 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-blue-100 text-blue-800',
  Shipped: 'bg-violet-100 text-violet-800',
  Delivered: 'bg-green-100 text-green-800',
  Cancelled: 'bg-red-100 text-red-700',
}

export function StatusBadge({ status }) {
  return <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${STATUS_STYLE[status] || 'bg-gray-100 text-gray-700'}`}>{ORDER_STATUS_BN[status] || status}</span>
}

export function Section({ title, subtitle, children }) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 sm:p-6">
      <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{title}</h1>
      {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      <div className="mt-5">{children}</div>
    </div>
  )
}

export function Empty({ text, to, action }) {
  return (
    <div className="text-center py-10">
      <p className="text-gray-500">{text}</p>
      {to && <Link to={to} className="btn-orange px-5 py-2.5 text-sm mt-4 inline-flex">{action}</Link>}
    </div>
  )
}

function OrderCard({ order }) {
  const { addToCart, products, openCart } = useStore()
  const reorder = () => {
    order.items.forEach((it) => {
      const p = products.find((pr) => pr.id === it.productId)
      if (p) addToCart(p, { label: it.variant || p.sizes[0] }, it.qty)
    })
    openCart()
  }
  return (
    <li className="border border-gray-100 rounded-xl p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-bold text-gray-900">{order.id}</p>
          <p className="text-xs text-gray-500">{fmtDate(order.createdAt)} • {order.items.length}টি পণ্য</p>
        </div>
        <StatusBadge status={order.status} />
      </div>
      <div className="flex gap-2 mt-3 overflow-x-auto no-scrollbar">
        {order.items.slice(0, 4).map((it, i) => (
          <span key={i} className="w-12 h-12 rounded-lg overflow-hidden shrink-0 bg-gray-100">
            <ProductTile product={{ colors: it.colors, short: it.short, img: it.img, name: it.name }} className="w-12 h-12" textClass="text-[10px]" />
          </span>
        ))}
      </div>
      <p className="text-sm text-gray-600 mt-3 line-clamp-1">{order.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}</p>
      <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
        <p className="font-bold text-[#ea580c] text-lg">{fmt(order.total + order.deliveryCharge)}</p>
        <div className="flex gap-2">
          <Link to="/track-order" className="btn-outline px-3.5 py-2 text-xs">ট্র্যাক করুন</Link>
          <button onClick={reorder} className="btn-orange px-3.5 py-2 text-xs">আবার কিনুন</button>
        </div>
      </div>
    </li>
  )
}

export function AccountOverview() {
  const { user, orders, wishlist } = useStore()
  const mine = myOrdersFor(user, orders)
  const { spent, points } = pointsForOrders(mine)
  const stats = [
    { label: 'মোট অর্ডার', value: mine.length, Icon: IconBox },
    { label: 'মোট খরচ', value: fmt(spent), Icon: IconCart },
    { label: 'উইশলিস্ট', value: wishlist.length, Icon: IconHeart },
    { label: 'আমার পয়েন্ট', value: points, Icon: IconGift },
  ]
  return (
    <div className="space-y-5">
      <Section title={`আসসালামু আলাইকুম, ${user.name}`} subtitle="আপনার অ্যাকাউন্টের সারসংক্ষেপ — অর্ডার, পয়েন্ট আর উইশলিস্ট এক নজরে।">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-orange-50/70 border border-orange-100 rounded-xl p-4">
              <s.Icon width={22} height={22} className="text-[#ea580c]" />
              <p className="font-bold text-xl text-gray-900 mt-2">{s.value}</p>
              <p className="text-xs text-gray-500 font-semibold">{s.label}</p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-5">
          <Link to="/track-order" className="btn-outline py-2.5 text-sm justify-center"><IconTruck width={16} height={16} /> ট্র্যাক করুন</Link>
          <Link to="/my-account/wishlist" className="btn-outline py-2.5 text-sm justify-center"><IconHeart width={16} height={16} /> উইশলিস্ট</Link>
          <Link to="/my-account/coupons" className="btn-outline py-2.5 text-sm justify-center"><IconTag width={16} height={16} /> কুপন</Link>
          <Link to="/shop" className="btn-orange py-2.5 text-sm justify-center">কেনাকাটা করুন</Link>
        </div>
      </Section>
      <Section title="সাম্প্রতিক অর্ডার" subtitle={mine.length ? 'আপনার শেষ অর্ডারগুলো' : ''}>
        {mine.length === 0 ? (
          <Empty text="এখনো কোনো অর্ডার নেই।" to="/shop" action="কেনাকাটা করুন" />
        ) : (
          <>
            <ul className="space-y-3">
              {mine.slice(0, 3).map((o) => (<OrderCard key={o.id} order={o} />))}
            </ul>
            <Link to="/my-account/orders" className="text-[#ea580c] font-bold text-sm mt-4 inline-block">সব অর্ডার দেখুন →</Link>
          </>
        )}
      </Section>
    </div>
  )
}

export function AccountOrders({ history = false }) {
  const { user, orders } = useStore()
  const mine = myOrdersFor(user, orders)
  const [filter, setFilter] = useState('all')
  const shown = useMemo(() => {
    if (!history || filter === 'all') return mine
    if (filter === 'delivered') return mine.filter((o) => o.status === 'Delivered')
    if (filter === 'cancelled') return mine.filter((o) => o.status === 'Cancelled')
    return mine.filter((o) => !['Delivered', 'Cancelled'].includes(o.status))
  }, [mine, filter, history])
  return (
    <Section
      title={history ? 'Order History' : 'My Orders'}
      subtitle={history ? 'আগের সব অর্ডার — অবস্থা অনুযায়ী ফিল্টার করুন।' : 'আপনার সব অর্ডার — নতুন আগে।'}
    >
      {history && (
        <div className="flex flex-wrap gap-2 mb-4">
          {[
            { k: 'all', label: 'সব' },
            { k: 'active', label: 'চলমান' },
            { k: 'delivered', label: 'ডেলিভারি সম্পন্ন' },
            { k: 'cancelled', label: 'বাতিল' },
          ].map((f) => (
            <button key={f.k} onClick={() => setFilter(f.k)} className={`px-3.5 py-2 rounded-full text-sm font-bold border ${filter === f.k ? 'bg-[#f97316] text-white border-[#f97316]' : 'bg-white text-gray-700 border-gray-200'}`}>
              {f.label}
            </button>
          ))}
        </div>
      )}
      {mine.length === 0 ? (
        <Empty text="এখনো কোনো অর্ডার নেই।" to="/shop" action="কেনাকাটা করুন" />
      ) : shown.length === 0 ? (
        <Empty text="এই অবস্থায় কোনো অর্ডার নেই।" />
      ) : (
        <ul className="space-y-3">
          {shown.map((o) => (<OrderCard key={o.id} order={o} />))}
        </ul>
      )}
    </Section>
  )
}
