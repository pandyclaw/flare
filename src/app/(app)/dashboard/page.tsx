'use client'

import { useState, useEffect } from 'react'
import { honeytokens, alerts, threatActors, getStats, timeAgo, severityColor, severityBg, actionLabel, statusColor, attackerLocations } from '@/lib/data'
import type { AlertEvent } from '@/lib/types'

export default function Dashboard() {
  const stats = getStats()
  const [visibleAlerts, setVisibleAlerts] = useState<AlertEvent[]>([])
  const [tick, setTick] = useState(0)

  // Simulate real-time alert feed
  useEffect(() => {
    const batch = alerts.slice(0, 8)
    setVisibleAlerts(batch)
    const interval = setInterval(() => {
      setTick(t => t + 1)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (tick > 0 && tick <= alerts.length - 8) {
      setVisibleAlerts(prev => {
        const next = alerts[7 + tick]
        if (!next) return prev
        return [{ ...next, timestamp: new Date().toISOString(), id: `live-${tick}` }, ...prev.slice(0, 11)]
      })
    }
  }, [tick])

  return (
    <div className="p-6 space-y-6 grid-bg min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
            Command Center
          </h1>
          <p className="mono text-sm mt-1" style={{ color: 'var(--text-dim)' }}>
            {honeytokens.length} honeytokens deployed &middot; {threatActors.filter(a => a.status === 'active').length} active threat actors tracked
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg" style={{ background: 'var(--green-dim)', border: '1px solid rgba(16,185,129,0.3)' }}>
            <div className="w-2 h-2 rounded-full animate-pulse-glow" style={{ background: 'var(--green)' }} />
            <span className="mono text-xs font-medium" style={{ color: 'var(--green)' }}>SYSTEM ACTIVE</span>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <StatCard label="Deployed" value={stats.totalTokens} sub={`${stats.activeTokens} active`} color="var(--green)" icon="🛡" />
        <StatCard label="Triggered Today" value={stats.triggeredToday} sub={`${stats.triggeredTokens} total triggered`} color="var(--red)" icon="🎯" />
        <StatCard label="Threat Actors" value={stats.actorsIdentified} sub={`${stats.actorsActive} active`} color="var(--amber)" icon="👤" />
        <StatCard label="Alerts (7d)" value={alerts.length} sub="across all tokens" color="var(--cyan)" icon="⚡" />
        <StatCard label="Coverage Score" value={`${stats.coverageScore}%`} sub="attack surface" color="var(--violet)" icon="📊" />
      </div>

      {/* Main Grid: Map + Alert Feed */}
      <div className="grid grid-cols-3 gap-4" style={{ minHeight: 420 }}>
        {/* Attack Map */}
        <div className="col-span-2 card p-5 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold tracking-wide" style={{ color: 'var(--text-secondary)' }}>
              GLOBAL THREAT MAP
            </h2>
            <span className="mono text-xs px-2 py-0.5 rounded" style={{ color: 'var(--red)', background: 'var(--red-dim)' }}>
              LIVE
            </span>
          </div>
          <ThreatMap />
        </div>

        {/* Alert Feed */}
        <div className="card p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold tracking-wide" style={{ color: 'var(--text-secondary)' }}>
              LIVE ALERTS
            </h2>
            <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>{visibleAlerts.length} events</span>
          </div>
          <div className="flex-1 overflow-y-auto space-y-2 pr-1" style={{ maxHeight: 360 }}>
            {visibleAlerts.map((alert, i) => (
              <AlertRow key={alert.id} alert={alert} isNew={i === 0 && tick > 0} />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Top Actors + Token Distribution */}
      <div className="grid grid-cols-2 gap-4">
        {/* Threat Actors */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold tracking-wide mb-4" style={{ color: 'var(--text-secondary)' }}>
            THREAT ACTORS
          </h2>
          <div className="space-y-3">
            {[...threatActors].sort((a, b) => b.riskScore - a.riskScore).slice(0, 5).map(actor => (
              <div key={actor.id} className="flex items-center gap-3 p-3 rounded-lg transition-colors"
                   style={{ background: 'var(--bg-surface)' }}>
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mono text-xs font-bold"
                     style={{ background: actor.riskScore >= 90 ? 'var(--red-dim)' : actor.riskScore >= 70 ? 'var(--amber-dim)' : 'var(--cyan-dim)',
                              color: actor.riskScore >= 90 ? 'var(--red)' : actor.riskScore >= 70 ? 'var(--amber)' : 'var(--cyan)' }}>
                  {actor.riskScore}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{actor.alias}</span>
                    <span className="mono text-[10px] px-1.5 py-0.5 rounded" style={{ color: statusColor(actor.status), background: actor.status === 'active' ? 'var(--green-dim)' : 'rgba(100,116,139,0.15)' }}>
                      {actor.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-0.5">
                    <span className="mono text-[11px]" style={{ color: 'var(--text-dim)' }}>
                      {actor.triggerCount} triggers
                    </span>
                    <span className="mono text-[11px]" style={{ color: 'var(--text-dim)' }}>
                      {actor.confidence}% conf
                    </span>
                    <span className="mono text-[11px]" style={{ color: 'var(--text-dim)' }}>
                      {actor.infrastructure.length} IPs
                    </span>
                  </div>
                </div>
                <span className="mono text-[11px]" style={{ color: 'var(--text-dim)' }}>
                  {timeAgo(actor.lastSeen)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Token Coverage */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold tracking-wide mb-4" style={{ color: 'var(--text-secondary)' }}>
            DECEPTION COVERAGE
          </h2>
          <div className="space-y-3">
            {Object.entries(stats.tokensPerType).map(([type, count]) => {
              const triggered = honeytokens.filter(h => h.type === type && h.status === 'triggered').length
              const pct = Math.round((count / stats.totalTokens) * 100)
              const labels: Record<string, string> = {
                aws_credentials: 'AWS Credentials', api_key: 'API Keys', database_connection: 'Database Conns',
                ssh_key: 'SSH Keys', internal_document: 'Internal Docs', source_code: 'Source Code',
                email_credentials: 'Email Creds', crypto_seed: 'Crypto Seeds'
              }
              return (
                <div key={type}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{labels[type] || type}</span>
                    <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>
                      {count} deployed &middot; {triggered} triggered
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-surface)' }}>
                    <div className="h-full rounded-full transition-all duration-700"
                         style={{ width: `${pct}%`, background: triggered > 0 ? 'var(--red)' : 'var(--green)', opacity: 0.7 }} />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Summary */}
          <div className="mt-5 p-3 rounded-lg flex items-center justify-between" style={{ background: 'var(--bg-surface)' }}>
            <div>
              <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>Attack Surface Coverage</span>
              <p className="mono text-xs mt-0.5" style={{ color: 'var(--text-dim)' }}>7 deployment targets active</p>
            </div>
            <div className="text-2xl font-bold mono" style={{ color: 'var(--green)' }}>{stats.coverageScore}%</div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Stat Card ────────────────────────────────────────────────────

function StatCard({ label, value, sub, color, icon }: { label: string; value: number | string; sub: string; color: string; icon: string }) {
  return (
    <div className="card p-4 animate-float-in">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs font-medium tracking-wide uppercase" style={{ color: 'var(--text-dim)' }}>{label}</span>
        <span className="text-lg">{icon}</span>
      </div>
      <div className="text-3xl font-bold mono" style={{ color }}>{value}</div>
      <span className="mono text-xs mt-1 block" style={{ color: 'var(--text-dim)' }}>{sub}</span>
    </div>
  )
}

// ── Alert Row ────────────────────────────────────────────────────

function AlertRow({ alert, isNew }: { alert: AlertEvent; isNew: boolean }) {
  return (
    <div className={`p-2.5 rounded-lg transition-all ${isNew ? 'animate-fade-in' : ''}`}
         style={{ background: 'var(--bg-surface)', borderLeft: `3px solid ${severityColor(alert.severity)}` }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="mono text-[10px] px-1.5 py-0.5 rounded font-semibold"
                style={{ color: severityColor(alert.severity), background: severityBg(alert.severity) }}>
            {alert.severity.toUpperCase()}
          </span>
          <span className="mono text-[10px] px-1.5 py-0.5 rounded"
                style={{ color: 'var(--violet)', background: 'var(--violet-dim)' }}>
            {actionLabel(alert.action)}
          </span>
        </div>
        <span className="mono text-[10px]" style={{ color: 'var(--text-dim)' }}>{timeAgo(alert.timestamp)}</span>
      </div>
      <p className="text-xs mt-1.5 truncate" style={{ color: 'var(--text-primary)' }}>{alert.honeytokenLabel}</p>
      <div className="flex items-center gap-2 mt-1">
        <span className="mono text-[10px]" style={{ color: 'var(--text-dim)' }}>{alert.sourceIp}</span>
        <span className="text-[10px]" style={{ color: 'var(--text-dim)' }}>&middot;</span>
        <span className="text-[10px]" style={{ color: 'var(--text-dim)' }}>{alert.location.city}, {alert.location.country}</span>
      </div>
    </div>
  )
}

// ── Threat Map (SVG) ─────────────────────────────────────────────

function ThreatMap() {
  const [activeDots, setActiveDots] = useState<number[]>([])

  useEffect(() => {
    const animate = () => {
      const count = 3 + Math.floor(Math.random() * 4)
      const indices = Array.from({ length: count }, () => Math.floor(Math.random() * attackerLocations.length))
      setActiveDots(indices)
    }
    animate()
    const interval = setInterval(animate, 3000)
    return () => clearInterval(interval)
  }, [])

  // Simple mercator projection
  const project = (lat: number, lng: number): [number, number] => {
    const x = ((lng + 180) / 360) * 900
    const y = ((90 - lat) / 180) * 440
    return [x, y]
  }

  // Defender location (US East)
  const [defX, defY] = project(39.0, -77.0)

  return (
    <svg viewBox="0 0 900 440" className="w-full h-auto" style={{ opacity: 0.95 }}>
      <defs>
        <radialGradient id="dot-pulse-red" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--red)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--red)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="dot-pulse-green" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--green)" stopOpacity="0.8" />
          <stop offset="100%" stopColor="var(--green)" stopOpacity="0" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Grid lines */}
      {Array.from({ length: 19 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 24.4} x2="900" y2={i * 24.4} stroke="rgba(16,185,129,0.04)" strokeWidth="0.5" />
      ))}
      {Array.from({ length: 37 }, (_, i) => (
        <line key={`v${i}`} x1={i * 25} y1="0" x2={i * 25} y2="440" stroke="rgba(16,185,129,0.04)" strokeWidth="0.5" />
      ))}

      {/* Region labels */}
      <text x="180" y="140" fill="rgba(16,185,129,0.12)" fontSize="11" fontFamily="var(--font-mono)">NORTH AMERICA</text>
      <text x="400" y="150" fill="rgba(16,185,129,0.12)" fontSize="11" fontFamily="var(--font-mono)">EUROPE</text>
      <text x="650" y="160" fill="rgba(16,185,129,0.12)" fontSize="11" fontFamily="var(--font-mono)">ASIA</text>
      <text x="410" y="280" fill="rgba(16,185,129,0.12)" fontSize="11" fontFamily="var(--font-mono)">AFRICA</text>
      <text x="280" y="340" fill="rgba(16,185,129,0.12)" fontSize="11" fontFamily="var(--font-mono)">S. AMERICA</text>
      <text x="700" y="330" fill="rgba(16,185,129,0.12)" fontSize="11" fontFamily="var(--font-mono)">OCEANIA</text>

      {/* Attack lines */}
      {attackerLocations.map((loc, i) => {
        const [x, y] = project(loc.lat, loc.lng)
        const isActive = activeDots.includes(i)
        return (
          <g key={i}>
            {isActive && (
              <line x1={x} y1={y} x2={defX} y2={defY}
                    stroke="var(--red)" strokeWidth="0.5" strokeDasharray="4 4" opacity={0.4}>
                <animate attributeName="stroke-dashoffset" from="0" to="-8" dur="1s" repeatCount="indefinite" />
              </line>
            )}
          </g>
        )
      })}

      {/* Attacker dots */}
      {attackerLocations.map((loc, i) => {
        const [x, y] = project(loc.lat, loc.lng)
        const isActive = activeDots.includes(i)
        return (
          <g key={`dot-${i}`}>
            {isActive && (
              <circle cx={x} cy={y} r="20" fill="url(#dot-pulse-red)">
                <animate attributeName="r" from="8" to="25" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.6" to="0" dur="2s" repeatCount="indefinite" />
              </circle>
            )}
            <circle cx={x} cy={y} r={isActive ? 4 : 2.5}
                    fill={isActive ? 'var(--red)' : 'rgba(239,68,68,0.4)'}
                    filter={isActive ? 'url(#glow)' : undefined} />
            {isActive && (
              <text x={x + 8} y={y - 8} fill="var(--red)" fontSize="8" fontFamily="var(--font-mono)" opacity="0.7">
                {loc.city}
              </text>
            )}
          </g>
        )
      })}

      {/* Defender (green) */}
      <circle cx={defX} cy={defY} r="30" fill="url(#dot-pulse-green)">
        <animate attributeName="r" from="15" to="35" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" from="0.4" to="0" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx={defX} cy={defY} r="6" fill="var(--green)" filter="url(#glow)" />
      <text x={defX + 10} y={defY - 10} fill="var(--green)" fontSize="9" fontFamily="var(--font-mono)" fontWeight="600">
        DEFENDED
      </text>
    </svg>
  )
}
