// SP Wear Shop — seed catalogue (own Bengali content, sample products).
// Product images are CSS gradient tiles (no external images) so cards render
// instantly — ShopMart's lazy-load blank-image quirk is deliberately NOT copied.
export const CATEGORIES = [
  { slug: 'mens', name: 'পুরুষদের পোশাক', desc: 'শার্ট, টি-শার্ট, জিন্স, প্যান্ট ও ব্লেজার', grad: ['#1e3a8a', '#3b82f6'], short: 'পুরুষ' },
  { slug: 'womens', name: 'মহিলাদের পোশাক', desc: 'থ্রি-পিস, টপস, গাউন ও আরও অনেক কিছু', grad: ['#9d174d', '#ec4899'], short: 'মহিলা' },
  { slug: 'kids', name: 'শিশুদের পোশাক', desc: 'আরামদায়ক ও রঙিন শিশুদের পোশাক', grad: ['#92400e', '#f59e0b'], short: 'শিশু' },
  { slug: 'panjabi', name: 'পাঞ্জাবি', desc: 'প্রিমিয়াম ও সুতি পাঞ্জাবি', grad: ['#065f46', '#10b981'], short: 'পাঞ্জাবি' },
  { slug: 'saree', name: 'শাড়ি', desc: 'জর্জেট ও সুতি শাড়ি', grad: ['#7c2d12', '#f97316'], short: 'শাড়ি' },
  { slug: 'kurti', name: 'কুর্তি', desc: 'আধুনিক ও ঐতিহ্যবাহী কুর্তি', grad: ['#5b21b6', '#a78bfa'], short: 'কুর্তি' },
  { slug: 'shoes', name: 'জুতা', desc: 'স্নিকার্স, স্যান্ডেল ও ফরমাল জুতা', grad: ['#111827', '#6b7280'], short: 'জুতা' },
  { slug: 'winter', name: 'হুডি ও শীতের পোশাক', desc: 'হুডি, জ্যাকেট ও সোয়েটার', grad: ['#0f766e', '#2dd4bf'], short: 'শীত' },
]

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]))

// Demo product photos (Unsplash, free to use) — verified live 2026-11-27.
// These are placeholders: replace img with the shop's real product photos later.
const U = (id) => `https://images.unsplash.com/photo-${id}?w=800&q=80&auto=format&fit=crop`

const P = (id, slug, name, category, price, oldPrice, rating, reviews, opts = {}) => ({
  id, slug, name, category, price, oldPrice, rating, reviews,
  badge: opts.badge || null,
  img: opts.img || null,
  sizes: opts.sizes || ['M', 'L', 'XL', 'XXL'],
  stock: opts.stock || 'স্টকে আছে',
  desc: opts.desc || `${name} — আরামদায়ক কাপড়, যত্নে তৈরি। দৈনন্দিন ব্যবহার ও বিশেষ অনুষ্ঠান — দুটোতেই মানানসই।`,
  colors: opts.colors || ['#f97316', '#fdba74'],
  short: opts.short || name.split(' ')[0],
})

