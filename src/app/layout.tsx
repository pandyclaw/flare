import type { Metadata } from "next"
import { Suspense } from "react"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] })
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Flare — AI Cyber Deception Platform",
  description: "AI-powered honeytokens at massive scale. Deceive attackers, trace their infrastructure, attribute threat actors.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="h-full flex" style={{ background: 'var(--bg-deep)' }}>
        <Sidebar />
        <main className="flex-1 overflow-y-auto ml-[72px]">
          <Suspense>{children}</Suspense>
        </main>
      </body>
    </html>
  )
}

function Sidebar() {
  const links = [
    { href: '/', label: 'Dashboard', icon: DashboardIcon },
    { href: '/honeytokens', label: 'Honeytokens', icon: KeyIcon },
    { href: '/monitor', label: 'Monitor', icon: TerminalIcon },
    { href: '/attribution', label: 'Attribution', icon: GraphIcon },
  ]

  return (
    <nav className="fixed left-0 top-0 h-full w-[72px] flex flex-col items-center py-5 gap-2 z-50"
         style={{ background: 'var(--bg-surface)', borderRight: '1px solid var(--border-dim)' }}>
      {/* Logo */}
      <div className="mb-4 w-10 h-10 rounded-xl flex items-center justify-center glow-green"
           style={{ background: 'var(--green-dim)' }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
      </div>

      {/* Nav links */}
      <div className="flex flex-col gap-1 flex-1">
        {links.map(link => (
          <SidebarLink key={link.href} {...link} />
        ))}
      </div>

      {/* Status indicator */}
      <div className="flex flex-col items-center gap-3 mb-2">
        <div className="w-2 h-2 rounded-full animate-pulse-glow" style={{ background: 'var(--green)' }} />
        <span className="mono text-[9px] tracking-wider" style={{ color: 'var(--text-dim)' }}>DEMO</span>
      </div>
    </nav>
  )
}

function SidebarLink({ href, label, icon: Icon }: { href: string; label: string; icon: React.FC }) {
  return (
    <a href={href}
       className="group relative w-11 h-11 rounded-xl flex items-center justify-center transition-all hover:scale-105"
       style={{ color: 'var(--text-secondary)' }}
       title={label}>
      <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
           style={{ background: 'var(--green-dim)' }} />
      <div className="relative group-hover:text-[var(--green)] transition-colors">
        <Icon />
      </div>
    </a>
  )
}

function DashboardIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  )
}

function KeyIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/>
    </svg>
  )
}

function TerminalIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>
    </svg>
  )
}

function GraphIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
    </svg>
  )
}
