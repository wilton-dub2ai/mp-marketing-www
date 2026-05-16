import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'Simple, transparent pricing for home services businesses. Pro $299/mo, Growth $499/mo, Enterprise custom. Save 17% annually.',
};

const tiers = [
  {
    name: 'Pro',
    price: '$299',
    period: '/mo',
    annualNote: '$249/mo billed annually',
    description: 'Everything you need to never miss a lead and fill your calendar.',
    cta: 'Get a demo',
    highlight: false,
    features: [
      'Voice AI — up to 500 minutes/mo',
      'SMS automation — up to 1,000 messages/mo',
      'Social posting — 3 connected accounts',
      'Email campaigns — up to 2,500 contacts',
      'CRM + pipeline (unlimited contacts)',
      'Unified inbox',
      '30-minute onboarding call',
      'Email support (2 business hours)',
    ],
  },
  {
    name: 'Growth',
    price: '$499',
    period: '/mo',
    annualNote: '$414/mo billed annually',
    description: 'For companies scaling fast with multiple locations or technicians.',
    cta: 'Get a demo',
    highlight: true,
    features: [
      'Voice AI — up to 2,000 minutes/mo',
      'SMS automation — up to 5,000 messages/mo',
      'Social posting — 10 connected accounts',
      'Email campaigns — up to 10,000 contacts',
      'CRM + pipeline (unlimited contacts)',
      'Unified inbox',
      'Multi-location support (up to 5)',
      'Priority support + dedicated Slack channel',
      'Quarterly strategy review',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    annualNote: 'Annual contracts available',
    description: 'For franchises, multi-brand operators, and enterprise home services groups.',
    cta: 'Contact sales',
    highlight: false,
    features: [
      'Unlimited voice minutes + SMS',
      'Unlimited connected social accounts',
      'Unlimited email contacts',
      'Unlimited locations',
      'Custom AI voice + brand persona',
      'SSO / SAML + advanced user roles',
      'SLA with uptime guarantee',
      'Dedicated customer success manager',
      'Custom integrations + API access',
      'SOC 2 report + DPA on request',
    ],
  },
];

const addons = [
  {
    name: 'Reliability+',
    price: '$99/mo',
    description:
      'Priority call routing, 99.95% uptime SLA, PagerDuty incident escalation, and monthly reliability report.',
  },
  {
    name: 'Extra Voice Minutes',
    price: '$0.06/min',
    description: 'Overage rate on voice AI minutes above your plan limit. No hard cutoffs — we never drop a call.',
  },
  {
    name: 'Extra SMS',
    price: '$0.008/msg',
    description: 'Overage rate on SMS messages above your plan limit.',
  },
];

export default function PricingPage() {
  return (
    <>
      {/* Header */}
      <section
        style={{
          padding: '80px 0 56px',
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,96,76,0.07) 0%, transparent 70%), var(--brand-cream)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <span className="badge" style={{ marginBottom: 'var(--space-4)', display: 'inline-block' }}>
            Pricing
          </span>
          <h1 className="display-lg" style={{ marginBottom: 'var(--space-4)' }}>
            Simple pricing. No surprises.
          </h1>
          <p
            style={{
              fontSize: 'var(--text-lg)',
              color: 'var(--neutral-500)',
              maxWidth: '520px',
              margin: '0 auto var(--space-6)',
              lineHeight: 1.65,
            }}
          >
            Choose the plan that fits your business. Upgrade, downgrade, or cancel anytime.
          </p>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: '8px 16px',
              background: 'var(--brand-blush)',
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: 'var(--brand-ember)',
            }}
          >
            💡 Save 17% with annual billing
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: 'var(--space-6)',
              alignItems: 'start',
            }}
          >
            {tiers.map((tier) => (
              <PricingCard key={tier.name} tier={tier} />
            ))}
          </div>
        </div>
      </section>

      {/* ROI Callout */}
      <section
        style={{
          padding: '56px 0',
          background: 'var(--brand-blush)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <div style={{ fontSize: '40px', marginBottom: 'var(--space-4)' }}>💰</div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-2xl)',
              fontWeight: 700,
              color: 'var(--neutral-900)',
              marginBottom: 'var(--space-4)',
            }}
          >
            One recovered job pays for months of dub2.ai
          </h2>
          <p
            style={{
              fontSize: 'var(--text-base)',
              color: 'var(--neutral-700)',
              maxWidth: '480px',
              margin: '0 auto var(--space-6)',
              lineHeight: 1.65,
            }}
          >
            Use our ROI calculator to see how many missed calls you need to recover to pay off your
            subscription — usually it is just one or two.
          </p>
          <Link href="/roi" className="btn-primary">
            Calculate your ROI →
          </Link>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
              Add-ons
            </p>
            <h2 className="display-md">Extend your plan</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 'var(--space-6)',
            }}
          >
            {addons.map((addon) => (
              <div key={addon.name} className="card">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 'var(--space-3)',
                    flexWrap: 'wrap',
                    gap: 'var(--space-2)',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-lg)',
                      fontWeight: 700,
                      color: 'var(--neutral-900)',
                    }}
                  >
                    {addon.name}
                  </h3>
                  <span
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 'var(--text-base)',
                      fontWeight: 700,
                      color: 'var(--brand-coral)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {addon.price}
                  </span>
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)', lineHeight: 1.65 }}>
                  {addon.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ-style notes */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
              Good to know
            </p>
            <h2 className="display-md">Common questions</h2>
          </div>
          {faqs.map((faq) => (
            <div
              key={faq.q}
              style={{
                padding: 'var(--space-6) 0',
                borderBottom: '1px solid var(--neutral-200)',
              }}
            >
              <h3
                style={{
                  fontSize: 'var(--text-base)',
                  fontWeight: 700,
                  color: 'var(--neutral-900)',
                  marginBottom: 'var(--space-3)',
                }}
              >
                {faq.q}
              </h3>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--neutral-500)', lineHeight: 1.7 }}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function PricingCard({ tier }: { tier: (typeof tiers)[number] }) {
  return (
    <div
      style={{
        background: tier.highlight ? 'var(--brand-gradient-linear)' : '#ffffff',
        border: tier.highlight ? 'none' : '1.5px solid var(--neutral-200)',
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-8)',
        boxShadow: tier.highlight ? 'var(--shadow-lg)' : 'var(--shadow-md)',
        position: 'relative',
        transform: tier.highlight ? 'scale(1.02)' : 'none',
      }}
    >
      {tier.highlight && (
        <div
          style={{
            position: 'absolute',
            top: '-12px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: '#ffffff',
            color: 'var(--brand-ember)',
            fontSize: 'var(--text-xs)',
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '4px 14px',
            borderRadius: 'var(--radius-full)',
            boxShadow: 'var(--shadow-md)',
          }}
        >
          Most popular
        </div>
      )}

      <div
        style={{
          marginBottom: 'var(--space-6)',
          paddingBottom: 'var(--space-6)',
          borderBottom: `1px solid ${tier.highlight ? 'rgba(255,255,255,0.2)' : 'var(--neutral-200)'}`,
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-xl)',
            fontWeight: 700,
            color: tier.highlight ? '#ffffff' : 'var(--neutral-900)',
            marginBottom: 'var(--space-4)',
          }}
        >
          {tier.name}
        </h2>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-1)', marginBottom: 'var(--space-2)' }}>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-4xl)',
              fontWeight: 700,
              color: tier.highlight ? '#ffffff' : 'var(--neutral-900)',
              lineHeight: 1,
            }}
          >
            {tier.price}
          </span>
          {tier.period && (
            <span style={{ fontSize: 'var(--text-base)', color: tier.highlight ? 'rgba(255,255,255,0.7)' : 'var(--neutral-500)' }}>
              {tier.period}
            </span>
          )}
        </div>

        <p style={{ fontSize: 'var(--text-sm)', color: tier.highlight ? 'rgba(255,255,255,0.7)' : 'var(--neutral-500)', marginBottom: 'var(--space-4)' }}>
          {tier.annualNote}
        </p>

        <p style={{ fontSize: 'var(--text-sm)', color: tier.highlight ? 'rgba(255,255,255,0.85)' : 'var(--neutral-700)', lineHeight: 1.6 }}>
          {tier.description}
        </p>
      </div>

      <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-8)' }}>
        {tier.features.map((feature) => (
          <li
            key={feature}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 'var(--space-3)',
              fontSize: 'var(--text-sm)',
              color: tier.highlight ? 'rgba(255,255,255,0.9)' : 'var(--neutral-700)',
              lineHeight: 1.5,
            }}
          >
            <span
              style={{
                color: tier.highlight ? '#ffffff' : 'var(--brand-coral)',
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href="/demo"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '12px 24px',
          background: tier.highlight ? '#ffffff' : 'var(--brand-gradient-linear)',
          color: tier.highlight ? 'var(--brand-ember)' : '#ffffff',
          borderRadius: 'var(--radius-md)',
          fontWeight: 700,
          fontSize: 'var(--text-base)',
          textDecoration: 'none',
          boxShadow: 'var(--shadow-md)',
          transition: 'transform 0.15s ease, opacity 0.15s ease',
        }}
      >
        {tier.cta}
      </Link>
    </div>
  );
}

const faqs = [
  {
    q: 'Can I switch plans after I sign up?',
    a: 'Yes — you can upgrade or downgrade at any time. Upgrades take effect immediately; downgrades apply at the next billing cycle.',
  },
  {
    q: 'Is there a free trial?',
    a: 'We offer a live demo and a 14-day pilot period for qualifying businesses. Talk to us on the demo call.',
  },
  {
    q: 'What happens if I go over my plan limits?',
    a: 'We never drop a call or block an SMS mid-campaign. Overages are billed at the rates listed in the add-ons section.',
  },
  {
    q: 'Do you offer annual billing?',
    a: 'Yes — paying annually saves you 17% compared to month-to-month pricing.',
  },
  {
    q: 'What integrations are included?',
    a: 'ServiceTitan, Housecall Pro, Jobber, Google Calendar, Outlook, Twilio, SendGrid, and Meta (Facebook + Instagram) are included at all tiers. Enterprise adds a full REST API.',
  },
];
