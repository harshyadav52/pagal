import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../../data/navigation'
import { SITE } from '../../data/site'
import ThemeToggle from '../ui/ThemeToggle'
import ResumeNavButton from '../ui/ResumeNavButton'
import ResumeActions from '../ui/ResumeActions'
import useActiveSection from '../../hooks/useActiveSection'
import logo from '../../assets/logo.svg'

const SECTION_IDS = NAV_LINKS.map(({ href }) => href.slice(1))

export default function Header() {
  const active = useActiveSection(SECTION_IDS)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    const onResize = () => window.innerWidth > 720 && setMenuOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [menuOpen])

  return (
    <header>
      <div className="wrap nav-row">
        <a className="brand" href="#top" aria-label={`${SITE.name} — back to top`}>
          <img src={logo} alt="" width="48" height="48" />
        </a>
        <nav className="links neu-raised" aria-label="Main">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={active === href.slice(1) ? 'is-active' : undefined}
              aria-current={active === href.slice(1) ? 'true' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <ThemeToggle />
          <ResumeNavButton />
          <button
            type="button"
            className={`menu-toggle neu-raised${menuOpen ? ' is-open' : ''}`}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${menuOpen ? ' is-open' : ''}`}>
        <nav aria-label="Mobile">
          {NAV_LINKS.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              className={active === href.slice(1) ? 'is-active' : undefined}
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-actions">
          <ResumeActions />
        </div>
      </div>
    </header>
  )
}
