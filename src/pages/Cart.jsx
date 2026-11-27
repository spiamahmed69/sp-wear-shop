import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { fmt } from '../data/products'
import { ProductTile } from '../components/ProductCard'
import { PageHero } from '../components/SectionHeader'
import { IconPlus, IconMinus, IconTrash } from '../components/icons'

export default function Cart() {
  const { cart, cartTotal, updateQty, removeFromCart, clearCart, settings } = useStore()
  const [coupon, setCoupon] = useState('')
  const [discount, setDiscount] = useState(0)
  const [couponMsg, setCouponMsg] = useState('')

  const delivery = cartTotal >= settings.freeDeliveryAbove || cartTotal === 0 ? 0 : settings.deliveryCharge
  const discounted = Math.round(cartTotal * (1 - discount))
  const total = discounted + delivery

  const applyCoupon = (e) => {
    e.preventDefault()
    if (coupon.trim().toUpperCase() === 'SP10') {
      setDiscount(0.1)
      setCouponMsg('কুপন SP10 প্রয়োগ হয়েছে — ১০% ছাড়!')
    } else {
      setDiscount(0)
      setCouponMsg('এই কুপন কোডটি সঠিক নয়। ডেমো কুপন: SP10')
    }
  }

  if (cart.length === 0) {
    return (
      <div className="fade-in">
        <PageHero title="আমার কার্ট" subtitle="আপনার কার্টে এখনো কিছু নেই।" breadcrumb="হোম / কার্ট" />
        <div className="max-w-[1300px] mx-auto px-4 py-16 text-center">
          <p className="text-gray-500">কার্ট খালি — পছন্দের পোশাক বেছে কার্টে যোগ করুন।</p>
          <Link to="/shop" className="btn-orange px-6 py-3 text-sm mt-5 inline-flex">কেনাকাটা শুরু করুন</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="fade-in">
      <PageHero title="আমার কার্ট" subtitle={`${cart.length}টি পণ্য — পরিমাণ বদলে বা মুছে অর্ডার চূড়ান্ত করুন।`} breadcrumb="হোম / কার্ট" />
      <section className="max-w-[1300px] mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="hidden sm:grid grid-cols-[1fr_120px_130px_110px_40px] gap-3 px-5 py-3 bg-gray-50 text-sm font-bold text-gray-600 border-b">
              <span>পণ্য</span><span>দাম</span><span>পরিমাণ</span><span className="text-right">মোট</span><span />
            </div>
            {cart.map((item) => (
              <div key={item.key} className="grid grid-cols-[64px_1fr_auto] sm:grid-cols-[1fr_120px_130px_110px_40px] gap-3 items-center px-4 sm:px-5 py-4 border-b border-gray-100 last:border-b-0">
                <div className="flex gap-3 items-center min-w-0">
                  <ProductTile product={{ colors: item.colors, short: item.short, img: item.img, name: item.name }} className="w-16 h-16 rounded-lg shrink-0" textClass="text-sm" />
                  <div className="min-w-0">
                    <Link to={`/product/${item.slug}`} className="font-bold text-gray-900 hover:text-[#ea580c] leading-snug block">{item.name}</Link>
                    <p className="text-xs text-gray-500 mt-0.5">সাইজ: {item.variant}</p>
                    <p className="sm:hidden font-bold text-[#ea580c] text-sm mt-1">{fmt(item.price)} × {item.qty} = {fmt(item.price * item.qty)}</p>
                  </div>
                </div>
                <span className="hidden sm:block font-bold text-gray-800">{fmt(item.price)}</span>
                <span className="hidden sm:inline-flex items-center border border-gray-200 rounded-md overflow-hidden w-fit">
                  <button onClick={() => updateQty(item.key, item.qty - 1)} aria-label="কমিয়ে দিন" className="w-8 h-8 flex items-center justify-center hover:bg-gray-50"><IconMinus width={14} height={14} /></button>
                  <span className="w-9 text-center text-sm font-bold">{item.qty}</span>
                  <button onClick={() => updateQty(item.key, item.qty + 1)} aria-label="বাড়িয়ে দিন" className="w-8 h-8 flex items-center justify-center hover:bg-gray-50"><IconPlus width={14} height={14} /></button>
                </span>
                <span className="hidden sm:block font-bold text-[#ea580c] text-right">{fmt(item.price * item.qty)}</span>
                <button onClick={() => removeFromCart(item.key)} aria-label={`${item.name} মুছে ফেলুন`} className="text-gray-400 hover:text-red-600 justify-self-end"><IconTrash width={18} height={18} /></button>
                <span className="sm:hidden col-span-3 inline-flex items-center border border-gray-200 rounded-md overflow-hidden w-fit">
                  <button onClick={() => updateQty(item.key, item.qty - 1)} aria-label="কমিয়ে দিন" className="w-8 h-8 flex items-center justify-center hover:bg-gray-50"><IconMinus width={14} height={14} /></button>
                  <span className="w-9 text-center text-sm font-bold">{item.qty}</span>
                  <button onClick={() => updateQty(item.key, item.qty + 1)} aria-label="বাড়িয়ে দিন" className="w-8 h-8 flex items-center justify-center hover:bg-gray-50"><IconPlus width={14} height={14} /></button>
                </span>
              </div>
            ))}
            <div className="px-5 py-4 flex flex-wrap justify-between gap-3">
              <Link to="/shop" className="btn-outline px-4 py-2.5 text-sm">← আরও কেনাকাটা করুন</Link>
              <button onClick={() => { if (window.confirm('কার্টের সব পণ্য মুছে ফেলতে চান?')) clearCart() }} className="text-sm text-gray-500 hover:text-red-600 font-semibold">কার্ট খালি করুন</button>
            </div>
          </div>

          <aside className="bg-white border border-gray-200 rounded-xl p-6 lg:sticky lg:top-[140px]">
            <h2 className="font-bold text-lg">অর্ডার সারাংশ</h2>
            <form onSubmit={applyCoupon} className="mt-4 flex gap-2">
              <input value={coupon} onChange={(e) => setCoupon(e.target.value)} placeholder="কুপন কোড (যেমন: SP10)" aria-label="কুপন কোড" className="input-plain flex-1 min-w-0 py-2.5 text-sm" />
              <button type="submit" className="btn-dark px-4 py-2.5 text-sm shrink-0">প্রয়োগ করুন</button>
            </form>
            {couponMsg && <p className={`text-xs mt-2 font-semibold ${discount ? 'text-green-600' : 'text-red-600'}`}>{couponMsg}</p>}
            <div className="mt-5 space-y-2 text-sm">
              <div className="flex justify-between text-gray-600"><span>সাবটোটাল</span><span>{fmt(cartTotal)}</span></div>
              {discount > 0 && <div className="flex justify-between text-green-600 font-semibold"><span>কুপন ছাড় (১০%)</span><span>−{fmt(cartTotal - discounted)}</span></div>}
              <div className="flex justify-between text-gray-600"><span>ডেলিভারি চার্জ</span><span>{delivery === 0 ? 'ফ্রি' : fmt(delivery)}</span></div>
              {cartTotal < settings.freeDeliveryAbove && <p className="text-xs text-gray-400">আরও {fmt(settings.freeDeliveryAbove - cartTotal)} টাকার কিনলে ডেলিভারি ফ্রি!</p>}
              <div className="flex justify-between font-bold text-lg text-gray-900 border-t border-gray-100 pt-3"><span>মোট</span><span className="text-[#ea580c]">{fmt(total)}</span></div>
            </div>
            <Link to="/checkout" className="btn-orange w-full py-3.5 mt-5">চেকআউট করুন</Link>
            <p className="text-xs text-gray-400 text-center mt-3">ক্যাশ অন ডেলিভারি, বিকাশ ও নগদে পেমেন্ট করা যায়।</p>
          </aside>
        </div>
      </section>
    </div>
  )
}
