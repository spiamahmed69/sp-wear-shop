# SP Wear Shop — সেরা পোশাকের দোকান

React 19 + Vite + Tailwind v4, Bengali-first, prices in ৳ (taka). Design system
from a real browse of shopmart.borbila.net on 2026-11-27 (see
`~/workspace/shopmart-inspection/design-notes.md`): orange sticky header
(#F97316, logo left, big centred search, cart right), orange utility top bar
(free shipping over ৳6,500), centred ~1300px container, hero carousel + side
banner, circular categories, Flash Sale countdown, 6-column product grids,
4-column benefits strip, 3-column blogs, dark multi-column footer with a black
copyright strip. Layout and style only — all text, logo, product names and
contact details are our own; nothing was copied from ShopMart/Borbila.
Product visuals are CSS gradient tiles (no external images), so cards render
instantly — ShopMart's lazy-load blank-image quirk was deliberately NOT copied.

## Routes
`/` home · `/shop` (filters, sort, grid/list, pagination) · `/category/:slug`
(8 wear categories) · `/product/:slug` (gallery, sizes, tabs, related) ·
`/cart` (full page + coupon SP10) · `/checkout` (COD / bKash / Nagad + txn ID,
order ID `SP-XXXXXX`) · `/track-order` · `/login` · `/signup` · `/my-account` ·
`/admin` · `/about` · `/contact` · `/faq` · `/return-policy` · 404

## Demo data (localStorage only — no backend/Firebase yet)
- Cart + orders + demo accounts live in the browser's localStorage.
- Order placement generates an order ID (`SP-XXXXXX`); Track Order looks it up
  by order ID + phone.
- Demo admin: `admin@spwearshop.com` / `admin123` — **change before live use**.
- Demo customer: `demo@sp.com` / `demo123`.
- Admin panel: dashboard (products / orders / revenue), product CRUD
  (overrides seed data in localStorage), order status management, settings
  (shop name, delivery charge, free-delivery threshold, bKash/Nagad numbers —
  empty by default, no real numbers invented).
- All 24 products and the sample reviews are labelled নমুনা in the UI.

## Still pending (needs the user)
- Deploy (Vercel/Netlify) + GitHub repo — not done yet.
- Real Firebase project + env vars, real bKash/Nagad numbers, real phone /
  email / address in the footer and contact page.
- Real product photos to replace the gradient tiles.

## Build
```bash
npm install
npm run build   # client build + SSR bundle + prerender + sitemap
npm run preview
```

Prerender: all public routes (home, shop, 8 categories, 24 products, cart,
checkout, track-order, about, contact, faq, return-policy = 41 routes) get
static HTML — verified 41/41 in the build. `/login`, `/signup`, `/my-account` and `/admin` are login-gated
app pages and are intentionally not prerendered.
