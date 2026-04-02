import { useState } from 'react'
import { Link } from 'react-router-dom'
import ripImg from '../../assets/images/easter-eggs/rip.jpg'

const pageLinks = [
  { label: 'About',    href: '/about' },
  { label: 'Events',   href: '/events' },
  { label: 'Gallery',  href: '/gallery' },
  { label: 'Team',     href: '/team' },
  { label: 'Merch',    href: '/merch' },
  { label: 'Sponsors', href: '/sponsors' },
]

const policyLinks = [
  { label: 'Privacy Policy',   href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms-of-service' },
  { label: 'Shipping Policy',  href: '/shipping-policy' },
]

export function Footer() {
  const [ripHovered, setRipHovered] = useState(false)
  const [shreyasHovered, setShreyasHovered] = useState(false)

  return (
    <footer className="relative z-10 border-t border-[#1a1a1a] bg-[#080808]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16">

          {/* Brand */}
          <div>
            <p className="font-azurite text-2xl lg:text-3xl text-white tracking-widest">
              ANVESHAN
            </p>
            <p className="mt-1 font-mono text-[0.6rem] lg:text-[0.7rem] text-text-muted tracking-[0.3em] uppercase">
              Where Tech Meets Talent
            </p>
            <p className="mt-4 font-body text-sm lg:text-base text-text-muted leading-relaxed">
              JSS Academy of Technical Education
              <br />
              Bangalore &mdash; April 9&ndash;11, 2026
            </p>
          </div>

          {/* Pages */}
          <div>
            <p className="font-mono text-[0.6rem] lg:text-[0.7rem] text-text-muted tracking-[0.3em] uppercase mb-5">
              Navigate
            </p>
            <ul className="space-y-3">
              {pageLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="link-arrow">
                    {link.label}
                    <span className="arrow">&#8594;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="font-mono text-[0.6rem] lg:text-[0.7rem] text-text-muted tracking-[0.3em] uppercase mb-5">
              Legal
            </p>
            <ul className="space-y-3">
              {policyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="link-arrow">
                    {link.label}
                    <span className="arrow">&#8594;</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#1a1a1a] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[0.6rem] lg:text-[0.65rem] text-text-muted tracking-widest">
            &copy; 2026{' '}
            <span
              className="relative cursor-default"
              onMouseEnter={() => setRipHovered(true)}
              onMouseLeave={() => setRipHovered(false)}
            >
              Anveshan 2026
              {ripHovered && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50 pointer-events-none w-96">
                  <img
                    src={ripImg}
                    alt=""
                    className="w-full h-auto rounded shadow-lg border border-[#2a2a2a]"
                  />
                </span>
              )}
            </span>
            , JSSATE Bangalore. All rights reserved.
          </p>
          <p className="font-mono text-[0.6rem] lg:text-[0.65rem] text-text-muted">
            Built by{' '}
            <span
              className="relative cursor-default"
              onMouseEnter={() => setShreyasHovered(true)}
              onMouseLeave={() => setShreyasHovered(false)}
            >
              Shreyas Salankimatt
              {shreyasHovered && (
                <span className="ml-1 text-text-muted opacity-60 animate-slide-in-right">(out of pity)</span>
              )}
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
