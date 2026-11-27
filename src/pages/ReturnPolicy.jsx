import { Link } from 'react-router-dom'
import { PageHero } from '../components/SectionHeader'

export default function ReturnPolicy() {
  return (
    <div className="fade-in">
      <PageHero title="রিটার্ন নীতি" subtitle="পণ্য বদলি ও রিটার্নের নিয়ম — সহজ ভাষায়।" breadcrumb="হোম / রিটার্ন নীতি" />
      <section className="max-w-3xl mx-auto px-4 py-10">
        <div className="bg-white border border-gray-200 rounded-xl p-6 sm:p-8 space-y-5 text-gray-600 leading-relaxed">
          <div>
            <h2 className="font-bold text-lg text-gray-900">১. বদলির সময়সীমা</h2>
            <p className="mt-1">পণ্য হাতে পাওয়ার ৭ দিনের মধ্যে অব্যবহৃত ও ট্যাগসহ অবস্থায় বদলির আবেদন করা যায়।</p>
          </div>
          <div>
            <h2 className="font-bold text-lg text-gray-900">২. যা বদলি করা যায় না</h2>
            <p className="mt-1">ব্যবহার করা, ধোয়া বা ক্ষতিগ্রস্ত পণ্য এবং অন্তর্বাসজাতীয় পণ্য বদলি করা যায় না।</p>
          </div>
          <div>
            <h2 className="font-bold text-lg text-gray-900">৩. কীভাবে আবেদন করবেন</h2>
            <p className="mt-1">অর্ডার আইডি ও সমস্যার ছবিসহ <Link to="/contact" className="text-[#ea580c] font-bold">যোগাযোগ পেজে</Link> বার্তা পাঠান। যাচাই শেষে বদলির ব্যবস্থা জানানো হবে।</p>
          </div>
          <div>
            <h2 className="font-bold text-lg text-gray-900">৪. টাকা ফেরত</h2>
            <p className="mt-1">ভুল পণ্য বা ত্রুটিপূর্ণ পণ্যের ক্ষেত্রে টাকা ফেরত বা একই দামের অন্য পণ্য দেওয়া হয়। ক্যাশ অন ডেলিভারির টাকা বিকাশ/নগদের মাধ্যমে ফেরত দেওয়া হয়।</p>
          </div>
          <div>
            <h2 className="font-bold text-lg text-gray-900">৫. ডেলিভারি চার্জ</h2>
            <p className="mt-1">বদলির ক্ষেত্রে ফেরত পাঠানোর ডেলিভারি চার্জ ক্রেতাকে বহন করতে হয়, তবে আমাদের ভুলে পণ্য গেলে চার্জ আমরাই বহন করি।</p>
          </div>
        </div>
      </section>
    </div>
  )
}
