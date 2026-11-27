import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useStore, ORDER_STATUS_BN } from '../../lib/store'
import {
  IconBell, IconBox, IconCart, IconCash, IconGift, IconGrid, IconHeart,
  IconHelp, IconInfo, IconList, IconLock, IconLogOut, IconPhone, IconPin,
  IconShield, IconStar, IconTag, IconTruck, IconUndo, IconUser,
} from '../../components/icons'

// My Account dashboard menu — the full list the user asked for.
// Internal pages live under /my-account/*; Track Order, Cart, Help and
// Contact open their existing pages; Logout signs out.
export const ACCOUNT_MENU = [
  { key: 'dashboard', label: 'Dashboard', to: '/my-account', end: true, Icon: IconGrid },
  { key: 'orders', label: 'My Orders', to: '/my-account/orders', Icon: IconBox },
  { key: 'track', label: 'Track Order', to: '/track-order', Icon: IconTruck, external: true },
  { key: 'history', label: 'Order History', to: '/my-account/history', Icon: IconList },
  { key: 'wishlist', label: 'My Wishlist', to: '/my-account/wishlist', Icon: IconHeart },
  { key: 'cart', label: 'My Cart', to: '/cart', Icon: IconCart, external: true },
  { key: 'reviews', label: 'My Reviews & Ratings', to: '/my-account/reviews', Icon: IconStar },
  { key: 'coupons', label: 'My Coupons', to: '/my-account/coupons', Icon: IconTag },
  { key: 'rewards', label: 'My Rewards / Points', to: '/my-account/rewards', Icon: IconGift },
  { key: 'returns', label: 'Return & Refund Requests', to: '/my-account/returns', Icon: IconUndo },
  { key: 'profile', label: 'Personal Information', to: '/my-account/profile', Icon: IconUser },
  { key: 'addresses', label: 'My Addresses', to: '/my-account/addresses', Icon: IconPin },
  { key: 'payments', label: 'Payment Methods', to: '/my-account/payments', Icon: IconCash },
  { key: 'notifications', label: 'Notifications', to: '/my-account/notifications', Icon: IconBell, badge: 'notifications' },
  { key: 'password', label: 'Change Password', to: '/my-account/password', Icon: IconLock },
  { key: 'security', label: 'Login & Security', to: '/my-account/security', Icon: IconShield },
  { key: 'help', label: 'Help & Support', to: '/faq', Icon: IconHelp, external: true },
  { key: 'contact', label: 'Contact Us', to: '/contact', Icon: IconPhone, external: true },
]

export function myOrdersFor(user, orders) {
  if (!user) return []
  return user.role === 'admin' ? orders : orders.filter((o) => o.customer.email === user.email)
}

export function buildNotifications(user, orders, returns) {
  const mine = myOrdersFor(user, orders)
  const notes = mine.map((o) => ({
    id: `order-${o.id}`,
    title: `অর্ডার ${o.id} — ${ORDER_STATUS_BN[o.status] || o.status}`,
    text: `${o.items.map((i) => i.name).join(', ')} • ${o.items.length}টি পণ্য`,
    date: o.createdAt,
  }))
  returns.forEach((r) => {
    notes.push({
      id: `return-${r.id}`,
      title: `রিটার্ন অনুরোধ ${r.id} — ${r.status === 'Pending' ? 'অপেক্ষমাণ' : r.status}`,
      text: `অর্ডার ${r.orderId} • ${r.reason}`,
      date: r.createdAt,
    })
  })
  notes.push({
    id: 'welcome',
    title: 'SP Wear Shop-এ স্বাগতম!',
    text: 'অর্ডার, কুপন আর পয়েন্ট — সবকিছু এখান থেকেই দেখতে পারবেন।',
    date: new Date().toISOString(),
  })
  return notes.sort((a, b) => new Date(b.date) - new Date(a.date))
}

export function useAccountNotifications() {
  const { user, orders, returns, readNotifications } = useStore()
  const notes = buildNotifications(user, orders, returns)
  const unread = notes.filter((n) => !readNotifications.includes(n.id)).length
  return { notes, unread }
}

