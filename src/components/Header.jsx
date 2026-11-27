import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import { CATEGORIES, CATEGORY_MAP, fmt } from '../data/products'
import { ProductTile } from './ProductCard'
import {
  IconCart, IconUser, IconMenu, IconX, IconSearch, IconHome, IconGrid,
  IconTag, IconSparkles, IconPhone, IconTruck, IconBlog, IconInfo, IconLogIn,
  IconShirt, IconDress, IconSmile, IconKurti, IconSaree, IconShoe, IconSnowflake,
  IconWhatsApp,
} from './icons'

// ShopMart-style header: orange utility top bar + sticky orange main bar.
// Logo left, big centred search, cart right. Mobile: hamburger opens a
// left slide-in drawer (MENU / CATEGORIES tabs), like ShopMart's app.
const CATEGORY_ICONS = {
  mens: IconShirt, womens: IconDress, kids: IconSmile, panjabi: IconShirt,
  saree: IconSaree, kurti: IconKurti, shoes: IconShoe, winter: IconSnowflake,
}

const MENU_ITEMS = [
  { to: '/', label: 'হোম', Icon: IconHome },
  { to: '/shop', label: 'দোকান', Icon: IconGrid },
  { to: '/shop?badge=flash', label: 'অফার ও ডিল', Icon: IconTag },
  { to: '/shop?badge=new', label: 'নতুন পণ্য', Icon: IconSparkles },
  { to: '/contact', label: 'যোগাযোগ ও সাহায্য', Icon: IconPhone },
  { to: '/track-order', label: 'অর্ডার ট্র্যাক করুন', Icon: IconTruck },
  { to: '/#blog', label: 'ব্লগ', Icon: IconBlog, anchor: true },
  { to: '/my-account', label: 'আমার অ্যাকাউন্ট', Icon: IconUser },
  { to: '/about', label: 'আমাদের সম্পর্কে', Icon: IconInfo },
]

// Live search: typing even one character shows matching products.
function SearchBox({ onDone, className = '' }) {
  const { products } = useStore()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const boxRef = useRef(null)
  const query = q.trim().toLowerCase()
  const results = useMemo(() => {
    if (!query) return []
    return products
      .filter((p) => p.name.toLowerCase().includes(query) || (CATEGORY_MAP[p.category]?.name || '').includes(query))
      .slice(0, 6)
  }, [products, query])
  const go = (to) => { setOpen(false); setQ(''); if (onDone) onDone(); navigate(to) }
  const submit = (e) => { e.preventDefault(); go(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop') }

  useEffect(() => {
    const h = (e) => { if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', h)
    return () => document.removeEventListener('mousedown', h)
  }, [])

  return (
    <div ref={boxRef} className={`relative flex-1 min-w-0 ${className}`}>
      <form onSubmit={submit} role="search" className="flex items-center bg-white rounded-full ring-1 ring-gray-200 focus-within:ring-2 focus-within:ring-[#ea580c] overflow-hidden shadow-sm">
        <span className="pl-4 text-gray-400 shrink-0"><IconSearch width={18} height={18} /></span>
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => { if (e.key === 'Escape') { setOpen(false); setQ('') } }}
          placeholder="পোশাক খুঁজুন... যেমন: শার্ট, শাড়ি, হুডি"
          aria-label="পোশাক খুঁজুন"
          className="flex-1 min-w-0 bg-transparent px-3 py-2.5 text-[15px] text-gray-900 outline-none placeholder:text-gray-400"
        />
        {q && (
          <button type="button" onClick={() => setQ('')} aria-label="লেখা মুছে ফেলুন" className="shrink-0 text-gray-400 hover:text-gray-600 pr-1">
            <IconX width={18} height={18} />
          </button>
        )}
        <button type="submit" aria-label="খুঁজুন" className="shrink-0 bg-gray-900 text-white px-4 self-stretch flex items-center justify-center hover:bg-black">
          <IconSearch width={18} height={18} />
        </button>
      </form>
      {open && query && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-gray-500">"{q.trim()}" — এর সঙ্গে মিলে এমন কোনো পণ্য পাওয়া যায়নি।</p>
          ) : (
            <>
              {results.map((p) => (
                <button key={p.id} onClick={() => go(`/product/${p.slug}`)} className="w-full flex items-center gap-3 px-3 py-2 hover:bg-orange-50 text-left">
                  <span className="w-11 h-11 rounded-lg overflow-hidden shrink-0 bg-gray-100">
                    <ProductTile product={p} className="w-11 h-11" textClass="text-xs" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold text-sm text-gray-900 truncate">{p.name}</span>
                    <span className="block text-xs text-gray-500">{CATEGORY_MAP[p.category]?.name}</span>
                  </span>
                  <span className="font-bold text-sm text-[#ea580c] shrink-0">{fmt(p.price)}</span>
                </button>
              ))}
              <button onClick={() => go(`/shop?q=${encodeURIComponent(q.trim())}`)} className="w-full px-4 py-2.5 text-sm font-bold text-[#ea580c] bg-orange-50 hover:bg-orange-100 text-center border-t border-orange-100">
                "{q.trim()}" — সব ফলাফল দেখুন
              </button>
            </>
          )}
        </div>
      )}
    </div>
  )
}

