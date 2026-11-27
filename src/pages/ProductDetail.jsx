import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import { CATEGORY_MAP, discountPct, fmt } from '../data/products'
import ProductCard, { ProductTile, Stars } from '../components/ProductCard'
import { IconPlus, IconMinus, IconHeart } from '../components/icons'

const SAMPLE_REVIEWS = [
  { name: 'রহিম উদ্দিন', rating: 5, text: 'কাপড়ের মান খুব ভালো, সাইজ ঠিকমতো মিলেছে। ডেলিভারিও দ্রুত পেয়েছি।' },
  { name: 'নুসরাত জাহান', rating: 4, text: 'দামের তুলনায় মান ভালো। রং ছবির মতোই এসেছে।' },
]

export default function ProductDetail() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { products, addToCart, openCart, wishlist, toggleWishlist } = useStore()
  const product = products.find((p) => p.slug === slug)
  const wished = product ? wishlist.includes(product.id) : false
  const [size, setSize] = useState(null)
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState('desc')
  const [added, setAdded] = useState(false)
  const [copied, setCopied] = useState(false)
  const [thumb, setThumb] = useState(0)

  if (!product) {
    return (
      <div className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-900">পণ্যটি পাওয়া যায়নি</h1>
        <Link to="/shop" className="btn-orange px-5 py-2.5 text-sm mt-4 inline-flex">সব পোশাক দেখুন</Link>
      </div>
    )
  }
  const pct = discountPct(product)
  const cat = CATEGORY_MAP[product.category]
  const chosenSize = size || product.sizes[0]
  const thumbs = [
    product.colors,
    [product.colors[1], product.colors[0]],
    cat?.grad || product.colors,
    ['#374151', '#9ca3af'],
  ]
  const related = products.filter((p) => p.category === product.category && p.id !== product.id)
  const relatedFill = related.length >= 4 ? related.slice(0, 4) : [...related, ...products.filter((p) => p.id !== product.id && !related.some((r) => r.id === p.id))].slice(0, 4)

  const doAdd = () => {
    addToCart(product, { label: chosenSize }, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }
  const buyNow = () => { addToCart(product, { label: chosenSize }, qty); navigate('/checkout') }
  const share = () => {
    if (navigator.share) navigator.share({ title: product.name, url: window.location.href }).catch(() => {})
    else if (navigator.clipboard) { navigator.clipboard.writeText(window.location.href).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000) }) }
  }

  return (
    <div className="fade-in">
      <div className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 py-6 sm:py-8">
        <p className="text-sm text-gray-500 mb-4">
          <Link to="/" className="hover:text-[#ea580c]">হোম</Link> / <Link to="/shop" className="hover:text-[#ea580c]">দোকান</Link>
          {cat && <> / <Link to={`/category/${cat.slug}`} className="hover:text-[#ea580c]">{cat.name}</Link></>} / {product.name}
        </p>
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden grid md:grid-cols-2">
          {/* Gallery — instant gradient tiles, no lazy-load blank bug */}
          <div className="p-4 sm:p-6">
            <ProductTile product={thumb === 0 ? product : { ...product, img: null, colors: thumbs[thumb] }} className="w-full aspect-square rounded-lg" textClass="text-4xl sm:text-5xl" />
            <div className="flex gap-3 mt-3">
              {thumbs.map((g, i) => (
                <button key={i} onClick={() => setThumb(i)} aria-label={`ছবি ${i + 1}`} className={`w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden shrink-0 ${thumb === i ? 'ring-2 ring-[#f97316] ring-offset-2' : 'opacity-80 hover:opacity-100'}`}>
                  {i === 0 && product.img ? (
                    <img src={product.img} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="w-full h-full flex items-center justify-center text-white font-bold text-sm" style={{ background: `linear-gradient(135deg, ${g[0]}, ${g[1]})` }}>{product.short}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
          {/* Details */}
          <div className="p-6 sm:p-8">
            <span className="text-sm font-bold text-[#ea580c]">{cat?.name}</span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">{product.name}</h1>
            <div className="mt-2 flex items-center gap-2">
              <Stars rating={product.rating} reviews={product.reviews} />
              <span className="text-sm text-gray-500">({product.reviews}টি রিভিউ — নমুনা)</span>
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#ea580c]">{fmt(product.price)}</span>
              {product.oldPrice > product.price && (
                <>
                  <span className="text-lg text-gray-400 line-through">{fmt(product.oldPrice)}</span>
                  <span className="bg-red-600 text-white text-sm font-bold px-2 py-0.5 rounded">-{pct}%</span>
                </>
              )}
            </div>
            <p className="mt-3 text-gray-600 leading-relaxed">{product.desc}</p>
            <p className="mt-2 text-sm text-gray-500">স্টক: <span className="text-green-600 font-bold">{product.stock}</span> • SKU: SPW-{String(product.id).padStart(4, '0')}</p>

            <p className="label-dark mt-6">সাইজ বেছে নিন</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button key={s} onClick={() => setSize(s)} className={`px-4 py-2 rounded-md text-sm font-bold border ${chosenSize === s ? 'bg-[#f97316] text-white border-[#f97316]' : 'bg-white text-gray-700 border-gray-300 hover:border-[#f97316]'}`}>{s}</button>
              ))}
            </div>

            <p className="label-dark mt-5">পরিমাণ</p>
            <span className="inline-flex items-center border border-gray-300 rounded-md overflow-hidden">
              <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="কমিয়ে দিন" className="w-10 h-10 flex items-center justify-center hover:bg-gray-50"><IconMinus /></button>
              <span className="w-12 text-center font-bold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} aria-label="বাড়িয়ে দিন" className="w-10 h-10 flex items-center justify-center hover:bg-gray-50"><IconPlus /></button>
            </span>

            <div className="mt-6 space-y-2.5">
              <button onClick={doAdd} className="btn-orange w-full py-3.5">{added ? 'কার্টে যোগ হয়েছে!' : 'কার্টে যোগ করুন'}</button>
              <button onClick={buyNow} className="btn-dark w-full py-3.5">এখনই কিনুন</button>
              <div className="flex gap-2">
                <button onClick={() => toggleWishlist(product.id)} aria-pressed={wished} className={`btn-outline flex-1 py-2.5 text-sm ${wished ? 'text-red-600 border-red-300 bg-red-50' : ''}`}>
                  <IconHeart filled={wished} width={16} height={16} /> {wished ? 'উইশলিস্টে আছে' : 'উইশলিস্ট'}
                </button>
                <button onClick={share} className="btn-outline flex-1 py-2.5 text-sm">{copied ? 'লিংক কপি হয়েছে!' : 'শেয়ার করুন'}</button>
              </div>
            </div>
            <p className="mt-4 text-xs text-gray-500 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">নমুনা পণ্য — আসল পণ্যের ছবি ও বিবরণ পরে যুক্ত হবে।</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border border-gray-200 rounded-xl mt-6 overflow-hidden">
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {[{ id: 'desc', label: 'বিবরণ' }, { id: 'info', label: 'অতিরিক্ত তথ্য' }, { id: 'reviews', label: `রিভিউ (${SAMPLE_REVIEWS.length})` }].map((t) => (
              <button key={t.id} onClick={() => setTab(t.id)} className={`px-5 py-3.5 text-sm font-bold whitespace-nowrap border-b-2 ${tab === t.id ? 'border-[#f97316] text-[#ea580c]' : 'border-transparent text-gray-500 hover:text-gray-800'}`}>{t.label}</button>
            ))}
          </div>
          <div className="p-6">
            {tab === 'desc' && <p className="text-gray-600 leading-relaxed">{product.desc} যত্নে তৈরি এই পোশাকটি দৈনন্দিন ব্যবহার ও বিশেষ অনুষ্ঠান — দুটোতেই মানানসই। ধোয়ার সময় হালকা ডিটারজেন্ট ব্যবহার করুন, সরাসরি রোদে বেশিক্ষণ শুকাবেন না।</p>}
            {tab === 'info' && (
              <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-sm">
                {[['ক্যাটাগরি', cat?.name], ['SKU', `SPW-${String(product.id).padStart(4, '0')}`], ['সাইজ', product.sizes.join(', ')], ['স্টক', product.stock], ['ডেলিভারি', 'সারাদেশে হোম ডেলিভারি, ক্যাশ অন ডেলিভারি'], ['রিটার্ন', '৭ দিনের মধ্যে বদলি (অব্যবহৃত অবস্থায়)']].map(([k, v]) => (
                  <div key={k} className="flex justify-between border-b border-gray-100 pb-2"><dt className="font-bold text-gray-800">{k}</dt><dd className="text-gray-600 text-right">{v}</dd></div>
                ))}
              </dl>
            )}
            {tab === 'reviews' && (
              <div className="space-y-4">
                <p className="text-xs text-gray-500 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">নিচের রিভিউগুলো নমুনা — আসল ক্রেতার রিভিউ পরে যুক্ত হবে।</p>
                {SAMPLE_REVIEWS.map((r) => (
                  <div key={r.name} className="border border-gray-100 rounded-lg p-4">
                    <div className="flex items-center gap-2"><span className="w-9 h-9 rounded-full bg-orange-100 text-[#ea580c] font-bold flex items-center justify-center">{r.name[0]}</span><span className="font-bold text-gray-900">{r.name}</span><Stars rating={r.rating} /></div>
                    <p className="mt-2 text-gray-600 text-sm leading-relaxed">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold mt-10 mb-5 text-gray-900">সম্পর্কিত পণ্য</h2>
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-4 pb-4">
          {relatedFill.map((p) => (<ProductCard key={p.id} product={p} />))}
        </div>
      </div>
    </div>
  )
}
