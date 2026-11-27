import { Link } from 'react-router-dom'

export default function SectionHeader({ title, to, actionLabel = 'সব দেখুন' }) {
  return (
    <div className="mb-5">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">{title}</h2>
        {to && (
          <Link to={to} className="btn-orange px-4 py-1.5 text-[13px] shrink-0">{actionLabel}</Link>
        )}
      </div>
      <div className="section-rule mt-3" />
    </div>
  )
}

export function PageHero({ title, subtitle, breadcrumb }) {
  return (
    <div className="w-full bg-white border-b border-gray-200">
      <div className="max-w-[1300px] mx-auto px-4 py-6 sm:py-8">
        {breadcrumb && <p className="text-sm text-gray-500 mb-1">{breadcrumb}</p>}
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{title}</h1>
        {subtitle && <p className="mt-1 text-gray-500">{subtitle}</p>}
      </div>
    </div>
  )
}
