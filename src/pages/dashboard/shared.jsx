// Shared LineOne-style dashboard pieces (white cards, soft shadow, 16px radius).
// Dark mode is class-based: the layout root gets `.dark` and these pieces
// carry `dark:` variants. Colours here are the dashboard's own system
// (violet primary) — the storefront orange is deliberately NOT used.
import { ORDER_STATUS_BN } from '../../lib/store'
import { fmt } from '../../data/products'

export function Card({ title, sub, action, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#131f38] dark:shadow-none ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            {title && <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h2>}
            {sub && <p className="text-xs text-slate-400 dark:text-slate-400 mt-0.5">{sub}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

const CHIP_COLORS = {
  violet: 'bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300',
  orange: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300',
  blue: 'bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300',
  pink: 'bg-pink-100 text-pink-700 dark:bg-pink-500/20 dark:text-pink-300',
  green: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
  slate: 'bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300',
}

export function Chip({ tone = 'violet', children }) {
  return <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${CHIP_COLORS[tone] || CHIP_COLORS.violet}`}>{children}</span>
}

export function StatCard({ label, value, chip, chipTone, sub, icon }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#131f38] dark:shadow-none">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</p>
        {icon && <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-500/20 dark:text-violet-300">{icon}</span>}
      </div>
      <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-[28px]">{value}</p>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {chip && <Chip tone={chipTone}>{chip}</Chip>}
        {sub && <span className="text-xs text-slate-400 dark:text-slate-400">{sub}</span>}
      </div>
    </div>
  )
}

export function DemoToggle({ on, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!on)}
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold transition ${on ? 'border-violet-600 bg-violet-600 text-white' : 'border-slate-200 bg-white text-slate-600 hover:border-violet-400 hover:text-violet-700 dark:border-white/15 dark:bg-[#131f38] dark:text-slate-300'}`}
      aria-pressed={on}
    >
      <span className={`h-2 w-2 rounded-full ${on ? 'bg-white' : 'bg-violet-500'}`} />
      নমুনা ডেটা {on ? 'দেখানো হচ্ছে' : 'দেখুন'}
    </button>
  )
}

export function SampleNote() {
  return (
    <p className="rounded-xl bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-700 dark:bg-amber-500/10 dark:text-amber-300">
      নমুনা ডেটা দেখানো হচ্ছে — এগুলো আসল অর্ডার নয়, ড্যাশবোর্ড কেমন দেখাবে তা বোঝানোর জন্য। আসল ডেটা দেখতে টগলটি বন্ধ করুন।
    </p>
  )
}

export function EmptyState({ title, hint }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center dark:border-white/15">
      <p className="font-bold text-slate-600 dark:text-slate-300">{title}</p>
      {hint && <p className="mt-1 text-sm text-slate-400 dark:text-slate-400">{hint}</p>}
    </div>
  )
}

const STATUS_TONE = { Pending: 'orange', Confirmed: 'blue', Shipped: 'violet', Delivered: 'green', Cancelled: 'slate' }
export function StatusPill({ status }) {
  return <Chip tone={STATUS_TONE[status] || 'slate'}>{ORDER_STATUS_BN[status] || status}</Chip>
}

