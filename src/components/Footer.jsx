import { Link } from 'react-router-dom'
import { CATEGORIES } from '../data/products'
import { useStore } from '../lib/store'
import { IconTruck, IconShield, IconCash, IconPhone, IconMail, IconPin, IconFacebook, IconYoutube, IconInstagram } from './icons'

const BENEFITS = [
  { icon: IconTruck, title: 'দ্রুত ডেলিভারি', sub: 'সারাদেশে হোম ডেলিভারি' },
  { icon: IconShield, title: 'মানসম্মত পোশাক', sub: 'বাছাই করা সেরা কাপড়' },
  { icon: IconCash, title: 'ক্যাশ অন ডেলিভারি', sub: 'পণ্য পেয়ে টাকা দিন' },
  { icon: IconPhone, title: 'কাস্টমার সাপোর্ট', sub: 'সকাল ৯টা — রাত ৯টা' },
]

export function BenefitsStrip() {
  return (
    <section className="w-full bg-white border-y border-gray-200" aria-label="আমাদের প্রতিশ্রুতি">
      <div className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 py-8 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6">
        {BENEFITS.map((t) => (
          <div key={t.title} className="flex items-start gap-3">
            <span className="w-11 h-11 shrink-0 border-2 border-[#f97316] text-[#ea580c] rounded-md flex items-center justify-center"><t.icon width={22} height={22} /></span>
            <span>
              <span className="block font-bold text-[15px] sm:text-base leading-snug text-gray-900">{t.title}</span>
              <span className="block text-gray-500 text-[13px] mt-0.5">{t.sub}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default function Footer() {
  const { settings, user } = useStore()
  return (
    <footer>
      <BenefitsStrip />
      <div className="bg-[#111827] text-white">
        <div className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto px-4 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-md bg-[#f97316] text-white flex items-center justify-center text-lg font-bold">SP</span>
              <span className="text-[20px] font-bold">{settings.shopName}</span>
            </div>
            <p className="mt-4 text-white/80 text-[15px] leading-relaxed">
              {settings.shopName} — মানসম্মত পোশাকের অনলাইন দোকান। পুরুষ, মহিলা ও শিশুদের পোশাক, পাঞ্জাবি, শাড়ি, কুর্তি, জুতা ও শীতের পোশাক — যত্নে বাছাই করা, সাশ্রয়ী দামে।
            </p>
            <ul className="mt-4 space-y-2 text-white/80 text-sm">
              <li className="flex items-center gap-2"><IconPhone width={15} height={15} /> ফোন: শীঘ্রই যুক্ত হবে</li>
              <li className="flex items-center gap-2"><IconMail width={15} height={15} /> ইমেইল: শীঘ্রই যুক্ত হবে</li>
              <li className="flex items-center gap-2"><IconPin width={15} height={15} /> ঠিকানা: শীঘ্রই যুক্ত হবে</li>
            </ul>
            <div className="mt-5 flex gap-3">
              {[{ icon: IconFacebook, label: 'ফেসবুক' }, { icon: IconYoutube, label: 'ইউটিউব' }, { icon: IconInstagram, label: 'ইনস্টাগ্রাম' }].map((s) => (
                <a key={s.label} href="#" aria-label={s.label} onClick={(e) => e.preventDefault()} className="w-10 h-10 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-[#f97316]">
                  <s.icon width={18} height={18} />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-bold text-lg">ক্যাটাগরি</h3>
            <ul className="mt-4 space-y-2.5 text-white/80">
              {CATEGORIES.map((c) => (
                <li key={c.slug}>
                  <Link to={`/category/${c.slug}`} className="hover:text-white">› {c.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg">কাস্টমার সার্ভিস</h3>
            <ul className="mt-4 space-y-2.5 text-white/80">
              {[
                { to: '/my-account', label: 'আমার অ্যাকাউন্ট' },
                { to: '/track-order', label: 'অর্ডার ট্র্যাক করুন' },
                { to: '/faq', label: 'সচরাচর জিজ্ঞাসা' },
                { to: '/return-policy', label: 'রিটার্ন নীতি' },
                { to: '/about', label: 'আমাদের সম্পর্কে' },
                { to: '/contact', label: 'যোগাযোগ' },
              ].map((l) => (
                <li key={l.to}><Link to={l.to} className="hover:text-white">› {l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg">দরকারি লিংক</h3>
            <ul className="mt-4 space-y-2.5 text-white/80">
              {[
                { to: '/shop', label: 'সব পোশাক' },
                { to: '/cart', label: 'আমার কার্ট' },
                { to: '/checkout', label: 'চেকআউট' },
                { to: '/login', label: 'লগইন' },
                { to: '/signup', label: 'অ্যাকাউন্ট খুলুন' },
                { to: '/admin', label: 'অ্যাডমিন' },
              ].map((l) => (
                <li key={l.to}><Link to={l.to} className="hover:text-white">› {l.label}</Link></li>
              ))}
            </ul>
            {user?.role === 'admin' && (
              <p className="mt-4 text-sm bg-white/10 rounded-lg px-3 py-2">অ্যাডমিন হিসেবে লগইন করা আছে — <Link to="/admin" className="font-bold underline">প্যানেল খুলুন</Link></p>
            )}
          </div>
        </div>
        <div className="bg-black">
          <p className="max-w-[1300px] 3xl:max-w-[1560px] mx-auto text-center text-sm text-white/80 py-4 px-4">© {new Date().getFullYear()} {settings.shopName} — সর্বস্বত্ব সংরক্ষিত। <span className="text-orange-400 font-semibold">সেরা পোশাক, সেরা দাম।</span></p>
        </div>
      </div>
    </footer>
  )
}
