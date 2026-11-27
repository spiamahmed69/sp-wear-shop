import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { StoreProvider, useStore } from './lib/store'
import Header from './components/Header'
import Footer from './components/Footer'
import MobileBottomNav from './components/MobileBottomNav'
import BackToTop from './components/BackToTop'
import CartDrawer from './components/CartDrawer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Category from './pages/Category'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import TrackOrder from './pages/TrackOrder'
import AccountLayout from './pages/account/AccountLayout'
import { AccountOverview, AccountOrders } from './pages/account/sections-orders'
import { AccountWishlist, AccountReviews, AccountCoupons, AccountRewards, AccountReturns } from './pages/account/sections-shop'
import { AccountProfile, AccountAddresses, AccountPayments, AccountNotifications, AccountPassword, AccountSecurity } from './pages/account/sections-settings'
import { Login, Signup } from './pages/Auth'
import About from './pages/About'
import Contact from './pages/Contact'
import Faq from './pages/Faq'
import ReturnPolicy from './pages/ReturnPolicy'
import Checkout from './pages/Checkout'
import Admin from './pages/Admin'
import DashboardLayout from './pages/dashboard/DashboardLayout'
import DashboardHome from './pages/dashboard/DashboardHome'
import DashboardOrders from './pages/dashboard/DashboardOrders'
import DashboardProducts from './pages/dashboard/DashboardProducts'
import DashboardCustomers from './pages/dashboard/DashboardCustomers'
import DashboardAnalytics from './pages/dashboard/DashboardAnalytics'
import DashboardSettings from './pages/dashboard/DashboardSettings'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export function AppRoutes() {
  const { cartOpen, closeCart, openCart } = useStore()
  const { pathname } = useLocation()
  // The LineOne-style dashboard is a separate section with its own shell
  // (sidebar + topbar) — the storefront header/footer must NOT appear there.
  if (pathname === '/dashboard' || pathname.startsWith('/dashboard/')) {
    return (
      <>
        <ScrollToTop />
        <BackToTop />
        <Routes>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardHome />} />
            <Route path="orders" element={<DashboardOrders />} />
            <Route path="products" element={<DashboardProducts />} />
            <Route path="customers" element={<DashboardCustomers />} />
            <Route path="analytics" element={<DashboardAnalytics />} />
            <Route path="settings" element={<DashboardSettings />} />
          </Route>
        </Routes>
      </>
    )
  }
  return (
    <>
      <ScrollToTop />
      <Header onCartOpen={openCart} />
      {/* Bottom padding keeps the footer clear of the mobile app nav bar */}
      <div className="pb-[68px] lg:pb-0">
        <main id="main" className="min-h-[60vh]">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/category/:slug" element={<Category />} />
          <Route path="/product/:slug" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/track-order" element={<TrackOrder />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/my-account" element={<AccountLayout />}>
            <Route index element={<AccountOverview />} />
            <Route path="orders" element={<AccountOrders />} />
            <Route path="history" element={<AccountOrders history />} />
            <Route path="wishlist" element={<AccountWishlist />} />
            <Route path="reviews" element={<AccountReviews />} />
            <Route path="coupons" element={<AccountCoupons />} />
            <Route path="rewards" element={<AccountRewards />} />
            <Route path="returns" element={<AccountReturns />} />
            <Route path="profile" element={<AccountProfile />} />
            <Route path="addresses" element={<AccountAddresses />} />
            <Route path="payments" element={<AccountPayments />} />
            <Route path="notifications" element={<AccountNotifications />} />
            <Route path="password" element={<AccountPassword />} />
            <Route path="security" element={<AccountSecurity />} />
          </Route>
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/return-policy" element={<ReturnPolicy />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
        <Footer />
      </div>
      <MobileBottomNav />
      <BackToTop />
      <CartDrawer open={cartOpen} onClose={closeCart} />
    </>
  )
}

function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <h1 className="text-3xl font-bold text-gray-900">পেজটি পাওয়া যায়নি</h1>
      <p className="text-gray-500 mt-2">আপনি যে পেজটি খুঁজছেন সেটি নেই বা সরিয়ে ফেলা হয়েছে।</p>
      <a href="/" className="btn-orange px-5 py-2.5 text-sm mt-4 inline-flex">হোমে ফিরে যান</a>
    </div>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </StoreProvider>
  )
}
