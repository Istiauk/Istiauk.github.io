import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { wrap } from './ui.jsx'

const items = [['about', 'About'], ['education', 'Education'], ['projects', 'Projects'], ['skills', 'Skills'], ['experience', 'Experience'], ['interests', 'Interests'], ['contact', 'Contact']]

// Dark is the default. The choice is remembered in this browser.
function ModeToggle() {
  const [light, setLight] = useState(() => document.documentElement.dataset.mode === 'light')
  const flip = () => {
    const next = !light
    setLight(next)
    if (next) document.documentElement.dataset.mode = 'light'
    else delete document.documentElement.dataset.mode
    try { localStorage.setItem('mode', next ? 'light' : 'dark') } catch { /* not saved, still switches */ }
  }
  return (
    <button type="button" onClick={flip} aria-label={light ? 'Switch to dark mode' : 'Switch to light mode'} title={light ? 'Dark mode' : 'Light mode'}
      className="grid size-11 place-items-center rounded-md text-soft transition-colors hover:text-ink">
      {light ? <Moon size={19} aria-hidden="true" /> : <Sun size={19} aria-hidden="true" />}
    </button>
  )
}

export default function Nav() {
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => {
      setScrolled(scrollY > 24)
      let current = ''
      for (const [id] of items) {
        if (document.getElementById(id).getBoundingClientRect().top <= innerHeight * 0.4) current = id
      }
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = 'contact'
      setActive(current)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update) }
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${open ? 'border-line bg-base' : scrolled ? 'border-line bg-base/95' : 'border-transparent'}`}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className={`${wrap} flex h-16 items-center justify-end gap-4`}>
        <nav aria-label="Main" className="hidden nav:block">
          <ul className="flex gap-8 text-[0.94rem]">
            {items.map(([id, label]) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={active === id ? 'true' : undefined}
                  className={`block border-b-2 py-2 transition-colors ${active === id ? 'border-accent text-ink' : 'border-transparent text-soft hover:text-ink'}`}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <ModeToggle />
        <button type="button" className="-mr-2 grid size-11 place-items-center nav:hidden" aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && (
        <nav id="menu" aria-label="Main" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-base nav:hidden">
          <ul className={`${wrap} py-3`}>
            {items.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)} className={`serif block py-2.5 text-2xl ${active === id ? 'text-accent' : ''}`}>{label}</a></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
