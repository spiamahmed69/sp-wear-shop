import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { useStore } from '../lib/store'
import { CATEGORIES, CATEGORY_MAP, fmt } from '../data/products'
import ProductCard, { ProductTile } from '../components/ProductCard'
import { PageHero } from '../components/SectionHeader'
import { IconGrid, IconList } from '../components/icons'

const PAGE_SIZE = 12

export default function Shop() {
  const { slug } = useParams()
  const [params, setParams] = useSearchParams()
  const { products } = useStore()
  const [cats, setCats] = useState(slug ? [slug] : [])
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [minRating, setMinRating] = useState(0)
  const [inStock, setInStock] = useState(false)
  const [sort, setSort] = useState('popular')
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  // Mobile: filters are hidden behind a button so products are visible first.
  const [filtersOpen, setFiltersOpen] = useState(false)
  const q = (params.get('q') || '').trim().toLowerCase()
  const badge = params.get('badge') || ''

  const filtered = useMemo(() => {
    let list = [...products]
    if (badge) list = list.filter((p) => p.badge === badge)
    if (cats.length) list = list.filter((p) => cats.includes(p.category))
    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q) || CATEGORY_MAP[p.category]?.name.includes(q))
    if (minPrice !== '') list = list.filter((p) => p.price >= Number(minPrice))
    if (maxPrice !== '') list = list.filter((p) => p.price <= Number(maxPrice))
    if (minRating) list = list.filter((p) => p.rating >= minRating)
    if (inStock) list = list.filter((p) => p.stock === 'স্টকে আছে')
    switch (sort) {
      case 'price-low': list.sort((a, b) => a.price - b.price); break
      case 'price-high': list.sort((a, b) => b.price - a.price); break
      case 'rating': list.sort((a, b) => b.rating - a.rating); break
      case 'newest': list.sort((a, b) => b.id - a.id); break
      default: list.sort((a, b) => b.reviews - a.reviews)
    }
    return list
  }, [products, cats, q, badge, minPrice, maxPrice, minRating, inStock, sort])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const cur = Math.min(page, pages)
  const shown = filtered.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE)
  const toggleCat = (s) => { setCats((c) => c.includes(s) ? c.filter((x) => x !== s) : [...c, s]); setPage(1) }
  const reset = () => { setCats([]); setMinPrice(''); setMaxPrice(''); setMinRating(0); setInStock(false); setParams({}); setPage(1) }
  const title = badge === 'flash' ? 'অফার ও ডিল' : badge === 'new' ? 'নতুন পণ্য' : slug && CATEGORY_MAP[slug] ? CATEGORY_MAP[slug].name : 'সব পোশাক'
  const crumb = <>হোম / {badge ? <>দোকান / {title}</> : slug && CATEGORY_MAP[slug] ? <>দোকান / {CATEGORY_MAP[slug].name}</> : 'দোকান'}</>
  const activeFilters = cats.length + (minPrice !== '' ? 1 : 0) + (maxPrice !== '' ? 1 : 0) + (minRating ? 1 : 0) + (inStock ? 1 : 0)

  return (
    <div className="fade-in">
      <PageHero title={title} subtitle={q ? `খোঁজা হচ্ছে: "${q}"` : badge === 'flash' ? 'সীমিত সময়ের ফ্ল্যাশ সেল — ছাড়ের পণ্যগুলো এক জায়গায়।' : badge === 'new' ? 'সদ্য আসা নতুন পণ্যগুলো দেখে নিন।' : 'আমাদের সব পোশাক এক জায়গায় — পছন্দমতো বেছে অর্ডার করুন।'} breadcrumb={crumb} />
      <section className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 py-8">
        <p className="mb-4 text-xs text-gray-500 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">ডেমো ক্যাটালগ — এই পেজের পণ্যগুলো নমুনা; আসল পণ্যের ছবি ও বিবরণ পরে যুক্ত হবে।</p>
        <div className="grid lg:grid-cols-[260px_1fr] gap-6 items-start">
          {/* Left filter sidebar — collapsible on mobile so products show first */}
          <aside className={`${filtersOpen ? 'block' : 'hidden'} lg:block bg-white border border-gray-200 rounded-xl p-5 lg:sticky lg:top-[140px]`}>
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-lg">ফিল্টার</h2>
              <button onClick={reset} className="text-sm text-[#ea580c] font-bold">রিসেট</button>
            </div>
            <h3 className="font-bold text-sm mt-5 mb-2">ক্যাটাগরি</h3>
            <div className="space-y-2">
              {CATEGORIES.map((c) => (
                <label key={c.slug} className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                  <input type="checkbox" checked={cats.includes(c.slug)} onChange={() => toggleCat(c.slug)} className="accent-[#f97316] w-4 h-4" />
                  {c.name}
                  <span className="ml-auto text-xs text-gray-400">({products.filter((p) => p.category === c.slug).length})</span>
                </label>
              ))}
            </div>
            <h3 className="font-bold text-sm mt-5 mb-2">দাম (৳)</h3>
            <div className="flex items-center gap-2">
              <input type="number" min="0" placeholder="সর্বনিম্ন" value={minPrice} onChange={(e) => { setMinPrice(e.target.value); setPage(1) }} className="input-plain py-2 text-sm" aria-label="সর্বনিম্ন দাম" />
              <span className="text-gray-400">—</span>
              <input type="number" min="0" placeholder="সর্বোচ্চ" value={maxPrice} onChange={(e) => { setMaxPrice(e.target.value); setPage(1) }} className="input-plain py-2 text-sm" aria-label="সর্বোচ্চ দাম" />
            </div>
            <h3 className="font-bold text-sm mt-5 mb-2">রেটিং</h3>
            <div className="flex flex-wrap gap-2">
              {[0, 4, 4.5, 5].map((r) => (
                <button key={r} onClick={() => { setMinRating(r); setPage(1) }} className={`px-3 py-1.5 rounded-full text-sm font-bold border ${minRating === r ? 'bg-[#f97316] text-white border-[#f97316]' : 'bg-white text-gray-700 border-gray-200'}`}>
                  {r === 0 ? 'সব' : `${r}★ ও বেশি`}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer mt-5">
              <input type="checkbox" checked={inStock} onChange={(e) => { setInStock(e.target.checked); setPage(1) }} className="accent-[#f97316] w-4 h-4" />
              শুধু স্টকে থাকা পণ্য
            </label>
          </aside>

          {/* Results */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <p className="text-sm text-gray-600">
                {filtered.length === 0 ? 'কোনো পণ্য পাওয়া যায়নি' : `দেখানো হচ্ছে ${((cur - 1) * PAGE_SIZE) + 1}–${Math.min(cur * PAGE_SIZE, filtered.length)} / ${filtered.length}টি পণ্য`}
              </p>
              <div className="flex items-center gap-2">
                <button onClick={() => setFiltersOpen((v) => !v)} aria-expanded={filtersOpen} className={`lg:hidden btn-outline px-3.5 py-2 text-sm ${filtersOpen ? 'border-[#f97316] text-[#ea580c]' : ''}`}>
                  ফিল্টার {activeFilters > 0 && <span className="ml-1 min-w-[20px] h-5 px-1 rounded-full bg-[#f97316] text-white text-[11px] font-bold inline-flex items-center justify-center">{activeFilters}</span>}
                </button>
                <label className="text-sm text-gray-500" htmlFor="sort">সাজান:</label>
                <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)} className="input-plain w-auto py-2 text-sm">
                  <option value="popular">জনপ্রিয়তা</option>
                  <option value="price-low">দাম: কম থেকে বেশি</option>
                  <option value="price-high">দাম: বেশি থেকে কম</option>
                  <option value="rating">রেটিং</option>
                  <option value="newest">নতুন আগে</option>
                </select>
                <button onClick={() => setView('grid')} aria-label="গ্রিড ভিউ" className={`w-9 h-9 rounded-md border flex items-center justify-center ${view === 'grid' ? 'bg-[#f97316] text-white border-[#f97316]' : 'bg-white text-gray-600 border-gray-200'}`}><IconGrid width={17} height={17} /></button>
                <button onClick={() => setView('list')} aria-label="লিস্ট ভিউ" className={`w-9 h-9 rounded-md border flex items-center justify-center ${view === 'list' ? 'bg-[#f97316] text-white border-[#f97316]' : 'bg-white text-gray-600 border-gray-200'}`}><IconList width={17} height={17} /></button>
              </div>
            </div>

            {view === 'grid' ? (
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {shown.map((p) => (<ProductCard key={p.id} product={p} />))}
              </div>
            ) : (
              <div className="space-y-3">
                {shown.map((p) => (
                  <article key={p.id} className="bg-white border border-gray-200 rounded-xl p-4 flex gap-4 items-center">
                    <Link to={`/product/${p.slug}`} className="shrink-0 w-20 h-20 rounded-lg overflow-hidden"><ProductTile product={p} className="w-20 h-20" textClass="text-sm" /></Link>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-gray-900"><Link to={`/product/${p.slug}`} className="hover:text-[#ea580c]">{p.name}</Link></h3>
                      <p className="text-sm text-gray-500 line-clamp-1">{p.desc}</p>
                      <p className="mt-1 font-bold text-[#ea580c]">{fmt(p.price)} {p.oldPrice > p.price && <span className="text-gray-400 font-normal line-through text-sm">{fmt(p.oldPrice)}</span>}</p>
                    </div>
                    <Link to={`/product/${p.slug}`} className="btn-orange px-4 py-2 text-sm shrink-0 hidden sm:inline-flex">দেখুন</Link>
                  </article>
                ))}
              </div>
            )}
            {shown.length === 0 && <p className="text-center text-gray-500 py-16">ফিল্টারের সঙ্গে মিলে এমন কোনো পণ্য নেই। <button onClick={reset} className="text-[#ea580c] font-bold">ফিল্টার মুছে ফেলুন</button></p>}

            {pages > 1 && (
              <nav className="mt-8 flex items-center justify-center gap-2" aria-label="পেজ">
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <button key={n} onClick={() => { setPage(n); window.scrollTo(0, 0) }} className={`w-10 h-10 rounded-md font-bold text-sm ${n === cur ? 'bg-[#f97316] text-white' : 'bg-white border border-gray-200 text-gray-700 hover:border-[#f97316]'}`}>{n}</button>
                ))}
                {cur < pages && <button onClick={() => { setPage(cur + 1); window.scrollTo(0, 0) }} aria-label="পরের পেজ" className="w-10 h-10 rounded-md bg-white border border-gray-200 text-gray-700 font-bold">→</button>}
              </nav>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
