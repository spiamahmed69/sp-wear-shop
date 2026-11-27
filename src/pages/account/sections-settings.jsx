import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore } from '../../lib/store'
import { fmt } from '../../data/products'
import { Section, Empty, fmtDate } from './sections-orders'
import { useAccountNotifications } from './AccountLayout'

export function AccountProfile() {
  const { user, updateProfile } = useStore()
  const [name, setName] = useState(user.name || '')
  const [phone, setPhone] = useState(user.phone || '')
  const [done, setDone] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    updateProfile({ name, phone })
    setDone(true)
    setTimeout(() => setDone(false), 3000)
  }
  return (
    <Section title="Personal Information" subtitle="আপনার নাম ও ফোন নম্বর — এগুলো অর্ডারের সময় ব্যবহার হয়।">
      <form onSubmit={submit} className="space-y-4 max-w-lg">
        <div>
          <label className="label-dark" htmlFor="pf-name">আপনার নাম *</label>
          <input id="pf-name" className="input-plain" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div>
          <label className="label-dark" htmlFor="pf-email">ইমেইল</label>
          <input id="pf-email" className="input-plain bg-gray-50" value={user.email} readOnly />
          <p className="text-xs text-gray-400 mt-1">ইমেইল বদলানো যায় না।</p>
        </div>
        <div>
          <label className="label-dark" htmlFor="pf-phone">ফোন নম্বর</label>
          <input id="pf-phone" className="input-plain" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" />
        </div>
        <button type="submit" className="btn-orange px-6 py-2.5 text-sm">সংরক্ষণ করুন</button>
        {done && <p className="text-sm font-semibold text-green-700 bg-green-50 rounded-lg px-3 py-2">তথ্য সংরক্ষিত হয়েছে।</p>}
      </form>
    </Section>
  )
}

export function AccountAddresses() {
  const { addresses, saveAddress, deleteAddress, setDefaultAddress } = useStore()
  const [form, setForm] = useState({ label: 'বাসা', name: '', phone: '', address: '', city: '' })
  const [editing, setEditing] = useState(null)
  const [done, setDone] = useState(false)
  const startEdit = (a) => { setEditing(a.id); setForm({ label: a.label, name: a.name, phone: a.phone, address: a.address, city: a.city }) }
  const cancelEdit = () => { setEditing(null); setForm({ label: 'বাসা', name: '', phone: '', address: '', city: '' }) }
  const submit = (e) => {
    e.preventDefault()
    saveAddress(editing ? { ...form, id: editing } : form)
    setDone(true)
    cancelEdit()
    setTimeout(() => setDone(false), 3000)
  }
  return (
    <div className="space-y-5">
      <Section title="My Addresses" subtitle="ডেলিভারির ঠিকানা সংরক্ষণ করুন — চেকআউটে ব্যবহার করতে পারবেন।">
        {addresses.length === 0 ? (
          <Empty text="এখনো কোনো ঠিকানা সংরক্ষিত নেই।" />
        ) : (
          <ul className="space-y-3">
            {addresses.map((a) => (
              <li key={a.id} className="border border-gray-100 rounded-xl p-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-bold text-gray-900">{a.label} {a.isDefault && <span className="ml-1 px-2 py-0.5 rounded-full text-[11px] bg-green-100 text-green-800">ডিফল্ট</span>}</p>
                  <div className="flex gap-2">
                    {!a.isDefault && <button onClick={() => setDefaultAddress(a.id)} className="text-xs font-bold text-[#ea580c]">ডিফল্ট করুন</button>}
                    <button onClick={() => startEdit(a)} className="text-xs font-bold text-gray-600">এডিট</button>
                    <button onClick={() => deleteAddress(a.id)} className="text-xs font-bold text-red-600">মুছুন</button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-1">{a.name} • {a.phone}</p>
                <p className="text-sm text-gray-600">{a.address}, {a.city}</p>
              </li>
            ))}
          </ul>
        )}
      </Section>
      <Section title={editing ? 'ঠিকানা এডিট করুন' : 'নতুন ঠিকানা যোগ করুন'}>
        <form onSubmit={submit} className="space-y-3 max-w-lg">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="label-dark" htmlFor="ad-label">নাম (যেমন: বাসা) *</label>
              <input id="ad-label" className="input-plain" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} required />
            </div>
            <div>
              <label className="label-dark" htmlFor="ad-city">শহর / জেলা *</label>
              <input id="ad-city" className="input-plain" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="ঢাকা" required />
            </div>
          </div>
          <div>
            <label className="label-dark" htmlFor="ad-name">প্রাপকের নাম *</label>
            <input id="ad-name" className="input-plain" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div>
            <label className="label-dark" htmlFor="ad-phone">ফোন *</label>
            <input id="ad-phone" className="input-plain" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} inputMode="tel" required />
          </div>
          <div>
            <label className="label-dark" htmlFor="ad-address">পূর্ণ ঠিকানা *</label>
            <textarea id="ad-address" className="input-plain" rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="বাড়ি/রোড, এলাকা" required />
          </div>
          <div className="flex gap-2">
            <button type="submit" className="btn-orange px-6 py-2.5 text-sm">{editing ? 'আপডেট করুন' : 'যোগ করুন'}</button>
            {editing && <button type="button" onClick={cancelEdit} className="btn-outline px-5 py-2.5 text-sm">বাতিল</button>}
          </div>
          {done && <p className="text-sm font-semibold text-green-700 bg-green-50 rounded-lg px-3 py-2">ঠিকানা সংরক্ষিত হয়েছে।</p>}
        </form>
      </Section>
    </div>
  )
}

