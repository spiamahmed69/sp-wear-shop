import { useEffect, useState } from 'react'
import { IconChevronUp } from './icons'

// Floating back-to-top button on every page: appears after scrolling down,
// one click smoothly scrolls to the top. On mobile it sits above the
// bottom app nav bar so the two never overlap.
export default function BackToTop() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!show) return null
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="উপরে যান"
      className="fixed z-40 right-4 bottom-20 lg:bottom-6 w-11 h-11 rounded-full bg-[#f97316] text-white shadow-lg flex items-center justify-center hover:bg-[#ea580c]"
    >
      <IconChevronUp width={22} height={22} />
    </button>
  )
}
