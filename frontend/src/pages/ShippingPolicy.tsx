import { ScrollReveal } from '../components/ui/ScrollReveal'

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <ScrollReveal direction="up" className="space-y-3">
      <h2 className="font-display text-lg font-bold text-white tracking-wide">{title}</h2>
      <div className="text-text-muted leading-relaxed space-y-2">{children}</div>
    </ScrollReveal>
  )
}

export function ShippingPolicy() {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4 sm:px-6 max-w-3xl mx-auto">
      <ScrollReveal direction="up">
        <span className="font-mono text-xs text-[#8A2BE2] tracking-[0.3em] uppercase">
          Legal
        </span>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white tracking-wider">
          Shipping Policy
        </h1>
        <p className="mt-2 font-mono text-xs text-text-muted">
          Last updated: March 2026 · Anveshan 2026, JSSATE Bangalore
        </p>
      </ScrollReveal>

      <div className="mt-10 space-y-8 border-t border-[#2a2a2a] pt-10">
        <PolicySection title="1. Merchandise Fulfillment">
          <p>
            Anveshan 2026 merchandise orders are processed and shipped within
            7–10 business days after payment confirmation. All items are dispatched
            from Bangalore, Karnataka.
          </p>
        </PolicySection>

        <PolicySection title="2. Shipping Rates">
          <p>
            A flat shipping fee of ₹99 applies to all orders regardless of quantity or
            destination within India. Free on-campus pickup is available at the JSSATE
            campus during the event dates (April 9–11, 2026) — select this option at
            checkout to waive the shipping fee.
          </p>
        </PolicySection>

        <PolicySection title="3. Delivery Timeline">
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>
              <strong className="text-white">Bangalore (local):</strong> 3–5 business days
            </li>
            <li>
              <strong className="text-white">Other Karnataka cities:</strong> 5–7 business days
            </li>
            <li>
              <strong className="text-white">Rest of India:</strong> 7–12 business days
            </li>
          </ul>
          <p className="text-sm">
            Delivery timelines are estimates and may vary due to courier delays, public
            holidays, or unforeseen circumstances.
          </p>
        </PolicySection>

        <PolicySection title="4. Tracking">
          <p>
            Once your order is dispatched, you will receive a tracking number and courier
            partner details via the email address provided at checkout. Track your order
            on the courier's website using this number.
          </p>
        </PolicySection>

        <PolicySection title="5. Returns & Exchanges">
          <p>
            We accept return or exchange requests within 7 days of delivery in the following
            cases:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Wrong item delivered</li>
            <li>Defective or damaged product</li>
            <li>Incorrect size (size exchange only, subject to availability)</li>
          </ul>
          <p className="text-sm">
            To initiate a return, email pr@jssanveshan.com with your order ID and
            photographs of the issue. Refunds are processed within 5–7 business days to the
            original payment method.
          </p>
        </PolicySection>

        <PolicySection title="6. Non-Returnable Items">
          <p>
            Sticker packs, digital items, and items that have been used or washed are not
            eligible for returns. Custom or personalised items are final sale.
          </p>
        </PolicySection>

        <PolicySection title="7. Contact">
          <p>
            For shipping-related queries, contact us at pr@jssanveshan.com or reach
            the logistics team at JSS Academy of Technical Education, Uttarahalli-Kengeri
            Main Road, Bangalore – 560060.
          </p>
        </PolicySection>
      </div>
    </div>
  )
}
