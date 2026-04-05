import { useState, useEffect, type ReactNode } from 'react'
import { Link } from 'react-router-dom'


const ease = 'cubic-bezier(0.22,1,0.36,1)'

function FadeUp({ children, delay = 0, className = '' }: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const [vis, setVis] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVis(true), delay * 1000)
    return () => clearTimeout(t)
  }, [delay])
  return (
    <div
      className={className}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? 'none' : 'translateY(18px)',
        transition: `opacity 0.65s ${ease}, transform 0.65s ${ease}`,
      }}
    >
      {children}
    </div>
  )
}

export function Sponsors() {
  return (
    <main className="relative min-h-screen bg-bg flex items-center justify-center overflow-hidden">

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(138,43,226,0.08), transparent 65%),' +
            'radial-gradient(ellipse at 80% 80%, rgba(106,30,176,0.05), transparent 50%)',
        }}
      />
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 sm:px-8 max-w-xl mx-auto w-full">

        <FadeUp delay={0.1}>
          <p className="font-mono text-[0.6rem] text-[#8A2BE2] tracking-[0.45em] uppercase">
            Anveshan 2026
          </p>
        </FadeUp>

        <FadeUp delay={0.25}>
          <h1 className="mt-5 font-azurite text-7xl sm:text-8xl lg:text-9xl text-white leading-none">
            Sponsors
          </h1>
        </FadeUp>

        <FadeUp delay={0.4}>
          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#8A2BE2]/35" />
            <span className="font-mono text-[0.6rem] text-[#8A2BE2] tracking-[0.5em] uppercase">
              Will Be Revealed Soon
            </span>
            <span className="h-px w-10 bg-[#8A2BE2]/35" />
          </div>
        </FadeUp>

        <FadeUp delay={0.55}>
          <p className="mt-8 font-body text-text-muted leading-relaxed text-sm sm:text-base">
            We're in talks with some great partners.
            <br />
            Sponsor details will be announced soon.
          </p>
        </FadeUp>

        <FadeUp delay={0.7}>
          <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a href="mailto:sponsorship@jssanveshan.com" className="btn btn-fill">
              Become a Sponsor
            </a>
            <Link to="/" className="btn btn-outline">
              Back to Home
            </Link>
          </div>
        </FadeUp>

      </div>
    </main>
  )
}
