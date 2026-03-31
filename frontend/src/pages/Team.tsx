import { useRef } from 'react'
import { useInView } from 'framer-motion'
import { teamMembers } from '../data/team'
import type { TeamMember } from '../types'

const ease = 'cubic-bezier(0.22,1,0.36,1)'

/* ── Subtle CSS ambient background ──────────────────────────────── */
function TeamBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <div
        style={{
          position: 'absolute',
          top: '-8%',
          right: '-5%',
          width: '55vw',
          height: '55vw',
          maxWidth: '700px',
          maxHeight: '700px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(138,43,226,0.07) 0%, transparent 70%)',
          animation: 'team-orb-a 14s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '5%',
          left: '-8%',
          width: '45vw',
          height: '45vw',
          maxWidth: '580px',
          maxHeight: '580px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(138,43,226,0.05) 0%, transparent 70%)',
          animation: 'team-orb-b 18s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '35%',
          width: '40vw',
          height: '40vw',
          maxWidth: '500px',
          maxHeight: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(138,43,226,0.03) 0%, transparent 70%)',
          animation: 'team-orb-c 22s ease-in-out infinite',
        }}
      />
      <style>{`
        @keyframes team-orb-a {
          0%,100% { transform: translate(0,0) scale(1); }
          33%     { transform: translate(-35px, 50px) scale(1.05); }
          66%     { transform: translate(20px, -30px) scale(0.97); }
        }
        @keyframes team-orb-b {
          0%,100% { transform: translate(0,0) scale(1); }
          40%     { transform: translate(45px, -40px) scale(1.08); }
          70%     { transform: translate(-20px, 25px) scale(0.95); }
        }
        @keyframes team-orb-c {
          0%,100% { transform: translate(0,0) scale(1); }
          50%     { transform: translate(-30px, 35px) scale(1.06); }
        }
      `}</style>
    </div>
  )
}

const faculty = teamMembers.filter((m) => m.isFaculty)
const studentTeam = teamMembers.filter((m) => !m.isFaculty)

const groups = [
  { label: 'Faculty',      members: faculty },
  { label: 'Student Team', members: studentTeam },
].filter((g) => g.members.length > 0)

function MemberRow({ member, delay }: { member: TeamMember; delay: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })

  return (
    <div
      ref={ref}
      className="flex items-baseline justify-between py-4 border-b border-[#1a1a1a] last:border-0"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateX(-8px)',
        transition: `opacity 0.45s ${ease} ${delay}s, transform 0.45s ${ease} ${delay}s`,
      }}
    >
      <p className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-white">
        {member.name}
      </p>
      <p className="font-body text-sm lg:text-base text-text-muted shrink-0 ml-4">
        {member.role}
      </p>
    </div>
  )
}

export function Team() {
  return (
    <main className="relative min-h-screen bg-bg pt-24 pb-16">
      <TeamBackground />

      <div className="relative z-10 max-w-4xl mx-auto section-padding">

        {/* Header */}
        <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase">
          The People
        </p>
        <h1 className="mt-4 font-display text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-tight">
          The team behind
          <br />
          <span className="text-[#8A2BE2]">Anveshan 2026.</span>
        </h1>

        {/* Grouped list */}
        {groups.map((group, gi) => (
          <div key={group.label} className="mt-12">
            <p
              className="font-mono text-[0.55rem] text-[#8A2BE2] tracking-[0.4em] uppercase mb-2"
              style={{ animation: `fadeInUp 0.5s ${ease} ${gi * 0.05}s both` }}
            >
              {group.label}
            </p>
            <div className="border-t border-[#2a2a2a]">
              {group.members.map((member, i) => (
                <MemberRow key={member.id} member={member} delay={0.04 * i} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </main>
  )
}
