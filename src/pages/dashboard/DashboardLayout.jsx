// LineOne-style dashboard shell for SP Wear Shop.
// Own design system, separate from the storefront (ShopMart orange):
// white icon rail (~76px) that expands to a 320px menu, pale blue-grey
// background, white rounded cards, violet primary. Dark mode is class-based
// and really toggles the whole dashboard (near-black) via Tailwind's
// `dark:` variant (see @custom-variant in src/index.css).
import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useStore, ADMIN_EMAIL } from '../../lib/store'
import { IconGrid, IconBox, IconChart, IconSettings, IconSearch, IconUser, IconMenu, IconX, IconTruck, IconCash, IconStar } from '../../components/icons'

const NAV = [
  { to: '/dashboard', label: 'ড্যাশবোর্ড', icon: IconGrid, end: true },
  { to: '/dashboard/orders', label: 'অর্ডার', icon: IconTruck },
  { to: '/dashboard/products', label: 'পণ্য', icon: IconBox },
  { to: '/dashboard/customers', label: 'কাস্টমার', icon: IconUser },
  { to: '/dashboard/analytics', label: 'অ্যানালিটিক্স', icon: IconChart },
  { to: '/dashboard/settings', label: 'সেটিংস', icon: IconSettings },
]

function IconSun({ width = 20, height = 20 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  )
}
function IconMoon({ width = 20, height = 20 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  )
}
function IconBell({ width = 20, height = 20 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.7 21a2 2 0 0 1-3.4 0" />
    </svg>
  )
}
function IconHome({ width = 20, height = 20 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9.5 12 3l9 6.5V21a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z" />
    </svg>
  )
}
function IconSend({ width = 20, height = 20 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m22 2-7 20-4-9-9-4z" />
      <path d="M22 2 11 13" />
    </svg>
  )
}
function IconLogout({ width = 20, height = 20 }) {
  return (
    <svg width={width} height={height} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5M21 12H9" />
    </svg>
  )
}

function Logo({ expanded }) {
  return (
    <Link to="/dashboard" className="flex items-center gap-3 px-2" aria-label="SP Wear Shop ড্যাশবোর্ড">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-base font-extrabold text-white">SP</span>
      {expanded && (
        <span className="leading-tight">
          <span className="block text-[15px] font-extrabold text-slate-900 dark:text-white">SP Wear Shop</span>
          <span className="block text-[11px] font-semibold text-slate-400">অ্যাডমিন ড্যাশবোর্ড</span>
        </span>
      )}
    </Link>
  )
}

