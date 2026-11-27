import { Link } from 'react-router-dom'
import { useStore, ORDER_STATUS_BN } from '../lib/store'
import { fmt } from '../data/products'

export default function Account() {
  const { user, logout, orders } = useStore()

  if (!user) {
    return (
      <div className="fade-in max-w-md mx-auto px-4 py-14 text-center">
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-8">
          <h1 className="text-2xl font-bold text-gray-900">আমার অ্যাকাউন্ট</h1>
          <p className="text-gray-500 mt-2">অর্ডার ও অ্যাকাউন্ট দেখতে প্রথমে লগ ইন করুন।</p>
          <Link to="/login" className="btn-orange px-6 py-3 text-sm mt-5 inline-flex">লগ ইন করুন</Link>
          <p className="text-sm text-gray-500 mt-4">অ্যাকাউন্ট নেই? <Link to="/signup" className="text-[#ea580c] font-bold">অ্যাকাউন্ট খুলুন</Link></p>
        </div>
      </div>
    )
  }

  const myOrders = user.role === 'admin' ? orders : orders.filter((o) => o.customer.email === user.email)
  return (
    <div className="fade-in max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900">আমার অ্যাকাউন্ট</h1>
        <p className="mt-2 text-gray-600">নাম: <b>{user.name}</b></p>
        <p className="text-gray-600">ইমেইল: {user.email}</p>
        {user.role === 'admin' && (
          <p className="mt-3 bg-orange-50 border border-orange-100 text-[#ea580c] font-semibold rounded-lg px-4 py-3 text-sm">
            আপনি অ্যাডমিন হিসেবে লগইন করেছেন। <Link to="/admin" className="underline font-bold">অ্যাডমিন প্যানেল খুলুন</Link>
          </p>
        )}
        <button onClick={logout} className="btn-outline px-5 py-2.5 text-sm mt-5">লগ আউট</button>

        <h2 className="text-lg font-bold mt-8 mb-3">আমার অর্ডার ({myOrders.length}টি)</h2>
        {myOrders.length === 0 ? (
          <p className="text-gray-500">এখনো কোনো অর্ডার নেই। <Link to="/shop" className="text-[#ea580c] font-bold">কেনাকাটা করুন</Link></p>
        ) : (
          <ul className="space-y-3">
            {myOrders.map((o) => (
              <li key={o.id} className="border border-gray-100 rounded-lg p-4 flex flex-wrap justify-between gap-2">
                <div>
                  <p className="font-bold">{o.id}</p>
                  <p className="text-sm text-gray-500">{o.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#ea580c]">{fmt(o.total + o.deliveryCharge)}</p>
                  <p className="text-sm text-gray-500">{ORDER_STATUS_BN[o.status]}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