// Simple SVG line chart (no chart library). `series`: [{label, value}].
export function LineChart({ series, height = 180 }) {
  const w = 640
  const h = height
  const pad = { l: 44, r: 12, t: 12, b: 26 }
  const max = Math.max(1, ...series.map((s) => s.value))
  const x = (i) => pad.l + (i * (w - pad.l - pad.r)) / Math.max(1, series.length - 1)
  const y = (v) => pad.t + (1 - v / max) * (h - pad.t - pad.b)
  const points = series.map((s, i) => `${x(i)},${y(s.value)}`).join(' ')
  const area = `${pad.l},${h - pad.b} ${points} ${x(series.length - 1)},${h - pad.b}`
  const ticks = [0, 0.5, 1].map((f) => Math.round(max * f))
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="বিক্রির ইতিহাস চার্ট">
      <defs>
        <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </linearGradient>
      </defs>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="#e2e8f0" strokeDasharray="3 4" className="dark:opacity-20" />
          <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#94a3b8">{t >= 1000 ? `${Math.round(t / 1000)}k` : t}</text>
        </g>
      ))}
      <polygon points={area} fill="url(#lineFill)" />
      <polyline points={points} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {series.map((s, i) => (
        <circle key={i} cx={x(i)} cy={y(s.value)} r="3.5" fill="#fff" stroke="#7c3aed" strokeWidth="2" />
      ))}
      {series.filter((_, i) => i % Math.ceil(series.length / 7) === 0).map((s, k, arr) => {
        const i = series.indexOf(s)
        return <text key={k} x={x(i)} y={h - 8} textAnchor="middle" fontSize="11" fill="#94a3b8">{s.label}</text>
      })}
    </svg>
  )
}

// Simple SVG bar chart. `series`: [{label, value}].
export function BarChart({ series, height = 200 }) {
  const w = 640
  const h = height
  const pad = { l: 44, r: 12, t: 12, b: 26 }
  const max = Math.max(1, ...series.map((s) => s.value))
  const bw = (w - pad.l - pad.r) / series.length
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full" role="img" aria-label="বার চার্ট">
      {[0, 0.5, 1].map((f) => {
        const t = Math.round(max * f)
        const y = pad.t + (1 - f) * (h - pad.t - pad.b)
        return (
          <g key={f}>
            <line x1={pad.l} x2={w - pad.r} y1={y} y2={y} stroke="#e2e8f0" strokeDasharray="3 4" className="dark:opacity-20" />
            <text x={pad.l - 8} y={y + 4} textAnchor="end" fontSize="11" fill="#94a3b8">{t >= 1000 ? `${Math.round(t / 1000)}k` : t}</text>
          </g>
        )
      })}
      {series.map((s, i) => {
        const bh = (s.value / max) * (h - pad.t - pad.b)
        return (
          <g key={i}>
            <rect x={pad.l + i * bw + bw * 0.2} y={pad.t + (h - pad.t - pad.b) - bh} width={bw * 0.6} height={Math.max(bh, 2)} rx="6" fill={i === series.length - 1 ? '#7c3aed' : '#c4b5fd'} />
            <text x={pad.l + i * bw + bw / 2} y={h - 8} textAnchor="middle" fontSize="11" fill="#94a3b8">{s.label}</text>
          </g>
        )
      })}
    </svg>
  )
}

// Simple SVG donut. `parts`: [{label, value, color}].
export function Donut({ parts, size = 180 }) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1
  const r = 70
  const c = 2 * Math.PI * r
  let offset = 0
  return (
    <div className="flex flex-wrap items-center gap-5">
      <svg width={size} height={size} viewBox="0 0 180 180" role="img" aria-label="ডোনাট চার্ট" className="shrink-0">
        <circle cx="90" cy="90" r={r} fill="none" stroke="#e2e8f0" strokeWidth="22" className="dark:opacity-20" />
        {parts.filter((p) => p.value > 0).map((p) => {
          const len = (p.value / total) * c
          const el = <circle key={p.label} cx="90" cy="90" r={r} fill="none" stroke={p.color} strokeWidth="22" strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} transform="rotate(-90 90 90)" />
          offset += len
          return el
        })}
        <text x="90" y="86" textAnchor="middle" fontSize="22" fontWeight="800" fill="currentColor" className="fill-slate-800 dark:fill-white">{total}</text>
        <text x="90" y="106" textAnchor="middle" fontSize="11" fill="#94a3b8">মোট</text>
      </svg>
      <ul className="space-y-2 text-sm">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <span className="h-3 w-3 rounded-sm" style={{ background: p.color }} />
            {p.label}
            <b className="ml-auto pl-4 text-slate-800 dark:text-white">{p.value}</b>
          </li>
        ))}
      </ul>
    </div>
  )
}

export { fmt }
