import { ScrollReveal } from '../components/ui/ScrollReveal'

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <ScrollReveal direction="up" className="space-y-3">
      <h2 className="font-display text-lg font-bold text-white tracking-wide">{title}</h2>
      <div className="text-text-muted leading-relaxed space-y-2">{children}</div>
    </ScrollReveal>
  )
}

export function TermsOfService() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 max-w-3xl mx-auto">
      <ScrollReveal direction="up">
        <span className="font-mono text-xs text-[#8A2BE2] tracking-[0.3em] uppercase">
          Legal
        </span>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-wider">
          Terms of Service
        </h1>
        <p className="mt-2 font-mono text-xs text-text-muted">
          Last updated: March 2026 · Anveshan 2026, JSSATE Bangalore
        </p>
      </ScrollReveal>

      <div className="mt-10 space-y-8 border-t border-[#2a2a2a] pt-10">
        <PolicySection title="1. Acceptance of Terms">
          <p>
            By registering for events or purchasing merchandise at Anveshan 2026, you
            agree to these Terms of Service. These terms constitute a legally binding
            agreement between you and the Anveshan organizing committee, JSS Academy of
            Technical Education, Bangalore.
          </p>
        </PolicySection>

        <PolicySection title="2. Event Registration">
          <p>Registration fees are non-refundable unless an event is cancelled by the organizers.</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Each team may register for an event only once</li>
            <li>Participants must carry a valid college ID on all event days</li>
            <li>Teams must report to the event venue at least 15 minutes before the scheduled start time</li>
            <li>Late arrivals may be disqualified at the organizers' discretion</li>
            <li>The organizers reserve the right to modify event timings or rules</li>
          </ul>
        </PolicySection>

        <PolicySection title="3. Code of Conduct">
          <p>
            All participants are expected to conduct themselves with respect and
            professionalism. The following are strictly prohibited:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Disruptive or aggressive behaviour towards other participants or staff</li>
            <li>Cheating, plagiarism, or use of unauthorized resources during competitions</li>
            <li>Damage to institute property</li>
            <li>Violation of JSS Academy's code of conduct</li>
          </ul>
          <p className="text-sm">
            Violations may result in immediate disqualification and removal from the premises.
          </p>
        </PolicySection>

        <PolicySection title="4. Intellectual Property">
          <p>
            Any work submitted as part of a competition (code, designs, videos, etc.)
            remains the property of the creator(s). By submitting, you grant Anveshan
            a non-exclusive licence to showcase the work in promotional materials.
          </p>
        </PolicySection>

        <PolicySection title="5. Liability">
          <p>
            Anveshan and JSS Academy of Technical Education shall not be liable for
            any personal injury, loss, or damage to property during the event. Participants
            attend at their own risk. The institute's premises are covered by standard
            campus security.
          </p>
        </PolicySection>

        <PolicySection title="6. Photography & Media">
          <p>
            By attending Anveshan 2026, you consent to being photographed and/or
            filmed for promotional and archival purposes. Images may be used on our
            website and social media channels.
          </p>
        </PolicySection>

        <PolicySection title="7. Modifications">
          <p>
            The Anveshan organizing committee reserves the right to modify these terms
            at any time. Continued participation after modifications constitutes acceptance
            of the updated terms.
          </p>
        </PolicySection>

        <PolicySection title="8. Governing Law">
          <p>
            These terms are governed by the laws of India. Any disputes arising shall
            be subject to the exclusive jurisdiction of courts in Bangalore, Karnataka.
          </p>
        </PolicySection>
      </div>
    </div>
  )
}
