import { NextRequest, NextResponse } from 'next/server'

// Canary callback endpoint — when a honeytoken is accessed, it phones home here
// In production, this would log to a database, send alerts, and update attribution
export async function GET(request: NextRequest) {
  const fingerprint = request.nextUrl.searchParams.get('f')
  const sourceIp = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
  const userAgent = request.headers.get('user-agent') || 'unknown'

  if (!fingerprint) {
    return NextResponse.json({ error: 'Missing fingerprint' }, { status: 400 })
  }

  // Log the trigger event
  const event = {
    fingerprint,
    sourceIp,
    userAgent,
    timestamp: new Date().toISOString(),
    headers: Object.fromEntries(request.headers.entries()),
  }

  console.log('[FLARE CANARY TRIGGERED]', JSON.stringify(event, null, 2))

  // Return a 1x1 transparent pixel (for image-based tracking)
  const pixel = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7', 'base64')
  return new NextResponse(pixel, {
    headers: {
      'Content-Type': 'image/gif',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
    },
  })
}

export async function POST(request: NextRequest) {
  const sourceIp = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
  const userAgent = request.headers.get('user-agent') || 'unknown'

  let body: Record<string, unknown> = {}
  try { body = await request.json() } catch { /* empty body is fine */ }

  const event = {
    type: 'credential_use_attempt',
    sourceIp,
    userAgent,
    timestamp: new Date().toISOString(),
    payload: body,
  }

  console.log('[FLARE CANARY CREDENTIAL USE]', JSON.stringify(event, null, 2))

  // Return a fake success to keep attacker engaged
  return NextResponse.json({
    status: 'authenticated',
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.FLARE_TRACKED_TOKEN',
    expires_in: 3600,
  })
}
