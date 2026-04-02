import { useState, useRef, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useInView } from 'framer-motion'
import { events, eventCategories } from '../data/events'
import type { Event } from '../types'

const categoryColor: Record<string, string> = {
  technical: '#8A2BE2',
  general:   '#7c3aed',
  gaming:    '#9d45f5',
  sports:    '#6d28d9',
}

/* per-category tagline for the poster */
const categoryTagline: Record<string, string> = {
  technical: 'Code. Debug. Innovate.',
  gaming:    'Aim. Survive. Dominate.',
  sports:    'Run. Compete. Win.',
  general:   'Explore. Create. Play.',
}

const ease = 'cubic-bezier(0.22,1,0.36,1)'

function EventCard({ event, delay }: { event: Event; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const color = categoryColor[event.category] || '#8A2BE2'
  const tagline = categoryTagline[event.category] || ''

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(20px)',
        transition: `opacity 0.5s ${ease} ${delay}s, transform 0.5s ${ease} ${delay}s`,
      }}
    >
      <Link
        to={`/events/${event.id}`}
        className="group block overflow-hidden border border-[#1a1a1a] hover:border-[#2a2a2a] transition-colors duration-300 bg-[#050505]"
      >
        {/* Poster */}
        <div
          className="relative aspect-[4/5] sm:aspect-[3/4] overflow-hidden"
          style={{ background: '#0a0a0a' }}
        >
          {/* Category color wash */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at 65% 40%, ${color}28, transparent 65%)`,
            }}
          />

          {/* Scanlines overlay */}
          <div
            className="absolute inset-0 pointer-events-none opacity-30"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.18) 2px, rgba(0,0,0,0.18) 4px)',
            }}
          />

          {/* Event Image if available */}
          {event.image ? (
            <img 
              src={event.image} 
              alt={event.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden px-4">
              <span
                className="font-azurite leading-none text-center select-none whitespace-nowrap"
                style={{
                  fontSize: 'clamp(2.2rem, 7vw, 3.8rem)',
                  color: 'rgba(255,255,255,0.045)',
                  letterSpacing: '0.05em',
                }}
              >
                {event.name}
              </span>
            </div>
          )}

          {/* Category badge top-left */}
          <div className="absolute top-3 left-3">
            <span
              className="font-mono text-[0.5rem] tracking-[0.35em] uppercase px-2 py-1"
              style={{
                color,
                border: `1px solid ${color}55`,
                background: `${color}12`,
              }}
            >
              {event.category}
            </span>
          </div>

          {/* Price badge top-right */}
          <div className="absolute top-3 right-3">
            <span className="font-mono text-[0.55rem] text-text-muted bg-[#080808]/80 px-2 py-1">
              {event.isFree ? 'Free' : `\u20b9${event.price}`}
            </span>
          </div>

          {/* Tagline bottom-left — fades in on hover */}
          <div className="absolute bottom-3 left-3 right-3">
            <p
              className="font-mono text-[0.5rem] tracking-widest uppercase transition-opacity duration-300"
              style={{ color, opacity: 0 }}
            >
              {tagline}
            </p>
          </div>

          {/* Hover: gradient reveal from bottom */}
          <div
            className="absolute inset-x-0 bottom-0 h-20 translate-y-full group-hover:translate-y-0 transition-transform duration-400"
            style={{
              transitionTimingFunction: ease,
              background: `linear-gradient(to top, ${color}18, transparent)`,
            }}
          />

          {/* Left accent bar on hover */}
          <div
            className="absolute left-0 top-0 bottom-0 w-0.5 scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top"
            style={{ transitionTimingFunction: ease, background: color }}
          />
        </div>

        {/* Card body */}
        <div className="p-3.5 border-t border-[#1a1a1a]">
          <p
            className="font-display text-[0.8rem] sm:text-[0.85rem] lg:text-[0.9rem] font-bold text-white leading-tight group-hover:translate-x-1 transition-transform duration-300"
            style={{ transitionTimingFunction: ease }}
          >
            {event.name}
          </p>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-mono text-[0.5rem] lg:text-[0.55rem] text-text-muted tracking-wide truncate">
                {event.date}
              </span>
              <span className="font-mono text-[0.5rem] text-[#2a2a2a]">/</span>
              <span className="font-mono text-[0.5rem] lg:text-[0.55rem] text-text-muted tracking-wide truncate hidden sm:block">
                {event.teamSize}
              </span>
            </div>
            <span
              className="font-mono text-[0.65rem] text-text-muted group-hover:text-white group-hover:translate-x-1 transition-all duration-200 shrink-0"
            >
              &#8594;
            </span>
          </div>
        </div>
      </Link>
    </div>
  )
}

export function Events() {
  const [searchParams] = useSearchParams()
  const [activeCategory, setActiveCategory] = useState<string>(() => {
    return searchParams.get('cat') ?? 'all'
  })

  // Sync with URL param when navigating from homepage
  useEffect(() => {
    const cat = searchParams.get('cat') ?? 'all'
    setActiveCategory(cat)
  }, [searchParams])

  const filtered =
    activeCategory === 'all'
      ? events
      : events.filter((e) => e.category === activeCategory)

  return (
    <main className="relative min-h-screen bg-bg pt-24 pb-16">
      <div
        className="absolute top-0 left-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top left, rgba(138,43,226,0.05), transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto section-padding">

        {/* Header */}
        <p className="font-mono text-[0.6rem] lg:text-[0.7rem] text-text-muted tracking-[0.4em] uppercase">
          All Events
        </p>

        <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-tight">
          {events.length} events.
          <br />
          <span className="text-[#8A2BE2]">3 days.</span> One campus.
        </h1>

        {/* Category filters */}
        <div className="mt-10 flex flex-wrap gap-1.5">
          {eventCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`font-mono text-[0.6rem] lg:text-[0.65rem] tracking-widest uppercase px-4 py-2 border transition-colors duration-200 cursor-pointer ${
                activeCategory === cat.id
                  ? 'border-[#8A2BE2] text-[#8A2BE2] bg-[#8A2BE2]/08'
                  : 'border-[#2a2a2a] text-text-muted hover:border-[#3a3a3a] hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Event grid */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5">
          {filtered.map((event, i) => (
            <EventCard key={event.id} event={event} delay={i * 0.04} />
          ))}
          {filtered.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <p className="font-mono text-xs text-text-muted">No events in this category.</p>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
