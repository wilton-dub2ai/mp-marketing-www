import type { Metadata } from 'next';
import Link from 'next/link';
import { Nav } from '@/components/Nav';
import './globals.css';

export const metadata: Metadata = {
  title: {
    template: 'dub2.ai — %s',
    default: 'dub2.ai — AI Marketing Platform for Home Services',
  },
  description:
    'AI marketing platform for home services — voice AI, SMS, social, email, CRM, and inbox in one place.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Kodchasan:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--neutral-200)',
        background: '#ffffff',
        padding: '48px 0 32px',
        marginTop: '80px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 'var(--space-8)',
            marginBottom: 'var(--space-8)',
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '20px',
                color: 'var(--neutral-900)',
                letterSpacing: '-0.02em',
                marginBottom: 'var(--space-2)',
              }}
            >
              dub2<span style={{ color: 'var(--brand-coral)' }}>.ai</span>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)', maxWidth: '240px' }}>
              AI marketing infrastructure for home services businesses.
            </p>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: 'var(--space-16)', flexWrap: 'wrap' }}>
            <FooterLinkGroup
              title="Product"
              links={[
                { label: 'Features', href: '/features' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'ROI Calculator', href: '/roi' },
                { label: 'Request a Demo', href: '/demo' },
              ]}
            />
            <FooterLinkGroup
              title="Company"
              links={[
                { label: 'About', href: '/about' },
                { label: 'Blog', href: '/blog' },
                { label: 'Trust & Security', href: '/trust' },
                { label: 'System Status', href: '/status' },
              ]}
            />
            <FooterLinkGroup
              title="Support"
              links={[
                { label: 'Help Center', href: 'https://help.dub2.ai' },
                { label: 'Email Support', href: 'mailto:support@dub2.ai' },
                { label: 'StatusPage', href: 'https://status.dub2.ai' },
              ]}
            />
          </div>
        </div>

        <hr className="divider" />

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-4)',
          }}
        >
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
            &copy; 2026 dub2.ai. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
            <Link href="/trust" style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
              Trust &amp; Security
            </Link>
            <Link href="/status" style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
              Status
            </Link>
            <a href="https://help.dub2.ai" style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
              help.dub2.ai
            </a>
            <a href="mailto:support@dub2.ai" style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)' }}>
              support@dub2.ai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p
        style={{
          fontSize: 'var(--text-xs)',
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--neutral-500)',
          marginBottom: 'var(--space-4)',
        }}
      >
        {title}
      </p>
      <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--neutral-700)',
                textDecoration: 'none',
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