export default function Header({ onCartOpen }) {
  const { cartCount, cartTotal, settings } = useStore()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [drawerTab, setDrawerTab] = useState('menu')
  const [mobileSearch, setMobileSearch] = useState(false)
  const { pathname } = useLocation()

  // Route change closes the drawer and the mobile search row.
  useEffect(() => { setDrawerOpen(false); setMobileSearch(false) }, [pathname])
  // Lock body scroll while the drawer is open.
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [drawerOpen])
  // Escape closes the drawer.
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') setDrawerOpen(false) }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [])

  const closeDrawer = () => setDrawerOpen(false)

  return (
    <>
      <a href="#main" className="sr-only">মূল কনটেন্টে যান</a>
      {/* Utility top bar — orange, like ShopMart (black only in footer strip) */}
      <div className="w-full text-white text-[12px] sm:text-[13px] font-medium" style={{ background: '#ea580c' }}>
        <div className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 py-1.5 flex items-center justify-between gap-4">
          <span className="truncate">৬,৫০০ টাকার বেশি অর্ডারে সারাদেশে ফ্রি ডেলিভারি</span>
          <nav className="hidden md:flex items-center gap-4 shrink-0" aria-label="সহায়ক লিংক">
            <Link to="/track-order" className="hover:underline">অর্ডার ট্র্যাক করুন</Link>
            <Link to="/login" className="hover:underline">লগইন / রেজিস্টার</Link>
            <Link to="/faq" className="hover:underline">সাহায্য</Link>
            <Link to="/faq" className="hover:underline">জিজ্ঞাসা</Link>
          </nav>
          <Link to="/track-order" className="md:hidden shrink-0 hover:underline">ট্র্যাক করুন</Link>
        </div>
      </div>

      {/* Sticky orange main header */}
      <header className="sticky top-0 z-40 w-full shadow-md" style={{ background: '#f97316' }}>
        <div className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 flex items-center gap-3 h-[64px] sm:h-[72px]">
          <button onClick={() => setDrawerOpen(true)} aria-label="মেনু খুলুন" className="lg:hidden w-10 h-10 shrink-0 rounded-md text-white flex items-center justify-center hover:bg-white/10">
            <IconMenu />
          </button>
          <Link to="/" className="flex items-center gap-2 min-w-0" aria-label="SP Wear Shop — হোম">
            <span className="w-10 h-10 rounded-md bg-white text-[#ea580c] flex items-center justify-center text-lg font-bold shrink-0">SP</span>
            <span className="leading-tight min-w-0">
              <span className="block text-[19px] sm:text-[22px] font-bold text-white truncate">{settings.shopName}</span>
              <span className="hidden sm:block text-[11px] text-white/85 font-medium -mt-0.5">সেরা পোশাকের দোকান</span>
            </span>
          </Link>

          {/* Desktop search with live suggestions */}
          <SearchBox className="hidden md:block max-w-xl mx-auto" />

          <div className="flex items-center gap-1 sm:gap-2 ml-auto md:ml-0">
            <button onClick={() => setMobileSearch(!mobileSearch)} aria-label="খুঁজুন" className="md:hidden w-10 h-10 rounded-md text-white flex items-center justify-center hover:bg-white/10">
              <IconSearch />
            </button>
            <Link to="/my-account" aria-label="আমার অ্যাকাউন্ট" className="w-10 h-10 rounded-md text-white hidden sm:flex items-center justify-center hover:bg-white/10">
              <IconUser />
            </Link>
            <button onClick={onCartOpen} aria-label="কার্ট খুলুন" className="relative flex items-center gap-2 text-white rounded-md px-2 sm:px-3 h-10 hover:bg-white/10">
              <IconCart />
              <span className="hidden sm:block text-sm font-bold">{fmt(cartTotal)}</span>
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 sm:right-1 min-w-[20px] h-5 px-1 rounded-full bg-gray-900 text-white text-[11px] font-bold flex items-center justify-center">{cartCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop category nav — with icons */}
        <nav className="hidden lg:block border-t border-white/20" aria-label="ক্যাটাগরি">
          <div className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 flex items-center gap-6 text-[15px] font-semibold text-white">
            <NavLink to="/shop" className={({ isActive }) => `py-2.5 flex items-center gap-1.5 ${isActive ? 'underline underline-offset-4' : 'hover:underline underline-offset-4'}`}>
              <IconGrid width={17} height={17} /> সব পোশাক
            </NavLink>
            {CATEGORIES.map((c) => {
              const Ico = CATEGORY_ICONS[c.slug] || IconGrid
              return (
                <NavLink key={c.slug} to={`/category/${c.slug}`} className={({ isActive }) => `py-2.5 flex items-center gap-1.5 ${isActive ? 'underline underline-offset-4' : 'hover:underline underline-offset-4'}`}>
                  <Ico width={17} height={17} /> {c.name}
                </NavLink>
              )
            })}
          </div>
        </nav>

        {/* Mobile search row with live suggestions */}
        {mobileSearch && (
          <div className="md:hidden px-4 pb-3 flex">
            <SearchBox onDone={() => setMobileSearch(false)} />
          </div>
        )}
      </header>

      {/* Left slide-in drawer — ShopMart mobile style */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawerOpen ? '' : 'pointer-events-none'}`} aria-hidden={!drawerOpen}>
        <div onClick={closeDrawer} className={`absolute inset-0 bg-black/50 transition-opacity duration-300 ${drawerOpen ? 'opacity-100' : 'opacity-0'}`} />
        <aside className={`absolute left-0 top-0 h-full w-[85%] max-w-[320px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-out ${drawerOpen ? 'translate-x-0' : '-translate-x-full'}`} role="dialog" aria-label="মেনু">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
            <span className="w-9 h-9 rounded-md bg-[#f97316] text-white flex items-center justify-center font-bold shrink-0">SP</span>
            <span className="font-bold text-gray-900 flex-1 truncate">{settings.shopName}</span>
            <button onClick={closeDrawer} aria-label="মেনু বন্ধ করুন" className="w-9 h-9 rounded-md text-gray-500 flex items-center justify-center hover:bg-gray-100">
              <IconX />
            </button>
          </div>
          {/* MENU / CATEGORIES tabs */}
          <div className="grid grid-cols-2 border-b border-gray-200 text-[15px] font-bold tracking-wide shrink-0">
            <button onClick={() => setDrawerTab('menu')} className={`py-3 ${drawerTab === 'menu' ? 'bg-gray-100 text-gray-900 border-b-2 border-[#f97316]' : 'text-gray-500'}`}>MENU</button>
            <button onClick={() => setDrawerTab('cats')} className={`py-3 ${drawerTab === 'cats' ? 'bg-gray-100 text-gray-900 border-b-2 border-[#f97316]' : 'text-gray-500'}`}>CATEGORIES</button>
          </div>
          <nav className="flex-1 overflow-y-auto py-2" aria-label="ড্রয়ার মেনু">
            {drawerTab === 'menu' ? (
              MENU_ITEMS.map((item) => {
                const Ico = item.Icon
                const inner = (<><Ico width={20} height={20} className="text-gray-500 shrink-0" /><span>{item.label}</span></>)
                const cls = 'w-full flex items-center gap-3 px-5 py-3 font-semibold text-gray-800 hover:bg-orange-50 hover:text-[#ea580c] text-left'
                return item.anchor ? (
                  <a key={item.to + item.label} href={item.to} onClick={closeDrawer} className={cls}>{inner}</a>
                ) : (
                  <NavLink key={item.to + item.label} to={item.to} onClick={closeDrawer} className={({ isActive }) => `${cls} ${isActive ? 'text-[#ea580c] bg-orange-50' : ''}`}>{inner}</NavLink>
                )
              })
            ) : (
              CATEGORIES.map((c) => {
                const Ico = CATEGORY_ICONS[c.slug] || IconGrid
                return (
                  <NavLink key={c.slug} to={`/category/${c.slug}`} onClick={closeDrawer} className="w-full flex items-center gap-3 px-5 py-3 font-semibold text-gray-800 hover:bg-orange-50 hover:text-[#ea580c]">
                    <Ico width={20} height={20} className="text-gray-500 shrink-0" />
                    <span className="flex-1">{c.name}</span>
                  </NavLink>
                )
              })
            )}
          </nav>
          <div className="p-4 border-t border-gray-100 space-y-3 shrink-0">
            <Link to="/contact" onClick={closeDrawer} className="flex items-center justify-center gap-2 w-full py-3 rounded-full bg-green-50 border border-green-200 text-green-800 font-bold">
              <IconWhatsApp width={20} height={20} /> WhatsApp
            </Link>
            <Link to="/login" onClick={closeDrawer} className="btn-orange w-full py-3 text-[15px]">
              <IconLogIn width={19} height={19} /> Login or Register
            </Link>
          </div>
        </aside>
      </div>
    </>
  )
}
