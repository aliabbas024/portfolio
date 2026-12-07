import { useEffect, useState } from 'react'
import { PROFILE } from '../content'
import { CloseIcon, MenuIcon } from './Icons'

const LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#background', label: 'Background' },
  { href: '#contact', label: 'Contact' },
]

export const Header = () => {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const initials = PROFILE.name
    .split(' ')
    .map((w) => w[0])
    .join('')

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="header__inner wrap">
        <a className="logo" href="#top" aria-label={`${PROFILE.name}, back to top`}>
          <span className="logo__mark" aria-hidden="true">
            {initials}
          </span>
          <span className="logo__name">{PROFILE.name}</span>
        </a>
        <nav className={`nav ${open ? 'is-open' : ''}`} aria-label="Main">
          <ul>
            {LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="header__end">
          <a className="btn btn--small btn--primary header__cta" href="#contact">
            Get in touch
          </a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>
    </header>
  )
}
