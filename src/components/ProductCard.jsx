import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORY_MAP, discountPct, fmt } from '../data/products'
import { useStore } from '../lib/store'
import { IconCart, IconHeart, IconStar } from './icons'

// Product visual: real demo photo when the product has one; gradient tile
// (with the product's short label) as the fallback when there is no photo
// or the photo fails to load — so a card never goes blank.
export function ProductTile({ product, className = '', textClass = 'text-2xl' }) {
  const [imgFailed, setImgFailed] = useState(false)
  if (product.img && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-gray-100 ${className}`}>
        <img src={product.img} alt={product.name} loading="lazy" onError={() => setImgFailed(true)} className="absolute inset-0 w-full h-full object-cover" />
      </div>
    )
  }
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{ background: `linear-gradient(135deg, ${product.colors[0]}, ${product.colors[1]})` }}
      role="img" aria-label={product.name}
    >
      <span className={`text-white font-bold drop-shadow-md ${textClass}`}>{product.short}</span>
    </div>
  )
}

export function Stars({ rating, reviews }) {
  const full = Math.round(rating)
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`রেটিং ${rating} / ৫`}>
      {[1, 2, 3, 4, 5].map((i) => (<IconStar key={i} filled={i <= full} width={13} height={13} />))}
      <span className="text-gray-500 text-[11px] sm:text-xs ml-1">{rating.toFixed(1)}{reviews != null ? ` (${reviews})` : ''}</span>
    </span>
  )
}

export default function ProductCard({ product }) {
  const { addToCart, openCart, wishlist, toggleWishlist } = useStore()
  const pct = discountPct(product)
  const wished = wishlist.includes(product.id)
  const add = () => {
    addToCart(product, { label: product.sizes[0] }, 1)
    openCart()
  }
  return (
    <article className="card-product flex flex-col group">
      <Link to={`/product/${product.slug}`} className="block relative">
        <ProductTile product={product} className="w-full aspect-square" />
        {pct > 0 && (
          <span className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">-{pct}%</span>
        )}
        {product.badge === 'new' && (
          <span className="absolute top-2 right-2 bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded">নতুন</span>
        )}
      </Link>
      <div className="p-3 flex flex-col flex-1">
        <span className="text-xs text-gray-500">{CATEGORY_MAP[product.category]?.name}</span>
        <h3 className="mt-0.5 font-semibold text-[15px] leading-snug text-gray-900 line-clamp-2 min-h-[2.6em]">
          <Link to={`/product/${product.slug}`} className="hover:text-[#ea580c]">{product.name}</Link>
        </h3>
        <div className="mt-1"><Stars rating={product.rating} reviews={product.reviews} /></div>
        <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
          <span className="font-bold text-[#ea580c] text-[16px]">{fmt(product.price)}</span>
          {product.oldPrice > product.price && (
            <span className="text-gray-400 text-sm line-through">{fmt(product.oldPrice)}</span>
          )}
        </div>
        <div className="mt-3 flex gap-2">
          <button onClick={add} className="btn-orange flex-1 min-w-0 py-2 text-sm whitespace-nowrap">
            <IconCart width={16} height={16} className="shrink-0" />
            <span className="hidden min-[400px]:inline">কার্টে যোগ করুন</span>
            <span className="min-[400px]:hidden">কার্ট</span>
          </button>
          <button onClick={() => toggleWishlist(product.id)} aria-label={wished ? `${product.name} উইশলিস্ট থেকে সরান` : `${product.name} উইশলিস্টে রাখুন`} aria-pressed={wished} className={`w-10 shrink-0 border rounded-md flex items-center justify-center ${wished ? 'text-red-600 border-red-300 bg-red-50' : 'text-gray-500 border-gray-200 hover:text-red-600 hover:border-red-300'}`}>
            <IconHeart filled={wished} width={18} height={18} />
          </button>
        </div>
      </div>
    </article>
  )
}
