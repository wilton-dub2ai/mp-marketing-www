import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Insights on AI marketing, voice automation, SMS compliance, and growing home services businesses.',
};

const posts = [
  {
    slug: 'voice-ai-missed-calls-hvac',
    title: 'How Voice AI Turned Missed Calls Into $50K for an HVAC Company',
    excerpt:
      'One HVAC company was losing an estimated $4,000 per week in missed after-hours calls. Here is how they flipped that into booked revenue in under 30 days.',
    category: 'Voice AI',
    readTime: '6 min read',
    date: 'May 12, 2026',
  },
  {
    slug: 'tcpa-sms-compliance',
    title: 'TCPA Compliance for SMS Marketing: What Home Services Businesses Need to Know',
    excerpt:
      'TCPA fines can reach $1,500 per message sent without proper consent. Here is exactly what your business needs to do to stay compliant — and how dub2.ai handles it automatically.',
    category: 'Compliance',
    readTime: '8 min read',
    date: 'May 5, 2026',
  },
  {
    slug: 'ai-followup-trades',
    title: '5 Ways AI Is Changing Customer Follow-Up in the Trades',
    excerpt:
      'Most estimates go cold because no one followed up fast enough. AI is changing that — and the results are measurable.',
    category: 'SMS & Follow-Up',
    readTime: '5 min read',
    date: 'April 28, 2026',
  },
  {
    slug: 'google-business-profile-automation',
    title: 'Why Your Google Business Profile Is Your #1 Lead Source (And How to Automate It)',
    excerpt:
      'For most local home services companies, Google Business Profile drives more leads than any paid channel. Here is how to maximize it with automation.',
    category: 'Local SEO',
    readTime: '7 min read',
    date: 'April 18, 2026',
  },
  {
    slug: '30-minute-onboarding',
    title: 'The 30-Minute Marketing Setup: How dub2.ai Onboards a New HVAC Customer',
    excerpt:
      'From a blank account to a live AI answering calls — a step-by-step walkthrough of a real dub2.ai onboarding session.',
    category: 'Product',
    readTime: '4 min read',
    date: 'April 8, 2026',
  },
];

export default function BlogPage() {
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
            Blog
          </span>
          <h1 className="display-lg" style={{ marginBottom: 'var(--space-4)' }}>
            Insights for home services marketers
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
            Practical guides, case studies, and industry news for HVAC, plumbing, electrical, and
            roofing businesses.
          </p>
        </div>
      </section>

      {/* Post List */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {posts.map((post, idx) => (
              <PostCard key={post.slug} post={post} featured={idx === 0} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section
        style={{
          padding: '64px 0',
          background: 'var(--brand-blush)',
          textAlign: 'center',
        }}
      >
        <div className="container">
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'var(--text-2xl)',
              fontWeight: 700,
              color: 'var(--neutral-900)',
              marginBottom: 'var(--space-4)',
            }}
          >
            Get insights in your inbox
          </h2>
          <p
            style={{
              fontSize: 'var(--text-base)',
              color: 'var(--neutral-700)',
              marginBottom: 'var(--space-6)',
            }}
          >
            New posts delivered weekly — no spam, unsubscribe anytime.
          </p>
          <form
            action="#"
            method="POST"
            style={{
              display: 'flex',
              gap: 'var(--space-3)',
              justifyContent: 'center',
              flexWrap: 'wrap',
              maxWidth: '480px',
              margin: '0 auto',
            }}
          >
            <input
              type="email"
              placeholder="you@yourcompany.com"
              className="form-input"
              style={{ flex: '1', minWidth: '200px' }}
              required
            />
            <button type="submit" className="btn-primary">
              Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

function PostCard({
  post,
  featured,
}: {
  post: (typeof posts)[number];
  featured: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      style={{
        display: 'block',
        padding: featured ? 'var(--space-8)' : 'var(--space-6)',
        background: featured
          ? 'linear-gradient(135deg, var(--brand-blush) 0%, #fff 100%)'
          : '#ffffff',
        border: '1px solid var(--neutral-200)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        textDecoration: 'none',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 'var(--space-3)',
          flexWrap: 'wrap',
          gap: 'var(--space-2)',
        }}
      >
        <span className="badge">{post.category}</span>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--neutral-500)' }}>
          {post.date} · {post.readTime}
        </span>
      </div>

      <h2
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: featured ? 'var(--text-xl)' : 'var(--text-lg)',
          fontWeight: 700,
          color: 'var(--neutral-900)',
          marginBottom: 'var(--space-3)',
          lineHeight: 1.3,
        }}
      >
        {post.title}
      </h2>

      <p
        style={{
          fontSize: 'var(--text-base)',
          color: 'var(--neutral-500)',
          lineHeight: 1.65,
          marginBottom: 'var(--space-4)',
        }}
      >
        {post.excerpt}
      </p>

      <span
        style={{
          fontSize: 'var(--text-sm)',
          fontWeight: 600,
          color: 'var(--brand-coral)',
        }}
      >
        Read article →
      </span>
    </Link>
  );
}
