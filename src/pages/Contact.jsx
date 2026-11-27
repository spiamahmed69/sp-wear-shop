import { useState } from 'react'
import { PageHero } from '../components/SectionHeader'
import { IconPhone, IconMail, IconPin } from '../components/icons'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  return (
    <div className="fade-in">
      <PageHero title="যোগাযোগ" subtitle="কোনো প্রশ্ন, অভিযোগ বা পরামর্শ থাকলে আমাদের জানান।" breadcrumb="হোম / যোগাযোগ" />
      <section className="max-w-[1300px] mx-auto px-4 py-10">
        <div className="grid md:grid-cols-2 gap-6 items-start">
          <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
            <h2 className="font-bold text-lg">আমাদের সঙ্গে যোগাযোগ করুন</h2>
            <p className="text-gray-600 text-sm leading-relaxed">ফোন নম্বর, ইমেইল ও ঠিকানা এখনো বসানো হয়নি — দোকানের আসল তথ্য পেলে এখানে যুক্ত করা হবে। ততক্ষণ নিচের ফর্মটি পূরণ করুন (ডেমো — বার্তা শুধু আপনার ব্রাউজারে দেখানো হয়, কোথাও পাঠানো হয় না)।</p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-center gap-3"><span className="w-10 h-10 rounded-full bg-orange-100 text-[#ea580c] flex items-center justify-center"><IconPhone width={18} height={18} /></span> ফোন: শীঘ্রই যুক্ত হবে</li>
              <li className="flex items-center gap-3"><span className="w-10 h-10 rounded-full bg-orange-100 text-[#ea580c] flex items-center justify-center"><IconMail width={18} height={18} /></span> ইমেইল: শীঘ্রই যুক্ত হবে</li>
              <li className="flex items-center gap-3"><span className="w-10 h-10 rounded-full bg-orange-100 text-[#ea580c] flex items-center justify-center"><IconPin width={18} height={18} /></span> ঠিকানা: শীঘ্রই যুক্ত হবে</li>
            </ul>
            <p className="text-sm text-gray-500">সময়: প্রতিদিন সকাল ৯টা — রাত ৯টা</p>
          </div>
          <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
            <h2 className="font-bold text-lg">বার্তা পাঠান</h2>
            <div><label className="label-dark" htmlFor="ct-name">আপনার নাম *</label><input id="ct-name" className="input-plain" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
            <div><label className="label-dark" htmlFor="ct-email">ইমেইল *</label><input id="ct-email" type="email" className="input-plain" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
            <div><label className="label-dark" htmlFor="ct-msg">বার্তা *</label><textarea id="ct-msg" rows={4} className="input-plain" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required /></div>
            {sent && <p className="text-sm font-semibold text-green-700 bg-green-50 rounded-lg px-3 py-2">ধন্যবাদ! আপনার বার্তাটি পেয়েছি (ডেমো — বার্তা কোথাও পাঠানো হয়নি)।</p>}
            <button type="submit" className="btn-orange w-full py-3">পাঠান</button>
          </form>
        </div>
      </section>
    </div>
  )
}
