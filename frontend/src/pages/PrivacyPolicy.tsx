import { ScrollReveal } from '../components/ui/ScrollReveal'

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <ScrollReveal direction="up" className="space-y-3">
      <h2 className="font-display text-lg font-bold text-white tracking-wide">{title}</h2>
      <div className="text-text-muted leading-relaxed space-y-2">{children}</div>
    </ScrollReveal>
  )
}

export function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 max-w-3xl mx-auto">
      <ScrollReveal direction="up">
        <span className="font-mono text-xs text-[#8A2BE2] tracking-[0.3em] uppercase">
          Legal
        </span>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-wider">
          Privacy Policy
        </h1>
        <p className="mt-2 font-mono text-xs text-text-muted">
          Last updated: March 2026 · Anveshan 2026, JSSATE Bangalore
        </p>
      </ScrollReveal>

      <div className="mt-10 space-y-8 border-t border-[#2a2a2a] pt-10">
        <PolicySection title="1. Information We Collect">
          <p>
            When you register for events or purchase merchandise, we collect personal
            information including your name, email address, phone number, college/institution
            name, and team details. Payment information is processed securely by Cashfree
            Payments and is never stored on our servers.
          </p>
        </PolicySection>

        <PolicySection title="2. How We Use Your Information">
          <p>We use the information you provide to:</p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Process event registrations and confirm your participation</li>
            <li>Fulfil merchandise orders and manage shipping</li>
            <li>Send confirmation emails and important event updates</li>
            <li>Improve the Anveshan experience in future editions</li>
          </ul>
        </PolicySection>

        <PolicySection title="3. Data Security">
          <p>
            We implement industry-standard security measures to protect your personal
            information. All payment transactions are encrypted using SSL/TLS technology
            and processed through Cashfree's PCI-DSS compliant platform. We do not store
            card numbers, CVV, or banking credentials.
          </p>
        </PolicySection>

        <PolicySection title="4. Information Sharing">
          <p>
            We do not sell, trade, or rent your personal information to third parties.
            We may share event-related data with event coordinators at JSS Academy of
            Technical Education, Bangalore for operational purposes. Payment data is shared
            only with Cashfree Payments for transaction processing.
          </p>
        </PolicySection>

        <PolicySection title="5. Cookies">
          <p>
            Our website uses essential cookies to maintain your cart session and improve
            your browsing experience. We do not use tracking or advertising cookies.
          </p>
        </PolicySection>

        <PolicySection title="6. Your Rights">
          <p>
            You have the right to access, correct, or delete your personal information.
            To exercise these rights, contact us at pr@jssanveshan.com. We will
            respond to all requests within 30 days.
          </p>
        </PolicySection>

        <PolicySection title="7. Contact Us">
          <p>
            For any privacy-related concerns, please contact the Anveshan organizing
            committee at JSS Academy of Technical Education, Uttarahalli-Kengeri Main Road,
            Bangalore – 560060, or email pr@jssanveshan.com.
          </p>
        </PolicySection>
      </div>
    </div>
  )
}
