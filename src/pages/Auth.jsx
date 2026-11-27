import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useStore, ADMIN_EMAIL, DEMO_CUSTOMER } from '../lib/store'
import { IconEye, IconEyeOff } from '../components/icons'

// ShopMart /my-account/ style: narrow centred white card on light-grey bg.
function AuthCard({ mode }) {
  const { login, register } = useStore()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [remember, setRemember] = useState(true)
  const [error, setError] = useState('')
  const [note, setNote] = useState('')

  const submit = (e) => {
    e.preventDefault()
    setError('')
    setNote('')
    if (mode === 'login') {
      const r = login(email, password)
      if (!r.ok) return setError(r.error)
      if (r.user.role === 'admin') setNote('অ্যাডমিন হিসেবে লগইন হয়েছে।')
      navigate(r.user.role === 'admin' ? '/admin' : '/my-account')
    } else {
      if (!name.trim()) return setError('আপনার নাম দিন।')
      if (password.length < 6) return setError('পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।')
      const r = register(name, email, password)
      if (!r.ok) return setError(r.error)
      navigate('/my-account')
    }
    if (!remember) { /* demo: remember flag stored with session only */ }
  }

  return (
    <div className="fade-in max-w-md mx-auto px-4 py-12">
      <div className="bg-white rounded-xl p-7 sm:p-8 border border-gray-200 shadow-sm">
        <h1 className="text-2xl font-bold text-center text-gray-900">{mode === 'login' ? 'লগ ইন করুন' : 'অ্যাকাউন্ট তৈরি করুন'}</h1>
        <p className="text-center text-sm text-gray-500 mt-1">ডেমো লগইন — তথ্য শুধু আপনার ব্রাউজারে সংরক্ষিত হয়।</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="label-dark" htmlFor="au-name">আপনার নাম *</label>
              <input id="au-name" className="input-plain" value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" required />
            </div>
          )}
          <div>
            <label className="label-dark" htmlFor="au-email">ইমেইল *</label>
            <input id="au-email" type="email" className="input-plain" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="আপনার ইমেইল" required />
          </div>
          <div>
            <label className="label-dark" htmlFor="au-pass">পাসওয়ার্ড *</label>
            <div className="relative">
              <input id="au-pass" type={showPw ? 'text' : 'password'} className="input-plain pr-11" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="পাসওয়ার্ড" required />
              <button type="button" onClick={() => setShowPw(!showPw)} aria-label="পাসওয়ার্ড দেখুন" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">{showPw ? <IconEyeOff width={18} height={18} /> : <IconEye width={18} height={18} />}</button>
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
            <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-[#f97316] w-4 h-4" /> আমাকে মনে রাখুন
          </label>
          {error && <p className="text-sm font-semibold text-red-600 bg-red-50 rounded-lg px-3 py-2">{error}</p>}
          {note && <p className="text-sm font-semibold text-green-700 bg-green-50 rounded-lg px-3 py-2">{note}</p>}
          <button type="submit" className="btn-orange w-full py-3.5 text-base">{mode === 'login' ? 'LOG IN' : 'অ্যাকাউন্ট তৈরি করুন'}</button>
        </form>
        {mode === 'login' && (
          <p className="text-center text-sm text-gray-500 mt-4">
            পাসওয়ার্ড ভুলে গেছেন? <span className="text-gray-400">(ডেমোতে পাসওয়ার্ড রিসেট নেই)</span>
          </p>
        )}
        <div className="mt-5 border-t border-gray-100 pt-5 text-center">
          <p className="text-sm text-gray-500">{mode === 'login' ? 'SP Wear Shop-এ নতুন?' : 'আগেই অ্যাকাউন্ট আছে?'}</p>
          <Link to={mode === 'login' ? '/signup' : '/login'} className="btn-outline w-full py-3 text-sm mt-3">
            {mode === 'login' ? 'Create New Account' : 'লগ ইন করুন'}
          </Link>
        </div>
        <div className="mt-5 bg-gray-50 rounded-lg px-4 py-3 text-xs text-gray-500 leading-relaxed">
          ডেমো কাস্টমার: {DEMO_CUSTOMER.email} / demo123<br />
          ডেমো অ্যাডমিন: {ADMIN_EMAIL} / admin123 — লাইভে যাওয়ার আগে অবশ্যই বদলে নিন।
        </div>
      </div>
    </div>
  )
}

export function Login() { return <AuthCard mode="login" /> }
export function Signup() { return <AuthCard mode="signup" /> }
