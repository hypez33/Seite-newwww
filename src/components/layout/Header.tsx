import { useEffect, useState } from 'react'
import { cn } from '../../utils/cn'

const navItems = [
  { label: 'Overview', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#apply' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')

    const closeMenuOnDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false)
      }
    }

    mediaQuery.addEventListener('change', closeMenuOnDesktop)
    return () => mediaQuery.removeEventListener('change', closeMenuOnDesktop)
  }, [])

  return (
    <header className="site-header" id="home">
      <div className="shell header-frame neu-extruded">
        <div className="header-row neu-inset-small">
          <a className="brand" href="#home">
            <span className="brand-mark neu-extruded-small" aria-hidden="true">
              S
            </span>
            <span>SoftForm UI</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} className="nav-link" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="mobile-toggle neu-extruded-small"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 7h18" />
                <path d="M3 12h18" />
                <path d="M3 17h18" />
              </svg>
            )}
          </button>
        </div>

        <nav id="mobile-navigation" className={cn('mobile-nav', menuOpen && 'is-open')} aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a key={item.href} className="nav-link neu-extruded-small" href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
