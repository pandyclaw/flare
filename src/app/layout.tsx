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
      <body className="h-full" style={{ background: 'var(--bg-deep)', color: 'var(--text-primary)' }}>
        <Suspense>{children}</Suspense>
      </body>
    </html>
  )
}
