import { Suspense, lazy, useState, useEffect } from 'react'
import { CountdownTimer } from '../ui/CountdownTimer'
import { Button } from '../ui/Button'
import { GlitchText } from '../ui/GlitchText'

const ParticleBackground = lazy(() =>
  import('../ui/ParticleBackground').then((m) => ({ default: m.ParticleBackground }))
)

const ParticleFallback = () => (
  <div
    className="absolute inset-0 z-0"
    style={{
      background:
        'radial-gradient(ellipse at 70% 20%, rgba(138,43,226,0.18) 0%, transparent 55%),' +
        'radial-gradient(ellipse at 20% 80%, rgba(106,30,176,0.12) 0%, transparent 50%)',
    }}
  />
)

const ease = 'cubic-bezier(0.22,1,0.36,1)'

function FadeSlide({
  children,
  delay = 0,
  from = 'bottom',
  className = '',
}: {
  children: React.ReactNode
  delay?: number
  from?: 'bottom' | 'top' | 'right' | 'none'
  className?: string
}) {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay * 1000)
    return () => clearTimeout(t)
  }, [delay])

  const startTransform =
    from === 'bottom' ? 'translateY(24px)' :
    from === 'top'    ? 'translateY(-16px)' :
    from === 'right'  ? 'translateX(16px)' :
    'none'

  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : startTransform,
        transition: `opacity 0.7s ${ease} ${delay}s, transform 0.7s ${ease} ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

export function Hero() {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)')
    setIsMobile(mq.matches)
  }, [])

  return (
    <section className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden scanlines">
      {/* 3D Background */}
      <Suspense fallback={<ParticleFallback />}>
        <ParticleBackground reduced={isMobile} />
      </Suspense>

      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 grid-bg opacity-40 pointer-events-none" />

      {/* Gradient vignette */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center bottom, rgba(8,8,8,0.8) 0%, transparent 60%),' +
            'radial-gradient(ellipse at center top, rgba(8,8,8,0.4) 0%, transparent 50%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 sm:px-12 lg:px-16 py-20 max-w-5xl mx-auto w-full">

        {/* Pre-title badge */}
        <FadeSlide delay={0.2} from="top">
          <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 border border-[#8A2BE2]/30 bg-[#8A2BE2]/08">
            <span className="w-1 h-1 rounded-full bg-[#8A2BE2] animate-pulse" />
            <span className="font-mono text-[0.6rem] text-[#8A2BE2] tracking-[0.35em] uppercase">
              JSS Academy of Technical Education, Bangalore
            </span>
          </div>
        </FadeSlide>

        {/* Main title — Azurite font */}
        <FadeSlide delay={0.35} from="bottom">
          <GlitchText
            text="ANVESHAN"
            tag="h1"
            className="font-azurite text-[clamp(4rem,13vw,11rem)] leading-none text-white"
          />
        </FadeSlide>

        {/* Year */}
        <FadeSlide delay={0.5} from="right">
          <span className="font-mono text-[#8A2BE2] text-xl sm:text-2xl lg:text-3xl font-semibold tracking-[0.5em] -mt-2 block">
            2026
          </span>
        </FadeSlide>

        {/* Motto */}
        <FadeSlide delay={0.65} from="none">
          <p className="mt-5 font-body italic text-base sm:text-lg text-text-muted tracking-wide">
            Where Tech Meets Talent
          </p>
        </FadeSlide>

        {/* Date line */}
        <FadeSlide delay={0.8} from="none">
          <div className="mt-4 flex items-center gap-3">
            <span className="h-px w-6 bg-[#8A2BE2]/40" />
            <span className="font-mono text-[0.6rem] text-text-muted tracking-[0.35em] uppercase">
              Apr 09&ndash;11 &middot; Bangalore
            </span>
            <span className="h-px w-6 bg-[#8A2BE2]/40" />
          </div>
        </FadeSlide>

        {/* CTAs */}
        <FadeSlide delay={1.0} from="bottom">
          <div className="mt-10 flex flex-col sm:flex-row gap-3">
            <Button as="link" to="/events" variant="fill">Explore Events</Button>
            <Button as="link" to="/about" variant="outline">Learn More</Button>
          </div>
        </FadeSlide>

        {/* Countdown */}
        <FadeSlide delay={1.2} from="bottom">
          <div className="mt-14">
            <CountdownTimer />
          </div>
        </FadeSlide>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{
          opacity: 0,
          animation: `fadeInUp 0.6s ${ease} 1.6s forwards`,
        }}
      >
        <span className="font-mono text-[0.5rem] text-text-muted tracking-[0.4em] uppercase">Scroll</span>
        <div
          className="w-px h-8 bg-gradient-to-b from-[#8A2BE2]/60 to-transparent"
          style={{ animation: 'scrollBob 1.5s ease-in-out infinite' }}
        />
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateX(-50%) translateY(8px); }
          to   { opacity: 1; transform: translateX(-50%) translateY(0); }
        }
        @keyframes scrollBob {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(8px); }
        }
      `}</style>
    </section>
  )
}
