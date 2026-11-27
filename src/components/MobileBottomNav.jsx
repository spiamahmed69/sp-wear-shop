import { NavLink } from 'react-router-dom'
import { useStore } from '../lib/store'
import { IconCart, IconGrid, IconHome, IconUser } from './icons'

// Mobile app-style bottom navigation — ShopMart mobile style.
// Shown only below the lg breakpoint; the active tab is orange with a
// small orange indicator bar on top, like the reference screenshot.
const ITEMS = [
  { to: '/', label: 'হোম', Icon: IconHome, end: true },
  { to: '/shop', label: 'ক্যাটাগরি', Icon: IconGrid },
  { to: '/cart', label: 'কার্ট', Icon: IconCart, badge: true },
  { to: '/my-account', label: 'অ্যাকাউন্ট', Icon: IconUser },
]

export default function MobileBottomNav() {
  const { cartCount } = useStore()
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-gray-200 rounded-t-2xl shadow-[0_-2px_12px_rgba(0,0,0,0.08)]" aria-label="অ্যাপ ন্যাভিগেশন">
      <div className="grid grid-cols-4">
        {ITEMS.map((item) => {
          const Ico = item.Icon
          return (
            <NavLink
              key={item.to + item.label}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `relative flex flex-col items-center gap-0.5 py-2.5 text-[12px] font-semibold ${isActive ? 'text-[#ea580c]' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {({ isActive }) => (
                <>
                  {isActive && <span className="absolute -top-px left-1/2 -translate-x-1/2 w-10 h-[3px] rounded-full bg-[#ea580c]" />}
                  <span className="relative">
                    <Ico width={22} height={22} />
                    {item.badge && cartCount > 0 && (
                      <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-[#ea580c] text-white text-[10px] font-bold flex items-center justify-center">{cartCount}</span>
                    )}
                  </span>
                  {item.label}
                </>
              )}
            </NavLink>
          )
        })}
      </div>
    </nav>
  )
}
