import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navLinks = [
  { label: 'About',    href: '/about' },
  { label: 'Gallery',  href: '/gallery' },
  { label: 'Team',     href: '/team' },
  { label: 'Merch',    href: '/merch' },
  { label: 'Sponsors', href: '/sponsors' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <>
      <nav
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass border-b border-[#2a2a2a]' : 'bg-transparent'
        }`}
        style={{
          transform: 'translateY(0)',
          animation: 'slideNavDown 0.5s cubic-bezier(0.22,1,0.36,1) forwards',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="group flex items-baseline gap-1.5">
            <span className="font-azurite text-xl lg:text-2xl text-white group-hover:text-[#8A2BE2] transition-colors duration-300">
              ANVESHAN
            </span>
            <span className="font-mono text-[0.6rem] lg:text-[0.65rem] text-text-muted tracking-widest">2026</span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const active =
                location.pathname === link.href ||
                location.pathname.startsWith(link.href + '/')
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`font-mono text-[0.65rem] lg:text-[0.75rem] tracking-widest uppercase transition-colors duration-200 relative ${
                    active ? 'text-[#8A2BE2]' : 'text-text-muted hover:text-white'
                  }`}
                >
                  {link.label}
                  {active && (
                    <span
                      className="absolute -bottom-0.5 left-0 w-full h-px bg-[#8A2BE2]"
                      style={{ transform: 'scaleX(1)', transformOrigin: 'left' }}
                    />
                  )}
                </Link>
              )
            })}

            {/* Events — purple fill button at far right */}
            <Link
              to="/events"
              className="btn btn-fill"
              style={{ padding: '0.45rem 1.1rem', fontSize: '0.65rem' }}
            >
              Events
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="md:hidden p-2 text-text-muted hover:text-white transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            <div className="w-5 flex flex-col gap-1.5">
              <span
                className="block h-px bg-current"
                style={{
                  transform: menuOpen ? 'rotate(45deg) translateY(8px)' : 'none',
                  transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
                }}
              />
              <span
                className="block h-px bg-current"
                style={{
                  opacity: menuOpen ? 0 : 1,
                  transition: 'opacity 0.2s ease',
                }}
              />
              <span
                className="block h-px bg-current"
                style={{
                  transform: menuOpen ? 'rotate(-45deg) translateY(-8px)' : 'none',
                  transition: 'transform 0.3s cubic-bezier(0.22,1,0.36,1)',
                }}
              />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="fixed top-16 inset-x-0 z-40 glass border-b border-[#2a2a2a] py-5 px-6 flex flex-col gap-1 md:hidden"
          style={{ animation: 'slideNavDown 0.2s cubic-bezier(0.22,1,0.36,1) forwards' }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="font-mono text-sm text-text-muted hover:text-white transition-colors py-3 border-b border-[#1a1a1a] tracking-wider uppercase"
            >
              {link.label}
            </Link>
          ))}
          {/* Events — full-width purple button at bottom of mobile menu */}
          <div className="pt-4">
            <Link to="/events" className="btn btn-fill w-full justify-center">
              Events
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideNavDown {
          from { opacity: 0; transform: translateY(-10px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </>
  )
}
