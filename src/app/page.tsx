'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 grid-bg pointer-events-none" />
      <GlowOrbs />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-5 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center glow-green"
               style={{ background: 'var(--green-dim)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <span className="text-lg font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>Flare</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-6">
            <a href="#how" className="text-sm transition-colors hover:text-[var(--green)]" style={{ color: 'var(--text-secondary)' }}>How It Works</a>
            <a href="#features" className="text-sm transition-colors hover:text-[var(--green)]" style={{ color: 'var(--text-secondary)' }}>Features</a>
            <a href="#market" className="text-sm transition-colors hover:text-[var(--green)]" style={{ color: 'var(--text-secondary)' }}>Market</a>
          </div>
          <Link href="/dashboard"
            className="px-4 py-2 rounded-lg mono text-sm font-medium transition-all hover:scale-105"
            style={{ background: 'var(--green)', color: '#000' }}>
            Launch Demo
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pt-20 pb-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 animate-float-in"
               style={{ background: 'var(--green-dim)', border: '1px solid rgba(16,185,129,0.3)' }}>
            <div className="w-2 h-2 rounded-full animate-pulse-glow" style={{ background: 'var(--green)' }} />
            <span className="mono text-xs font-medium" style={{ color: 'var(--green)' }}>AI-POWERED CYBER DECEPTION</span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold leading-[1.1] tracking-tight animate-float-in" style={{ animationDelay: '0.1s' }}>
            We don&apos;t stop attacks.{' '}
            <span style={{ color: 'var(--green)' }}>We make them attack the wrong thing.</span>
          </h1>

          <p className="text-xl mt-6 leading-relaxed animate-float-in" style={{ color: 'var(--text-secondary)', animationDelay: '0.2s' }}>
            Flare generates millions of AI-crafted false credentials, documents, and data points—indistinguishable from real assets.
            When attackers take the bait, we trace their infrastructure and attribute the threat actor. Every breach becomes a sensor.
          </p>

          <div className="flex items-center gap-4 mt-10 animate-float-in" style={{ animationDelay: '0.3s' }}>
            <Link href="/dashboard"
              className="px-6 py-3 rounded-xl mono text-sm font-semibold transition-all hover:scale-105 active:scale-95 glow-green"
              style={{ background: 'var(--green)', color: '#000' }}>
              Enter Command Center
            </Link>
            <a href="#how"
              className="px-6 py-3 rounded-xl mono text-sm font-medium transition-all hover:scale-105"
              style={{ border: '1px solid var(--border-bright)', color: 'var(--text-secondary)' }}>
              See How It Works
            </a>
          </div>
        </div>

        {/* Floating stats */}
        <div className="absolute right-8 top-28 hidden lg:flex flex-col gap-4 w-64 animate-float-in" style={{ animationDelay: '0.4s' }}>
          <FloatStat label="Honeytokens Deployed" value="24" color="var(--green)" />
          <FloatStat label="Threat Actors Traced" value="6" color="var(--red)" />
          <FloatStat label="Attack Events (7d)" value="80" color="var(--cyan)" />
          <FloatStat label="Coverage Score" value="78%" color="var(--violet)" />
        </div>
      </section>

      {/* Terminal showcase */}
      <section className="relative z-10 max-w-5xl mx-auto px-8 -mt-8 mb-32">
        <TerminalShowcase />
      </section>

      {/* How it works */}
      <section id="how" className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <span className="mono text-xs tracking-widest" style={{ color: 'var(--green)' }}>HOW IT WORKS</span>
          <h2 className="text-3xl font-bold mt-3 tracking-tight">Four steps. Zero trust required.</h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Flare turns your attack surface into an intelligence-gathering network.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StepCard step="01" title="Generate" desc="AI creates contextually authentic false credentials, documents, API keys, and data—indistinguishable from your real assets." icon="🧬" color="var(--green)" />
          <StepCard step="02" title="Deploy" desc="Scatter honeytokens across your attack surface: S3 buckets, repos, wikis, .env files, Docker images, shared drives." icon="🎯" color="var(--cyan)" />
          <StepCard step="03" title="Detect" desc="Every honeytoken is uniquely fingerprinted. When accessed, copied, or used, the system captures everything about the accessor." icon="⚡" color="var(--amber)" />
          <StepCard step="04" title="Attribute" desc="Trace false data through attacker infrastructure. Build threat actor profiles with IPs, TTPs, confidence scores, and timelines." icon="🔍" color="var(--red)" />
        </div>

        {/* Flow arrow */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {['Generate', '', 'Deploy', '', 'Detect', '', 'Attribute'].map((label, i) =>
            label ? (
              <span key={i} className="mono text-xs px-3 py-1 rounded-lg" style={{ background: 'var(--bg-card)', color: 'var(--text-secondary)' }}>{label}</span>
            ) : (
              <svg key={i} width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="var(--green)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 6h18m-4-4l4 4-4 4" />
              </svg>
            )
          )}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <span className="mono text-xs tracking-widest" style={{ color: 'var(--cyan)' }}>PLATFORM</span>
          <h2 className="text-3xl font-bold mt-3 tracking-tight">Built for the AI vs. AI era</h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Existing deception is static honeypots. Flare is AI-generated offensive intelligence at scale.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard title="8 Token Types" desc="AWS creds, API keys, DB connections, SSH keys, internal docs, source code, email creds, crypto seeds—each AI-generated to match your environment." icon="🔑" />
          <FeatureCard title="MITRE ATT&CK Mapping" desc="Automatically classify threat actor TTPs against the MITRE framework. Build intelligence-grade profiles from deception triggers alone." icon="🗺" />
          <FeatureCard title="Real-Time Attribution" desc="Every trigger is analyzed for infrastructure overlap, behavioral patterns, and temporal correlation to cluster activity into named threat actors." icon="👤" />
          <FeatureCard title="Canary Callbacks" desc="Honeytokens phone home via invisible pixels, fake auth endpoints, and beacon URLs. Attackers never know they've been made." icon="📡" />
          <FeatureCard title="Scale to Millions" desc="Not 10 honeypots—millions of data points. Flood the attack surface so statistical likelihood of an attacker finding real data drops to near zero." icon="📈" />
          <FeatureCard title="AI-to-AI Deception" desc="Specifically engineered to fool automated reconnaissance, LLM-powered scraping, and AI agent attacks. The deception evolves as attackers do." icon="🤖" />
        </div>
      </section>

      {/* Comparison */}
      <section className="relative z-10 max-w-5xl mx-auto px-8 py-24">
        <div className="card p-8">
          <h3 className="text-xl font-bold mb-6 text-center tracking-tight">Traditional Defense vs. Flare</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <span className="mono text-xs block pb-2" style={{ color: 'var(--red)', borderBottom: '1px solid var(--border-dim)' }}>TRADITIONAL APPROACH</span>
              {['Place a few static honeypots', 'Wait for attackers to find them', 'Generic fake credentials attackers recognize', 'Alert-only — no intelligence', 'Defensive posture'].map(item => (
                <div key={item} className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-dim)' }}>
                  <span style={{ color: 'var(--red)' }}>✕</span> {item}
                </div>
              ))}
            </div>
            <div className="space-y-4">
              <span className="mono text-xs block pb-2" style={{ color: 'var(--green)', borderBottom: '1px solid var(--border-dim)' }}>FLARE</span>
              {['AI generates millions of contextual decoys', 'Proactively inject into attacker recon pipelines', 'Indistinguishable from real data', 'Full attribution with infrastructure tracing', 'Offensive intelligence — every breach is a sensor'].map(item => (
                <div key={item} className="flex items-center gap-3 text-sm" style={{ color: 'var(--text-primary)' }}>
                  <span style={{ color: 'var(--green)' }}>✓</span> {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Market */}
      <section id="market" className="relative z-10 max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <span className="mono text-xs tracking-widest" style={{ color: 'var(--amber)' }}>MARKET OPPORTUNITY</span>
          <h2 className="text-3xl font-bold mt-3 tracking-tight">$2.7B market. Zero independent leaders.</h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            All three major players were acquired. The market is growing 12-14% CAGR with no AI-native independent.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
          <MarketCard company="Attivo Networks" buyer="SentinelOne" price="$616M" year="2022" />
          <MarketCard company="Illusive Networks" buyer="Proofpoint" price="Undisclosed" year="2024" />
          <MarketCard company="TrapX Security" buyer="Commvault" price="Undisclosed" year="2024" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card p-5 text-center">
            <div className="text-3xl font-bold mono" style={{ color: 'var(--green)' }}>$2.7B</div>
            <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>Market Size (2026)</span>
          </div>
          <div className="card p-5 text-center">
            <div className="text-3xl font-bold mono" style={{ color: 'var(--cyan)' }}>$11B</div>
            <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>Projected (2033)</span>
          </div>
          <div className="card p-5 text-center">
            <div className="text-3xl font-bold mono" style={{ color: 'var(--amber)' }}>14%</div>
            <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>CAGR</span>
          </div>
          <div className="card p-5 text-center">
            <div className="text-3xl font-bold mono" style={{ color: 'var(--red)' }}>0</div>
            <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>AI-Native Independents</span>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 max-w-3xl mx-auto px-8 py-24 text-center">
        <h2 className="text-4xl font-bold tracking-tight">
          Ready to turn every breach into a <span style={{ color: 'var(--green)' }}>sensor</span>?
        </h2>
        <p className="mt-4 text-lg" style={{ color: 'var(--text-secondary)' }}>
          Explore the live demo — 24 honeytokens deployed, 6 threat actors tracked, real-time monitoring.
        </p>
        <Link href="/dashboard"
          className="inline-block mt-8 px-8 py-4 rounded-xl mono text-base font-semibold transition-all hover:scale-105 active:scale-95 glow-green"
          style={{ background: 'var(--green)', color: '#000' }}>
          Enter Command Center
        </Link>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t px-8 py-6" style={{ borderColor: 'var(--border-dim)' }}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
            </svg>
            <span className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Flare</span>
          </div>
          <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>AI Cyber Deception Platform</span>
        </div>
      </footer>
    </div>
  )
}

// ── Components ───────────────────────────────────────────────────

function FloatStat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="card p-3 flex items-center gap-3">
      <div className="text-2xl font-bold mono" style={{ color }}>{value}</div>
      <span className="mono text-[11px]" style={{ color: 'var(--text-dim)' }}>{label}</span>
    </div>
  )
}

function StepCard({ step, title, desc, icon, color }: { step: string; title: string; desc: string; icon: string; color: string }) {
  return (
    <div className="card p-6 group">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">{icon}</span>
        <span className="mono text-xs font-bold" style={{ color }}>{step}</span>
      </div>
      <h3 className="text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{desc}</p>
    </div>
  )
}

function FeatureCard({ title, desc, icon }: { title: string; desc: string; icon: string }) {
  return (
    <div className="card p-6">
      <span className="text-2xl block mb-3">{icon}</span>
      <h3 className="text-base font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>{title}</h3>
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{desc}</p>
    </div>
  )
}

function MarketCard({ company, buyer, price, year }: { company: string; buyer: string; price: string; year: string }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{company}</span>
        <span className="mono text-xs px-2 py-0.5 rounded" style={{ background: 'var(--red-dim)', color: 'var(--red)' }}>ACQUIRED</span>
      </div>
      <div className="space-y-1 text-sm">
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-dim)' }}>Buyer</span>
          <span style={{ color: 'var(--text-secondary)' }}>{buyer}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-dim)' }}>Price</span>
          <span className="mono" style={{ color: 'var(--green)' }}>{price}</span>
        </div>
        <div className="flex justify-between">
          <span style={{ color: 'var(--text-dim)' }}>Year</span>
          <span style={{ color: 'var(--text-secondary)' }}>{year}</span>
        </div>
      </div>
    </div>
  )
}