function SidebarContent({ expanded, onNavigate, user, onLogout }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between px-3 pt-5">
        <Logo expanded={expanded} />
        {expanded && (
          <button type="button" onClick={onNavigate} aria-label="মেনু বন্ধ করুন" className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-white/10">
            <IconX width={18} height={18} />
          </button>
        )}
      </div>

      <nav className="mt-8 flex-1 space-y-1 px-3" aria-label="ড্যাশবোর্ড মেনু">
        {expanded && <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">ড্যাশবোর্ড</p>}
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            title={item.label}
            className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
              isActive
                ? 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-100'
            } ${expanded ? '' : 'justify-center'}`}
          >
            <item.icon width={20} height={20} />
            {expanded && <span>{item.label}</span>}
          </NavLink>
        ))}
        <div className="pt-4">
          {expanded && <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">দোকান</p>}
          <Link to="/" title="দোকানে ফিরুন" className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-100 ${expanded ? '' : 'justify-center'}`}>
            <IconHome width={20} height={20} />
            {expanded && <span>দোকানে ফিরুন</span>}
          </Link>
        </div>
      </nav>

      <div className="space-y-1 border-t border-slate-100 px-3 py-4 dark:border-white/10">
        <NavLink to="/dashboard/settings" title="সেটিংস" className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-100 ${expanded ? '' : 'justify-center'}`}>
          <IconSettings width={20} height={20} />
          {expanded && <span>সেটিংস</span>}
        </NavLink>
        <button type="button" onClick={onLogout} title="লগ আউট" className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-slate-500 hover:bg-slate-100 hover:text-red-600 dark:text-slate-400 dark:hover:bg-white/5 ${expanded ? '' : 'justify-center'}`}>
          <IconLogout width={20} height={20} />
          {expanded && <span>লগ আউট</span>}
        </button>
        <div className={`mt-2 flex items-center gap-3 px-2 ${expanded ? '' : 'justify-center'}`}>
          <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-600 text-sm font-extrabold text-white">
            অ
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500 dark:border-[#0f172a]" />
          </span>
          {expanded && (
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-sm font-bold text-slate-800 dark:text-slate-100">{user?.name || 'অ্যাডমিন'}</span>
              <span className="block truncate text-xs text-slate-400">{user?.email || ''}</span>
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default function DashboardLayout() {
  const { user, login, logout, orders } = useStore()
  const [expanded, setExpanded] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = useState(() => typeof window !== 'undefined' && window.localStorage.getItem('sp-wear-shop-dash-dark') === '1')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()
  const pendingCount = orders.filter((o) => o.status === 'Pending').length

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('sp-wear-shop-dash-dark', dark ? '1' : '0')
  }, [dark])
  useEffect(() => { setMobileOpen(false) }, [location.pathname])

  const isAdmin = user && user.role === 'admin'

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-[#eef2f7] font-sans text-slate-800 dark:bg-[#0b1220] dark:text-slate-200">
        {!isAdmin ? (
          <div className="flex min-h-screen items-center justify-center px-4 py-10">
            <div className="w-full max-w-md rounded-2xl border border-slate-100 bg-white p-7 shadow-[0_1px_3px_rgba(15,23,42,0.08)] sm:p-8 dark:border-white/10 dark:bg-[#131f38]">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-base font-extrabold text-white">SP</span>
                <div>
                  <h1 className="text-xl font-extrabold text-slate-900 dark:text-white">SP Wear Shop ড্যাশবোর্ড</h1>
                  <p className="text-xs font-semibold text-slate-400">শুধু দোকানের অ্যাডমিনের জন্য</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">ড্যাশবোর্ড দেখতে অ্যাডমিন অ্যাকাউন্টে লগ ইন করুন। ডেমো লগইন — লাইভে যাওয়ার আগে পাসওয়ার্ড বদলে নিন।</p>
              <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setError(''); const r = login(email, password); if (!r.ok) setError(r.error); else if (r.user.role !== 'admin') setError('এই অ্যাকাউন্ট অ্যাডমিন নয়।') }}>
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="dash-email">ইমেইল *</label>
                  <input id="dash-email" type="email" className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15 dark:border-white/15 dark:bg-white/5 dark:text-slate-100" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@spwearshop.com" required />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="dash-pass">পাসওয়ার্ড *</label>
                  <input id="dash-pass" type="password" className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15 dark:border-white/15 dark:bg-white/5 dark:text-slate-100" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="পাসওয়ার্ড" required />
                </div>
                {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 dark:bg-red-500/10">{error}</p>}
                <button type="submit" className="w-full rounded-xl bg-violet-600 py-3.5 text-sm font-bold text-white transition hover:bg-violet-700">ড্যাশবোর্ডে ঢুকুন</button>
              </form>
              <p className="mt-5 text-center text-xs text-slate-400">ডেমো: {ADMIN_EMAIL} / admin123</p>
              <p className="mt-2 text-center text-sm"><Link to="/" className="font-bold text-violet-600 hover:text-violet-700">দোকানে ফিরে যান</Link></p>
            </div>
          </div>
        ) : (
          <div className="flex min-h-screen">
            {/* Desktop sidebar: collapsed icon rail, expands to 320px */}
            <aside className={`sticky top-0 hidden h-screen shrink-0 border-r border-slate-200/70 bg-white transition-all duration-200 dark:border-white/10 dark:bg-[#0f172a] lg:block ${expanded ? 'w-80' : 'w-[76px]'}`}>
              <SidebarContent expanded={expanded} onNavigate={() => setExpanded(false)} user={user} onLogout={logout} />
            </aside>

            {/* Mobile sidebar overlay */}
            {mobileOpen && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <div className="absolute inset-0 bg-slate-900/50" onClick={() => setMobileOpen(false)} />
                <aside className="absolute inset-y-0 left-0 w-80 bg-white shadow-xl dark:bg-[#0f172a]">
                  <SidebarContent expanded onNavigate={() => setMobileOpen(false)} user={user} onLogout={logout} />
                </aside>
              </div>
            )}

            <div className="flex min-w-0 flex-1 flex-col">
              {/* Topbar */}
              <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-[#eef2f7]/90 backdrop-blur dark:border-white/10 dark:bg-[#0b1220]/90">
                <div className="flex items-center gap-3 px-4 py-3 sm:px-6">
                  <button type="button" onClick={() => { if (window.innerWidth < 1024) setMobileOpen(true); else setExpanded((v) => !v) }} aria-label="মেনু" className="rounded-xl bg-white p-2.5 text-slate-500 shadow-sm hover:text-violet-700 dark:bg-[#131f38] dark:text-slate-300">
                    <IconMenu width={20} height={20} />
                  </button>
                  <form className="relative hidden min-w-0 flex-1 sm:block sm:max-w-sm" onSubmit={(e) => { e.preventDefault(); if (query.trim()) navigate(`/dashboard/products?q=${encodeURIComponent(query.trim())}`) }}>
                    <IconSearch width={18} height={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="এখানে খুঁজুন..." aria-label="ড্যাশবোর্ডে খুঁজুন" className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15 dark:border-white/10 dark:bg-[#131f38] dark:text-slate-100" />
                  </form>
                  <div className="ml-auto flex items-center gap-2">
                    <button type="button" onClick={() => setDark((v) => !v)} aria-label={dark ? 'লাইট মোড' : 'ডার্ক মোড'} title={dark ? 'লাইট মোড' : 'ডার্ক মোড'} className="relative rounded-full bg-white p-2.5 text-slate-500 shadow-sm hover:text-violet-700 dark:bg-[#131f38] dark:text-amber-300">
                      {dark ? <IconSun width={20} height={20} /> : <IconMoon width={20} height={20} />}
                    </button>
                    <button type="button" onClick={() => navigate('/dashboard/orders')} aria-label="নোটিফিকেশন" title={pendingCount > 0 ? `${pendingCount}টি অর্ডার অপেক্ষমাণ` : 'নোটিফিকেশন'} className="relative rounded-full bg-white p-2.5 text-slate-500 shadow-sm hover:text-violet-700 dark:bg-[#131f38] dark:text-slate-300">
                      <IconBell width={20} height={20} />
                      {pendingCount > 0 && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-pink-500 ring-2 ring-white dark:ring-[#131f38]" />}
                    </button>
                    <button type="button" onClick={() => navigate('/dashboard/analytics')} aria-label="অ্যাপস" title="অ্যানালিটিক্স" className="hidden rounded-full bg-white p-2.5 text-slate-500 shadow-sm hover:text-violet-700 dark:bg-[#131f38] dark:text-slate-300 sm:block">
                      <IconGrid width={20} height={20} />
                    </button>
                    <Link to="/" className="hidden items-center gap-2 rounded-full bg-violet-600 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-violet-700 md:inline-flex">
                      <IconHome width={17} height={17} /> দোকানে ফিরুন
                    </Link>
                  </div>
                </div>
              </header>

              <main className="min-w-0 flex-1 px-4 py-6 sm:px-6">
                <Outlet />
              </main>

              <footer className="border-t border-slate-200/60 px-6 py-4 text-center text-xs text-slate-400 dark:border-white/10 dark:text-slate-500">
                © ২০২৬ SP Wear Shop — অ্যাডমিন ড্যাশবোর্ড (ডেমো)
              </footer>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export { IconSend, IconSun, IconMoon }
