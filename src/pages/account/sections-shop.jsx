import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore, ORDER_STATUS_BN } from '../../lib/store'
import { fmt } from '../../data/products'
import ProductCard, { Stars } from '../../components/ProductCard'
import { Section, Empty, fmtDate, pointsForOrders } from './sections-orders'
import { myOrdersFor } from './AccountLayout'
import { IconStar } from '../../components/icons'

export function AccountWishlist() {
  const { wishlist, products } = useStore()
  const items = products.filter((p) => wishlist.includes(p.id))
  return (
    <Section title="My Wishlist" subtitle={`${items.length}টি পণ্য সংরক্ষিত আছে।`}>
      {items.length === 0 ? (
        <Empty text="উইশলিস্ট খালি। পণ্যের হার্ট আইকনে চাপ দিয়ে এখানে সংরক্ষণ করুন।" to="/shop" action="কেনাকাটা করুন" />
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4">
          {items.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      )}
    </Section>
  )
}

export function AccountReviews() {
  const { user, orders, products, reviews, addReview } = useStore()
  const mine = myOrdersFor(user, orders)
  const deliveredIds = useMemo(() => {
    const ids = new Set()
    mine.filter((o) => o.status === 'Delivered').forEach((o) => o.items.forEach((it) => ids.add(it.productId)))
    return [...ids]
  }, [mine])
  const eligible = products.filter((p) => deliveredIds.includes(p.id))
  const myReviews = reviews.filter((r) => r.email === user.email)
  const [productId, setProductId] = useState('')
  const [rating, setRating] = useState(5)
  const [text, setText] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    if (!productId) return
    addReview({ productId: Number(productId), rating, text })
    setDone(true)
    setText('')
    setTimeout(() => setDone(false), 3000)
  }
  return (
    <div className="space-y-5">
      <Section title="My Reviews & Ratings" subtitle="ডেলিভারি হওয়া পণ্যে রিভিউ দিন — আপনার রিভিউ এখানেই সংরক্ষিত থাকবে।">
        {eligible.length === 0 ? (
          <Empty text="রিভিউ দেওয়ার মতো ডেলিভারি হওয়া পণ্য এখনো নেই।" to="/shop" action="কেনাকাটা করুন" />
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <div>
              <label className="label-dark" htmlFor="rv-product">পণ্য বাছুন *</label>
              <select id="rv-product" className="input-plain" value={productId} onChange={(e) => setProductId(e.target.value)} required>
                <option value="">— পণ্য বাছুন —</option>
                {eligible.map((p) => (<option key={p.id} value={p.id}>{p.name}</option>))}
              </select>
            </div>
            <div>
              <span className="label-dark">রেটিং *</span>
              <div className="flex gap-1 mt-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <button key={n} type="button" onClick={() => setRating(n)} aria-label={`${n} তারা`}>
                    <IconStar filled={n <= rating} width={26} height={26} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="label-dark" htmlFor="rv-text">আপনার মতামত</label>
              <textarea id="rv-text" className="input-plain" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="পণ্যটি কেমন লেগেছে লিখুন..." />
            </div>
            <button type="submit" className="btn-orange px-6 py-2.5 text-sm">রিভিউ জমা দিন</button>
            {done && <p className="text-sm font-semibold text-green-700 bg-green-50 rounded-lg px-3 py-2">রিভিউ জমা হয়েছে — ধন্যবাদ!</p>}
          </form>
        )}
      </Section>
      <Section title={`আমার রিভিউ (${myReviews.length}টি)`}>
        {myReviews.length === 0 ? (
          <Empty text="এখনো কোনো রিভিউ দেননি।" />
        ) : (
          <ul className="space-y-3">
            {myReviews.map((r) => {
              const p = products.find((pr) => pr.id === r.productId)
              return (
                <li key={r.id} className="border border-gray-100 rounded-xl p-4">
                  <p className="font-bold text-gray-900">{p?.name || 'পণ্য'}</p>
                  <div className="mt-1"><Stars rating={r.rating} reviews={null} /></div>
                  {r.text && <p className="text-sm text-gray-600 mt-2">{r.text}</p>}
                  <p className="text-xs text-gray-400 mt-2">{fmtDate(r.createdAt)}</p>
                </li>
              )
            })}
          </ul>
        )}
      </Section>
    </div>
  )
}

export function AccountCoupons() {
  return (
    <Section title="My Coupons" subtitle="আপনার জন্য চালু কুপন — কার্টে কোড বসিয়ে ছাড় নিন।">
      <div className="border-2 border-dashed border-[#f97316] rounded-xl p-5 flex flex-wrap items-center justify-between gap-3 bg-orange-50/50">
        <div>
          <p className="text-2xl font-bold tracking-widest text-[#ea580c]">SP10</p>
          <p className="font-semibold text-gray-900 mt-1">সব অর্ডারে ১০% ছাড়</p>
          <p className="text-sm text-gray-500">কার্ট পেজে কোডটি বসালেই ছাড় প্রযোজ্য হবে।</p>
        </div>
        <Link to="/cart" className="btn-orange px-5 py-2.5 text-sm">কার্টে প্রয়োগ করুন</Link>
      </div>
      <p className="text-sm text-gray-500 mt-4">নতুন কুপন এলে এখানে দেখাবে।</p>
    </Section>
  )
}

