// /dashboard/products — product management, LineOne-styled.
// Same data operations as /admin (add/update/delete/reset) via useStore.
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useStore } from '../../lib/store'
import { CATEGORIES, fmt } from '../../data/products'
import { ProductTile } from '../../components/ProductCard'
import { IconEdit, IconTrash } from '../../components/icons'
import { Card, EmptyState } from './shared'

const GRADIENTS = [
  { label: 'কমলা', value: ['#f97316', '#fdba74'] },
  { label: 'নীল', value: ['#1e3a8a', '#60a5fa'] },
  { label: 'গোলাপি', value: ['#9d174d', '#f472b6'] },
  { label: 'সবুজ', value: ['#14532d', '#4ade80'] },
  { label: 'বেগুনি', value: ['#5b21b6', '#c4b5fd'] },
  { label: 'ধূসর', value: ['#111827', '#9ca3af'] },
]
const CATEGORY_NAME = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.name]))

const inputCls = 'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-800 outline-none focus:border-violet-500 focus:ring-4 focus:ring-violet-500/15 dark:border-white/15 dark:bg-white/5 dark:text-slate-100'
const labelCls = 'mb-1.5 block text-sm font-bold text-slate-700 dark:text-slate-200'

export default function DashboardProducts() {
  const { products, addProduct, updateProduct, deleteProduct, resetProducts } = useStore()
  const [params, setParams] = useSearchParams()
  const q = (params.get('q') || '').trim()
  const [cat, setCat] = useState('all')
  const [editing, setEditing] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [newForm, setNewForm] = useState({ name: '', category: 'mens', price: 1000, oldPrice: 1200, stock: 'স্টকে আছে', desc: '', grad: 0 })
  const [msg, setMsg] = useState('')

  const flash = (m) => { setMsg(m); setTimeout(() => setMsg(''), 3000) }
  const shown = useMemo(() => products.filter((p) => {
    if (cat !== 'all' && p.category !== cat) return false
    if (q && !`${p.name} ${CATEGORY_NAME[p.category] || ''}`.toLowerCase().includes(q.toLowerCase())) return false
    return true
  }), [products, cat, q])

  const startEdit = (pr) => { setEditing(pr.id); setEditForm({ name: pr.name, category: pr.category, price: pr.price, oldPrice: pr.oldPrice, stock: pr.stock, desc: pr.desc }) }
  const saveEdit = (pr) => {
    updateProduct(pr.id, { name: editForm.name, category: editForm.category, price: Number(editForm.price) || pr.price, oldPrice: Number(editForm.oldPrice) || pr.oldPrice, stock: editForm.stock, desc: editForm.desc })
    setEditing(null)
    flash('পণ্য আপডেট হয়েছে।')
  }
  const submitNew = (e) => {
    e.preventDefault()
    if (!newForm.name.trim()) return
    const g = GRADIENTS[newForm.grad] || GRADIENTS[0]
    addProduct({ name: newForm.name.trim(), category: newForm.category, stock: newForm.stock, desc: newForm.desc || 'মানসম্মত পোশাক — যত্নে তৈরি।', price: Number(newForm.price) || 1000, oldPrice: Number(newForm.oldPrice) || Number(newForm.price) || 1000, colors: g.value, short: newForm.name.trim().split(' ')[0], reviews: 0 })
    setNewForm({ name: '', category: 'mens', price: 1000, oldPrice: 1200, stock: 'স্টকে আছে', desc: '', grad: 0 })
    flash('নতুন পণ্য যোগ হয়েছে।')
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">পণ্য</h1>
          <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{products.length}টি পণ্য — দাম, স্টক ও বিবরণ এখান থেকে বদলানো যায়।</p>
        </div>
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="ক্যাটাগরি দিয়ে ছাঁকুন" className="rounded-full border border-slate-200 bg-white px-3 py-2 text-sm font-bold text-slate-600 outline-none focus:border-violet-500 dark:border-white/15 dark:bg-[#131f38] dark:text-slate-200">
          <option value="all">সব ক্যাটাগরি</option>
          {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      {q && (
        <p className="text-sm text-slate-500 dark:text-slate-400">
          “{q}” এর ফলাফল — <button type="button" onClick={() => setParams({})} className="font-bold text-violet-600">খোঁজ মুছুন</button>
        </p>
      )}
      {msg && <p className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{msg}</p>}

      <Card title="নতুন পণ্য যোগ করুন">
        <form onSubmit={submitNew} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div><label className={labelCls}>পণ্যের নাম *</label><input className={inputCls} value={newForm.name} onChange={(e) => setNewForm({ ...newForm, name: e.target.value })} placeholder="যেমন: প্রিমিয়াম কটন শার্ট" required /></div>
          <div><label className={labelCls}>ক্যাটাগরি</label><select className={inputCls} value={newForm.category} onChange={(e) => setNewForm({ ...newForm, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></div>
          <div><label className={labelCls}>দাম (৳)</label><input type="number" min="1" className={inputCls} value={newForm.price} onChange={(e) => setNewForm({ ...newForm, price: e.target.value })} /></div>
          <div><label className={labelCls}>আগের দাম (৳)</label><input type="number" min="0" className={inputCls} value={newForm.oldPrice} onChange={(e) => setNewForm({ ...newForm, oldPrice: e.target.value })} /></div>
          <div><label className={labelCls}>স্টক</label><input className={inputCls} value={newForm.stock} onChange={(e) => setNewForm({ ...newForm, stock: e.target.value })} /></div>
          <div><label className={labelCls}>রং (টাইল)</label><select className={inputCls} value={newForm.grad} onChange={(e) => setNewForm({ ...newForm, grad: Number(e.target.value) })}>{GRADIENTS.map((g, i) => <option key={g.label} value={i}>{g.label}</option>)}</select></div>
          <div className="sm:col-span-2"><label className={labelCls}>বিবরণ</label><input className={inputCls} value={newForm.desc} onChange={(e) => setNewForm({ ...newForm, desc: e.target.value })} placeholder="সংক্ষিপ্ত বিবরণ" /></div>
          <div className="flex items-end"><button type="submit" className="rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-violet-700">পণ্য যোগ করুন</button></div>
        </form>
      </Card>

      <Card title={`সব পণ্য (${shown.length}টি)`} action={<button type="button" onClick={() => { if (window.confirm('সব পণ্য আগের অবস্থায় ফেরাতে চান? আপনার যোগ/বদল করা সব মুছে যাবে।')) { resetProducts(); flash('পণ্যের তালিকা আগের অবস্থায় ফেরানো হয়েছে।') } }} className="text-sm font-semibold text-slate-500 hover:text-red-600">সব রিসেট করুন</button>}>
        {shown.length === 0 ? (
          <EmptyState title="কোনো পণ্য পাওয়া যায়নি" hint="উপরের ফর্ম থেকে নতুন পণ্য যোগ করুন।" />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-sm">
              <thead>
                <tr className="border-b text-left text-slate-400 dark:border-white/10">
                  <th className="py-2 pr-2 font-semibold">পণ্য</th>
                  <th className="py-2 pr-2 font-semibold">ক্যাটাগরি</th>
                  <th className="py-2 pr-2 font-semibold">দাম</th>
                  <th className="py-2 pr-2 font-semibold">স্টক</th>
                  <th className="py-2 font-semibold">কাজ</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((pr) => (
                  <tr key={pr.id} className="border-b border-slate-50 align-top last:border-0 dark:border-white/5">
                    {editing === pr.id ? (
                      <>
                        <td className="py-3 pr-2"><input className={inputCls} value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} /><input className={`${inputCls} mt-2`} value={editForm.desc} onChange={(e) => setEditForm({ ...editForm, desc: e.target.value })} placeholder="বিবরণ" /></td>
                        <td className="py-3 pr-2"><select className={inputCls} value={editForm.category} onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}>{CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select></td>
                        <td className="py-3 pr-2"><input type="number" className={`${inputCls} w-28`} value={editForm.price} onChange={(e) => setEditForm({ ...editForm, price: e.target.value })} /><input type="number" className={`${inputCls} mt-2 w-28`} value={editForm.oldPrice} onChange={(e) => setEditForm({ ...editForm, oldPrice: e.target.value })} placeholder="আগের দাম" /></td>
                        <td className="py-3 pr-2"><input className={`${inputCls} w-28`} value={editForm.stock} onChange={(e) => setEditForm({ ...editForm, stock: e.target.value })} /></td>
                        <td className="whitespace-nowrap py-3">
                          <button type="button" onClick={() => saveEdit(pr)} className="mr-2 rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-bold text-white">সেভ</button>
                          <button type="button" onClick={() => setEditing(null)} className="text-sm text-slate-500">বাতিল</button>
                        </td>
                      </>
                    ) : (
                      <>
                        <td className="py-3 pr-2"><span className="flex items-center gap-2"><ProductTile product={pr} className="h-10 w-10 shrink-0 rounded" textClass="text-[10px]" /><span className="font-semibold text-slate-700 dark:text-slate-200">{pr.name}</span></span></td>
                        <td className="py-3 pr-2 text-slate-600 dark:text-slate-300">{CATEGORY_NAME[pr.category] || pr.category}</td>
                        <td className="py-3 pr-2 font-extrabold text-violet-700 dark:text-violet-300">{fmt(pr.price)}</td>
                        <td className="py-3 pr-2 text-slate-600 dark:text-slate-300">{pr.stock}</td>
                        <td className="whitespace-nowrap py-3">
                          <button type="button" onClick={() => startEdit(pr)} aria-label="এডিট" className="mr-3 text-violet-600 hover:text-violet-800"><IconEdit width={17} height={17} /></button>
                          <button type="button" onClick={() => { if (window.confirm(`"${pr.name}" মুছে ফেলতে চান?`)) { deleteProduct(pr.id); flash('পণ্য মুছে ফেলা হয়েছে।') } }} aria-label="মুছুন" className="text-red-500 hover:text-red-700"><IconTrash width={17} height={17} /></button>
                        </td>
                      </>
                    )}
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
