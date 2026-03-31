import { motion } from 'framer-motion'
import { ScrollReveal, StaggerContainer, staggerItem } from '../ui/ScrollReveal'
import { teamMembers } from '../../data/team'

const deptColors: Record<string, string> = {
  CSE: '#8A2BE2',
  IS: '#7c3aed',
  ECE: '#6d28d9',
  ME: '#5b21b6',
  CE: '#4c1d95',
  MBA: '#9d45f5',
}

function TeamCard({ member }: { member: (typeof teamMembers)[0] }) {
  const color = deptColors[member.department ?? ''] || '#8A2BE2'

  // Generate a unique gradient avatar based on member name
  const seed = member.name.charCodeAt(0) + member.name.charCodeAt(member.name.length - 1)
  const hue1 = (seed * 37) % 360
  const hue2 = (hue1 + 60) % 360

  return (
    <motion.div
      variants={staggerItem}
      className="neon-border rounded-sm bg-surface p-5 flex flex-col items-center text-center gap-3 group hover:bg-surface-2 transition-colors duration-300"
    >
      {/* Avatar */}
      <div
        className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-display font-black text-white shadow-glow-sm border-2 border-[#8A2BE2]/40 group-hover:border-[#8A2BE2] transition-colors"
        style={{
          background: `linear-gradient(135deg, hsl(${hue1},70%,40%), hsl(${hue2},80%,30%))`,
        }}
      >
        {member.name.charAt(0)}
      </div>

      {/* Name & role */}
      <div>
        <p className="font-display text-sm font-bold text-white tracking-wide">
          {member.name}
        </p>
        <p className="text-xs text-text-muted mt-0.5">{member.role}</p>
      </div>

      {/* Department badge */}
      <span
        className="font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-full border"
        style={{
          color,
          borderColor: `${color}40`,
          backgroundColor: `${color}10`,
        }}
      >
        {member.department}
      </span>
    </motion.div>
  )
}

export function Team() {
  return (
    <section id="team" className="relative py-24 lg:py-32">
      {/* Background accent */}
      <div
        className="absolute right-0 bottom-0 w-[500px] h-[500px] rounded-full opacity-[0.05] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8A2BE2, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto section-padding">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-[#8A2BE2] tracking-[0.3em] uppercase">
              04 / Team
            </span>
            <span className="h-px flex-1 max-w-[60px] bg-[#8A2BE2]/40" />
          </div>
          <h2 className="section-title text-white">
            Meet the{' '}
            <span className="text-[#8A2BE2] text-glow-sm">Minds</span> Behind It
          </h2>
          <p className="mt-3 text-text-muted max-w-xl">
            A dedicated team of passionate students who make Anveshan come alive every year.
          </p>
        </ScrollReveal>

        {/* Team grid */}
        <StaggerContainer
          className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4"
          staggerDelay={0.07}
        >
          {teamMembers.map((member) => (
            <TeamCard key={member.id} member={member} />
          ))}
        </StaggerContainer>

        <ScrollReveal delay={0.3} className="mt-6 text-center">
          <p className="font-mono text-xs text-text-muted tracking-widest">
            * Placeholder team data. Real member information coming soon.
          </p>
        </ScrollReveal>
      </div>
    </section>
  )
}
