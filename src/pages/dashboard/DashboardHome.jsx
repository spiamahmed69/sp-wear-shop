// /dashboard — overview, LineOne Banking v1 layout, SP Wear Shop's OWN data.
// Stat cards are computed from real orders in the store. When there are no
// orders yet they honestly show ৳0; the "নমুনা ডেটা" toggle previews the
// layout with fixed, clearly-labelled sample orders (never randomised,
// never presented as real).
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore, ORDER_STATUS_BN } from '../../lib/store'
import { CATEGORIES, fmt } from '../../data/products'
import { IconCash, IconTruck, IconChart, IconStar } from '../../components/icons'
import { Card, StatCard, DemoToggle, SampleNote, EmptyState, StatusPill, LineChart, fmt as fmt2 } from './shared'
import { IconSend } from './DashboardLayout'
import { SAMPLE_ORDERS, revenueOf, deliveryCostOf, upcomingOf, pctChange, dailySeries, topProducts } from './data'

const CATEGORY_NAME = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.name]))

function pctChip(pct) {
  if (pct === null) return { text: 'নতুন', tone: 'blue' }
  if (pct === 0) return { text: '±0%', tone: 'slate' }
  return { text: `${pct > 0 ? '+' : ''}${pct}%`, tone: pct > 0 ? 'green' : 'pink' }
}