const TERMINAL_LINES = [
  '$ flare generate --type aws_credentials --context "prod-s3-backup"',
  '  [+] Generated AWS credential honeytoken (FLR-A8C4E2F19B03)',
  '  [+] Fingerprint embedded in key ID prefix: AKIA7FLR...',
  '  [+] Canary callback configured: /api/canary?f=A8C4E2F19B03',
  '',
  '$ flare deploy --target s3://corp-backups-prod/config/',
  '  [+] Deployed to s3://corp-backups-prod/config/.aws/credentials',
  '  [+] Status: ACTIVE | Monitoring for access events...',
  '',
  '$ flare monitor --live',
  '  09:14:32 [CRITICAL] CRED_USE  185.220.101.42  Moscow     AWS STS AssumeRole attempted',
  '  09:14:33 [HIGH    ] EXFIL     185.220.101.42  Moscow     Credential forwarded to C2 server',
  '  09:14:35 [CRITICAL] LATERAL   185.220.101.78  St Pete    Credential reuse on internal host',
  '',
  '  [!] Attribution match: PHANTOM BEAR (87% confidence)',
  '  [!] Infrastructure: 185.220.101.0/24 (3 IPs linked)',
  '  [!] TTPs: T1078 Valid Accounts, T1552 Unsecured Credentials',
]

