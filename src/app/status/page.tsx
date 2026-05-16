import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'System Status',
  description: 'Real-time system status and incident updates for dub2.ai.',
};

export default function StatusPage() {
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
            System Status
          </span>
          <h1 className="display-lg" style={{ marginBottom: 'var(--space-4)' }}>
            dub2.ai System Status
          </h1>
          <p
            style={{
              fontSize: 'var(--text-lg)',
              color: 'var(--neutral-500)',
              maxWidth: '480px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            Real-time uptime monitoring and incident communication for all dub2.ai services.
          </p>
        </div>
      </section>

      {/* Redirect notice */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
          <div
            style={{
              padding: 'var(--space-12)',
              background: 'var(--brand-blush)',
              borderRadius: 'var(--radius-xl)',
              border: '1.5px solid var(--brand-coral)',
              marginBottom: 'var(--space-8)',
            }}
          >
            <div style={{ fontSize: '56px', marginBottom: 'var(--space-6)' }}>🟢</div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-2xl)',
                fontWeight: 700,
                color: 'var(--neutral-900)',
                marginBottom: 'var(--space-4)',
              }}
            >
              Our status page is at status.dub2.ai
            </h2>
            <p
              style={{
                fontSize: 'var(--text-base)',
                color: 'var(--neutral-700)',
                lineHeight: 1.65,
                marginBottom: 'var(--space-6)',
              }}
            >
              We publish real-time updates there for any incidents, scheduled maintenance,
              and service degradation events across all dub2.ai services.
            </p>
            <a
              href="https://status.dub2.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ display: 'inline-flex' }}
            >
              Visit status.dub2.ai →
            </a>
          </div>

          {/* What we monitor */}
          <div className="card" style={{ textAlign: 'left' }}>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-lg)',
                fontWeight: 700,
                color: 'var(--neutral-900)',
                marginBottom: 'var(--space-6)',
              }}
            >
              Services we monitor
            </h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {monitoredServices.map((service) => (
                <li
                  key={service.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 'var(--space-4)',
                    padding: 'var(--space-3) 0',
                    borderBottom: '1px solid var(--neutral-200)',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 'var(--text-base)',
                        fontWeight: 600,
                        color: 'var(--neutral-900)',
                        marginBottom: '2px',
                      }}
                    >
                      {service.name}
                    </div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
                      {service.description}
                    </div>
                  </div>
                  <a
                    href="https://status.dub2.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      fontSize: 'var(--text-xs)',
                      fontWeight: 700,
                      color: 'var(--brand-coral)',
                      textDecoration: 'none',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    View →
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Incident contact */}
      <section
        style={{
          padding: '56px 0',
          background: 'var(--brand-cream)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <p style={{ fontSize: 'var(--text-base)', color: 'var(--neutral-500)' }}>
            Experiencing an issue not shown on StatusPage? Email{' '}
            <a
              href="mailto:support@dub2.ai"
              style={{ color: 'var(--brand-coral)', fontWeight: 600, textDecoration: 'none' }}
            >
              support@dub2.ai
            </a>{' '}
            — we respond 24/7 for critical issues.
          </p>
        </div>
      </section>
    </>
  );
}

const monitoredServices = [
  {
    name: 'Voice AI',
    description: 'Inbound call answering, transfer, and booking',
  },
  {
    name: 'SMS Platform',
    description: 'Outbound and inbound SMS delivery',
  },
  {
    name: 'Social Posting',
    description: 'Facebook and Instagram publishing',
  },
  {
    name: 'Email Campaigns',
    description: 'Campaign delivery via SendGrid',
  },
  {
    name: 'CRM + API',
    description: 'REST API, webhooks, and data sync',
  },
  {
    name: 'Unified Inbox',
    description: 'Real-time message aggregation',
  },
  {
    name: 'Dashboard',
    description: 'Web application and analytics',
  },
];