export default function DashboardHome() {
  const { orders, products, settings } = useStore()
  const [demo, setDemo] = useState(false)
  const [payTo, setPayTo] = useState('')
  const [payAmount, setPayAmount] = useState('')
  const [payMsg, setPayMsg] = useState('')

  const shown = demo ? SAMPLE_ORDERS : orders
  const revenue = revenueOf(shown)
  const expense = deliveryCostOf(shown)
  const upcoming = upcomingOf(shown)
  const saving = revenue - expense
  const changes = useMemo(() => ({
    revenue: pctChange(shown, (o) => (o.status !== 'Cancelled' ? (o.total || 0) + (o.deliveryCharge || 0) : 0)),
    expense: pctChange(shown, (o) => (o.status !== 'Cancelled' ? o.deliveryCharge || 0 : 0)),
    upcoming: pctChange(shown, (o) => (o.status === 'Pending' || o.status === 'Confirmed' ? (o.total || 0) + (o.deliveryCharge || 0) : 0)),
    saving: pctChange(shown, (o) => (o.status !== 'Cancelled' ? o.total || 0 : 0)),
  }), [shown])
  const series = useMemo(() => dailySeries(shown, 14), [shown])
  const top = useMemo(() => topProducts(products, shown, 5), [products, shown])
  const recent = shown.slice(0, 6)
  const activity = useMemo(() => [...shown].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5), [shown])

  const revChip = pctChip(changes.revenue)
  const expChip = pctChip(changes.expense)
  const upChip = pctChip(changes.upcoming)
  const savChip = pctChip(changes.saving)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">ড্যাশবোর্ড</h1>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
            {new Date().toLocaleDateString('bn-BD', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} — {settings.shopName}
          </p>
        </div>
        <DemoToggle on={demo} onChange={setDemo} />
      </div>
      {demo && <SampleNote />}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="আয় (Income)" value={fmt(revenue)} chip={revChip.text} chipTone={revChip.tone} sub={`গত ৭ দিনের তুলনায় • ${shown.length}টি অর্ডার`} icon={<IconCash width={18} height={18} />} />
        <StatCard label="খরচ (ডেলিভারি)" value={fmt(expense)} chip={expChip.text} chipTone={expChip.tone} sub="বাতিল ছাড়া অর্ডারের ডেলিভারি চার্জ" icon={<IconTruck width={18} height={18} />} />
        <StatCard label="আসন্ন (Upcoming)" value={fmt(upcoming)} chip={upChip.text} chipTone={upChip.tone} sub="অপেক্ষমাণ + নিশ্চিত অর্ডার" icon={<IconChart width={18} height={18} />} />
        <StatCard label="সঞ্চয় (Saving)" value={fmt(saving)} chip={savChip.text} chipTone={savChip.tone} sub="আয় থেকে ডেলিভারি খরচ বাদে" icon={<IconStar width={18} height={18} />} />
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card title="বিক্রির ইতিহাস" sub="গত ১৪ দিনের আয় (বাতিল ছাড়া)" className="xl:col-span-2" action={<Link to="/dashboard/analytics" className="text-sm font-bold text-violet-600 hover:text-violet-700">বিস্তারিত →</Link>}>
          {revenue === 0 && !demo ? (
            <EmptyState title="এখনো কোনো বিক্রি নেই" hint="দোকান থেকে একটি টেস্ট অর্ডার করলে এখানে চার্ট দেখাবে। উপরে নমুনা ডেটা টগল করে চার্টের নমুনা দেখতে পারেন।" />
          ) : (
            <LineChart series={series} />
          )}
        </Card>

        {/* Shop balance card — LineOne's purple Visa card, SP Wear Shop branded */}
        <div className="flex flex-col gap-5">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-violet-500 to-indigo-600 p-5 text-white shadow-[0_8px_24px_rgba(124,58,237,0.35)]">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-violet-200">দোকানের ব্যালান্স</p>
                <p className="mt-2 text-3xl font-extrabold tracking-tight">{fmt(saving)}</p>
              </div>
              <span className="rounded-lg bg-white/20 px-2.5 py-1 text-sm font-extrabold">SP</span>
            </div>
            <p className="mt-5 font-mono text-sm tracking-[0.2em] text-violet-100">SPW •••• •••• 2026</p>
            <div className="mt-4 flex items-end justify-between text-xs">
              <div>
                <p className="text-violet-200">দোকান</p>
                <p className="font-bold">{settings.shopName}</p>
              </div>
              <div className="text-right">
                <p className="text-violet-200">মোট আয়</p>
                <p className="font-bold">{fmt(revenue)}</p>
              </div>
            </div>
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-12 -left-6 h-28 w-28 rounded-full bg-white/10" />
          </div>
          <Card title="সাম্প্রতিক কার্যক্রম" sub="সর্বশেষ অর্ডার আপডেট">
            {activity.length === 0 ? (
              <p className="text-sm text-slate-400">এখনো কোনো কার্যক্রম নেই।</p>
            ) : (
              <ul className="space-y-3">
                {activity.map((o) => (
                  <li key={o.id} className="flex items-start gap-3">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-violet-500" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                        {o.id} — {ORDER_STATUS_BN[o.status]}
                      </p>
                      <p className="text-xs text-slate-400">{o.customer.name} • {new Date(o.createdAt).toLocaleString('bn-BD', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</p>
                    </div>
                    <span className="ml-auto shrink-0 text-sm font-bold text-slate-800 dark:text-white">{fmt2(o.total + o.deliveryCharge)}</span>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Card title="সাম্প্রতিক অর্ডার" sub="সবচেয়ে নতুন অর্ডারগুলো" className="xl:col-span-2" action={<Link to="/dashboard/orders" className="text-sm font-bold text-violet-600 hover:text-violet-700">সব দেখুন →</Link>}>
          {recent.length === 0 ? (
            <EmptyState title="এখনো কোনো অর্ডার আসেনি" hint="দোকান থেকে একটি টেস্ট অর্ডার করে দেখুন — এখানে সঙ্গে সঙ্গে দেখাবে।" />
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-white/5">
              {recent.map((o) => (
                <li key={o.id} className="flex flex-wrap items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-extrabold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                    {o.customer.name.trim().charAt(0)}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-slate-800 dark:text-slate-100">{o.customer.name} <span className="font-normal text-slate-400">• {o.id}</span></p>
                    <p className="text-xs text-slate-400">{new Date(o.createdAt).toLocaleDateString('bn-BD', { day: 'numeric', month: 'short', year: 'numeric' })} • {(o.items || []).length}টি পণ্য</p>
                  </div>
                  <StatusPill status={o.status} />
                  <span className="w-24 text-right text-sm font-extrabold text-slate-800 dark:text-white">{fmt2(o.total + o.deliveryCharge)}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Payout / Send Money panel — demo only, no real money moves */}
        <Card title="টাকা পাঠান (পেআউট)" sub="ডেমো — আসল টাকা যাবে না">
          <form onSubmit={(e) => { e.preventDefault(); if (!payTo || !payAmount) return; setPayMsg(`${payTo} কে ৳${Number(payAmount).toLocaleString('en-US')} পাঠানোর ডেমো অনুরোধ নেওয়া হয়েছে। আসল টাকা পাঠানো হয়নি।`); setPayTo(''); setPayAmount('') }} className="space-y-3">
            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="pay-to">প্রাপক</label>
              <select id="pay-to" value={payTo} onChange={(e) => setPayTo(e.target.value)} className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-violet-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-100">
                <option value="">বেছে নিন</option>
                <option value="সাপ্লায়ার — কাপড়ের পাইকারি">সাপ্লায়ার — কাপড়ের পাইকারি</option>
                <option value="কুরিয়ার পার্টনার">কুরিয়ার পার্টনার</option>
                <option value="দোকানের ভাড়া">দোকানের ভাড়া</option>
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="pay-amount">পরিমাণ (৳)</label>
              <input id="pay-amount" type="number" min="1" value={payAmount} onChange={(e) => setPayAmount(e.target.value)} placeholder="যেমন: 5000" className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-violet-500 dark:border-white/15 dark:bg-white/5 dark:text-slate-100" />
            </div>
            <div className="flex justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-sm dark:bg-white/5">
              <span className="text-slate-500 dark:text-slate-400">কমিশন</span>
              <b className="text-slate-800 dark:text-white">৳০</b>
            </div>
            <button type="submit" className="flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 py-3 text-sm font-bold text-white transition hover:bg-violet-700">
              <IconSend width={17} height={17} /> টাকা পাঠান
            </button>
            {payMsg && <p className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{payMsg}</p>}
          </form>
        </Card>
      </div>

      <Card title="সবচেয়ে বেশি বিক্রি" sub="অর্ডারের হিসাব থেকে" action={<Link to="/dashboard/products" className="text-sm font-bold text-violet-600 hover:text-violet-700">সব পণ্য →</Link>}>
        {top.every((p) => p.sold === 0) ? (
          <EmptyState title="এখনো কোনো পণ্য বিক্রি হয়নি" hint="অর্ডার এলে এখানে সবচেয়ে বেশি বিক্রি হওয়া পণ্যগুলো দেখাবে।" />
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {top.map((p, i) => (
              <li key={p.id} className="rounded-xl border border-slate-100 p-4 dark:border-white/10">
                <p className="text-xs font-bold text-violet-600">#{i + 1} • {CATEGORY_NAME[p.category] || p.category}</p>
                <p className="mt-1 truncate font-bold text-slate-800 dark:text-slate-100">{p.name}</p>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{p.sold}টি বিক্রি • {fmt(p.revenue)}</p>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
