'use client'

import { useState } from 'react'
import { threatActors, honeytokens, alerts, timeAgo, statusColor, severityColor, severityBg, tokenTypeIcons, tokenTypeLabels } from '@/lib/data'
import type { ThreatActor } from '@/lib/types'

export default function AttributionPage() {
  const [selectedActor, setSelectedActor] = useState<ThreatActor>(threatActors[2]) // CRIMSON VIPER (highest risk)
  const sorted = [...threatActors].sort((a, b) => b.riskScore - a.riskScore)

  return (
    <div className="p-6 grid-bg min-h-full space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>Attribution</h1>
        <p className="mono text-sm mt-1" style={{ color: 'var(--text-dim)' }}>
          Threat actor profiles derived from honeytoken trigger analysis — {threatActors.length} actors identified
        </p>
      </div>

      <div className="grid grid-cols-4 gap-4" style={{ minHeight: 'calc(100vh - 180px)' }}>
        {/* Actor List */}
        <div className="card p-4 space-y-2 overflow-y-auto">
          <h2 className="mono text-xs font-semibold tracking-wide mb-3" style={{ color: 'var(--text-dim)' }}>THREAT ACTORS</h2>
          {sorted.map(actor => (
            <button key={actor.id}
              onClick={() => setSelectedActor(actor)}
              className="w-full text-left p-3 rounded-xl transition-all"
              style={{
                background: selectedActor.id === actor.id ? 'var(--bg-card-hover)' : 'var(--bg-surface)',
                border: `1px solid ${selectedActor.id === actor.id ? 'var(--border-bright)' : 'transparent'}`,
              }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center mono text-xs font-bold shrink-0"
                     style={{
                       background: actor.riskScore >= 90 ? 'var(--red-dim)' : actor.riskScore >= 70 ? 'var(--amber-dim)' : 'var(--cyan-dim)',
                       color: actor.riskScore >= 90 ? 'var(--red)' : actor.riskScore >= 70 ? 'var(--amber)' : 'var(--cyan)',
                     }}>
                  {actor.riskScore}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{actor.alias}</div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="mono text-[10px] px-1.5 py-0.5 rounded"
                          style={{ color: statusColor(actor.status), background: actor.status === 'active' ? 'var(--green-dim)' : 'rgba(100,116,139,0.1)' }}>
                      {actor.status.toUpperCase()}
                    </span>
                    <span className="mono text-[10px]" style={{ color: 'var(--text-dim)' }}>{actor.triggerCount} hits</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Actor Detail */}
        <div className="col-span-3 space-y-4 overflow-y-auto">
          {/* Profile Header */}
          <div className="card p-6">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mono text-lg font-bold"
                       style={{
                         background: selectedActor.riskScore >= 90 ? 'var(--red-dim)' : selectedActor.riskScore >= 70 ? 'var(--amber-dim)' : 'var(--cyan-dim)',
                         color: selectedActor.riskScore >= 90 ? 'var(--red)' : selectedActor.riskScore >= 70 ? 'var(--amber)' : 'var(--cyan)',
                       }}>
                    {selectedActor.riskScore}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                      {selectedActor.alias}
                    </h2>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="mono text-xs px-2 py-0.5 rounded"
                            style={{ color: statusColor(selectedActor.status), background: selectedActor.status === 'active' ? 'var(--green-dim)' : 'rgba(100,116,139,0.1)' }}>
                        {selectedActor.status.toUpperCase()}
                      </span>
                      <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>
                        {selectedActor.confidence}% attribution confidence
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <span className="mono text-xs block" style={{ color: 'var(--text-dim)' }}>First seen: {timeAgo(selectedActor.firstSeen)}</span>
                <span className="mono text-xs block mt-0.5" style={{ color: 'var(--text-dim)' }}>Last seen: {timeAgo(selectedActor.lastSeen)}</span>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-4 gap-4 mt-5">
              <MiniStat label="Total Triggers" value={selectedActor.triggerCount} color="var(--red)" />
              <MiniStat label="Tokens Touched" value={selectedActor.tokensTriggered.length} color="var(--amber)" />
              <MiniStat label="Known IPs" value={selectedActor.infrastructure.length} color="var(--cyan)" />
              <MiniStat label="TTPs Observed" value={selectedActor.ttps.length} color="var(--violet)" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Infrastructure */}
            <div className="card p-5">
              <h3 className="mono text-xs font-semibold tracking-wide mb-4" style={{ color: 'var(--text-dim)' }}>
                INFRASTRUCTURE
              </h3>
              <div className="space-y-3">
                {selectedActor.infrastructure.map((infra, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--bg-surface)' }}>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'var(--red-dim)' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="8" rx="2" ry="2"/><rect x="2" y="14" width="20" height="8" rx="2" ry="2"/>
                        <line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/>
                      </svg>
                    </div>
                    <div>
                      <span className="mono text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{infra.ip}</span>
                      <span className="text-xs block" style={{ color: 'var(--text-dim)' }}>
                        {infra.location.city}, {infra.location.country}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* TTPs */}
            <div className="card p-5">
              <h3 className="mono text-xs font-semibold tracking-wide mb-4" style={{ color: 'var(--text-dim)' }}>
                TACTICS, TECHNIQUES & PROCEDURES (MITRE ATT&CK)
              </h3>
              <div className="space-y-2">
                {selectedActor.ttps.map((ttp, i) => {
                  const [id, ...nameParts] = ttp.split(' ')
                  const name = nameParts.join(' ')
                  return (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: 'var(--bg-surface)' }}>
                      <span className="mono text-[11px] px-2 py-1 rounded shrink-0"
                            style={{ background: 'var(--amber-dim)', color: 'var(--amber)' }}>
                        {id}
                      </span>
                      <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{name}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Tokens Triggered */}
          <div className="card p-5">
            <h3 className="mono text-xs font-semibold tracking-wide mb-4" style={{ color: 'var(--text-dim)' }}>
              HONEYTOKENS TRIGGERED
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {selectedActor.tokensTriggered.map(tokenId => {
                const token = honeytokens.find(h => h.id === tokenId)
                if (!token) return null
                const tokenAlerts = alerts.filter(a => a.honeytokenId === tokenId && a.attributedActor === selectedActor.id)
                return (
                  <div key={tokenId} className="p-3 rounded-lg" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
                    <div className="flex items-center gap-2">
                      <span>{tokenTypeIcons[token.type]}</span>
                      <span className="text-sm font-medium truncate" style={{ color: 'var(--text-primary)' }}>{token.label}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-2 text-xs">
                      <span className="mono" style={{ color: 'var(--text-dim)' }}>{tokenTypeLabels[token.type]}</span>
                      <span style={{ color: 'var(--text-dim)' }}>&middot;</span>
                      <span className="mono" style={{ color: 'var(--red)' }}>{tokenAlerts.length || token.triggerCount} triggers</span>
                    </div>
                    <div className="mono text-[10px] mt-1.5" style={{ color: 'var(--cyan)' }}>{token.fingerprint}</div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Attack Timeline */}
          <div className="card p-5">
            <h3 className="mono text-xs font-semibold tracking-wide mb-4" style={{ color: 'var(--text-dim)' }}>
              ACTIVITY TIMELINE
            </h3>
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-0 bottom-0 w-px" style={{ background: 'var(--border-dim)' }} />

              <div className="space-y-4">
                {alerts
                  .filter(a => a.attributedActor === selectedActor.id)
                  .slice(0, 10)
                  .map((alert, i) => (
                    <div key={alert.id} className="flex gap-4 pl-1">
                      {/* Dot */}
                      <div className="relative z-10 mt-1.5">
                        <div className="w-3 h-3 rounded-full border-2"
                             style={{ background: 'var(--bg-deep)', borderColor: severityColor(alert.severity) }} />
                      </div>
                      {/* Content */}
                      <div className="flex-1 p-3 rounded-lg" style={{ background: 'var(--bg-surface)' }}>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span className="mono text-[10px] px-1.5 py-0.5 rounded"
                                  style={{ color: severityColor(alert.severity), background: severityBg(alert.severity) }}>
                              {alert.severity.toUpperCase()}
                            </span>
                            <span className="text-sm" style={{ color: 'var(--text-primary)' }}>{alert.details}</span>
                          </div>
                          <span className="mono text-[10px]" style={{ color: 'var(--text-dim)' }}>{timeAgo(alert.timestamp)}</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="mono text-[10px]" style={{ color: 'var(--text-dim)' }}>{alert.sourceIp}</span>
                          <span className="text-[10px]" style={{ color: 'var(--text-dim)' }}>{alert.honeytokenLabel}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function MiniStat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="p-3 rounded-lg text-center" style={{ background: 'var(--bg-surface)' }}>
      <span className="text-2xl font-bold mono" style={{ color }}>{value}</span>
      <span className="mono text-[10px] block mt-0.5" style={{ color: 'var(--text-dim)' }}>{label}</span>
    </div>
  )
}
