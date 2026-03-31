import { motion } from 'framer-motion'
import { ScrollReveal, StaggerContainer, staggerItem } from '../ui/ScrollReveal'

const stats = [
  { value: '20+', label: 'Events' },
  { value: '500+', label: 'Participants' },
  { value: '3', label: 'Days' },
  { value: '₹50K+', label: 'In Prizes' },
]

export function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-[0.06] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8A2BE2, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto section-padding">
        {/* Section header */}
        <ScrollReveal direction="up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-[#8A2BE2] tracking-[0.3em] uppercase">
              01 / About
            </span>
            <span className="h-px flex-1 max-w-[60px] bg-[#8A2BE2]/40" />
          </div>
          <h2 className="section-title text-white">
            What is{' '}
            <span className="text-[#8A2BE2] text-glow-sm">Anveshan?</span>
          </h2>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <div className="space-y-6">
            <ScrollReveal direction="left" delay={0.1}>
              <p className="text-lg text-text-muted leading-relaxed">
                <span className="text-white font-medium">Anveshan</span> is the annual
                inter-collegiate technical and cultural fest of{' '}
                <span className="text-[#8A2BE2]">
                  JSS Academy of Technical Education, Bangalore
                </span>
                . The name itself means{' '}
                <em className="text-white not-italic font-medium">"exploration"</em> in Sanskrit —
                a philosophy that drives every event we host.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="left" delay={0.2}>
              <p className="text-text-muted leading-relaxed">
                From high-stakes technical competitions and creative challenges to intense gaming
                tournaments and sports showdowns — Anveshan 2026 brings together the best minds
                from colleges across Bangalore for three unforgettable days of competition,
                networking, and celebration of talent.
              </p>
            </ScrollReveal>

            {/* Date & venue block */}
            <ScrollReveal direction="left" delay={0.4}>
              <div className="mt-6 p-5 border border-[#8A2BE2]/25 rounded-sm bg-[#8A2BE2]/5 space-y-3">
                {[
                  { icon: '📅', label: 'Dates', value: 'April 9–11, 2026' },
                  { icon: '📍', label: 'Venue', value: 'JSSATE Campus, Bangalore' },
                  { icon: '🎓', label: 'Open to', value: 'All college students' },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className="text-lg">{icon}</span>
                    <span className="font-mono text-xs text-text-muted tracking-wider w-16">
                      {label}
                    </span>
                    <span className="text-sm text-text">{value}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Stats grid */}
          <StaggerContainer className="grid grid-cols-2 gap-4" staggerDelay={0.1}>
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                className="neon-border p-6 rounded-sm bg-surface text-center group cursor-default transition-all duration-300"
              >
                <p className="font-display text-4xl lg:text-5xl font-black text-[#8A2BE2] group-hover:text-glow transition-all">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-xs text-text-muted tracking-widest uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