function termLineColor(line: string): string {
  if (line.startsWith('$')) return 'var(--text-primary)'
  if (line.includes('[CRITICAL]')) return 'var(--red)'
  if (line.includes('[HIGH')) return '#f97316'
  if (line.includes('[!]')) return 'var(--amber)'
  if (line.startsWith('  [+]')) return 'var(--green)'
  return 'var(--text-dim)'
}

function TerminalShowcase() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (count >= TERMINAL_LINES.length) return
    const timer = setTimeout(() => setCount(c => c + 1), 200)
    return () => clearTimeout(timer)
  }, [count])

  const visible = TERMINAL_LINES.slice(0, count)

  return (
    <div className="terminal-bg overflow-hidden glow-green" style={{ boxShadow: '0 0 60px rgba(16,185,129,0.08)' }}>
      <div className="flex items-center gap-2 px-4 py-2.5" style={{ borderBottom: '1px solid var(--border-dim)' }}>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
          <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
        </div>
        <span className="mono text-xs ml-2" style={{ color: 'var(--text-dim)' }}>flare — demo</span>
      </div>
      <div className="p-5 h-[380px] overflow-hidden">
        {visible.map((line, i) => (
          <div key={i} className="mono text-[12px] leading-relaxed animate-fade-in"
               style={{ color: termLineColor(line) }}>
            {line || '\u00A0'}
          </div>
        ))}
        {count < TERMINAL_LINES.length && (
          <span className="inline-block w-2 h-4 ml-1 animate-pulse" style={{ background: 'var(--green)' }} />
        )}
      </div>
    </div>
  )
}

function GlowOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true" style={{ willChange: 'transform' }}>
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.04]"
           style={{ background: 'radial-gradient(circle, #10b981 0%, transparent 70%)' }} />
      <div className="absolute top-1/3 -left-40 w-[400px] h-[400px] rounded-full opacity-[0.03]"
           style={{ background: 'radial-gradient(circle, #06b6d4 0%, transparent 70%)' }} />
      <div className="absolute bottom-20 right-1/4 w-[600px] h-[600px] rounded-full opacity-[0.02]"
           style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }} />
    </div>
  )
}
