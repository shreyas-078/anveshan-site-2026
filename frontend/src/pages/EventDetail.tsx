import { useState, Suspense, lazy, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { events } from '../data/events'
// import { RegistrationModal } from '../components/payment/RegistrationModal'
import { CategoryRegistration } from '../components/payment/CategoryRegistration'
import { EventObject3D } from '../components/ui/EventObject3D'
import type { PageBgVariant } from '../components/ui/PageBackground'

const PageBackground = lazy(() =>
  import('../components/ui/PageBackground').then((m) => ({ default: m.PageBackground }))
)

const categoryColor: Record<string, string> = {
  technical: '#8A2BE2',
  general: '#7c3aed',
  gaming: '#9d45f5',
  sports: '#6d28d9',
}

function categoryVariant(cat: string): PageBgVariant {
  if (cat === 'technical') return 'grid'
  if (cat === 'gaming') return 'warp'
  if (cat === 'sports') return 'constellation'
  return 'drift'
}

const ease = 'cubic-bezier(0.22,1,0.36,1)'

function SlideIn({ children, delay = 0, className = '' }: {
  children: React.ReactNode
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
        transform: vis ? 'none' : 'translateY(20px)',
        transition: `opacity 0.6s ${ease} ${delay}s, transform 0.6s ${ease} ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

function parseTextWithLinks(text: string) {
  const urlRegex = /(https?:\/\/[^\s]+)/g
  if (!urlRegex.test(text)) return text
  return text.split(urlRegex).map((part, i) => {
    if (part.match(urlRegex)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#8A2BE2] underline hover:text-[#9d45f5] transition-colors"
        >
          {part}
        </a>
      )
    }
    return part
  })
}

export function EventDetail() {
  const { eventId } = useParams<{ eventId: string }>()
  const event = events.find((e) => e.id === eventId)
  // const [registerOpen, setRegisterOpen] = useState(false)

  if (!event) {
    return (
      <main className="min-h-screen bg-bg flex items-center justify-center pt-16">
        <div className="text-center">
          <p className="font-mono text-text-muted mb-4">Event not found.</p>
          <Link to="/events" className="link-arrow">
            Back to Events <span className="arrow">&#8594;</span>
          </Link>
        </div>
      </main>
    )
  }

  const color = categoryColor[event.category] || '#8A2BE2'
  const variant = categoryVariant(event.category)

  const detailRows = [
    ['Date', event.date],
    event.time !== 'TBD' ? ['Time', event.time] : null,
    ['Team Size', event.teamSize],
    ['Entry Fee', event.isFree ? 'Free' : `\u20b9${event.price} per ${event.priceUnit}`],
    event.minTeams != null ? ['Min. Teams', `${event.minTeams} teams required`] : null,
    event.maxTeams != null ? ['Max. Teams', `${event.maxTeams} slots total`] : null,
  ].filter(Boolean) as [string, string][]

  return (
    <main className="relative min-h-screen bg-bg">
      <Suspense fallback={null}>
        <PageBackground variant={variant} />
      </Suspense>

      {/* ── Hero section — fills the viewport ── */}
      <div className="relative z-10 min-h-[100dvh] flex flex-col">

        {/* Back link */}
        <div className="max-w-5xl mx-auto section-padding w-full pt-24">
          <SlideIn delay={0}>
            <Link to="/events" className="link-arrow">
              &#8592; Back to Events <span className="arrow" />
            </Link>
          </SlideIn>
        </div>

        {/* Two-column hero — grows to fill remaining viewport height */}
        <div className="flex-1 max-w-5xl mx-auto section-padding w-full grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-10 items-center py-10">

          {/* Left: title + details */}
          <div className="lg:col-span-3">
            <SlideIn delay={0.1}>
              <span
                className="font-mono text-[0.65rem] lg:text-[0.7rem] tracking-[0.4em] uppercase"
                style={{ color }}
              >
                {event.category}
              </span>
            </SlideIn>

            <SlideIn delay={0.18}>
              <h1 className="mt-3 font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none">
                {event.name}
              </h1>
            </SlideIn>

            <SlideIn delay={0.28}>
              <div className="mt-8 flex flex-wrap gap-6 lg:gap-8">
                {detailRows.map(([label, value]) => (
                  <div key={label}>
                    <p className="font-mono text-[0.55rem] lg:text-[0.6rem] text-text-muted tracking-[0.35em] uppercase">
                      {label}
                    </p>
                    <p className="mt-0.5 font-display text-sm lg:text-base font-bold text-white">{value}</p>
                  </div>
                ))}
              </div>
            </SlideIn>

            <SlideIn delay={0.36}>
              <div className="mt-8 rule" />
            </SlideIn>
          </div>

          {/* Right: 3D object */}
          <div className="lg:col-span-2">
            <SlideIn delay={0.3}>
              <div className="border border-[#1a1a1a] bg-[#050505]/60">
                <EventObject3D category={event.category} eventId={event.id} />
                <div className="px-4 pb-3 border-t border-[#1a1a1a]">
                  <p className="font-mono text-[0.5rem] text-text-muted tracking-[0.3em] uppercase text-center">
                    Drag to rotate
                  </p>
                </div>
              </div>
            </SlideIn>
          </div>

        </div>
      </div>

      {/* ── Scrollable details — transparent, background shows through ── */}
      <div className="relative z-10">
        <div className="max-w-5xl mx-auto section-padding pt-6 pb-20">

          {/* Description */}
          <SlideIn delay={0}>
            <p className="font-body text-base lg:text-lg text-text leading-loose max-w-2xl">
              {event.description}
            </p>
          </SlideIn>

          {/* Format box */}
          <SlideIn delay={0.08}>
            <div className="mt-6 p-6 border border-[#2a2a2a] bg-[#080808]/40 backdrop-blur-sm">
              <p className="font-mono text-[0.55rem] lg:text-[0.6rem] text-text-muted tracking-[0.4em] uppercase mb-3">
                Format
              </p>
              <p className="font-body text-sm lg:text-base text-text-muted leading-relaxed">
                Team size: <span className="text-white">{event.teamSize}</span>.
                {event.minTeams != null && ` Minimum ${event.minTeams} teams required.`}
                {event.maxTeams != null && ` Maximum limit: ${event.maxTeams} teams.`}
                {' '}Registration closes 24 hours before the event start time.
              </p>
            </div>
          </SlideIn>

          {/* Rules */}
          {event.rules && (
            <SlideIn delay={0.12}>
              <div className="mt-10">
                <p className="font-mono text-[0.55rem] lg:text-[0.6rem] text-text-muted tracking-[0.4em] uppercase mb-4">
                  Rules & Regulations
                </p>
                <ul className="space-y-4">
                  {event.rules.map((rule, i) => (
                    <li key={i} className="flex items-start gap-4">
                      <span className="font-mono text-[#8A2BE2] text-[0.65rem] mt-1.5 shrink-0">
                        {String(i + 1).padStart(2, '0')} //
                      </span>
                      <p className="font-body text-sm lg:text-base text-text leading-relaxed">
                        {parseTextWithLinks(rule)}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </SlideIn>
          )}

          {/* Register
          <SlideIn delay={0.14}>
            <div className="mt-8">
              {!event.isStaffOnly ? (
                <>
                  <button
                    onClick={() => setRegisterOpen(true)}
                    className="btn btn-fill"
                  >
                    {event.isFree ? 'Register \u2014 Free' : `Register \u2014 \u20b9${event.price}`}
                  </button>
                  <p className="mt-3 font-mono text-[0.55rem] text-text-muted tracking-wide">
                    Payment processed securely via Cashfree.
                  </p>
                </>
              ) : (
                <p className="font-mono text-[0.65rem] text-text-muted tracking-widest">
                  This event is for registered participants only. Check with the event desk.
                </p>
              )}
            </div>
          </SlideIn> */}
          <SlideIn delay={0.14}>
            <div className="mt-8">
              {!event.isStaffOnly ? (
                <>
                  <CategoryRegistration event={event} />
                  <p className="mt-3 font-mono text-[0.55rem] text-text-muted tracking-wide">
                    Registration via Google Forms.
                  </p>
                </>
              ) : (
                <p className="font-mono text-[0.65rem] text-text-muted tracking-widest">
                  This event is for registered participants only. Check with the event desk.
                </p>
              )}
            </div>
          </SlideIn>

        </div>
      </div>

      {/* <RegistrationModal
        event={registerOpen ? event : null}
        onClose={() => setRegisterOpen(false)}
      /> */}

    </main>
  )
}
