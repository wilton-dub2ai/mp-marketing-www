import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Request a Demo',
  description:
    'See dub2.ai live in 30 minutes. Request a personalized demo for your home services business.',
};

const verticals = [
  'HVAC',
  'Plumbing',
  'Electrical',
  'Roofing',
  'Insurance',
  'Pest Control',
  'Other',
];

export default function DemoPage() {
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
            Free Demo
          </span>
          <h1 className="display-lg" style={{ marginBottom: 'var(--space-4)' }}>
            See dub2.ai live in 30 minutes
          </h1>
          <p
            style={{
              fontSize: 'var(--text-lg)',
              color: 'var(--neutral-500)',
              maxWidth: '520px',
              margin: '0 auto',
              lineHeight: 1.65,
            }}
          >
            A real call, real SMS, real social post — using your business data. No slides. No
            fluff.
          </p>
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--space-16)',
              alignItems: 'start',
            }}
          >
            {/* Form */}
            <div>
              <form action="#" method="POST" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 'var(--space-4)',
                  }}
                >
                  <div className="form-group">
                    <label className="form-label" htmlFor="firstName">
                      First name
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      id="firstName"
                      name="firstName"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="lastName">
                      Last name
                    </label>
                    <input
                      className="form-input"
                      type="text"
                      id="lastName"
                      name="lastName"
                      placeholder="Smith"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="businessName">
                    Business name
                  </label>
                  <input
                    className="form-input"
                    type="text"
                    id="businessName"
                    name="businessName"
                    placeholder="Smith HVAC LLC"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="vertical">
                    Vertical
                  </label>
                  <select className="form-select" id="vertical" name="vertical" required>
                    <option value="">Select your trade...</option>
                    {verticals.map((v) => (
                      <option key={v} value={v.toLowerCase()}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">
                    Work email
                  </label>
                  <input
                    className="form-input"
                    type="email"
                    id="email"
                    name="email"
                    placeholder="john@smithhvac.com"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="phone">
                    Phone number
                  </label>
                  <input
                    className="form-input"
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="(555) 000-0000"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">
                    Anything you want us to know? (optional)
                  </label>
                  <textarea
                    className="form-textarea"
                    id="message"
                    name="message"
                    placeholder="Current tools you use, biggest pain points, company size..."
                    rows={4}
                  />
                </div>

                <button type="submit" className="btn-primary" style={{ padding: '14px', fontSize: 'var(--text-base)' }}>
                  Request demo →
                </button>

                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)', textAlign: 'center' }}>
                  We respond within 2 business hours.
                </p>
              </form>
            </div>

            {/* Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              <div className="card">
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-lg)',
                    fontWeight: 700,
                    color: 'var(--neutral-900)',
                    marginBottom: 'var(--space-4)',
                  }}
                >
                  What to expect
                </h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  {demoSteps.map((step, idx) => (
                    <li key={idx} style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '50%',
                          background: 'var(--brand-gradient-linear)',
                          color: '#ffffff',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 'var(--text-sm)',
                          fontWeight: 700,
                          flexShrink: 0,
                        }}
                      >
                        {idx + 1}
                      </div>
                      <div>
                        <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--neutral-900)', marginBottom: '2px' }}>
                          {step.title}
                        </div>
                        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
                          {step.description}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                style={{
                  padding: 'var(--space-6)',
                  background: 'var(--brand-blush)',
                  borderRadius: 'var(--radius-lg)',
                  textAlign: 'center',
                }}
              >
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-700)', marginBottom: 'var(--space-4)' }}>
                  Prefer email?
                </p>
                <a
                  href="mailto:support@dub2.ai"
                  style={{
                    fontSize: 'var(--text-base)',
                    fontWeight: 700,
                    color: 'var(--brand-ember)',
                    textDecoration: 'none',
                  }}
                >
                  support@dub2.ai
                </a>
                <p
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--neutral-500)',
                    marginTop: 'var(--space-2)',
                  }}
                >
                  We respond within 2 business hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const demoSteps = [
  {
    title: 'We confirm your time',
    description: 'Usually within 2 business hours of your request.',
  },
  {
    title: '30-minute live walkthrough',
    description: 'Voice AI, SMS, social, email, CRM — live, using your real business info.',
  },
  {
    title: 'Q&A + pricing',
    description: 'Ask anything. We tell you exactly what it would cost for your situation.',
  },
  {
    title: 'Go live in 30 minutes',
    description: 'If you are ready, our onboarding team sets everything up same day.',
  },
];
