// /dashboard/orders — orders table from the shop's real order store.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore, ORDER_STATUSES, ORDER_STATUS_BN } from '../../lib/store'
import { fmt } from '../../data/products'
import { Card, StatusPill, Donut, EmptyState } from './shared'
import { revenueOf, statusCounts } from './data'

const DONUT_COLORS = { Pending: '#f59e0b', Confirmed: '#0ea5e9', Shipped: '#7c3aed', Delivered: '#10b981', Cancelled: '#94a3b8' }
const STATUS_BN = ORDER_STATUS_BN

export default function DashboardOrders() {
  const { orders, updateOrderStatus } = useStore()
  const [filter, setFilter] = useState('All')
  const [msg, setMsg] = useState('')

  const shown = useMemo(() => (filter === 'All' ? orders : orders.filter((o) => o.status === filter)), [orders, filter])
  const counts = useMemo(() => statusCounts(orders), [orders])
  const revenue = revenueOf(orders)
  const parts = Object.entries(counts).map(([label, value]) => ({ label: STATUS_BN[label], value, color: DONUT_COLORS[label] }))

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">অর্ডার</h1>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">দোকানের সব অর্ডার — স্ট্যাটাস এখান থেকেই বদলানো যায়।</p>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card title="অর্ডারের সারাংশ" sub="স্ট্যাটাস অনুযায়ী" className="xl:col-span-1">
          {orders.length === 0 ? (
            <EmptyState title="এখনো কোনো অর্ডার নেই" hint="দোকান থেকে একটি টেস্ট অর্ডার করলে এখানে দেখাবে।" />
          ) : (
            <Donut parts={parts} />
          )}
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4 text-sm dark:border-white/10">
            <div><p className="text-slate-400">মোট অর্ডার</p><p className="text-lg font-extrabold text-slate-800 dark:text-white">{orders.length}টি</p></div>
            <div><p className="text-slate-400">মোট আয়</p><p className="text-lg font-extrabold text-slate-800 dark:text-white">{fmt(revenue)}</p></div>
          </div>
        </Card>

        <Card
          title={`সব অর্ডার (${shown.length}টি)`}
          className="xl:col-span-2"
          action={
            <select value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="স্ট্যাটাস দিয়ে ছাঁকুন" className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-600 outline-none focus:border-violet-500 dark:border-white/15 dark:bg-[#131f38] dark:text-slate-200">
              <option value="All">সব স্ট্যাটাস</option>
              {ORDER_STATUSES.map((s) => <option key={s} value={s}>{STATUS_BN[s]}</option>)}
            </select>
          }
        >
          {msg && <p className="mb-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{msg}</p>}
          {shown.length === 0 ? (
            <EmptyState title={orders.length === 0 ? 'এখনো কোনো অর্ডার আসেনি' : 'এই স্ট্যাটাসে কোনো অর্ডার নেই'} hint="দোকান থেকে একটি টেস্ট অর্ডার করে দেখুন।" />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-sm">
                <thead>
                  <tr className="border-b text-left text-slate-400 dark:border-white/10">
                    <th className="py-2 pr-2 font-semibold">অর্ডার</th>
                    <th className="py-2 pr-2 font-semibold">কাস্টমার</th>
                    <th className="py-2 pr-2 font-semibold">পণ্য</th>
                    <th className="py-2 pr-2 font-semibold">মোট</th>
                    <th className="py-2 pr-2 font-semibold">স্ট্যাটাস</th>
                    <th className="py-2 font-semibold">বদলান</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((o) => (
                    <tr key={o.id} className="border-b border-slate-50 align-top last:border-0 dark:border-white/5">
                      <td className="py-3 pr-2">
                        <Link to="/track-order" className="font-bold text-violet-600 hover:text-violet-700">{o.id}</Link>
                        <p className="text-xs text-slate-400">{new Date(o.createdAt).toLocaleString('bn-BD', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</p>
                      </td>
                      <td className="py-3 pr-2">
                        <p className="font-semibold text-slate-700 dark:text-slate-200">{o.customer.name}</p>
                        <p className="text-xs text-slate-400">{o.customer.phone}</p>
                      </td>
                      <td className="py-3 pr-2 text-slate-600 dark:text-slate-300">{(o.items || []).map((i) => `${i.name} × ${i.qty}`).join(', ')}</td>
                      <td className="py-3 pr-2 font-extrabold text-slate-800 dark:text-white">{fmt(o.total + o.deliveryCharge)}</td>
                      <td className="py-3 pr-2"><StatusPill status={o.status} /></td>
                      <td className="py-3">
                        <select value={o.status} onChange={(e) => { updateOrderStatus(o.id, e.target.value); setMsg(`${o.id} — স্ট্যাটাস "${STATUS_BN[e.target.value]}" করা হয়েছে।`); setTimeout(() => setMsg(''), 3000) }} aria-label={`${o.id} স্ট্যাটাস বদলান`} className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-xs font-bold outline-none focus:border-violet-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
                          {ORDER_STATUSES.map((s) => <option key={s} value={s}>{STATUS_BN[s]}</option>)}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
