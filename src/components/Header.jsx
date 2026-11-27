import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useStore } from '../lib/store'
import { CATEGORIES, fmt } from '../data/products'
import { IconCart, IconUser, IconMenu, IconX, IconSearch } from './icons'

// ShopMart-style header: orange utility top bar + sticky orange main bar.
// Logo left, big centred search, cart right. Mobile: hamburger + icons.
export default function Header({ onCartOpen }) {
  const { cartCount, cartTotal, settings } = useStore()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSearch, setMobileSearch] = useState(false)
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  const submitSearch = (e) => {
    e.preventDefault()
    setMobileSearch(false)
    setMobileOpen(false)
    navigate(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : '/shop')
  }

  return (
    <>
      <a href="#main" className="sr-only">মূল কনটেন্টে যান</a>
      {/* Utility top bar — orange, like ShopMart (black only in footer strip) */}
      <div className="w-full text-white text-[12px] sm:text-[13px] font-medium" style={{ background: '#ea580c' }}>
        <div className="max-w-[1300px] mx-auto px-4 py-1.5 flex items-center justify-between gap-4">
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
        <div className="max-w-[1300px] mx-auto px-4 flex items-center gap-3 h-[64px] sm:h-[72px]">
          <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="মেনু" className="lg:hidden w-10 h-10 shrink-0 rounded-md text-white flex items-center justify-center hover:bg-white/10">
            {mobileOpen ? <IconX /> : <IconMenu />}
          </button>
          <Link to="/" className="flex items-center gap-2 shrink-0" aria-label="SP Wear Shop — হোম">
            <span className="w-10 h-10 rounded-md bg-white text-[#ea580c] flex items-center justify-center text-lg font-bold">SP</span>
            <span className="leading-tight hidden xs:block sm:block">
              <span className="block text-[20px] sm:text-[22px] font-bold text-white">{settings.shopName}</span>
              <span className="block text-[11px] text-white/85 font-medium -mt-0.5">সেরা পোশাকের দোকান</span>
            </span>
          </Link>

          {/* Desktop search */}
          <form onSubmit={submitSearch} className="hidden md:flex flex-1 max-w-xl mx-auto" role="search">
            <input
              value={q} onChange={(e) => setQ(e.target.value)}
              placeholder="পোশাক খুঁজুন..."
              aria-label="পোশাক খুঁজুন"
              className="flex-1 min-w-0 bg-white rounded-l-md px-4 py-2.5 text-[15px] text-gray-900 outline-none"
            />
            <button type="submit" aria-label="খুঁজুন" className="bg-gray-900 text-white rounded-r-md px-4 flex items-center justify-center hover:bg-black">
              <IconSearch />
            </button>
          </form>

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

        {/* Desktop category nav */}
        <nav className="hidden lg:block border-t border-white/20" aria-label="ক্যাটাগরি">
          <div className="max-w-[1300px] mx-auto px-4 flex items-center gap-7 text-[15px] font-semibold text-white">
            <NavLink to="/shop" className={({ isActive }) => `py-2.5 ${isActive ? 'underline underline-offset-4' : 'hover:underline underline-offset-4'}`}>সব পোশাক</NavLink>
            {CATEGORIES.map((c) => (
              <NavLink key={c.slug} to={`/category/${c.slug}`} className={({ isActive }) => `py-2.5 ${isActive ? 'underline underline-offset-4' : 'hover:underline underline-offset-4'}`}>
                {c.name}
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Mobile search row */}
        {mobileSearch && (
          <form onSubmit={submitSearch} className="md:hidden px-4 pb-3 flex" role="search">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="পোশাক খুঁজুন..." aria-label="পোশাক খুঁজুন" className="flex-1 min-w-0 bg-white rounded-l-md px-4 py-2.5 text-[15px] text-gray-900 outline-none" />
            <button type="submit" aria-label="খুঁজুন" className="bg-gray-900 text-white rounded-r-md px-4 flex items-center justify-center"><IconSearch /></button>
          </form>
        )}

        {/* Mobile menu */}
        {mobileOpen && (
          <nav className="lg:hidden border-t border-white/20 px-4 py-3 flex flex-col bg-[#f97316]" aria-label="মোবাইল মেনু">
            <Link to="/shop" onClick={() => setMobileOpen(false)} className="py-2.5 font-semibold text-white border-b border-white/15">সব পোশাক</Link>
            {CATEGORIES.map((c) => (
              <NavLink key={c.slug} to={`/category/${c.slug}`} onClick={() => setMobileOpen(false)} className="py-2.5 font-semibold text-white border-b border-white/15">
                {c.name}
              </NavLink>
            ))}
            <Link to="/track-order" onClick={() => setMobileOpen(false)} className="py-2.5 font-semibold text-white border-b border-white/15">অর্ডার ট্র্যাক করুন</Link>
            <Link to="/my-account" onClick={() => setMobileOpen(false)} className="py-2.5 font-semibold text-white border-b border-white/15">আমার অ্যাকাউন্ট</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className="py-2.5 font-semibold text-white">আমাদের সম্পর্কে</Link>
          </nav>
        )}
      </header>
    </>
  )
}
