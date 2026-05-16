import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Features',
  description:
    'Everything your marketing team needs — voice AI, SMS follow-up, social posting, email campaigns, CRM, and unified inbox.',
};

const features = [
  {
    icon: '📞',
    channel: 'Voice AI',
    headline: 'Never miss another call — ever.',
    bullets: [
      'AI answers inbound calls 24/7 with a natural, branded voice',
      'Qualifies leads by asking your custom intake questions',
      'Books appointments directly into your scheduling system',
      'Warm-transfers hot leads to your techs in real time',
      'Sends post-call SMS summary with job details to the customer',
    ],
    integrations: 'Integrates with ServiceTitan, Housecall Pro, Jobber, Google Calendar, and Outlook.',
  },
  {
    icon: '💬',
    channel: 'SMS Follow-Up',
    headline: 'Close more estimates without making another call.',
    bullets: [
      'TCPA-compliant opt-in and opt-out handling built in',
      'Automated drip sequences triggered by lead status or job stage',
      'Two-way SMS so customers can reply and get intelligent responses',
      'AI-written messages personalized to the customer and job type',
      'Delivery and open reporting with ROI attribution per campaign',
    ],
    integrations: 'Integrates with Twilio, Bandwidth; syncs to your CRM pipeline automatically.',
  },
  {
    icon: '📱',
    channel: 'Social Posting',
    headline: 'Keep your brand active on social — on autopilot.',
    bullets: [
      'Schedule and publish to Facebook Pages and Instagram Business',
      'AI generates captions tailored to your trade and local market',
      'Photo + video asset library keeps your posts looking professional',
      'Approval workflow so you review before anything goes live',
      'Hashtag and audience targeting recommendations per post',
    ],
    integrations: 'Connects via Meta Marketing API (Facebook + Instagram). LinkedIn coming soon.',
  },
  {
    icon: '✉️',
    channel: 'Email Campaigns',
    headline: 'Newsletters and drip sequences that actually convert.',
    bullets: [
      'CAN-SPAM and GDPR-ready unsubscribe and consent management',
      'Drag-and-drop email builder with dub2.ai branded templates',
      'Automated seasonal campaigns (A/C tune-up season, winter prep, etc.)',
      'Segmentation by job type, zip code, customer lifetime value, and more',
      'Open, click, and revenue attribution per send',
    ],
    integrations: 'Sends via SendGrid; syncs contact lists from your CRM in real time.',
  },
  {
    icon: '🗂️',
    channel: 'CRM + Pipeline',
    headline: 'Track every lead from first call to paid invoice.',
    bullets: [
      'Custom pipeline stages that match your sales process',
      'Deal value, close probability, and win-rate dashboards',
      'Automatic lead capture from voice, SMS, web forms, and social DMs',
      'Activity timeline shows every call, text, email, and note in one view',
      'Reminders and task assignments so no follow-up slips',
    ],
    integrations:
      'Native sync with ServiceTitan, Housecall Pro, and Jobber. Zapier available for other field management tools.',
  },
  {
    icon: '📬',
    channel: 'Unified Inbox',
    headline: 'One inbox. Every conversation channel.',
    bullets: [
      'SMS, email, Facebook Messenger, Instagram DMs, and voicemail in one view',
      'AI-suggested replies based on conversation context and customer history',
      'Assign conversations to team members with internal notes',
      'SLA timers alert you when a customer has been waiting too long',
      'Full conversation history attached to the CRM contact record',
    ],
    integrations:
      'Aggregates from Twilio (SMS/voice), SendGrid (email), and Meta (social). More channels roadmapped.',
  },
];

export default function FeaturesPage() {
  return (
    <>
      {/* Page Header */}
      <section
        style={{
          padding: '80px 0 56px',
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,96,76,0.07) 0%, transparent 70%), var(--brand-cream)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <span className="badge" style={{ marginBottom: 'var(--space-4)', display: 'inline-block' }}>
            Platform Features
          </span>
          <h1
            className="display-lg"
            style={{ marginBottom: 'var(--space-4)', maxWidth: '720px', margin: '0 auto var(--space-4)' }}
          >
            Everything your marketing team needs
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
            Six integrated channels. One platform. Purpose-built for home services.
          </p>
        </div>
      </section>

      {/* Feature Sections */}
      {features.map((feature, idx) => (
        <FeatureSection key={feature.channel} feature={feature} reverse={idx % 2 === 1} />
      ))}

      {/* Bottom CTA */}
      <section className="section" style={{ background: '#ffffff', textAlign: 'center' }}>
        <div className="container">
          <h2 className="display-md" style={{ marginBottom: 'var(--space-4)' }}>
            See it live in 30 minutes
          </h2>
          <p
            style={{
              fontSize: 'var(--text-lg)',
              color: 'var(--neutral-500)',
              maxWidth: '440px',
              margin: '0 auto var(--space-8)',
            }}
          >
            We will walk through every channel with you, live, using your real business data.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/demo" className="btn-primary">
              Request a demo
            </Link>
            <Link href="/pricing" className="btn-outline">
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function FeatureSection({
  feature,
  reverse,
}: {
  feature: (typeof features)[number];
  reverse: boolean;
}) {
  return (
    <section
      className="section"
      style={{ background: reverse ? '#ffffff' : 'var(--brand-cream)' }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: 'var(--space-16)',
            alignItems: 'center',
          }}
        >
          {/* Content */}
          <div style={{ order: reverse ? 1 : 0 }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--brand-blush)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '28px',
                marginBottom: 'var(--space-6)',
              }}
            >
              {feature.icon}
            </div>

            <p
              className="section-label"
              style={{ marginBottom: 'var(--space-3)' }}
            >
              {feature.channel}
            </p>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-2xl)',
                fontWeight: 700,
                color: 'var(--neutral-900)',
                marginBottom: 'var(--space-6)',
                lineHeight: 1.25,
              }}
            >
              {feature.headline}
            </h2>

            <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
              {feature.bullets.map((bullet) => (
                <li
                  key={bullet}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 'var(--space-3)',
                    fontSize: 'var(--text-base)',
                    color: 'var(--neutral-700)',
                    lineHeight: 1.6,
                  }}
                >
                  <span
                    style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      background: 'var(--brand-blush)',
                      color: 'var(--brand-ember)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '12px',
                      fontWeight: 700,
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    ✓
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <p
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--neutral-500)',
                padding: '12px 16px',
                background: 'var(--brand-blush)',
                borderRadius: 'var(--radius-md)',
                borderLeft: '3px solid var(--brand-coral)',
              }}
            >
              <strong style={{ color: 'var(--neutral-700)' }}>Integrations: </strong>
              {feature.integrations}
            </p>
          </div>

          {/* Visual placeholder */}
          <div
            style={{
              order: reverse ? 0 : 1,
              background: 'var(--brand-blush)',
              borderRadius: 'var(--radius-xl)',
              height: '320px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '80px',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            {feature.icon}
          </div>
        </div>
      </div>
    </section>
  );
}
