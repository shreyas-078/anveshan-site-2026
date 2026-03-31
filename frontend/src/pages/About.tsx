import { useRef, type ReactNode } from 'react'
import { useInView } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Marquee } from '../components/ui/Marquee'

const marqueeItems = [
  'Web Wizards', 'BGMI', 'Valorant', 'Cricket', 'Code Arena',
  'Mobigraphy', 'Treasure Hunt', 'Table Tennis', 'Free Fire', 'Lost Prompt Recovery',
]

const ease = 'cubic-bezier(0.22,1,0.36,1)'

function FadeIn({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(24px)',
        transition: `opacity 0.7s ${ease} ${delay}s, transform 0.7s ${ease} ${delay}s`,
      }}
    >
      {children}
    </div>
  )
}

const whatToExpect = [
  ['Technical Events', 'Coding challenges, web dev sprints, debugging rounds, and more — built for people who like to think on their feet.'],
  ['Gaming Tournaments', 'Online tournaments on Valorant, BGMI, and Free Fire, run in the days leading up to the fest.'],
  ['Sports Competitions', 'Cricket, football, basketball, volleyball, throwball, table tennis — the real deal on our campus grounds.'],
  ['General Events', 'Treasure hunt, cine quiz, cinematography contest, and other events for those who like to keep things interesting.'],
]

const keyInfo = [
  ['When',     'April 9\u201311, 2026'],
  ['Where',    'JSSATE, Bangalore'],
  ['Open To',  'All College students'],
]

export function About() {
  return (
    <main className="relative min-h-screen bg-bg pt-24 pb-16">
      {/* Background accent */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(138,43,226,0.06), transparent 70%)',
        }}
      />

      <div className="max-w-5xl mx-auto section-padding">

        <FadeIn>
          <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase">
            About the Fest
          </p>
        </FadeIn>

        <FadeIn delay={0.08}>
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-tight">
            Three days. One campus.
            <br />
            <span className="text-[#8A2BE2]">Every discipline.</span>
          </h1>
        </FadeIn>

        <div className="rule mt-10" />

        {/* Two-column narrative */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <FadeIn delay={0.1}>
            <p className="font-body text-base lg:text-lg text-text leading-loose">
              Anveshan is the annual department fest of the CSE department at JSS Academy
              of Technical Education, Bangalore. It's been revived since 2025,
              and has grown into something students genuinely look forward to every year —
              with participation from across campus.
            </p>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="font-body text-base lg:text-lg text-text leading-loose">
              The name comes from Sanskrit — Anveshan means &ldquo;exploration.&rdquo; That's kind
              of the whole idea. Whether you code, compete, game, or just want to show up
              and have a good time, there's something here for you.
            </p>
          </FadeIn>
        </div>

        {/* Pull quote */}
        <FadeIn delay={0.1} className="mt-16">
          <div className="border-l-2 border-[#8A2BE2] pl-8 py-2">
            <blockquote className="font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-snug italic">
              &ldquo;Where tech meets talent.&rdquo;
            </blockquote>
          </div>
        </FadeIn>

        <div className="rule mt-16" />

        {/* What to expect */}
        <FadeIn delay={0.1} className="mt-12">
          <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase mb-6">
            What to Expect
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 border-t border-[#1a1a1a]">
            {whatToExpect.map(([title, desc], i) => (
              <div
                key={title}
                className="py-6 border-b border-[#1a1a1a] sm:even:border-l sm:even:pl-8 sm:odd:pr-8"
              >
                <p className="font-display text-base lg:text-lg font-bold text-white tracking-wide">
                  {String(i + 1).padStart(2, '0')}. {title}
                </p>
                <p className="mt-2 font-body text-sm lg:text-base text-text-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <div className="rule mt-12" />

        {/* Key info */}
        <FadeIn delay={0.1} className="mt-12">
          <div className="flex flex-wrap gap-10">
            {keyInfo.map(([label, value]) => (
              <div key={label}>
                <p className="font-mono text-[0.55rem] text-text-muted tracking-[0.35em] uppercase">
                  {label}
                </p>
                <p className="mt-1 font-display text-lg lg:text-xl font-bold text-white tracking-wide">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>

      {/* Marquee strip */}
      <div className="mt-16 py-4 border-t border-b border-[#1a1a1a]">
        <Marquee items={marqueeItems} speed={30} />
      </div>

      {/* CTA */}
      <FadeIn delay={0.1}>
        <div className="max-w-5xl mx-auto section-padding mt-16 flex items-center justify-between flex-wrap gap-4">
          <p className="font-body text-text-muted">
            Come check out what's happening.
          </p>
          <Link to="/events" className="btn btn-fill">
            View All Events
          </Link>
        </div>
      </FadeIn>
    </main>
  )
}
