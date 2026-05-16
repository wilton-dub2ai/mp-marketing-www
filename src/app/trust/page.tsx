import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Trust & Security',
  description:
    'dub2.ai is SOC 2 Type I attested, TCPA compliant, and built with enterprise-grade security for home services businesses.',
};

export default function TrustPage() {
  return (
    <>
      {/* Header */}
      <section
        style={{
          padding: '80px 0 56px',
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,96,76,0.07) 0%, transparent 70%), var(--brand-cream)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <span className="badge" style={{ marginBottom: 'var(--space-4)', display: 'inline-block' }}>
            Trust &amp; Security
          </span>
          <h1 className="display-lg" style={{ marginBottom: 'var(--space-4)' }}>
            Built for businesses that cannot afford downtime
          </h1>
          <p
            style={{
              fontSize: 'var(--text-lg)',
              color: 'var(--neutral-500)',
              maxWidth: '560px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            Security, compliance, and reliability are not afterthoughts at dub2.ai — they are
            foundational requirements.
          </p>
        </div>
      </section>

      {/* SOC 2 Section */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--space-16)',
              alignItems: 'center',
            }}
          >
            <div>
              <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
                Certification
              </p>
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-2xl)',
                  fontWeight: 700,
                  color: 'var(--neutral-900)',
                  marginBottom: 'var(--space-4)',
                }}
              >
                SOC 2 Type I Attested
              </h2>
              <p
                style={{
                  fontSize: 'var(--text-base)',
                  color: 'var(--neutral-700)',
                  lineHeight: 1.7,
                  marginBottom: 'var(--space-6)',
                }}
              >
                dub2.ai has achieved SOC 2 Type I attestation, independently verifying that our
                security controls meet the AICPA Trust Services Criteria for security,
                availability, and confidentiality.
              </p>
              <p
                style={{
                  fontSize: 'var(--text-base)',
                  color: 'var(--neutral-700)',
                  lineHeight: 1.7,
                  marginBottom: 'var(--space-6)',
                }}
              >
                Request a copy of our audit report at{' '}
                <strong>/admin/compliance/reports</strong> (requires an active account) or email{' '}
                <a
                  href="mailto:support@dub2.ai"
                  style={{ color: 'var(--brand-coral)', textDecoration: 'none' }}
                >
                  support@dub2.ai
                </a>
                .
              </p>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                  padding: '12px 20px',
                  background: 'var(--brand-blush)',
                  borderRadius: 'var(--radius-md)',
                  border: '1.5px solid var(--brand-coral)',
                }}
              >
                <span style={{ fontSize: '24px' }}>🛡️</span>
                <div>
                  <div
                    style={{
                      fontSize: 'var(--text-sm)',
                      fontWeight: 700,
                      color: 'var(--brand-ember)',
                    }}
                  >
                    SOC 2 Type I
                  </div>
                  <div style={{ fontSize: 'var(--text-xs)', color: 'var(--neutral-500)' }}>
                    AICPA Trust Services Criteria
                  </div>
                </div>
              </div>
            </div>

            {/* Visual */}
            <div
              style={{
                background: 'linear-gradient(135deg, var(--brand-blush) 0%, #fff 100%)',
                borderRadius: 'var(--radius-xl)',
                padding: 'var(--space-12)',
                textAlign: 'center',
                border: '1px solid var(--neutral-200)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <div style={{ fontSize: '72px', marginBottom: 'var(--space-4)' }}>🛡️</div>
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-xl)',
                  fontWeight: 700,
                  color: 'var(--neutral-900)',
                  marginBottom: 'var(--space-2)',
                }}
              >
                SOC 2 Type I
              </div>
              <div style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
                Independently attested
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Practices */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
              Security Practices
            </p>
            <h2 className="display-md" style={{ marginBottom: 'var(--space-4)' }}>
              Enterprise-grade security, end to end
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 'var(--space-6)',
            }}
          >
            {securityPractices.map((practice) => (
              <div key={practice.title} className="card">
                <div
                  style={{
                    fontSize: '28px',
                    marginBottom: 'var(--space-4)',
                  }}
                >
                  {practice.icon}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-lg)',
                    fontWeight: 700,
                    color: 'var(--neutral-900)',
                    marginBottom: 'var(--space-2)',
                  }}
                >
                  {practice.title}
                </h3>
                <p
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--neutral-500)',
                    lineHeight: 1.65,
                  }}
                >
                  {practice.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <p className="section-label" style={{ marginBottom: 'var(--space-4)' }}>
              Compliance
            </p>
            <h2 className="display-md" style={{ marginBottom: 'var(--space-4)' }}>
              Compliant by design
            </h2>
            <p
              style={{
                fontSize: 'var(--text-lg)',
                color: 'var(--neutral-500)',
                maxWidth: '520px',
                margin: '0 auto',
              }}
            >
              Regulations built into the platform so your team does not have to think about them.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 'var(--space-6)',
            }}
          >
            {complianceItems.map((item) => (
              <div
                key={item.title}
                style={{
                  padding: 'var(--space-6)',
                  background: 'var(--brand-blush)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid rgba(194, 21, 0, 0.1)',
                }}
              >
                <span className="badge" style={{ marginBottom: 'var(--space-4)', display: 'inline-block' }}>
                  {item.badge}
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-lg)',
                    fontWeight: 700,
                    color: 'var(--neutral-900)',
                    marginBottom: 'var(--space-2)',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-700)', lineHeight: 1.6 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        style={{
          padding: '64px 0',
          background: 'var(--brand-cream)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <p
            style={{
              fontSize: 'var(--text-base)',
              color: 'var(--neutral-500)',
            }}
          >
            Security questions? Email{' '}
            <a
              href="mailto:support@dub2.ai"
              style={{ color: 'var(--brand-coral)', fontWeight: 600, textDecoration: 'none' }}
            >
              support@dub2.ai
            </a>{' '}
            — we respond within one business day.
          </p>
        </div>
      </section>
    </>
  );
}

