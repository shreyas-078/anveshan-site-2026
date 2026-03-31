import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal, StaggerContainer, staggerItem } from '../ui/ScrollReveal'
import { NeonButton } from '../ui/NeonButton'
import { events, eventCategories } from '../../data/events'
import type { Event, EventCategory } from '../../types'

interface EventCardProps {
  event: Event
  onRegister: (event: Event) => void
}

function EventCard({ event, onRegister }: EventCardProps) {
  return (
    <motion.div
      variants={staggerItem}
      layout
      className="neon-border rounded-sm bg-surface p-5 flex flex-col gap-4 group hover:bg-surface-2 transition-colors duration-300"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div>
            <h3 className="font-display text-base font-bold text-white tracking-wide leading-tight">
              {event.name}
            </h3>
            {event.isStaffOnly && (
              <span className="text-[10px] font-mono text-[#8A2BE2] tracking-widest uppercase">
                Staff Only
              </span>
            )}
          </div>
        </div>
        <span
          className={`shrink-0 font-mono text-sm font-semibold px-2 py-0.5 rounded-sm ${
            event.isFree
              ? 'text-emerald-400 bg-emerald-400/10 border border-emerald-400/30'
              : 'text-[#8A2BE2] bg-[#8A2BE2]/10 border border-[#8A2BE2]/30'
          }`}
        >
          {event.isFree ? 'FREE' : `₹${event.price}`}
        </span>
      </div>

      {/* Description */}
      <p className="text-sm text-text-muted leading-relaxed flex-1">{event.description}</p>

      {/* Meta */}
      <div className="grid grid-cols-2 gap-2 text-xs font-mono text-text-muted">
        <div className="flex items-center gap-1.5">
          <span className="text-[#8A2BE2]/60">📅</span>
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[#8A2BE2]/60">🕐</span>
          <span>{event.time === 'TBD' ? 'TBD' : event.time}</span>
        </div>
        {event.teamSize && (
          <div className="flex items-center gap-1.5 col-span-2">
            <span className="text-[#8A2BE2]/60">👥</span>
            <span>{event.teamSize}</span>
          </div>
        )}
      </div>

      {/* CTA */}
      {!event.isStaffOnly && (
        <NeonButton
          variant={event.isFree ? 'ghost' : 'primary'}
          size="sm"
          fullWidth
          onClick={() => onRegister(event)}
        >
          {event.isFree ? 'Join Free' : 'Register Now'}
        </NeonButton>
      )}
    </motion.div>
  )
}

interface EventsSectionProps {
  onRegister: (event: Event) => void
}

export function Events({ onRegister }: EventsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const filtered =
    activeCategory === 'all'
      ? events
      : events.filter((e) => e.category === (activeCategory as EventCategory))

  return (
    <section id="events" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div
        className="absolute left-0 top-1/3 w-[400px] h-[400px] rounded-full opacity-[0.05] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8A2BE2, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto section-padding">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-[#8A2BE2] tracking-[0.3em] uppercase">
              02 / Events
            </span>
            <span className="h-px flex-1 max-w-[60px] bg-[#8A2BE2]/40" />
          </div>
          <h2 className="section-title text-white">
            <span className="text-[#8A2BE2] text-glow-sm">Compete.</span> Create. Conquer.
          </h2>
          <p className="mt-3 text-text-muted max-w-xl">
            Over 20 events across Technical, General, Gaming, and Sports. Register your team
            and bring your A-game.
          </p>
        </ScrollReveal>

        {/* Category filter tabs */}
        <ScrollReveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2">
            {eventCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`font-display text-xs tracking-wider uppercase px-4 py-2 rounded-sm border transition-all duration-200 cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-[#8A2BE2] border-[#8A2BE2] text-white shadow-glow-sm'
                    : 'bg-transparent border-[#2a2a2a] text-text-muted hover:border-[#8A2BE2]/50 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Event grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <StaggerContainer
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              staggerDelay={0.06}
            >
              {filtered.map((event) => (
                <EventCard key={event.id} event={event} onRegister={onRegister} />
              ))}
            </StaggerContainer>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
