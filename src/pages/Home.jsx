import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '../lib/store'
import { CATEGORIES, BLOGS, FLASH_PRODUCTS, FEATURED_PRODUCTS, BESTSELLERS, fmt } from '../data/products'
import ProductCard, { ProductTile } from '../components/ProductCard'
import SectionHeader from '../components/SectionHeader'
import { IconArrow } from '../components/icons'

const SLIDES = [
  { tag: 'নতুন কালেকশন ২০২৬', title: 'শীতের হুডি ও জ্যাকেট', sub: '২০% পর্যন্ত ছাড় — আরামদায়ক ও স্টাইলিশ শীতের পোশাক', grad: ['#0f766e', '#2dd4bf'], short: 'শীত', to: '/category/winter' },
  { tag: 'বেস্ট সেলার', title: 'প্রিমিয়াম পাঞ্জাবি', sub: 'ঈদ ও বিশেষ অনুষ্ঠানের জন্য সেরা পাঞ্জাবি কালেকশন', grad: ['#14532d', '#4ade80'], short: 'পাঞ্জাবি', to: '/category/panjabi' },
  { tag: 'মহিলাদের পছন্দ', title: 'জর্জেট ও সুতি শাড়ি', sub: 'ঐতিহ্য আর আধুনিকতার মেলবন্ধন — নতুন শাড়ি কালেকশন', grad: ['#9d174d', '#f472b6'], short: 'শাড়ি', to: '/category/saree' },
]

function useCountdown() {
  const [left, setLeft] = useState({ h: 0, m: 0, s: 0 })
  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const end = new Date(now); end.setHours(23, 59, 59, 999)
      const d = Math.max(0, end - now)
      setLeft({ h: Math.floor(d / 3600000), m: Math.floor((d % 3600000) / 60000), s: Math.floor((d % 60000) / 1000) })
    }
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [])
  return left
}

function CarouselRow({ products }) {
  return (
    <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x pb-1">
      {products.map((p) => (
        <div key={p.id} className="snap-start shrink-0 w-[220px] sm:w-[240px]"><ProductCard product={p} /></div>
      ))}
    </div>
  )
}

