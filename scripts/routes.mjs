// Single source of truth for prerender + sitemap routes.
import { SEED_PRODUCTS, CATEGORIES } from '../src/data/products.js'

export const SITE_URL = 'https://sp-wear-shop.vercel.app'

const STATIC = [
  { path: '/', title: 'SP Wear Shop — সেরা পোশাকের দোকান', description: 'SP Wear Shop — পুরুষ, মহিলা ও শিশুদের পোশাক, পাঞ্জাবি, শাড়ি, কুর্তি, জুতা ও শীতের পোশাক অনলাইনে। সারাদেশে হোম ডেলিভারি, ক্যাশ অন ডেলিভারি।', priority: '1.0', changefreq: 'daily' },
  { path: '/shop', title: 'সব পোশাক', description: 'SP Wear Shop-এর সব পোশাক এক জায়গায় — পছন্দমতো বেছে অর্ডার করুন।', priority: '0.9', changefreq: 'daily' },
  { path: '/cart', title: 'কার্ট', description: 'আপনার কার্ট — SP Wear Shop', priority: '0.7', changefreq: 'weekly' },
  { path: '/checkout', title: 'চেকআউট', description: 'SP Wear Shop চেকআউট — ক্যাশ অন ডেলিভারি, বিকাশ বা নগদে পেমেন্ট।', priority: '0.5', changefreq: 'monthly' },
  { path: '/track-order', title: 'অর্ডার ট্র্যাক করুন', description: 'অর্ডার আইডি দিয়ে আপনার পোশাকের অর্ডারের অবস্থা জানুন।', priority: '0.7', changefreq: 'weekly' },
  { path: '/about', title: 'আমাদের সম্পর্কে', description: 'SP Wear Shop — মানসম্মত পোশাকের অনলাইন দোকান।', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact', title: 'যোগাযোগ', description: 'SP Wear Shop-এর সঙ্গে যোগাযোগ করুন।', priority: '0.6', changefreq: 'monthly' },
  { path: '/faq', title: 'সচরাচর জিজ্ঞাসা', description: 'অর্ডার, ডেলিভারি ও রিটার্ন নিয়ে সচরাচর প্রশ্নের উত্তর।', priority: '0.6', changefreq: 'monthly' },
  { path: '/return-policy', title: 'রিটার্ন নীতি', description: 'SP Wear Shop রিটার্ন ও বদলি নীতি।', priority: '0.6', changefreq: 'monthly' },
  // Dashboard pages are admin-only: prerendering renders the admin login
  // gate (Bengali), the full dashboard renders client-side after login.
  { path: '/dashboard', title: 'অ্যাডমিন ড্যাশবোর্ড', description: 'SP Wear Shop অ্যাডমিন ড্যাশবোর্ড — অর্ডার, পণ্য, কাস্টমার ও বিক্রির হিসাব।', priority: '0.5', changefreq: 'weekly' },
  { path: '/dashboard/orders', title: 'ড্যাশবোর্ড — অর্ডার', description: 'SP Wear Shop অ্যাডমিন ড্যাশবোর্ড — সব অর্ডার।', priority: '0.5', changefreq: 'weekly' },
  { path: '/dashboard/products', title: 'ড্যাশবোর্ড — পণ্য', description: 'SP Wear Shop অ্যাডমিন ড্যাশবোর্ড — পণ্য ব্যবস্থাপনা।', priority: '0.5', changefreq: 'weekly' },
  { path: '/dashboard/customers', title: 'ড্যাশবোর্ড — কাস্টমার', description: 'SP Wear Shop অ্যাডমিন ড্যাশবোর্ড — কাস্টমার তালিকা।', priority: '0.5', changefreq: 'weekly' },
  { path: '/dashboard/analytics', title: 'ড্যাশবোর্ড — অ্যানালিটিক্স', description: 'SP Wear Shop অ্যাডমিন ড্যাশবোর্ড — বিক্রির বিশ্লেষণ।', priority: '0.5', changefreq: 'weekly' },
  { path: '/dashboard/settings', title: 'ড্যাশবোর্ড — সেটিংস', description: 'SP Wear Shop অ্যাডমিন ড্যাশবোর্ড — দোকানের সেটিংস।', priority: '0.5', changefreq: 'monthly' },
]

export const routes = [
  ...STATIC,
  ...CATEGORIES.map((c) => ({
    path: `/category/${c.slug}`,
    title: c.name,
    description: `${c.name} — ${c.desc}`,
    priority: '0.8',
    changefreq: 'daily',
  })),
  ...SEED_PRODUCTS.map((p) => ({
    path: `/product/${p.slug}`,
    title: p.name,
    description: `${p.name} — ${p.desc}`,
    priority: '0.8',
    changefreq: 'weekly',
  })),
]
// Note: /login, /signup, /my-account and /admin are app pages (login-gated) — intentionally NOT prerendered.