export function AccountPayments() {
  const { settings, paymentMethods, savePaymentMethod, deletePaymentMethod } = useStore()
  const [type, setType] = useState('bkash')
  const [number, setNumber] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    if (!number.trim()) return
    savePaymentMethod({ type, number })
    setNumber('')
    setDone(true)
    setTimeout(() => setDone(false), 3000)
  }
  const shopMethod = (label, num) => (
    <li className="flex justify-between gap-2 border-b border-gray-100 pb-2 text-sm">
      <span className="text-gray-700 font-semibold">{label}</span>
      <span className="text-gray-500">{num || 'শীঘ্রই যুক্ত হবে'}</span>
    </li>
  )
  return (
    <div className="space-y-5">
      <Section title="Payment Methods" subtitle="দোকানের পেমেন্ট মাধ্যম আর আপনার সংরক্ষিত নম্বর (রিফান্ডের জন্য)।">
        <ul className="space-y-2">
          <li className="flex justify-between gap-2 border-b border-gray-100 pb-2 text-sm">
            <span className="text-gray-700 font-semibold">ক্যাশ অন ডেলিভারি (COD)</span>
            <span className="text-green-700 font-bold">চালু আছে</span>
          </li>
          {shopMethod('বিকাশ (দোকান)', settings.bkashNumber)}
          {shopMethod('নগদ (দোকান)', settings.nagadNumber)}
        </ul>
      </Section>
      <Section title="আমার সংরক্ষিত নম্বর">
        {paymentMethods.length === 0 ? (
          <Empty text="কোনো নম্বর সংরক্ষিত নেই। রিফান্ড পেতে আপনার বিকাশ/নগদ নম্বর যোগ করুন।" />
        ) : (
          <ul className="space-y-2 mb-4">
            {paymentMethods.map((m) => (
              <li key={m.id} className="flex justify-between items-center border border-gray-100 rounded-lg px-4 py-3">
                <span className="font-semibold text-gray-800">{m.type === 'bkash' ? 'বিকাশ' : 'নগদ'} — {m.number}</span>
                <button onClick={() => deletePaymentMethod(m.id)} className="text-xs font-bold text-red-600">মুছুন</button>
              </li>
            ))}
          </ul>
        )}
        <form onSubmit={submit} className="flex flex-wrap gap-2 max-w-lg">
          <select className="input-plain w-auto" value={type} onChange={(e) => setType(e.target.value)} aria-label="মাধ্যম">
            <option value="bkash">বিকাশ</option>
            <option value="nagad">নগদ</option>
          </select>
          <input className="input-plain flex-1 min-w-[160px]" value={number} onChange={(e) => setNumber(e.target.value)} placeholder="01XXXXXXXXX" inputMode="tel" required />
          <button type="submit" className="btn-orange px-5 py-2.5 text-sm">যোগ করুন</button>
        </form>
        {done && <p className="text-sm font-semibold text-green-700 bg-green-50 rounded-lg px-3 py-2 mt-3">নম্বর সংরক্ষিত হয়েছে।</p>}
        <p className="text-xs text-gray-400 mt-3">কার্ড সংরক্ষণের ব্যবস্থা এখনো নেই — কার্ডে পেমেন্ট করতে চেকআউটে কার্ড অপশন ব্যবহার করুন।</p>
      </Section>
    </div>
  )
}

