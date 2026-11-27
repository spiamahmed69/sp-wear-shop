// /dashboard/analytics — CRM-style analytics from the shop's OWN data:
// sales bar chart, top products, category share, activity timeline.
// Same honest rule as the overview: real data by default, fixed labelled
// নমুনা data behind a toggle.
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore, ORDER_STATUS_BN } from '../../lib/store'
import { CATEGORIES, fmt } from '../../data/products'
import { Card, DemoToggle, SampleNote, EmptyState, BarChart, Donut, StatusPill } from './shared'
import { SAMPLE_ORDERS, dailySeries, categorySales, topProducts, activeOrders } from './data'

const CATEGORY_NAME = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.name]))
const CAT_COLORS = ['#7c3aed', '#ea580c', '#0ea5e9', '#db2777', '#10b981', '#f59e0b', '#6366f1', '#64748b']

export default function DashboardAnalytics() {
  const { orders, products } = useStore()
  const [demo, setDemo] = useState(false)
  const shown = demo ? SAMPLE_ORDERS : orders

  const bars = useMemo(() => dailySeries(shown, 7), [shown])
  const cats = useMemo(() => categorySales(products, shown), [products, shown])
  const top = useMemo(() => topProducts(products, shown, 5), [products, shown])
  const timeline = useMemo(() => [...shown].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8), [shown])
  const total = activeOrders(shown).reduce((s, o) => s + (o.total || 0) + (o.deliveryCharge || 0), 0)
  const donutParts = cats.map((c, i) => ({ label: CATEGORY_NAME[c.slug] || c.slug, value: c.value, color: CAT_COLORS[i % CAT_COLORS.length] }))

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">অ্যানালিটিক্স</h1>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">বিক্রি, ক্যাটাগরি ও কাস্টমার কার্যক্রমের চিত্র — মোট আয় {fmt(total)}</p>
        </div>
        <DemoToggle on={demo} onChange={setDemo} />
      </div>
      {demo && <SampleNote />}

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Card title="সাপ্তাহিক বিক্রি" sub="গত ৭ দিনের আয় (বাতিল ছাড়া)">
          {total === 0 && !demo ? (
            <EmptyState title="এখনো বিক্রির ডেটা নেই" hint="অর্ডার এলে এখানে দিনভিত্তিক বিক্রির বার চার্ট দেখাবে।" />
          ) : (
            <BarChart series={bars} />
          )}
        </Card>
        <Card title="ক্যাটাগরি অনুযায়ী বিক্রি" sub="আয়ের হিসাব">
          {donutParts.length === 0 ? (
            <EmptyState title="এখনো ক্যাটাগরিভিত্তিক ডেটা নেই" hint="অর্ডার এলে এখানে কোন ক্যাটাগরি কত বিক্রি হয়েছে দেখাবে।" />
          ) : (
            <Donut parts={donutParts} />
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <Card title="সেরা পণ্য (Top Sellers)" sub="বিক্রির সংখ্যা অনুযায়ী" action={<Link to="/dashboard/products" className="text-sm font-bold text-violet-600 hover:text-violet-700">সব পণ্য →</Link>}>
          {top.every((p) => p.sold === 0) ? (
            <EmptyState title="এখনো কোনো পণ্য বিক্রি হয়নি" hint="অর্ডার এলে এখানে সেরা পণ্যগুলোর তালিকা দেখাবে।" />
          ) : (
            <ul className="space-y-4">
              {top.map((p, i) => {
                const max = Math.max(1, ...top.map((t) => t.sold))
                return (
                  <li key={p.id}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold text-slate-700 dark:text-slate-200">#{i + 1} {p.name}</span>
                      <span className="text-slate-500 dark:text-slate-400">{p.sold}টি • {fmt(p.revenue)}</span>
                    </div>
                    <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                      <div className="h-full rounded-full bg-violet-500" style={{ width: `${Math.round((p.sold / max) * 100)}%` }} />
                    </div>
                  </li>
                )
              })}
            </ul>
          )}
        </Card>

        <Card title="কাস্টমার কার্যক্রম" sub="সর্বশেষ অর্ডার আপডেট (টাইমলাইন)">
          {timeline.length === 0 ? (
            <EmptyState title="এখনো কোনো কার্যক্রম নেই" hint="অর্ডার এলে এখানে টাইমলাইনে দেখাবে।" />
          ) : (
            <ol className="relative space-y-5 border-l-2 border-violet-100 pl-5 dark:border-violet-500/20">
              {timeline.map((o) => (
                <li key={o.id} className="relative">
                  <span className="absolute -left-[27px] top-1 h-3 w-3 rounded-full border-2 border-white bg-violet-500 dark:border-[#131f38]" />
                  <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                    {o.id} — {ORDER_STATUS_BN[o.status]}
                  </p>
                  <p className="text-xs text-slate-400">
                    {o.customer.name} • {fmt(o.total + o.deliveryCharge)} • {new Date(o.createdAt).toLocaleString('bn-BD', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}
                  </p>
                  <p className="mt-1"><StatusPill status={o.status} /></p>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>
    </div>
  )
}
