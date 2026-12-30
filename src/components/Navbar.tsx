import { useEffect, useState } from 'react'

const NAV_LINKS = [
  { href: '#home', idx: '0', label: 'home' },
  { href: '#about', idx: '1', label: 'about' },
  { href: '#roadmap', idx: '2', label: 'roadmap' },
  { href: '#honors', idx: '3', label: 'honors' },
  { href: '#events', idx: '4', label: 'events' },
  { href: '#join', idx: '5', label: 'join' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="brand" aria-label="重庆邮电大学 ACM 协会首页">
          <span className="brand__session">[CQUPT-ACM]</span>
          <span className="brand__path">
            <span className="t-green">acmer@nanshan</span>:<span className="t-dim">~</span>$
          </span>
        </a>

        <nav className="nav-links" aria-label="主导航">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="nav-link">
              <span className="nav-link__idx">{link.idx}:</span>
              <span>{link.label}</span>
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a href="#join" className="btn btn--primary btn--sm">
            ./join.sh
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? '关闭菜单' : '打开导航菜单'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? '[ X ]' : '[ MENU ]'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer__inner">
            <div className="mobile-drawer__head">$ ls ./sections/</div>
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="mobile-drawer__link"
                onClick={() => setMobileOpen(false)}
              >
                <span className="t-green">[{link.idx}]</span>
                <span>./{link.label}</span>
              </a>
            ))}
            <a
              href="#join"
              className="btn btn--primary mobile-drawer__cta"
              onClick={() => setMobileOpen(false)}
            >
              $ ./join_cqupt_acm.sh
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
