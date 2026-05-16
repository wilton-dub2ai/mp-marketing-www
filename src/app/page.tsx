import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Marketing Platform for Home Services',
  description:
    'Voice AI, SMS, social, email, CRM, and unified inbox in one platform built for HVAC, plumbing, electrical, roofing, and more.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SocialProofSection />
      <PlatformSection />
      <CtaBanner />
    </>
  );
}

function HeroSection() {
  return (
    <section
      style={{
        padding: '100px 0 80px',
        background:
          'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 96, 76, 0.08) 0%, transparent 70%), var(--brand-cream)',
        textAlign: 'center',
      }}
    >
      <div className="container">
        <div style={{ marginBottom: 'var(--space-4)' }}>
          <span className="badge">AI Marketing Platform</span>
        </div>

        <h1
          className="display-xl"
          style={{
            maxWidth: '840px',
            margin: '0 auto var(--space-6)',
            color: 'var(--neutral-900)',
          }}
        >
          AI that answers every call, sends every follow-up, and keeps your schedule full.
        </h1>

        <p
          style={{
            fontSize: 'var(--text-lg)',
            color: 'var(--neutral-500)',
            maxWidth: '600px',
            margin: '0 auto var(--space-8)',
            lineHeight: 1.65,
          }}
        >
          The only platform built for home services — voice AI, SMS, social, email, CRM, and inbox
          in one place.
        </p>

        <div
          style={{
            display: 'flex',
            gap: 'var(--space-4)',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: 'var(--space-8)',
          }}
        >
          <Link href="/demo" className="btn-primary" style={{ padding: '14px 28px', fontSize: '17px' }}>
            Get a demo
          </Link>
          <Link href="/pricing" className="btn-outline" style={{ padding: '14px 28px', fontSize: '17px' }}>
            See pricing
          </Link>
        </div>

        <p
          style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--neutral-500)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-4)',
            flexWrap: 'wrap',
          }}
        >
          <span>🔒 SOC 2 Type I attested</span>
          <span style={{ color: 'var(--neutral-200)' }}>·</span>
          <span>📋 TCPA compliant</span>
          <span style={{ color: 'var(--neutral-200)' }}>·</span>
          <span>🏠 Trusted by HVAC, plumbing, electrical + more</span>
        </p>
      </div>
    </section>
  );
}

function SocialProofSection() {
  const stats = [
    {
      stat: '34%',
      label: 'higher lead response rate',
      detail: 'Average improvement for customers using dub2.ai voice AI + SMS.',
    },
    {
      stat: '22',
      label: 'jobs booked in Week 1',
      detail: 'Reported by an HVAC company that went live on a Friday afternoon.',
    },
    {
      stat: '30 min',
      label: 'to go live',
      detail:
        'From signup to first AI call answered — our fastest onboarding on record.',
    },
  ];

  return (
    <section className="section" style={{ background: '#ffffff' }}>
      <div className="container">
        <p
          className="section-label"
          style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}
        >
          Real results
        </p>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 'var(--space-6)',
          }}
        >
          {stats.map((item) => (
            <div
              key={item.stat}
              className="card"
              style={{
                textAlign: 'center',
                padding: 'var(--space-8) var(--space-6)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-4xl)',
                  fontWeight: 700,
                  background: 'var(--brand-gradient-linear)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  marginBottom: 'var(--space-2)',
                }}
              >
                {item.stat}
              </div>
              <div
                style={{
                  fontSize: 'var(--text-lg)',
                  fontWeight: 700,
                  color: 'var(--neutral-900)',
                  marginBottom: 'var(--space-3)',
                }}
              >
                {item.label}
              </div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)', lineHeight: 1.6 }}>
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const platformCards = [
  {
    icon: '📞',
    name: 'Voice AI',
    description:
      'Never miss a call. Our AI answers 24/7, qualifies leads, books appointments, and transfers to humans when needed.',
  },
  {
    icon: '💬',
    name: 'SMS Follow-Up',
    description:
      'Automated, TCPA-compliant text sequences turn estimates into booked jobs — without lifting a finger.',
  },
  {
    icon: '📱',
    name: 'Social Posting',
    description:
      'Schedule and publish across Facebook and Instagram with AI-written captions tailored to your trade.',
  },
  {
    icon: '✉️',
    name: 'Email Campaigns',
    description:
      'CAN-SPAM compliant newsletters and drip campaigns that keep your brand top-of-mind between jobs.',
  },
  {
    icon: '🗂️',
    name: 'CRM + Pipeline',
    description:
      'Track every lead from first call to paid invoice. Custom stages, deal values, and win-rate reporting.',
  },
  {
    icon: '📬',
    name: 'Unified Inbox',
    description:
      'SMS, email, social DMs, and voice voicemails — all in one place so nothing slips through the cracks.',
  },
];

function PlatformSection() {
  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
          <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
            The platform
          </p>
          <h2 className="display-md" style={{ marginBottom: 'var(--space-4)' }}>
            Everything your marketing needs, purpose-built for the trades
          </h2>
          <p style={{ fontSize: 'var(--text-lg)', color: 'var(--neutral-500)', maxWidth: '540px', margin: '0 auto' }}>
            No duct-taped integrations. One login, one dashboard, one bill.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 'var(--space-6)',
          }}
        >
          {platformCards.map((card) => (
            <div
              key={card.name}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-4)',
                transition: 'box-shadow 0.2s ease, transform 0.2s ease',
              }}
            >
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--brand-blush)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '24px',
                }}
              >
                {card.icon}
              </div>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-xl)',
                    fontWeight: 700,
                    color: 'var(--neutral-900)',
                    marginBottom: 'var(--space-2)',
                  }}
                >
                  {card.name}
                </h3>
                <p style={{ fontSize: 'var(--text-base)', color: 'var(--neutral-500)', lineHeight: 1.65 }}>
                  {card.description}
                </p>
              </div>
              <Link
                href="/features"
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: 'var(--brand-coral)',
                  textDecoration: 'none',
                  marginTop: 'auto',
                }}
              >
                Learn more →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBanner() {
  return (
    <section
      style={{
        padding: '80px 0',
        background: 'var(--brand-gradient-linear)',
      }}
    >
      <div className="container" style={{ textAlign: 'center' }}>
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'var(--text-3xl)',
            fontWeight: 700,
            color: '#ffffff',
            marginBottom: 'var(--space-4)',
          }}
        >
          Ready to fill your schedule?
        </h2>
        <p
          style={{
            fontSize: 'var(--text-lg)',
            color: 'rgba(255,255,255,0.85)',
            marginBottom: 'var(--space-8)',
            maxWidth: '480px',
            margin: '0 auto var(--space-8)',
          }}
        >
          Join home services companies that never miss a lead. Live in 30 minutes.
        </p>
        <Link
          href="/demo"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '14px 32px',
            background: '#ffffff',
            color: 'var(--brand-ember)',
            borderRadius: 'var(--radius-md)',
            fontWeight: 700,
            fontSize: 'var(--text-base)',
            textDecoration: 'none',
            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            transition: 'transform 0.15s ease',
          }}
        >
          Get a free demo
        </Link>
      </div>
    </section>
  );
}