export function AccountNotifications() {
  const { notes, unread } = useAccountNotifications()
  const { readNotifications, markNotificationRead, markAllNotificationsRead } = useStore()
  return (
    <Section title="Notifications" subtitle={unread > 0 ? `${unread}টি অপঠিত নোটিফিকেশন` : 'সব নোটিফিকেশন পড়া হয়েছে।'}>
      <div className="flex justify-end mb-3">
        <button onClick={() => markAllNotificationsRead(notes.map((n) => n.id))} className="text-sm font-bold text-[#ea580c]">সব পড়া হয়েছে করুন</button>
      </div>
      <ul className="space-y-2">
        {notes.map((n) => {
          const read = readNotifications.includes(n.id)
          return (
            <li key={n.id}>
              <button onClick={() => markNotificationRead(n.id)} className={`w-full text-left border rounded-xl p-4 ${read ? 'border-gray-100 bg-white' : 'border-orange-200 bg-orange-50/60'}`}>
                <p className="font-bold text-gray-900 text-[15px]">{n.title} {!read && <span className="ml-1 inline-block w-2 h-2 rounded-full bg-[#ea580c] align-middle" />}</p>
                <p className="text-sm text-gray-600 mt-0.5">{n.text}</p>
                <p className="text-xs text-gray-400 mt-1">{fmtDate(n.date)}</p>
              </button>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}

export function AccountPassword() {
  const { changePassword } = useStore()
  const [current, setCurrent] = useState('')
  const [nextPw, setNextPw] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (nextPw.length < 6) return setError('নতুন পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।')
    if (nextPw !== confirm) return setError('নতুন পাসওয়ার্ড দুবার মেলেনি।')
    const r = changePassword(current, nextPw)
    if (!r.ok) return setError(r.error)
    setDone(true)
    setCurrent(''); setNextPw(''); setConfirm('')
    setTimeout(() => setDone(false), 4000)
  }
  return (
    <Section title="Change Password" subtitle="অ্যাকাউন্টের নিরাপত্তার জন্য মাঝে মাঝে পাসওয়ার্ড বদলান।">
      <form onSubmit={submit} className="space-y-4 max-w-lg">
        <div>
          <label className="label-dark" htmlFor="pw-cur">বর্তমান পাসওয়ার্ড *</label>
          <input id="pw-cur" type="password" className="input-plain" value={current} onChange={(e) => setCurrent(e.target.value)} required />
        </div>
        <div>
          <label className="label-dark" htmlFor="pw-new">নতুন পাসওয়ার্ড *</label>
          <input id="pw-new" type="password" className="input-plain" value={nextPw} onChange={(e) => setNextPw(e.target.value)} required />
        </div>
        <div>
          <label className="label-dark" htmlFor="pw-conf">নতুন পাসওয়ার্ড আবার *</label>
          <input id="pw-conf" type="password" className="input-plain" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        </div>
        {error && <p className="text-sm font-semibold text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
        <button type="submit" className="btn-orange px-6 py-2.5 text-sm">পাসওয়ার্ড বদলান</button>
        {done && <p className="text-sm font-semibold text-green-700 bg-green-50 rounded-lg px-3 py-2">পাসওয়ার্ড বদলে গেছে। পরেরবার নতুন পাসওয়ার্ড দিয়ে লগ ইন করবেন।</p>}
      </form>
    </Section>
  )
}

export function AccountSecurity() {
  const { user, logout } = useStore()
  const navigate = useNavigate()
  const logoutAll = () => { logout(); navigate('/') }
  return (
    <div className="space-y-5">
      <Section title="Login & Security" subtitle="লগইন ও অ্যাকাউন্টের নিরাপত্তা।">
        <ul className="space-y-3 text-sm">
          <li className="flex flex-wrap justify-between gap-2 border-b border-gray-100 pb-3">
            <span className="font-semibold text-gray-800">চলমান সেশন</span>
            <span className="text-gray-600">এই ব্রাউজার • {user.email} • {user.role === 'admin' ? 'অ্যাডমিন' : 'কাস্টমার'}</span>
          </li>
          <li className="flex flex-wrap justify-between gap-2 border-b border-gray-100 pb-3">
            <span className="font-semibold text-gray-800">দুই ধাপে যাচাই (2FA)</span>
            <span className="text-gray-500">শীঘ্রই আসছে</span>
          </li>
          <li className="flex flex-wrap justify-between gap-2">
            <span className="font-semibold text-gray-800">পাসওয়ার্ড</span>
            <Link to="/my-account/password" className="font-bold text-[#ea580c]">বদলান →</Link>
          </li>
        </ul>
      </Section>
      <Section title="সব ডিভাইস থেকে লগ আউট">
        <p className="text-sm text-gray-600">অন্য কোনো ডিভাইসে লগইন থাকলে সেখান থেকে বের হয়ে যান — এই ব্রাউজার থেকেও লগ আউট হবে।</p>
        <button onClick={logoutAll} className="btn-outline px-5 py-2.5 text-sm mt-4 text-red-600 border-red-200 hover:border-red-400">সব জায়গা থেকে লগ আউট করুন</button>
      </Section>
    </div>
  )
}