const securityPractices = [
  {
    icon: '🔐',
    title: 'Encryption',
    description:
      'All data encrypted at rest with AES-256 and in transit with TLS 1.3. Database columns holding PII use field-level encryption.',
  },
  {
    icon: '🔑',
    title: 'Access Control',
    description:
      'Row-level security (RLS) enforced per tenant at the database layer. No tenant can ever access another tenant\'s data.',
  },
  {
    icon: '📋',
    title: 'Audit Logging',
    description:
      'Every user action and API call is logged with tamper-evident audit trails retained for 7 years to support compliance reviews.',
  },
  {
    icon: '🔍',
    title: 'Penetration Testing',
    description:
      'Annual third-party penetration tests conducted by a certified security vendor. Critical findings resolved within 48 hours.',
  },
  {
    icon: '🚨',
    title: 'Incident Response',
    description:
      'PagerDuty on-call rotations and StatusPage public incident communication. Target notification within 1 hour of discovery.',
  },
  {
    icon: '🌐',
    title: 'Network Security',
    description:
      'All services deployed inside private VPCs with no direct public internet exposure. WAF and DDoS protection on all edge endpoints.',
  },
];

const complianceItems = [
  {
    badge: 'SMS',
    title: 'TCPA Compliant',
    description:
      'Opt-in consent capture, opt-out processing within 10 seconds, and full record retention of consent events for every contact.',
  },
  {
    badge: 'Email',
    title: 'CAN-SPAM Ready',
    description:
      'Automatic unsubscribe links, physical address in every email footer, and sender identity verification via SPF/DKIM/DMARC.',
  },
  {
    badge: 'Privacy',
    title: 'GDPR Readiness',
    description:
      'Data processing agreements available on request, right-to-erasure workflows, and data residency options for EU customers.',
  },
  {
    badge: 'Security',
    title: 'SOC 2 Type I',
    description:
      'Independently attested by a certified CPA firm. Type II audit in progress. Report available under NDA to enterprise prospects.',
  },
];
