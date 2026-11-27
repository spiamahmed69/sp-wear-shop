// /dashboard/customers — customers derived from the shop's real orders
// (unique by phone). With no orders yet the page honestly says so; the
// নমুনা toggle previews the layout with sample customers.
import { useMemo, useState } from 'react'
import { useStore } from '../../lib/store'
import { fmt } from '../../data/products'
import { Card, DemoToggle, SampleNote, EmptyState } from './shared'
import { SAMPLE_ORDERS, customersFromOrders } from './data'

export default function DashboardCustomers() {
  const { orders } = useStore()
  const [demo, setDemo] = useState(false)
  const shown = demo ? SAMPLE_ORDERS : orders
  const customers = useMemo(() => customersFromOrders(shown), [shown])
  const totalSpent = customers.reduce((s, c) => s + c.spent, 0)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">কাস্টমার</h1>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">অর্ডার করা কাস্টমারদের তালিকা — ফোন নম্বর অনুযায়ী।</p>
        </div>
        <DemoToggle on={demo} onChange={setDemo} />
      </div>
      {demo && <SampleNote />}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#131f38] dark:shadow-none">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">মোট কাস্টমার</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{customers.length} জন</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#131f38] dark:shadow-none">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">মোট খরচ (সবাই মিলিয়ে)</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{fmt(totalSpent)}</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#131f38] dark:shadow-none">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">গড় খরচ / কাস্টমার</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{fmt(customers.length ? Math.round(totalSpent / customers.length) : 0)}</p>
        </div>
        <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#131f38] dark:shadow-none">
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">সবচেয়ে বেশি অর্ডার</p>
          <p className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{customers.length ? `${Math.max(...customers.map((c) => c.orders))}টি` : '—'}</p>
        </div>
      </div>

      <Card title={`সব কাস্টমার (${customers.length} জন)`}>
        {customers.length === 0 ? (
          <EmptyState title="এখনো কোনো কাস্টমার নেই" hint="প্রথম অর্ডার এলেই এখানে কাস্টমারের নাম, ফোন ও খরচের হিসাব দেখাবে।" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b text-left text-slate-400 dark:border-white/10">
                  <th className="py-2 pr-2 font-semibold">কাস্টমার</th>
                  <th className="py-2 pr-2 font-semibold">জেলা</th>
                  <th className="py-2 pr-2 font-semibold">অর্ডার</th>
                  <th className="py-2 pr-2 font-semibold">মোট খরচ</th>
                  <th className="py-2 font-semibold">সর্বশেষ অর্ডার</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr key={c.phone} className="border-b border-slate-50 last:border-0 dark:border-white/5">
                    <td className="py-3 pr-2">
                      <span className="flex items-center gap-2">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-extrabold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">{c.name.trim().charAt(0)}</span>
                        <span>
                          <span className="block font-bold text-slate-800 dark:text-slate-100">{c.name}</span>
                          <span className="block text-xs text-slate-400">{c.phone}</span>
                        </span>
                      </span>
                    </td>
                    <td className="py-3 pr-2 text-slate-600 dark:text-slate-300">{c.district || '—'}</td>
                    <td className="py-3 pr-2 font-bold text-slate-800 dark:text-white">{c.orders}টি</td>
                    <td className="py-3 pr-2 font-extrabold text-violet-700 dark:text-violet-300">{fmt(c.spent)}</td>
                    <td className="py-3 text-slate-500 dark:text-slate-400">{c.lastAt ? new Date(c.lastAt).toLocaleDateString('bn-BD', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}
