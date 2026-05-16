'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Trust', href: '/trust' },
  { label: 'Blog', href: '/blog' },
  { label: 'Demo', href: '/demo' },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(255, 247, 243, 0.92)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--neutral-200)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '22px',
            color: 'var(--neutral-900)',
            letterSpacing: '-0.02em',
            textDecoration: 'none',
          }}
        >
          dub2<span style={{ color: 'var(--brand-coral)' }}>.ai</span>
        </Link>

        {/* Nav Links */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-8)',
          }}
        >
          {navLinks.map((link) => {
            const active = pathname === link.href || pathname.startsWith(link.href + '/');
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  color: active ? 'var(--brand-coral)' : 'var(--neutral-700)',
                  textDecoration: 'none',
                  borderBottom: active ? '2px solid var(--brand-coral)' : '2px solid transparent',
                  paddingBottom: '2px',
                  transition: 'color 0.15s ease, border-color 0.15s ease',
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* CTA */}
        <Link href="/demo" className="btn-primary" style={{ padding: '9px 20px', fontSize: '14px' }}>
          Get a demo
        </Link>
      </div>
    </header>
  );
}