function MenuList({ onNavigate }) {
  const { unread } = useAccountNotifications()
  return (
    <ul className="py-2">
      {ACCOUNT_MENU.map((item) => {
        const Ico = item.Icon
        const badge = item.badge === 'notifications' && unread > 0 ? (
          <span className="ml-auto min-w-[20px] h-5 px-1.5 rounded-full bg-[#ea580c] text-white text-[11px] font-bold flex items-center justify-center">{unread}</span>
        ) : null
        const inner = (<><Ico width={19} height={19} className="shrink-0 text-gray-500" /><span className="flex-1">{item.label}</span>{badge}</>)
        const cls = ({ isActive }) => `flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-[15px] font-semibold ${isActive ? 'bg-orange-50 text-[#ea580c]' : 'text-gray-700 hover:bg-gray-50'}`
        return (
          <li key={item.key}>
            {item.external ? (
              <Link to={item.to} onClick={onNavigate} className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-[15px] font-semibold text-gray-700 hover:bg-gray-50">{inner}</Link>
            ) : (
              <NavLink to={item.to} end={item.end} onClick={onNavigate} className={cls}>{inner}</NavLink>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export default function AccountLayout() {
  const { user, logout } = useStore()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  if (!user) {
    return (
      <div className="fade-in max-w-md mx-auto px-4 py-14 text-center">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
          <h1 className="text-2xl font-bold text-gray-900">আমার অ্যাকাউন্ট</h1>
          <p className="text-gray-500 mt-2">ড্যাশবোর্ড, অর্ডার ও অ্যাকাউন্ট দেখতে প্রথমে লগ ইন করুন।</p>
          <Link to="/login" className="btn-orange px-6 py-3 text-sm mt-5 inline-flex">লগ ইন করুন</Link>
          <p className="text-sm text-gray-500 mt-4">অ্যাকাউন্ট নেই? <Link to="/signup" className="text-[#ea580c] font-bold">অ্যাকাউন্ট খুলুন</Link></p>
        </div>
      </div>
    )
  }

  const doLogout = () => { logout(); navigate('/') }
  const initial = (user.name || user.email || '?').trim().charAt(0).toUpperCase()

  return (
    <div className="fade-in max-w-[1300px] mx-auto px-4 py-6 sm:py-8">
      <div className="grid lg:grid-cols-[280px_1fr] gap-6 items-start">
        {/* Sidebar — desktop */}
        <aside className="hidden lg:block bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden lg:sticky lg:top-[140px]">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100 bg-orange-50/60">
            <span className="w-11 h-11 rounded-full bg-[#f97316] text-white flex items-center justify-center text-lg font-bold shrink-0">{initial}</span>
            <div className="min-w-0">
              <p className="font-bold text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
              {user.role === 'admin' && <p className="text-xs font-bold text-[#ea580c]">অ্যাডমিন অ্যাকাউন্ট</p>}
            </div>
          </div>
          <MenuList />
          <div className="border-t border-gray-100 p-2">
            {user.role === 'admin' && (
              <Link to="/admin" className="flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-[15px] font-semibold text-gray-700 hover:bg-gray-50">
                <IconGrid width={19} height={19} className="shrink-0 text-gray-500" /><span className="flex-1">অ্যাডমিন প্যানেল</span>
              </Link>
            )}
            <button onClick={doLogout} className="w-full flex items-center gap-3 px-4 py-2.5 mx-2 rounded-lg text-[15px] font-semibold text-red-600 hover:bg-red-50 text-left" style={{ width: 'calc(100% - 16px)' }}>
              <IconLogOut width={19} height={19} className="shrink-0" /><span className="flex-1">Logout</span>
            </button>
          </div>
        </aside>

        {/* Mobile: profile strip + scrollable menu chips */}
        <div className="lg:hidden -mx-4 px-4">
          <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl shadow-sm px-4 py-3">
            <span className="w-10 h-10 rounded-full bg-[#f97316] text-white flex items-center justify-center font-bold shrink-0">{initial}</span>
            <div className="min-w-0 flex-1">
              <p className="font-bold text-gray-900 truncate">{user.name}</p>
              <p className="text-xs text-gray-500 truncate">{user.email}</p>
            </div>
            <button onClick={doLogout} aria-label="লগ আউট" className="w-10 h-10 rounded-md text-red-600 flex items-center justify-center hover:bg-red-50 shrink-0">
              <IconLogOut width={20} height={20} />
            </button>
          </div>
          <nav className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1" aria-label="অ্যাকাউন্ট মেনু">
            {ACCOUNT_MENU.map((item) => {
              const active = item.end ? pathname === item.to : pathname === item.to || pathname.startsWith(item.to + '/')
              return (
                <Link key={item.key} to={item.to} className={`shrink-0 px-3.5 py-2 rounded-full text-sm font-bold border ${active ? 'bg-[#f97316] text-white border-[#f97316]' : 'bg-white text-gray-700 border-gray-200'}`}>
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
