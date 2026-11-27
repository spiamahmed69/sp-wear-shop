import { useState } from 'react'
import { useStore, ORDER_STATUS_BN } from '../lib/store'
import { fmt } from '../data/products'

const STEPS = ['Pending', 'Confirmed', 'Shipped', 'Delivered']

export default function TrackOrder() {
  const { findOrder } = useStore()
  const [orderId, setOrderId] = useState('')
  const [phone, setPhone] = useState('')
  const [result, setResult] = useState(null)
  const [searched, setSearched] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const found = findOrder(orderId, phone)
    setResult(found || null)
    setSearched(true)
  }
  const today = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <div className="fade-in">
      <div className="max-w-xl mx-auto px-4 py-10 sm:py-14">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 sm:p-8 text-center">
          <p className="text-xs font-bold tracking-[0.25em] text-gray-400">ORDER TRACKING</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">অর্ডার ট্র্যাক করুন</h1>
          <span className="inline-block mt-3 text-xs font-bold bg-gray-100 text-gray-600 rounded-full px-3 py-1">আজ: {today}</span>
          <p className="text-sm text-gray-500 mt-3">অর্ডার করার পর পাওয়া অর্ডার আইডি আর অর্ডারের সময় দেওয়া মোবাইল নম্বরটি দিন।</p>
          <form onSubmit={submit} className="mt-6 space-y-3 text-left">
            <div>
              <label className="label-dark" htmlFor="oid">অর্ডার আইডি *</label>
              <input id="oid" className="input-plain" placeholder="যেমন: SP-123456" value={orderId} onChange={(e) => setOrderId(e.target.value)} required />
            </div>
            <div>
              <label className="label-dark" htmlFor="phone">মোবাইল নম্বর *</label>
              <input id="phone" className="input-plain" placeholder="যেমন: 01XXXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} required />
            </div>
            <button type="submit" className="btn-dark w-full py-3.5">Track Now</button>
          </form>
        </div>

        {searched && !result && (
          <p className="mt-6 text-center text-red-600 font-semibold bg-red-50 border border-red-100 rounded-lg py-3 px-4">এই অর্ডার আইডি ও মোবাইল নম্বরের কোনো অর্ডার পাওয়া যায়নি। নম্বরটি ঠিক আছে কি না দেখে আবার চেষ্টা করুন।</p>
        )}

        {result && (
          <div className="mt-6 bg-white border border-gray-200 rounded-xl p-6">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <p className="text-sm text-gray-500">অর্ডার আইডি</p>
                <p className="font-bold text-lg">{result.id}</p>
              </div>
              <span className="px-3 py-1.5 rounded-full text-sm font-bold text-white self-start bg-[#f97316]">{ORDER_STATUS_BN[result.status]}</span>
            </div>
            <div className="mt-6 flex items-center">
              {STEPS.map((s, i) => {
                const done = STEPS.indexOf(result.status) >= i && result.status !== 'Cancelled'
                const current = STEPS.indexOf(result.status) === i
                return (
                  <div key={s} className="flex-1 flex flex-col items-center relative">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${done ? 'text-white bg-[#f97316]' : 'bg-gray-100 text-gray-400'}`}>{done ? '✓' : i + 1}</span>
                    <span className={`text-[11px] sm:text-xs mt-1.5 text-center font-semibold ${current ? 'text-[#ea580c]' : 'text-gray-500'}`}>{ORDER_STATUS_BN[s]}</span>
                    {i < STEPS.length - 1 && <span className={`absolute top-4 left-1/2 w-full h-0.5 ${STEPS.indexOf(result.status) > i ? 'bg-[#f97316]' : 'bg-gray-200'}`} />}
                  </div>
                )
              })}
            </div>
            {result.status === 'Cancelled' && <p className="mt-4 text-center font-semibold text-red-600">এই অর্ডারটি বাতিল করা হয়েছে।</p>}
            <div className="mt-6 border-t border-gray-100 pt-4 space-y-1.5 text-sm">
              {result.items.map((it) => (
                <div key={it.key} className="flex justify-between text-gray-700"><span>{it.name} ({it.variant}) × {it.qty}</span><span>{fmt(it.price * it.qty)}</span></div>
              ))}
              <div className="flex justify-between font-bold text-base pt-2"><span>মোট (ডেলিভারিসহ)</span><span className="text-[#ea580c]">{fmt(result.total + result.deliveryCharge)}</span></div>
              <p className="text-gray-500">নাম: {result.customer.name} • ঠিকানা: {result.customer.address}, {result.customer.district}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
