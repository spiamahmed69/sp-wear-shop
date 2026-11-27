// /dashboard/settings — shop settings, reusing the existing SettingsForm
// from /admin (same store, same fields), restyled to LineOne cards.
import { useState } from 'react'
import { useStore } from '../../lib/store'
import { SettingsForm } from '../Admin'
import { Card } from './shared'

export default function DashboardSettings() {
  const { settings, updateSettings } = useStore()
  const [msg, setMsg] = useState('')

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">সেটিংস</h1>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">দোকানের নাম, ডেলিভারি চার্জ ও পেমেন্ট নম্বর — এখানে বসানো তথ্য শুধু আপনার ব্রাউজারে সংরক্ষিত হয়।</p>
      </div>
      {msg && <p className="rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">{msg}</p>}
      <Card title="দোকানের সেটিংস" sub="আসল নম্বর বসানোর আগে যাচাই করে নিন — কোনো আসল নম্বর আগে থেকে বসানো নেই" className="max-w-2xl">
        <SettingsForm settings={settings} onSave={(patch) => { updateSettings(patch); setMsg('সেটিংস সংরক্ষিত হয়েছে।'); setTimeout(() => setMsg(''), 3000) }} />
      </Card>
      <Card title="ড্যাশবোর্ড সম্পর্কে" className="max-w-2xl">
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-600 dark:text-slate-300">
          <li>ড্যাশবোর্ডটি SP Wear Shop-এর নিজের ডেটা (পণ্য, অর্ডার, সেটিংস) দেখায় — ডেমো মোডে সবকিছু আপনার ব্রাউজারে সংরক্ষিত হয়।</li>
          <li>ডার্ক মোড বোতাম (উপরের চাঁদ/সূর্য আইকন) পুরো ড্যাশবোর্ড অন্ধকার করে — পছন্দটি সংরক্ষিত থাকে।</li>
          <li>নমুনা ডেটা টগল শুধু ড্যাশবোর্ডের চেহারা দেখানোর জন্য — আসল অর্ডারে এর কোনো প্রভাব নেই।</li>
        </ul>
      </Card>
    </div>
  )
}