export function AccountRewards() {
  const { user, orders } = useStore()
  const mine = myOrdersFor(user, orders)
  const { spent, points } = pointsForOrders(mine)
  return (
    <Section title="My Rewards / Points" subtitle="প্রতি ৳১০০ খরচে ১ পয়েন্ট — আপনার পয়েন্টের হিসাব।">
      <div className="bg-orange-50/70 border border-orange-100 rounded-xl p-5 text-center">
        <p className="text-4xl font-bold text-[#ea580c]">{points}</p>
        <p className="font-semibold text-gray-700 mt-1">পয়েন্ট</p>
        <p className="text-sm text-gray-500 mt-1">মোট খরচ {fmt(spent)} (বাতিল অর্ডার ছাড়া)</p>
      </div>
      {mine.length > 0 && (
        <ul className="mt-5 space-y-2">
          {mine.filter((o) => o.status !== 'Cancelled').map((o) => (
            <li key={o.id} className="flex justify-between text-sm border-b border-gray-100 pb-2">
              <span className="text-gray-700">অর্ডার {o.id} <span className="text-gray-400">({ORDER_STATUS_BN[o.status]})</span></span>
              <span className="font-bold text-green-700">+{Math.floor(((o.total || 0) + (o.deliveryCharge || 0)) / 100)} পয়েন্ট</span>
            </li>
          ))}
        </ul>
      )}
      <p className="text-sm text-gray-500 mt-4">পয়েন্ট দিয়ে ছাড় নেওয়ার নিয়ম শীঘ্রই আসছে — আপাতত পয়েন্ট জমতে থাকবে।</p>
    </Section>
  )
}

export function AccountReturns() {
  const { user, orders, returns, addReturn } = useStore()
  const mine = myOrdersFor(user, orders)
  const delivered = mine.filter((o) => o.status === 'Delivered')
  const myReturns = returns.filter((r) => mine.some((o) => o.id === r.orderId))
  const [orderId, setOrderId] = useState('')
  const [reason, setReason] = useState('ভুল পণ্য এসেছে')
  const [note, setNote] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    if (!orderId) return
    addReturn({ orderId, reason, note })
    setDone(true)
    setNote('')
    setTimeout(() => setDone(false), 3000)
  }
  return (
    <div className="space-y-5">
      <Section title="Return & Refund Requests" subtitle="ডেলিভারি হওয়া অর্ডারের রিটার্ন অনুরোধ করুন — অ্যাডমিন যাচাই করে জানাবে।">
        {delivered.length === 0 ? (
          <Empty text="রিটার্ন করার মতো ডেলিভারি হওয়া অর্ডার নেই।" />
        ) : (
          <form onSubmit={submit} className="space-y-3">
            <div>
              <label className="label-dark" htmlFor="rt-order">অর্ডার বাছুন *</label>
              <select id="rt-order" className="input-plain" value={orderId} onChange={(e) => setOrderId(e.target.value)} required>
                <option value="">— অর্ডার বাছুন —</option>
                {delivered.map((o) => (<option key={o.id} value={o.id}>{o.id} — {fmt(o.total + o.deliveryCharge)}</option>))}
              </select>
            </div>
            <div>
              <label className="label-dark" htmlFor="rt-reason">কারণ *</label>
              <select id="rt-reason" className="input-plain" value={reason} onChange={(e) => setReason(e.target.value)}>
                <option>ভুল পণ্য এসেছে</option>
                <option>পণ্য ক্ষতিগ্রস্ত</option>
                <option>সাইজ মেলে না</option>
                <option>অন্যান্য</option>
              </select>
            </div>
            <div>
              <label className="label-dark" htmlFor="rt-note">বিস্তারিত (ঐচ্ছিক)</label>
              <textarea id="rt-note" className="input-plain" rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="সমস্যাটা সংক্ষেপে লিখুন..." />
            </div>
            <button type="submit" className="btn-orange px-6 py-2.5 text-sm">অনুরোধ জমা দিন</button>
            {done && <p className="text-sm font-semibold text-green-700 bg-green-50 rounded-lg px-3 py-2">অনুরোধ জমা হয়েছে — অ্যাডমিন যাচাই করে জানাবে।</p>}
          </form>
        )}
      </Section>
      <Section title={`আমার অনুরোধ (${myReturns.length}টি)`}>
        {myReturns.length === 0 ? (
          <Empty text="এখনো কোনো রিটার্ন অনুরোধ নেই।" />
        ) : (
          <ul className="space-y-3">
            {myReturns.map((r) => (
              <li key={r.id} className="border border-gray-100 rounded-xl p-4 flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-bold text-gray-900">{r.id}</p>
                  <p className="text-sm text-gray-600">অর্ডার {r.orderId} • {r.reason}</p>
                  {r.note && <p className="text-sm text-gray-500 mt-1">{r.note}</p>}
                  <p className="text-xs text-gray-400 mt-1">{fmtDate(r.createdAt)}</p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 self-start">অপেক্ষমাণ</span>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </div>
  )
}
