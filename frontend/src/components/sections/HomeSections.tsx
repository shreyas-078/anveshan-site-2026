import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from 'framer-motion'
import { events } from '../../data/events'
import { sponsors } from '../../data/sponsors'
import { Marquee } from '../ui/Marquee'

const ease = 'cubic-bezier(0.22,1,0.36,1)'

function FadeIn({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(20px)',
        transition: `opacity 0.65s ${ease} ${delay}s, transform 0.65s ${ease} ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

/* ── Category grid ────────────────────────────────────────────────── */
const categories = [
  {
    id: 'technical',
    label: 'Technical',
    count: events.filter((e) => e.category === 'technical').length,
    blurb: 'Web dev, black box, AI challenges, cyber security, and Code Arena.',
    accent: '#8A2BE2',
  },
  {
    id: 'gaming',
    label: 'Gaming',
    count: events.filter((e) => e.category === 'gaming').length,
    blurb: 'Valorant, BGMI, Free Fire — pre-fest online tournaments.',
    accent: '#9d45f5',
  },
  {
    id: 'sports',
    label: 'Sports',
    count: events.filter((e) => e.category === 'sports').length,
    blurb: 'Cricket, football, basketball, volleyball, and more.',
    accent: '#6d28d9',
  },
  {
    id: 'general',
    label: 'General',
    count: events.filter((e) => e.category === 'general').length,
    blurb: 'Treasure hunts, cine quiz, cinematography, and campus games.',
    accent: '#7c3aed',
  },
]

function CategoryCard({ cat, delay }: { cat: typeof categories[0]; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <div
      ref={ref}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(24px)',
        transition: `opacity 0.6s ${ease} ${delay}s, transform 0.6s ${ease} ${delay}s`,
      }}
    >
      <Link
        to={`/events?cat=${cat.id}`}
        className="group relative block border border-[#1a1a1a] p-7 overflow-hidden hover:border-[#2a2a2a] transition-colors duration-300"
      >
        {/* fill wipe on hover */}
        <span
          aria-hidden
          className="absolute inset-0 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
          style={{ transitionTimingFunction: ease, background: '#0a0a0a' }}
        />
        {/* left accent bar */}
        <span
          className="absolute left-0 top-0 bottom-0 w-0.5 scale-y-0 group-hover:scale-y-100 transition-transform duration-400 origin-top"
          style={{ transitionTimingFunction: ease, background: cat.accent }}
        />

        <p
          className="relative z-10 font-mono text-[0.55rem] tracking-[0.4em] uppercase mb-4"
          style={{ color: cat.accent }}
        >
          {cat.count} event{cat.count !== 1 ? 's' : ''}
        </p>
        <p className="relative z-10 font-display text-2xl sm:text-3xl font-black text-white leading-none mb-3 group-hover:translate-x-1 transition-transform duration-300" style={{ transitionTimingFunction: ease }}>
          {cat.label}
        </p>
        <p className="relative z-10 font-body text-sm lg:text-base text-text-muted leading-relaxed">
          {cat.blurb}
        </p>
        <p className="relative z-10 mt-5 font-mono text-[0.6rem] text-text-muted tracking-widest group-hover:text-white transition-colors duration-200">
          Explore &#8594;
        </p>
      </Link>
    </div>
  )
}

function CategoryGrid() {
  return (
    <section className="max-w-5xl mx-auto section-padding py-16 lg:py-24">
      <FadeIn>
        <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase mb-3">
          What&rsquo;s in store
        </p>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-12">
          Four arenas.
          <br />
          <span className="text-[#8A2BE2]">One stage.</span>
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#1a1a1a]">
        {categories.map((cat, i) => (
          <div key={cat.id} className="bg-bg">
            <CategoryCard cat={cat} delay={i * 0.07} />
          </div>
        ))}
      </div>
    </section>
  )
}

/* ── Event name marquee ───────────────────────────────────────────── */
const marqueeItems = events.filter((e) => e.id !== 'black-box').map((e) => e.name)

function EventMarquee() {
  return (
    <div className="border-t border-b border-[#1a1a1a] py-4">
      <Marquee items={marqueeItems} speed={25} />
    </div>
  )
}

/* ── Sponsor marquee ──────────────────────────────────────────────── */
function SponsorMarquee() {
  const allSponsorsWithLogos = sponsors.filter(s => s.logo)
  
  return (
    <section className="py-12 bg-bg overflow-hidden opacity-50 hover:opacity-100 transition-opacity duration-700">
      <div className="container mx-auto px-6 mb-8 text-center">
        <p className="font-mono text-[0.5rem] text-text-muted tracking-[0.5em] uppercase">
          Supported by visionary brands
        </p>
      </div>
      <div className="flex items-center gap-12 whitespace-nowrap animate-marquee">
         <Marquee 
          items={allSponsorsWithLogos.map(s => (
            <div key={s.id} className="flex items-center gap-4 mx-8 group">
              {s.logo && (
                <img 
                  src={s.logo} 
                  alt={s.name} 
                  className="h-8 md:h-12 w-auto grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" 
                />
              )}
              <span className="font-display text-sm md:text-base text-white/20 group-hover:text-white/60 transition-colors">
                {s.name}
              </span>
            </div>
          ))} 
          speed={20}
        />
      </div>
    </section>
  )
}

/* ── CTA band ─────────────────────────────────────────────────────── */
function CTABand() {
  return (
    <section className="border-t border-[#1a1a1a] bg-[#050505]">
      <div className="max-w-5xl mx-auto section-padding py-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
        <FadeIn>
          <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase mb-2">
            April 9–11, 2026 &mdash; JSSATE Bangalore
          </p>
          <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
            Find your event.
            <br />
            <span className="text-[#8A2BE2]">Register today.</span>
          </p>
        </FadeIn>
        <FadeIn delay={0.1} className="shrink-0">
          <Link to="/events" className="btn btn-fill">
            View all events
          </Link>
        </FadeIn>
      </div>
    </section>
  )
}

/* ── Export ───────────────────────────────────────────────────────── */
export function HomeSections() {
  return (
    <>
      <CategoryGrid />
      <EventMarquee />
      <SponsorMarquee />
      <CTABand />
    </>
  )
}