export const SEED_PRODUCTS = [
  P(1, 'premium-cotton-shirt', 'প্রিমিয়াম কটন শার্ট', 'mens', 1450, 1800, 4.5, 12, { img: U('1596755094514-f87e34085b2c'),  badge: 'bestseller', colors: ['#1e3a8a', '#60a5fa'], short: 'শার্ট' }),
  P(2, 'casual-check-shirt', 'ক্যাজুয়াল চেক শার্ট', 'mens', 950, 1200, 4.0, 8, { img: U('1602810318383-e386cc2a3ccf'),  colors: ['#7c2d12', '#fb923c'], short: 'শার্ট' }),
  P(3, 'polo-tshirt', 'পোলো টি-শার্ট', 'mens', 650, 850, 4.5, 21, { img: U('1586363104862-3a5e2ab60d99'),  badge: 'flash', colors: ['#065f46', '#34d399'], short: 'পোলো' }),
  P(4, 'graphic-tshirt', 'গ্রাফিক টি-শার্ট', 'mens', 550, 750, 4.0, 6, { img: U('1503341504253-dff4815485f1'),  colors: ['#111827', '#9ca3af'], short: 'টি-শার্ট' }),
  P(5, 'slim-fit-jeans', 'স্লিম ফিট জিন্স', 'mens', 1650, 2100, 4.5, 15, { img: U('1542272604-787c3835535d'),  badge: 'bestseller', colors: ['#1e293b', '#64748b'], short: 'জিন্স' }),
  P(6, 'chino-pant', 'চিনো প্যান্ট', 'mens', 1150, 1500, 4.0, 5, { img: U('1473966968600-fa801b869a1a'),  colors: ['#92400e', '#d97706'], short: 'প্যান্ট' }),
  P(7, 'formal-blazer', 'ফরমাল ব্লেজার', 'mens', 3500, 4500, 5.0, 4, { img: U('1594938298603-c8148c4dae35'),  badge: 'new', colors: ['#312e81', '#818cf8'], short: 'ব্লেজার' }),
  P(8, 'casual-sneakers', 'ক্যাজুয়াল স্নিকার্স', 'shoes', 2200, 2800, 4.5, 18, { img: U('1542291026-7eec264c27ff'),  badge: 'flash', sizes: ['39', '40', '41', '42', '43', '44'], colors: ['#b91c1c', '#f87171'], short: 'স্নিকার্স' }),
  P(9, 'georgette-saree', 'জর্জেট শাড়ি', 'saree', 2450, 3200, 4.5, 9, { img: U('1610030469983-98e550d6193c'),  badge: 'bestseller', sizes: ['ফ্রি সাইজ'], colors: ['#9d174d', '#f472b6'], short: 'শাড়ি' }),
  P(10, 'cotton-saree', 'সুতি শাড়ি', 'saree', 1850, 2400, 4.0, 7, { img: U('1617627143750-d86bc21e42bb'),  sizes: ['ফ্রি সাইজ'], colors: ['#7c2d12', '#fdba74'], short: 'শাড়ি' }),
  P(11, 'printed-kurti', 'প্রিন্টেড কুর্তি', 'kurti', 1250, 1600, 4.5, 11, { img: U('1597983073493-88cd35cf93b0'),  badge: 'new', colors: ['#5b21b6', '#c4b5fd'], short: 'কুর্তি' }),
  P(12, 'three-piece-set', 'থ্রি-পিস সেট', 'womens', 2150, 2800, 4.5, 14, { img: U('1583391733956-3750e0ff4e8b'),  badge: 'bestseller', colors: ['#0f766e', '#5eead4'], short: 'থ্রি-পিস' }),
  P(13, 'ladies-tops', 'লেডিস টপস', 'womens', 850, 1100, 4.0, 6, { img: U('1529139574466-a303027c1d8b'),  badge: 'flash', colors: ['#be185d', '#f9a8d4'], short: 'টপস' }),
  P(14, 'long-gown', 'লং গাউন', 'womens', 2850, 3600, 5.0, 3, { img: U('1595777457583-95e059d581b8'),  badge: 'new', colors: ['#1e3a8a', '#93c5fd'], short: 'গাউন' }),
  P(15, 'heel-sandal', 'হিল স্যান্ডেল', 'shoes', 1350, 1800, 4.0, 8, { img: U('1543163521-1bf539c55dd2'),  sizes: ['36', '37', '38', '39', '40'], colors: ['#78350f', '#fbbf24'], short: 'স্যান্ডেল' }),
  P(16, 'ladies-scarf-set', 'লেডিস স্কার্ফ সেট', 'womens', 450, 650, 4.0, 4, { img: U('1583391733956-3750e0ff4e8b'),  sizes: ['ফ্রি সাইজ'], colors: ['#831843', '#fda4af'], short: 'স্কার্ফ' }),
  P(17, 'kids-tshirt-set', 'কিডস টি-শার্ট সেট', 'kids', 700, 950, 4.5, 10, { img: U('1519238263530-99bdd11df2ea'),  badge: 'flash', sizes: ['2-3 বছর', '4-5 বছর', '6-7 বছর'], colors: ['#0369a1', '#7dd3fc'], short: 'কিডস' }),
  P(18, 'kids-frock', 'কিডস ফ্রক', 'kids', 950, 1250, 4.5, 7, { img: U('1503919545889-aef636e10ad4'),  sizes: ['2-3 বছর', '4-5 বছর', '6-7 বছর'], colors: ['#a21caf', '#e879f9'], short: 'ফ্রক' }),
  P(19, 'kids-jeans', 'কিডস জিন্স', 'kids', 850, 1100, 4.0, 5, { img: U('1475178626620-a4d074967452'),  sizes: ['2-3 বছর', '4-5 বছর', '6-7 বছর'], colors: ['#334155', '#94a3b8'], short: 'জিন্স' }),
  P(20, 'premium-panjabi', 'প্রিমিয়াম পাঞ্জাবি', 'panjabi', 1950, 2500, 5.0, 16, { img: U('1610652492500-ded49ceeb378'),  badge: 'bestseller', colors: ['#14532d', '#4ade80'], short: 'পাঞ্জাবি' }),
  P(21, 'cotton-panjabi', 'সুতি পাঞ্জাবি', 'panjabi', 1250, 1700, 4.5, 9, { img: U('1598033129183-c4f50c736f10'),  colors: ['#854d0e', '#facc15'], short: 'পাঞ্জাবি' }),
  P(22, 'fleece-hoodie', 'ফ্লিস হুডি', 'winter', 1450, 1900, 4.5, 13, { img: U('1556821840-3a63f95609a7'),  badge: 'flash', colors: ['#0f766e', '#2dd4bf'], short: 'হুডি' }),
  P(23, 'winter-jacket', 'উইন্টার জ্যাকেট', 'winter', 2950, 3800, 4.5, 6, { img: U('1551028719-00167b16eac5'),  badge: 'new', colors: ['#1e1b4b', '#a5b4fc'], short: 'জ্যাকেট' }),
  P(24, 'woolen-sweater', 'উলের সোয়েটার', 'winter', 1150, 1500, 4.0, 8, { img: U('1576871337622-98d48d1cf531'),  badge: 'flash', colors: ['#9a3412', '#fb923c'], short: 'সোয়েটার' }),
]

