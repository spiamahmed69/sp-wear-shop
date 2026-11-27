import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/SectionHeader'

const FAQS = [
  { q: 'অর্ডার কীভাবে করব?', a: 'পছন্দের পণ্য কার্টে যোগ করুন, তারপর চেকআউটে গিয়ে নাম, মোবাইল নম্বর ও ঠিকানা দিয়ে অর্ডার সম্পন্ন করুন। ক্যাশ অন ডেলিভারি, বিকাশ বা নগদে পেমেন্ট করা যায়।' },
  { q: 'ডেলিভারি চার্জ কত?', a: 'সারাদেশে ডেলিভারি চার্জ ৬০ টাকা। ৬,৫০০ টাকার বেশি অর্ডারে ডেলিভারি সম্পূর্ণ ফ্রি।' },
  { q: 'ডেলিভারি পেতে কতদিন লাগে?', a: 'ঢাকার ভেতরে সাধারণত ১–২ দিন, ঢাকার বাইরে ২–৪ দিন লাগে। অর্ডার ট্র্যাক পেজে অর্ডার আইডি দিয়ে যেকোনো সময় অবস্থা জানতে পারবেন।' },
  { q: 'বিকাশ/নগদে কীভাবে পেমেন্ট করব?', a: 'চেকআউটে বিকাশ বা নগদ বেছে টাকা পাঠান, তারপর প্রাপ্ত ট্রানজাকশন আইডিটি ফর্মে দিন। পেমেন্ট ম্যানুয়ালি যাচাই করে অর্ডার নিশ্চিত করা হবে।' },
  { q: 'পণ্য বদলি বা রিটার্ন করা যায়?', a: 'হ্যাঁ — অব্যবহৃত অবস্থায় ৭ দিনের মধ্যে বদলি করা যায়। বিস্তারিত জানতে রিটার্ন নীতির পেজটি দেখুন।' },
  { q: 'সাইজ কীভাবে বুঝব?', a: 'প্রতিটি পণ্যের পেজে সাইজ (M / L / XL / XXL) দেওয়া আছে। জুতার ক্ষেত্রে নম্বর (৩৯–৪৪) দেওয়া থাকে। সাইজ নিয়ে দ্বিধা থাকলে অর্ডারের আগে আমাদের জানান।' },
  { q: 'অর্ডার ট্র্যাক করব কীভাবে?', a: 'অর্ডার করার পর যে অর্ডার আইডি (যেমন: SP-123456) পাবেন, সেটি আর অর্ডারের সময় দেওয়া মোবাইল নম্বর দিয়ে অর্ডার ট্র্যাক করুন পেজে খুঁজুন।' },
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <div className="fade-in">
      <PageHero title="সচরাচর জিজ্ঞাসা" subtitle="অর্ডার, ডেলিভারি, পেমেন্ট ও রিটার্ন নিয়ে সাধারণ প্রশ্নের উত্তর।" breadcrumb="হোম / জিজ্ঞাসা" />
      <section className="max-w-3xl mx-auto px-4 py-10">
        <div className="space-y-3">
          {FAQS.map((f, i) => (
            <div key={f.q} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left font-bold text-gray-900" aria-expanded={open === i}>
                {f.q}
                <span className="text-[#ea580c] text-xl shrink-0">{open === i ? '−' : '+'}</span>
              </button>
              {open === i && <p className="px-5 pb-5 text-gray-600 leading-relaxed text-[15px]">{f.a}</p>}
            </div>
          ))}
        </div>
        <p className="text-center text-gray-500 mt-8">আরও প্রশ্ন থাকলে <Link to="/contact" className="text-[#ea580c] font-bold">যোগাযোগ পেজে</Link> বার্তা পাঠান।</p>
      </section>
    </div>
  )
}
