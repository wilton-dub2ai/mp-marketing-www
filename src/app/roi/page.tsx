'use client';

import Link from 'next/link';
import { useState, useMemo } from 'react';

const PRO_MONTHLY = 299;

export default function RoiPage() {
  const [jobValue, setJobValue] = useState<string>('450');
  const [missedCalls, setMissedCalls] = useState<string>('20');
  const [closeRate, setCloseRate] = useState<string>('35');

  const results = useMemo(() => {
    const jv = parseFloat(jobValue) || 0;
    const mc = parseFloat(missedCalls) || 0;
    const cr = parseFloat(closeRate) / 100 || 0;

    const monthlyRevenue = jv * mc * cr;
    const annualRevenue = monthlyRevenue * 12;
    const monthsToPayoff = monthlyRevenue > 0 ? PRO_MONTHLY / monthlyRevenue : null;

    return { monthlyRevenue, annualRevenue, monthsToPayoff };
  }, [jobValue, missedCalls, closeRate]);

  const fmt = (n: number) =>
    n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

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
            ROI Calculator
          </span>
          <h1 className="display-lg" style={{ marginBottom: 'var(--space-4)' }}>
            How much are missed calls costing you?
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
            Enter your numbers below to see what recovering those leads is worth — and how quickly
            dub2.ai pays for itself.
          </p>
        </div>
      </section>

      {/* Calculator */}
      <section className="section" style={{ background: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 'var(--space-8)',
              alignItems: 'start',
            }}
          >
            {/* Inputs */}
            <div className="card">
              <h2
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'var(--text-xl)',
                  fontWeight: 700,
                  color: 'var(--neutral-900)',
                  marginBottom: 'var(--space-8)',
                }}
              >
                Your numbers
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                <SliderInput
                  label="Average job value ($)"
                  id="jobValue"
                  value={jobValue}
                  onChange={setJobValue}
                  min={100}
                  max={5000}
                  step={50}
                  prefix="$"
                  hint="Typical HVAC repair: $350–600. HVAC replacement: $5,000–15,000."
                />

                <SliderInput
                  label="Estimated missed calls per month (#)"
                  id="missedCalls"
                  value={missedCalls}
                  onChange={setMissedCalls}
                  min={1}
                  max={200}
                  step={1}
                  hint="Industry average: 25–40% of inbound calls go unanswered after hours."
                />

                <SliderInput
                  label="Estimated close rate on recovered leads (%)"
                  id="closeRate"
                  value={closeRate}
                  onChange={setCloseRate}
                  min={5}
                  max={80}
                  step={1}
                  suffix="%"
                  hint="Most home services companies close 30–50% of qualified inbound leads."
                />
              </div>
            </div>

            {/* Results */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div
                style={{
                  background: 'var(--brand-gradient-linear)',
                  borderRadius: 'var(--radius-xl)',
                  padding: 'var(--space-8)',
                  color: '#ffffff',
                }}
              >
                <div
                  style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    opacity: 0.75,
                    marginBottom: 'var(--space-4)',
                  }}
                >
                  Monthly recovered revenue
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'var(--text-5xl)',
                    fontWeight: 700,
                    lineHeight: 1,
                    marginBottom: 'var(--space-2)',
                  }}
                >
                  {fmt(results.monthlyRevenue)}
                </div>
                <div style={{ fontSize: 'var(--text-sm)', opacity: 0.75 }}>per month</div>
              </div>

              <div className="card">
                <ResultRow
                  label="Annual recovered revenue"
                  value={fmt(results.annualRevenue)}
                  highlight={false}
                />
                <hr className="divider" style={{ margin: 'var(--space-4) 0' }} />
                <ResultRow
                  label="dub2.ai Pro plan cost"
                  value={`${fmt(PRO_MONTHLY)}/mo`}
                  highlight={false}
                />
                <hr className="divider" style={{ margin: 'var(--space-4) 0' }} />
                <ResultRow
                  label="Months to pay off Pro tier"
                  value={
                    results.monthsToPayoff === null
                      ? '—'
                      : results.monthsToPayoff < 0.1
                      ? '< 0.1 months'
                      : `${results.monthsToPayoff.toFixed(1)} month${results.monthsToPayoff === 1 ? '' : 's'}`
                  }
                  highlight={true}
                />
              </div>

              {results.monthlyRevenue > 0 && results.monthsToPayoff !== null && results.monthsToPayoff < 1 && (
                <div
                  style={{
                    padding: 'var(--space-4)',
                    background: 'var(--brand-blush)',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: '3px solid var(--brand-coral)',
                    fontSize: 'var(--text-sm)',
                    color: 'var(--neutral-700)',
                    lineHeight: 1.6,
                  }}
                >
                  <strong style={{ color: 'var(--brand-ember)' }}>🔥 Strong ROI: </strong>
                  At your numbers, dub2.ai pays for itself in under one month. One recovered job
                  more than covers the subscription.
                </div>
              )}

              <Link href="/demo" className="btn-primary" style={{ textAlign: 'center' }}>
                Get a demo to see dub2.ai in action →
              </Link>

              <p
                style={{
                  fontSize: 'var(--text-xs)',
                  color: 'var(--neutral-500)',
                  textAlign: 'center',
                  lineHeight: 1.6,
                }}
              >
                These estimates are illustrative and based on your inputs. Actual results vary
                by market, trade, and sales process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="section">
        <div className="container" style={{ maxWidth: '720px' }}>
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
              How this is calculated
            </h3>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--neutral-500)', lineHeight: 1.75 }}>
              <strong style={{ color: 'var(--neutral-700)' }}>Monthly recovered revenue</strong> ={' '}
              average job value × missed calls per month × close rate.
            </p>
            <p
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--neutral-500)',
                lineHeight: 1.75,
                marginTop: 'var(--space-3)',
              }}
            >
              <strong style={{ color: 'var(--neutral-700)' }}>Months to pay off</strong> = dub2.ai
              Pro monthly cost ($299) ÷ monthly recovered revenue. This is a conservative estimate
              — it assumes you only recover value from missed calls, not from SMS follow-up, social
              posting, or email campaigns.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function SliderInput({
  label,
  id,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
  hint,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
  hint?: string;
}) {
  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
        {prefix && (
          <span style={{ color: 'var(--neutral-500)', fontSize: 'var(--text-base)', fontWeight: 600 }}>
            {prefix}
          </span>
        )}
        <input
          className="form-input"
          type="number"
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          min={min}
          max={max}
          step={step}
          style={{ flex: 1 }}
        />
        {suffix && (
          <span style={{ color: 'var(--neutral-500)', fontSize: 'var(--text-base)', fontWeight: 600 }}>
            {suffix}
          </span>
        )}
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={parseFloat(value) || min}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: '100%',
          accentColor: 'var(--brand-coral)',
          cursor: 'pointer',
        }}
      />
      {hint && (
        <p style={{ fontSize: 'var(--text-xs)', color: 'var(--neutral-500)' }}>{hint}</p>
      )}
    </div>
  );
}

function ResultRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight: boolean;
}) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 'var(--space-4)',
        flexWrap: 'wrap',
      }}
    >
      <span
        style={{
          fontSize: 'var(--text-sm)',
          color: highlight ? 'var(--neutral-900)' : 'var(--neutral-500)',
          fontWeight: highlight ? 700 : 400,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: highlight ? 'var(--font-display)' : 'var(--font-body)',
          fontSize: highlight ? 'var(--text-xl)' : 'var(--text-base)',
          fontWeight: 700,
          color: highlight ? 'var(--brand-ember)' : 'var(--neutral-900)',
        }}
      >
        {value}
      </span>
    </div>
  );
}