export const FLASH_PRODUCTS = SEED_PRODUCTS.filter((p) => p.badge === 'flash')
export const FEATURED_PRODUCTS = SEED_PRODUCTS.filter((p) => ['bestseller', 'new'].includes(p.badge)).slice(0, 6)
export const BESTSELLERS = SEED_PRODUCTS.filter((p) => p.badge === 'bestseller')

export const BLOGS = [
  { id: 1, slug: 'shiter-poshak-kenar-guide', title: 'শীতের পোশাক কেনার আগে যা জানা দরকার', excerpt: 'হুডি, জ্যাকেট না সোয়েটার — কোনটা কখন পরবেন? শীতের পোশাক বাছাইয়ের সহজ গাইড।', date: '৬ ডিসেম্বর, ২০২৬' },
  { id: 2, slug: 'panjabi-style-tips', title: 'ঈদে পাঞ্জাবি পরার স্টাইল টিপস', excerpt: 'সঠিক ফিট, রং আর ফেব্রিক — পাঞ্জাবি পরার সময় এই তিনটি বিষয় মাথায় রাখলেই হবে।', date: '২ ডিসেম্বর, ২০২৬' },
  { id: 3, slug: 'saree-care-tips', title: 'শাড়ির যত্ন নেওয়ার সহজ উপায়', excerpt: 'জর্জেট বা সুতি — যেকোনো শাড়ি অনেকদিন নতুনের মতো রাখতে এই যত্নের নিয়মগুলো মেনে চলুন।', date: '২৮ নভেম্বর, ২০২৬' },
]

export const fmt = (n) => `${Number(n).toLocaleString('en-US')}৳`
export const discountPct = (p) => (p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : 0)
