'use client'

import { useState } from 'react'
import { honeytokens, tokenTypeLabels, tokenTypeIcons, targetLabels, timeAgo, statusColor, contentGenerators } from '@/lib/data'
import type { Honeytoken, HoneytokenType, HoneytokenStatus } from '@/lib/types'

export default function HoneytokensPage() {
  const [filter, setFilter] = useState<HoneytokenStatus | 'all'>('all')
  const [selectedToken, setSelectedToken] = useState<Honeytoken | null>(null)
  const [generating, setGenerating] = useState(false)
  const [genType, setGenType] = useState<HoneytokenType>('aws_credentials')
  const [genPreview, setGenPreview] = useState<string | null>(null)

  const filtered = filter === 'all' ? honeytokens : honeytokens.filter(h => h.status === filter)
  const counts = {
    all: honeytokens.length,
    active: honeytokens.filter(h => h.status === 'active').length,
    triggered: honeytokens.filter(h => h.status === 'triggered').length,
    expired: honeytokens.filter(h => h.status === 'expired').length,
  }

  const handleGenerate = () => {
    setGenerating(true)
    setGenPreview(null)
    // Simulate AI generation delay
    setTimeout(() => {
      setGenPreview(contentGenerators[genType]())
      setGenerating(false)
    }, 1500)
  }

  return (
    <div className="p-6 space-y-6 grid-bg min-h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>Honeytokens</h1>
          <p className="mono text-sm mt-1" style={{ color: 'var(--text-dim)' }}>
            AI-generated deception assets deployed across your attack surface
          </p>
        </div>
      </div>

      {/* Generator Card */}
      <div className="card p-5 glow-green">
        <div className="flex items-center gap-2 mb-4">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
          </svg>
          <h2 className="text-sm font-semibold tracking-wide" style={{ color: 'var(--green)' }}>AI HONEYTOKEN GENERATOR</h2>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {/* Type selector */}
          <div className="col-span-1">
            <label className="mono text-xs block mb-2" style={{ color: 'var(--text-dim)' }}>TOKEN TYPE</label>
            <div className="space-y-1">
              {(Object.entries(tokenTypeLabels) as [HoneytokenType, string][]).map(([type, label]) => (
                <button key={type}
                  onClick={() => { setGenType(type); setGenPreview(null) }}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs transition-all flex items-center gap-2"
                  style={{
                    background: genType === type ? 'var(--green-dim)' : 'var(--bg-surface)',
                    color: genType === type ? 'var(--green)' : 'var(--text-secondary)',
                    border: `1px solid ${genType === type ? 'rgba(16,185,129,0.3)' : 'transparent'}`,
                  }}>
                  <span>{tokenTypeIcons[type]}</span>
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Preview + Generate */}
          <div className="col-span-3">
            <label className="mono text-xs block mb-2" style={{ color: 'var(--text-dim)' }}>GENERATED CONTENT PREVIEW</label>
            <div className="terminal-bg p-4 h-[280px] overflow-auto relative">
              {genPreview ? (
                <pre className="mono text-xs whitespace-pre-wrap" style={{ color: 'var(--green)', lineHeight: 1.6 }}>
                  {genPreview}
                </pre>
              ) : generating ? (
                <div className="flex items-center gap-3 h-full justify-center">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--green)', animationDelay: '0s' }} />
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--green)', animationDelay: '0.2s' }} />
                    <div className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--green)', animationDelay: '0.4s' }} />
                  </div>
                  <span className="mono text-sm" style={{ color: 'var(--green)' }}>Generating contextually authentic {tokenTypeLabels[genType].toLowerCase()}...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full gap-3">
                  <span className="text-3xl opacity-30">🎭</span>
                  <span className="mono text-xs" style={{ color: 'var(--text-dim)' }}>
                    Select a type and click Generate to create an AI-powered honeytoken
                  </span>
                </div>
              )}
              {genPreview && (
                <div className="absolute top-3 right-3 flex gap-2">
                  <span className="mono text-[10px] px-2 py-1 rounded" style={{ background: 'var(--green-dim)', color: 'var(--green)' }}>
                    FINGERPRINTED
                  </span>
                  <span className="mono text-[10px] px-2 py-1 rounded" style={{ background: 'var(--cyan-dim)', color: 'var(--cyan)' }}>
                    TRACEABLE
                  </span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-3 mt-3">
              <button onClick={handleGenerate}
                className={`px-4 py-2 rounded-lg mono text-sm font-medium transition-all ${generating ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-[0.98]'}`}
                style={{ background: 'var(--green)', color: '#000' }}
                disabled={generating}>
                {generating ? 'Generating...' : 'Generate Honeytoken'}
              </button>
              {genPreview && (
                <button className="px-4 py-2 rounded-lg mono text-sm font-medium transition-all hover:scale-[1.02]"
                  style={{ background: 'var(--bg-surface)', color: 'var(--text-secondary)', border: '1px solid var(--border-dim)' }}>
                  Deploy to Target
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2">
        {(['all', 'active', 'triggered', 'expired'] as const).map(f => (
          <button key={f} onClick={() => setFilter(f)}
            className="mono text-xs px-3 py-1.5 rounded-lg transition-all"
            style={{
              background: filter === f ? 'var(--bg-card)' : 'transparent',
              color: filter === f ? 'var(--text-primary)' : 'var(--text-dim)',
              border: `1px solid ${filter === f ? 'var(--border-bright)' : 'transparent'}`,
            }}>
            {f.toUpperCase()} ({counts[f === 'all' ? 'all' : f] || 0})
          </button>
        ))}
      </div>

      {/* Token Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        {filtered.map(token => (
          <div key={token.id}
            onClick={() => setSelectedToken(selectedToken?.id === token.id ? null : token)}
            className="card p-4 cursor-pointer transition-all"
            style={{ borderColor: selectedToken?.id === token.id ? 'var(--border-bright)' : undefined }}>
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">{tokenTypeIcons[token.type]}</span>
                <div>
                  <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{token.label}</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="mono text-[10px]" style={{ color: 'var(--text-dim)' }}>{tokenTypeLabels[token.type]}</span>
                    <span style={{ color: 'var(--text-dim)' }}>&middot;</span>
                    <span className="mono text-[10px]" style={{ color: 'var(--text-dim)' }}>{targetLabels[token.target]}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {token.triggerCount > 0 && (
                  <span className="mono text-[10px] px-1.5 py-0.5 rounded" style={{ color: 'var(--red)', background: 'var(--red-dim)' }}>
                    {token.triggerCount} hits
                  </span>
                )}
                <span className="mono text-[10px] px-1.5 py-0.5 rounded"
                      style={{ color: statusColor(token.status), background: token.status === 'active' ? 'var(--green-dim)' : token.status === 'triggered' ? 'var(--red-dim)' : 'rgba(100,116,139,0.1)' }}>
                  {token.status.toUpperCase()}
                </span>
              </div>
            </div>

            {/* Expanded detail */}
            {selectedToken?.id === token.id && (
              <div className="mt-3 pt-3 space-y-2 animate-fade-in" style={{ borderTop: '1px solid var(--border-dim)' }}>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="mono" style={{ color: 'var(--text-dim)' }}>Fingerprint</span>
                    <p className="mono" style={{ color: 'var(--cyan)' }}>{token.fingerprint}</p>
                  </div>
                  <div>
                    <span className="mono" style={{ color: 'var(--text-dim)' }}>Target Path</span>
                    <p className="mono truncate" style={{ color: 'var(--text-secondary)' }}>{token.targetDetail}</p>
                  </div>
                  <div>
                    <span className="mono" style={{ color: 'var(--text-dim)' }}>Deployed</span>
                    <p style={{ color: 'var(--text-secondary)' }}>{timeAgo(token.deployedAt)}</p>
                  </div>
                  {token.lastTriggered && (
                    <div>
                      <span className="mono" style={{ color: 'var(--text-dim)' }}>Last Triggered</span>
                      <p style={{ color: 'var(--red)' }}>{timeAgo(token.lastTriggered)}</p>
                    </div>
                  )}
                </div>
                <div className="terminal-bg p-3 mt-2">
                  <pre className="mono text-[11px] whitespace-pre-wrap" style={{ color: 'var(--green)', lineHeight: 1.5 }}>
                    {token.content}
                  </pre>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
