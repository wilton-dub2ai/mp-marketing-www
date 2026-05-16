import Link from 'next/link';
import type { Metadata } from 'next';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const title = slugToTitle(slug);
  return {
    title,
    description: `Read the full article: ${title}`,
  };
}

function slugToTitle(slug: string): string {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const title = slugToTitle(slug);

  return (
    <>
      <section
        style={{
          padding: '80px 0 56px',
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,96,76,0.07) 0%, transparent 70%), var(--brand-cream)',
        }}
      >
        <div className="container" style={{ maxWidth: '720px' }}>
          <Link
            href="/blog"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              fontSize: 'var(--text-sm)',
              fontWeight: 600,
              color: 'var(--brand-coral)',
              textDecoration: 'none',
              marginBottom: 'var(--space-6)',
            }}
          >
            ← Back to Blog
          </Link>
          <h1
            className="display-lg"
            style={{ marginBottom: 'var(--space-4)', lineHeight: 1.2 }}
          >
            {title}
          </h1>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
            Slug: <code style={{ background: 'var(--brand-blush)', padding: '2px 6px', borderRadius: 'var(--radius-sm)', color: 'var(--brand-ember)' }}>{slug}</code>
          </p>
        </div>
      </section>

      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '720px' }}>
          <div
            style={{
              padding: 'var(--space-12)',
              background: 'var(--brand-blush)',
              borderRadius: 'var(--radius-xl)',
              textAlign: 'center',
              border: '1.5px dashed var(--brand-coral)',
            }}
          >
            <div style={{ fontSize: '48px', marginBottom: 'var(--space-4)' }}>✍️</div>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'var(--text-xl)',
                fontWeight: 700,
                color: 'var(--neutral-900)',
                marginBottom: 'var(--space-4)',
              }}
            >
              Full post coming soon
            </h2>
            <p
              style={{
                fontSize: 'var(--text-base)',
                color: 'var(--neutral-700)',
                lineHeight: 1.65,
                marginBottom: 'var(--space-6)',
              }}
            >
              Our team is putting the finishing touches on this article. Sign up below to be
              notified when it goes live.
            </p>
            <form
              action="#"
              method="POST"
              style={{
                display: 'flex',
                gap: 'var(--space-3)',
                justifyContent: 'center',
                flexWrap: 'wrap',
              }}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="form-input"
                style={{ flex: '1', minWidth: '200px', maxWidth: '280px' }}
                required
              />
              <button type="submit" className="btn-primary">
                Notify me
              </button>
            </form>
          </div>

          <div style={{ marginTop: 'var(--space-12)', textAlign: 'center' }}>
            <Link href="/blog" className="btn-outline">
              ← See all articles
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
