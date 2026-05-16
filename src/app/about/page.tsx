import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description:
    'dub2.ai builds AI marketing infrastructure for home services businesses — the businesses that keep our homes running.',
};

export default function AboutPage() {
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
            About dub2.ai
          </span>
          <h1 className="display-lg" style={{ marginBottom: 'var(--space-4)' }}>
            Built for the businesses that keep our homes running
          </h1>
          <p
            style={{
              fontSize: 'var(--text-lg)',
              color: 'var(--neutral-500)',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            We build AI marketing infrastructure for home services businesses — HVAC, plumbing,
            electrical, roofing, pest control, and more.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div
            style={{
              maxWidth: '720px',
              margin: '0 auto',
            }}
          >
            <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
              Our mission
            </p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-2xl)',
                fontWeight: 700,
                color: 'var(--neutral-900)',
                marginBottom: 'var(--space-6)',
                lineHeight: 1.3,
              }}
            >
              Give every home services business access to marketing technology that used to require
              a Fortune 500 budget.
            </h2>
            <p
              style={{
                fontSize: 'var(--text-base)',
                color: 'var(--neutral-700)',
                lineHeight: 1.75,
                marginBottom: 'var(--space-6)',
              }}
            >
              Home services is a $600B industry in the US alone — and the businesses in it work
              incredibly hard. They answer calls at midnight, show up in August heat, and fix
              emergencies on holidays. What they should not have to worry about is missed calls,
              forgotten follow-ups, or a social media presence that does not exist.
            </p>
            <p
              style={{
                fontSize: 'var(--text-base)',
                color: 'var(--neutral-700)',
                lineHeight: 1.75,
              }}
            >
              dub2.ai bundles voice AI, SMS automation, social scheduling, email campaigns, a CRM,
              and a unified inbox into one platform — priced and designed for the trades. Our
              customers do not need a marketing team. They need a system that works while they are
              on the job.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
              What we believe
            </p>
            <h2 className="display-md">Our values</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 'var(--space-6)',
            }}
          >
            {values.map((value) => (
              <div
                key={value.title}
                className="card"
                style={{ borderLeft: '3px solid var(--brand-coral)' }}
              >
                <div style={{ fontSize: '28px', marginBottom: 'var(--space-4)' }}>{value.icon}</div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-lg)',
                    fontWeight: 700,
                    color: 'var(--neutral-900)',
                    marginBottom: 'var(--space-2)',
                  }}
                >
                  {value.title}
                </h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)', lineHeight: 1.65 }}>
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
              The team
            </p>
            <h2 className="display-md">People behind dub2.ai</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: 'var(--space-6)',
              maxWidth: '900px',
              margin: '0 auto',
            }}
          >
            {teamSlots.map((slot, idx) => (
              <div
                key={idx}
                className="card"
                style={{ textAlign: 'center', padding: 'var(--space-8) var(--space-6)' }}
              >
                <div
                  style={{
                    width: '72px',
                    height: '72px',
                    borderRadius: '50%',
                    background: 'var(--brand-blush)',
                    margin: '0 auto var(--space-4)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '32px',
                  }}
                >
                  👤
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-lg)',
                    fontWeight: 700,
                    color: 'var(--neutral-900)',
                    marginBottom: 'var(--space-1)',
                  }}
                >
                  {slot.name}
                </div>
                <div
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--brand-coral)',
                    fontWeight: 600,
                    marginBottom: 'var(--space-3)',
                  }}
                >
                  {slot.role}
                </div>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
                  {slot.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section
        style={{
          padding: '80px 0',
          background: 'var(--brand-gradient-linear)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-3xl)',
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: 'var(--space-4)',
            }}
          >
            We&apos;re hiring
          </h2>
          <p
            style={{
              fontSize: 'var(--text-lg)',
              color: 'rgba(255,255,255,0.85)',
              marginBottom: 'var(--space-8)',
              maxWidth: '440px',
              margin: '0 auto var(--space-8)',
            }}
          >
            Join a small team building infrastructure for an industry that powers every home in
            America.
          </p>
          <a
            href="mailto:careers@dub2.ai"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              padding: '14px 32px',
              background: '#ffffff',
              color: 'var(--brand-ember)',
              borderRadius: 'var(--radius-md)',
              fontWeight: 700,
              fontSize: 'var(--text-base)',
              textDecoration: 'none',
              boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
            }}
          >
            Email careers@dub2.ai →
          </a>
        </div>
      </section>
    </>
  );
}

const values = [
  {
    icon: '🏗️',
    title: 'Infrastructure over features',
    description:
      'We build things that work reliably at 2am when a pipe bursts. Uptime and correctness matter more than shiny dashboards.',
  },
  {
    icon: '🤝',
    title: 'Serve the trades',
    description:
      'Every product decision is filtered through one question: does this make life easier for an HVAC technician or plumber?',
  },
  {
    icon: '🔒',
    title: 'Security by default',
    description:
      'Our customers trust us with their customer data. We treat that trust as a non-negotiable responsibility.',
  },
  {
    icon: '⚡',
    title: 'Speed to value',
    description:
      'A customer who goes live in 30 minutes gets 30 extra minutes of AI answering calls. We optimize for fast, meaningful wins.',
  },
];

const teamSlots = [
  {
    name: 'Name coming soon',
    role: 'Co-founder & CEO',
    bio: 'Background in home services operations and growth. More soon.',
  },
  {
    name: 'Name coming soon',
    role: 'Co-founder & CTO',
    bio: 'Background in AI infrastructure and voice systems. More soon.',
  },
  {
    name: 'Name coming soon',
    role: 'Head of Customer Success',
    bio: 'Spent a decade in field services management. More soon.',
  },
];
