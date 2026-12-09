'use client'

import { useState, useEffect, useRef } from 'react'
import { alerts, honeytokens, timeAgo, severityColor, severityBg, actionLabel, tokenTypeIcons, threatActors } from '@/lib/data'
import type { AlertEvent, AlertSeverity } from '@/lib/types'

export default function MonitorPage() {
  const [feed, setFeed] = useState<AlertEvent[]>(alerts.slice(0, 20))
  const [selected, setSelected] = useState<AlertEvent | null>(null)
  const [filterSev, setFilterSev] = useState<AlertSeverity | 'all'>('all')
  const [paused, setPaused] = useState(false)
  const [tick, setTick] = useState(0)
  const termRef = useRef<HTMLDivElement>(null)

  // Simulate incoming alerts
  useEffect(() => {
    if (paused) return
    const interval = setInterval(() => setTick(t => t + 1), 3000)
    return () => clearInterval(interval)
  }, [paused])

  useEffect(() => {
    if (tick > 0 && tick + 20 < alerts.length) {
      const newAlert = { ...alerts[19 + tick], timestamp: new Date().toISOString(), id: `live-${tick}` }
      setFeed(prev => [newAlert, ...prev.slice(0, 49)])
    }
  }, [tick])

  // Auto-scroll terminal
  useEffect(() => {
    if (termRef.current && !paused) {
      termRef.current.scrollTop = 0
    }
  }, [feed, paused])

  const filtered = filterSev === 'all' ? feed : feed.filter(a => a.severity === filterSev)
  const sevCounts = {
    all: feed.length,
    critical: feed.filter(a => a.severity === 'critical').length,
    high: feed.filter(a => a.severity === 'high').length,
    medium: feed.filter(a => a.severity === 'medium').length,
    low: feed.filter(a => a.severity === 'low').length,
  }

  return (
    <div className="p-6 grid-bg min-h-full flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>Live Monitor</h1>
          <p className="mono text-sm mt-1" style={{ color: 'var(--text-dim)' }}>
            Real-time honeytoken trigger feed — {feed.length} events captured
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => setPaused(!paused)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg mono text-xs font-medium transition-all"
            style={{
              background: paused ? 'var(--amber-dim)' : 'var(--green-dim)',
              color: paused ? 'var(--amber)' : 'var(--green)',
              border: `1px solid ${paused ? 'rgba(245,158,11,0.3)' : 'rgba(16,185,129,0.3)'}`,
            }}>
            {paused ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            )}
            {paused ? 'RESUME' : 'LIVE'}
          </button>
        </div>
      </div>

      {/* Severity filters */}
      <div className="flex items-center gap-2">
        {(['all', 'critical', 'high', 'medium', 'low'] as const).map(sev => (
          <button key={sev} onClick={() => setFilterSev(sev)}
            className="mono text-xs px-3 py-1.5 rounded-lg transition-all"
            style={{
              background: filterSev === sev ? 'var(--bg-card)' : 'transparent',
              color: filterSev === sev
                ? sev === 'all' ? 'var(--text-primary)' : severityColor(sev as AlertSeverity)
                : 'var(--text-dim)',
              border: `1px solid ${filterSev === sev ? 'var(--border-bright)' : 'transparent'}`,
            }}>
            {sev.toUpperCase()} ({sevCounts[sev]})
          </button>
        ))}
      </div>

      {/* Main content: Terminal + Detail Panel */}
      <div className="flex-1 grid grid-cols-3 gap-4" style={{ minHeight: 0 }}>
        {/* Terminal Feed */}
        <div className="col-span-2 terminal-bg flex flex-col overflow-hidden">
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-2.5" style={{ borderBottom: '1px solid var(--border-dim)' }}>
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full" style={{ background: '#ff5f57' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#febc2e' }} />
              <div className="w-3 h-3 rounded-full" style={{ background: '#28c840' }} />
            </div>
            <span className="mono text-xs ml-2" style={{ color: 'var(--text-dim)' }}>flare-monitor — {filtered.length} events</span>
            {!paused && (
              <div className="ml-auto flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full animate-pulse-glow" style={{ background: 'var(--green)' }} />
                <span className="mono text-[10px]" style={{ color: 'var(--green)' }}>STREAMING</span>
              </div>
            )}
          </div>

          {/* Terminal content */}
          <div ref={termRef} className="flex-1 overflow-y-auto p-4 space-y-1" style={{ maxHeight: 'calc(100vh - 300px)' }}>
            {filtered.map((alert, i) => (
              <TerminalLine key={alert.id} alert={alert} index={i} isNew={i === 0 && tick > 0 && !paused}
                onClick={() => setSelected(alert)} isSelected={selected?.id === alert.id} />
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-12">
                <span className="mono text-sm" style={{ color: 'var(--text-dim)' }}>No events matching filter</span>
              </div>
            )}
          </div>
        </div>

        {/* Detail Panel */}
        <div className="card p-5 overflow-y-auto">
          {selected ? (
            <div className="space-y-5 animate-fade-in">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="mono text-xs px-2 py-1 rounded font-semibold"
                        style={{ color: severityColor(selected.severity), background: severityBg(selected.severity) }}>
                    {selected.severity.toUpperCase()}
                  </span>
                  <span className="mono text-xs px-2 py-1 rounded"
                        style={{ color: 'var(--violet)', background: 'var(--violet-dim)' }}>
                    {actionLabel(selected.action)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {tokenTypeIcons[selected.honeytokenType]} {selected.honeytokenLabel}
                </h3>
                <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>{selected.details}</p>
              </div>

              <div className="space-y-3">
                <DetailRow label="Event ID" value={selected.id} mono />
                <DetailRow label="Timestamp" value={new Date(selected.timestamp).toLocaleString()} />
                <DetailRow label="Source IP" value={selected.sourceIp} mono />
                <DetailRow label="Location" value={`${selected.location.city}, ${selected.location.country}`} />
                <DetailRow label="Coordinates" value={`${selected.location.lat.toFixed(2)}, ${selected.location.lng.toFixed(2)}`} mono />
                <DetailRow label="User Agent" value={selected.userAgent} small />
              </div>

              {/* Attribution */}
              {selected.attributedActor && (() => {
                const actor = threatActors.find(a => a.id === selected.attributedActor)
                if (!actor) return null
                return (
                  <div className="p-3 rounded-lg" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
                    <span className="mono text-[10px] block mb-2" style={{ color: 'var(--text-dim)' }}>ATTRIBUTED TO</span>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center mono text-[10px] font-bold"
                           style={{ background: 'var(--red-dim)', color: 'var(--red)' }}>{actor.riskScore}</div>
                      <div>
                        <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{actor.alias}</span>
                        <span className="mono text-[10px] block" style={{ color: 'var(--text-dim)' }}>{actor.confidence}% confidence</span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {actor.ttps.slice(0, 3).map(ttp => (
                        <span key={ttp} className="mono text-[9px] px-1.5 py-0.5 rounded"
                              style={{ background: 'var(--amber-dim)', color: 'var(--amber)' }}>{ttp}</span>
                      ))}
                    </div>
                  </div>
                )
              })()}

              {/* Honeytoken detail */}
              <div className="p-3 rounded-lg" style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-dim)' }}>
                <span className="mono text-[10px] block mb-2" style={{ color: 'var(--text-dim)' }}>HONEYTOKEN</span>
                {(() => {
                  const token = honeytokens.find(h => h.id === selected.honeytokenId)
                  if (!token) return null
                  return (
                    <div className="space-y-1 text-xs">
                      <div className="flex justify-between">
                        <span style={{ color: 'var(--text-dim)' }}>Fingerprint</span>
                        <span className="mono" style={{ color: 'var(--cyan)' }}>{token.fingerprint}</span>
                      </div>
                      <div className="flex justify-between">
                        <span style={{ color: 'var(--text-dim)' }}>Target</span>
                        <span className="mono" style={{ color: 'var(--text-secondary)' }}>{token.targetDetail}</span>
                      </div>
                      <div className="flex justify-between">
                        <span style={{ color: 'var(--text-dim)' }}>Total Triggers</span>
                        <span className="mono" style={{ color: 'var(--red)' }}>{token.triggerCount}</span>
                      </div>
                    </div>
                  )
                })()}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: 'var(--bg-surface)' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--text-dim)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Select an event</p>
                <p className="mono text-xs mt-1" style={{ color: 'var(--text-dim)' }}>Click any log entry to inspect details</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Terminal Line ────────────────────────────────────────────────

function TerminalLine({ alert, index, isNew, onClick, isSelected }: {
  alert: AlertEvent; index: number; isNew: boolean; onClick: () => void; isSelected: boolean
}) {
  const time = new Date(alert.timestamp)
  const ts = `${time.getHours().toString().padStart(2, '0')}:${time.getMinutes().toString().padStart(2, '0')}:${time.getSeconds().toString().padStart(2, '0')}`

  const sevColors: Record<AlertSeverity, string> = {
    critical: 'var(--red)',
    high: '#f97316',
    medium: 'var(--amber)',
    low: 'var(--cyan)',
  }

  return (
    <div onClick={onClick}
      className={`mono text-[11px] leading-relaxed px-2 py-1 rounded cursor-pointer transition-all ${isNew ? 'animate-fade-in' : ''}`}
      style={{
        background: isSelected ? 'rgba(16,185,129,0.08)' : 'transparent',
        borderLeft: isSelected ? '2px solid var(--green)' : '2px solid transparent',
      }}>
      <span style={{ color: 'var(--text-dim)' }}>{ts}</span>
      {' '}
      <span style={{ color: sevColors[alert.severity] }}>[{alert.severity.toUpperCase().padEnd(8)}]</span>
      {' '}
      <span style={{ color: 'var(--violet)' }}>{actionLabel(alert.action).padEnd(10)}</span>
      {' '}
      <span style={{ color: 'var(--text-primary)' }}>{alert.sourceIp.padEnd(16)}</span>
      {' '}
      <span style={{ color: 'var(--text-secondary)' }}>{alert.location.city.padEnd(14)}</span>
      {' '}
      <span style={{ color: 'var(--cyan)' }}>{alert.honeytokenLabel}</span>
    </div>
  )
}

// ── Detail Row ───────────────────────────────────────────────────

function DetailRow({ label, value, mono: isMono, small }: { label: string; value: string; mono?: boolean; small?: boolean }) {
  return (
    <div>
      <span className="mono text-[10px] block" style={{ color: 'var(--text-dim)' }}>{label.toUpperCase()}</span>
      <span className={`${isMono ? 'mono' : ''} ${small ? 'text-[11px]' : 'text-sm'} break-all`}
            style={{ color: 'var(--text-primary)' }}>{value}</span>
    </div>
  )
}
