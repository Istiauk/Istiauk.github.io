import { useEffect, useRef, useState } from 'react'
import { Plus } from 'lucide-react'

export const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10'

const buttonBase = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-6 font-medium transition-colors duration-200'
export const primary = `${buttonBase} bg-accent hover:bg-accent-hi [color:var(--color-base)]`
export const secondary = `${buttonBase} border border-edge text-ink hover:border-ink hover:bg-panel`
export const textLink = 'text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:decoration-accent'

// Gentle fade-in, only for content that starts below the screen.
export function Reveal({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [wait, setWait] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < innerHeight) return
    setWait(true)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting || e.boundingClientRect.top < 0) { setWait(false); io.disconnect() }
    }, { rootMargin: '0px 0px -8% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${wait ? 'reveal-wait' : ''} ${className}`} {...rest}>{children}</Tag>
}

// Keeps short hyphenated terms such as L1-Norm on one line.
export const keepTerms = (text) => text.split(/(L1-Norm)/).map((t, i) => (t === 'L1-Norm' ? <span key={i} className="whitespace-nowrap">{t}</span> : t))

export function Heading({ children, className = '' }) {
  return <h2 className={`text-[clamp(2.25rem,4.4vw,3.5rem)] leading-[1.05] tracking-[-0.015em] ${className}`}>{children}</h2>
}

// A clearly marked gap for content that is not confirmed yet.
export function ToAdd({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-edge px-3 py-1.5 text-sm text-muted">
      <Plus size={14} aria-hidden="true" />{children}
    </span>
  )
}