export default function Home() {
  const { products } = useStore()
  const [slide, setSlide] = useState(0)
  const cd = useCountdown()
  const recent = products.slice(0, 12)

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 5000)
    return () => clearInterval(t)
  }, [])

  const s = SLIDES[slide]
  return (
    <div className="fade-in">
      {/* Hero — carousel + side banner, centred ~1300px container */}
      <section className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 pt-4 sm:pt-6">
        <div className="grid lg:grid-cols-[1fr_320px] gap-4">
          <div key={slide} className="hero-slide relative rounded-xl overflow-hidden min-h-[280px] sm:min-h-[360px] flex items-center" style={{ background: `linear-gradient(100deg, ${s.grad[0]}, ${s.grad[1]})` }}>
            <div className="p-6 sm:p-10 text-white max-w-lg">
              <p className="text-sm font-bold tracking-wide text-white/85">{s.tag}</p>
              <h1 className="mt-2 text-[clamp(1.75rem,6.5vw,3rem)] font-bold leading-tight">{s.title}</h1>
              <p className="mt-3 text-white/90 text-base sm:text-lg">{s.sub}</p>
              <Link to={s.to} className="mt-6 inline-flex items-center gap-2 bg-white text-gray-900 font-bold px-6 py-3 rounded-md hover:bg-gray-100">
                এখনই কিনুন <IconArrow width={16} height={16} />
              </Link>
            </div>
            <span className="hidden sm:block absolute right-6 sm:right-12 bottom-6 text-white/25 text-7xl sm:text-8xl font-bold select-none">{s.short}</span>
            <button onClick={() => setSlide((slide - 1 + SLIDES.length) % SLIDES.length)} aria-label="আগের স্লাইড" className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 text-white flex items-center justify-center hover:bg-black/50">‹</button>
            <button onClick={() => setSlide((slide + 1) % SLIDES.length)} aria-label="পরের স্লাইড" className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/30 text-white flex items-center justify-center hover:bg-black/50">›</button>
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
              {SLIDES.map((_, i) => (
                <button key={i} onClick={() => setSlide(i)} aria-label={`স্লাইড ${i + 1}`} className={`w-2.5 h-2.5 rounded-full ${i === slide ? 'bg-white' : 'bg-white/50'}`} />
              ))}
            </div>
          </div>
          <aside className="rounded-xl overflow-hidden text-white p-6 sm:p-7 flex flex-col justify-center min-h-[180px]" style={{ background: 'linear-gradient(135deg, #111827, #374151)' }}>
            <p className="text-xs font-bold tracking-[0.2em] text-orange-400">আমাদের নতুন পণ্য!</p>
            <h2 className="mt-2 text-2xl font-bold leading-snug">ফ্লিস হুডি —<br />শীতের সেরা সঙ্গী</h2>
            <p className="mt-2 text-white/80 text-sm">মাত্র {fmt(1450)} — আগের দাম {fmt(1900)}</p>
            <Link to="/product/fleece-hoodie" className="mt-4 btn-orange px-5 py-2.5 text-sm self-start">এখনই দেখুন</Link>
          </aside>
        </div>
        <p className="mt-3 text-xs text-gray-500 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">ডেমো ক্যাটালগ — এই পেজের পণ্যগুলো নমুনা; আসল পণ্যের ছবি ও বিবরণ পরে যুক্ত হবে।</p>
      </section>

      {/* Categories — circular, 8 cols desktop → 4 → 2 */}
      <section className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 pt-10 pb-12">
        <SectionHeader title="পণ্যের ক্যাটাগরি" to="/shop" />
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-4">
          {CATEGORIES.map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`} className="group text-center">
              <span className="mx-auto w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform" style={{ background: `linear-gradient(135deg, ${c.grad[0]}, ${c.grad[1]})` }}>{c.short}</span>
              <span className="block mt-2 text-sm font-semibold text-gray-800 group-hover:text-[#ea580c]">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Flash Sale */}
      <section className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 pb-12">
        <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900">ফ্ল্যাশ সেল <span className="text-[#ea580c]">— তাড়াতাড়ি করুন! সীমিত সময়ের অফার</span></h2>
            <div className="flex items-center gap-2 text-sm font-bold" aria-label="ফ্ল্যাশ সেল শেষ হতে বাকি">
              {[{ v: cd.h, l: 'ঘণ্টা' }, { v: cd.m, l: 'মিনিট' }, { v: cd.s, l: 'সেকেন্ড' }].map((u) => (
                <span key={u.l} className="flex flex-col items-center">
                  <span className="bg-gray-900 text-white rounded-md px-2.5 py-1.5 min-w-[44px] text-center">{String(u.v).padStart(2, '0')}</span>
                  <span className="text-xs text-gray-500 mt-0.5">{u.l}</span>
                </span>
              ))}
            </div>
          </div>
          <CarouselRow products={FLASH_PRODUCTS} />
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 pb-12">
        <SectionHeader title="ফিচার্ড পণ্য" to="/shop" />
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {FEATURED_PRODUCTS.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      </section>

      {/* Recent */}
      <section className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 pb-12">
        <SectionHeader title="সাম্প্রতিক পণ্য" to="/shop" />
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
          {recent.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      </section>

      {/* Most selling */}
      <section className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 pb-12">
        <SectionHeader title="সবচেয়ে বেশি বিক্রি" to="/shop" />
        <CarouselRow products={BESTSELLERS} />
      </section>

      {/* Blogs */}
      <section id="blog" className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 pb-14">
        <SectionHeader title="ব্লগ ও খবর" to="/faq" actionLabel="সব দেখুন" />
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
          {BLOGS.map((b) => (
            <article key={b.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="h-36 flex items-center justify-center text-white font-bold text-xl" style={{ background: 'linear-gradient(135deg, #f97316, #fbbf24)' }}>SP ব্লগ</div>
              <div className="p-5">
                <span className="text-xs font-bold text-[#ea580c] tracking-wide">ব্লগ</span>
                <h3 className="mt-1 font-bold text-lg text-gray-900 leading-snug">{b.title}</h3>
                <p className="mt-2 text-sm text-gray-500 leading-relaxed">{b.excerpt}</p>
                <p className="mt-3 text-xs text-gray-400">{b.date} • মন্তব্য নেই</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
