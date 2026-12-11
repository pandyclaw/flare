import type {
  Honeytoken, AlertEvent, ThreatActor, HoneytokenType,
  DeploymentTarget, AlertSeverity, ThreatAction, GeoLocation
} from './types'

// ── Realistic honeytoken content generators ──────────────────────

function fakeAwsKey(): string {
  const id = 'AKIA' + Array.from({length: 16}, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'[Math.floor(Math.random()*32)]).join('')
  const secret = Array.from({length: 40}, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'[Math.floor(Math.random()*64)]).join('')
  return `[default]\naws_access_key_id = ${id}\naws_secret_access_key = ${secret}\nregion = us-east-1`
}

function fakeApiKey(): string {
  const prefix = ['sk-', 'pk_live_', 'ghp_', 'xoxb-', 'SG.'][Math.floor(Math.random()*5)]
  const key = Array.from({length: 48}, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random()*36)]).join('')
  return `${prefix}${key}`
}

function fakeDbConn(): string {
  const hosts = ['prod-db-primary.c9xyz.us-east-1.rds.amazonaws.com', 'replica-03.internal.corp.net', '10.0.42.17']
  const dbs = ['users_production', 'billing_core', 'analytics_warehouse']
  return `postgresql://admin:Kj8#mP2$vX9q@${hosts[Math.floor(Math.random()*3)]}:5432/${dbs[Math.floor(Math.random()*3)]}?sslmode=require`
}

function fakeSshKey(): string {
  return `-----BEGIN OPENSSH PRIVATE KEY-----
b3BlbnNzaC1rZXktdjEAAAAABG5vbmUAAAAEbm9uZQAAAAAAAAABAAAAMwAAAAtzc2gtZW
QyNTUxOQAAACBR7${Array.from({length:20}, () => 'abcdefghijklmnopqrstuvwxyz0123456789'[Math.floor(Math.random()*36)]).join('')}
AAAANwAAAAtzc2gtZWQyNTUxOQAAACBR7nKxN+${Array.from({length:60}, () => 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'[Math.floor(Math.random()*64)]).join('')}
-----END OPENSSH PRIVATE KEY-----`
}

function fakeDoc(): string {
  return `CONFIDENTIAL — Q4 2026 Revenue Projections\n\nProjected ARR: $14.2M (+38% YoY)\nEnterprise pipeline: $6.8M (43 accounts)\nChurn target: <2.1%\n\nBoard presentation: Jan 15, 2027\nDO NOT DISTRIBUTE outside exec team.`
}

function fakeSourceCode(): string {
  return `// internal/auth/jwt.go — DO NOT COMMIT TO PUBLIC REPO
func generateServiceToken(claims map[string]interface{}) (string, error) {
    secret := os.Getenv("JWT_SIGNING_SECRET") // rotated quarterly
    token := jwt.NewWithClaims(jwt.SigningMethodHS256, jwt.MapClaims{
        "iss": "auth-service.internal",
        "exp": time.Now().Add(24 * time.Hour).Unix(),
        "scope": claims["scope"],
    })
    return token.SignedString([]byte(secret))
}`
}

function fakeEmailCreds(): string {
  return `Host: smtp.corp-internal.com\nPort: 587\nUsername: svc-notifications@corp-internal.com\nPassword: Rk$9pLm#2vXwQz\nTLS: required`
}

function fakeCryptoSeed(): string {
  const words = ['abandon','ability','absent','absorb','abstract','absurd','abuse','access','accident','account','accuse','achieve','acid','acoustic','acquire','across','act','action','actor','actual','adapt','address','advance','aerobic']
  return `BIP-39 Recovery Phrase (24 words):\n${words.slice(0,12).join(' ')}\n${words.slice(12,24).join(' ')}\n\nWallet: 0x7a3b9c4d2e1f0a8b6c5d4e3f2a1b0c9d8e7f6a5b`
}

const contentGenerators: Record<HoneytokenType, () => string> = {
  aws_credentials: fakeAwsKey,
  api_key: fakeApiKey,
  database_connection: fakeDbConn,
  ssh_key: fakeSshKey,
  internal_document: fakeDoc,
  source_code: fakeSourceCode,
  email_credentials: fakeEmailCreds,
  crypto_seed: fakeCryptoSeed,
}

// ── Static demo data ─────────────────────────────────────────────

const tokenTypes: HoneytokenType[] = [
  'aws_credentials', 'api_key', 'database_connection', 'ssh_key',
  'internal_document', 'source_code', 'email_credentials', 'crypto_seed'
]

const tokenTypeLabels: Record<HoneytokenType, string> = {
  aws_credentials: 'AWS Credentials',
  api_key: 'API Key',
  database_connection: 'Database Connection',
  ssh_key: 'SSH Private Key',
  internal_document: 'Internal Document',
  source_code: 'Source Code',
  email_credentials: 'Email Credentials',
  crypto_seed: 'Crypto Seed Phrase',
}

const tokenTypeIcons: Record<HoneytokenType, string> = {
  aws_credentials: '☁️',
  api_key: '🔑',
  database_connection: '🗄️',
  ssh_key: '🔐',
  internal_document: '📄',
  source_code: '💻',
  email_credentials: '📧',
  crypto_seed: '₿',
}

const targetLabels: Record<DeploymentTarget, string> = {
  s3_bucket: 'S3 Bucket',
  github_repo: 'GitHub Repository',
  api_endpoint: 'API Endpoint',
  confluence_wiki: 'Confluence Wiki',
  smtp_server: 'SMTP Server',
  shared_drive: 'Shared Drive',
  docker_registry: 'Docker Registry',
  env_file: '.env File',
}

const attackerLocations: GeoLocation[] = [
  { country: 'Russia', city: 'Moscow', lat: 55.75, lng: 37.62 },
  { country: 'Russia', city: 'St Petersburg', lat: 59.93, lng: 30.32 },
  { country: 'China', city: 'Shanghai', lat: 31.23, lng: 121.47 },
  { country: 'China', city: 'Beijing', lat: 39.90, lng: 116.40 },
  { country: 'North Korea', city: 'Pyongyang', lat: 39.02, lng: 125.75 },
  { country: 'Iran', city: 'Tehran', lat: 35.69, lng: 51.39 },
  { country: 'Nigeria', city: 'Lagos', lat: 6.52, lng: 3.38 },
  { country: 'Brazil', city: 'Sao Paulo', lat: -23.55, lng: -46.63 },
  { country: 'Romania', city: 'Bucharest', lat: 44.43, lng: 26.10 },
  { country: 'Vietnam', city: 'Ho Chi Minh', lat: 10.82, lng: 106.63 },
  { country: 'Indonesia', city: 'Jakarta', lat: -6.21, lng: 106.85 },
  { country: 'Turkey', city: 'Istanbul', lat: 41.01, lng: 28.98 },
  { country: 'India', city: 'Mumbai', lat: 19.08, lng: 72.88 },
  { country: 'Germany', city: 'Frankfurt', lat: 50.11, lng: 8.68 },
  { country: 'Netherlands', city: 'Amsterdam', lat: 52.37, lng: 4.90 },
]

// Seeded PRNG for deterministic data (prevents SSR/CSR hydration mismatch)
let _seed = 42
function seededRandom(): number {
  _seed = (_seed * 16807 + 0) % 2147483647
  return (_seed - 1) / 2147483646
}

function fingerprint(i: number): string {
  const hex = '0123456789ABCDEF'
  return 'FLR-' + Array.from({length: 12}, (_, j) => hex[Math.abs((i * 73 + j * 37) % 16)]).join('')
}

function uid(i: number): string {
  const hex = '0123456789abcdef'
  return Array.from({length: 8}, (_, j) => hex[Math.abs((i * 59 + j * 41 + 7) % 16)]).join('')
}

// Fixed reference point so timestamps are stable across SSR/CSR
const REF_TIME = new Date('2026-12-08T12:00:00Z').getTime()

function daysAgo(n: number, jitter: number = 0): string {
  const d = new Date(REF_TIME)
  d.setDate(d.getDate() - n)
  d.setHours(8 + (jitter % 14), (jitter * 7) % 60, (jitter * 13) % 60)
  return d.toISOString()
}

function hoursAgo(n: number, jitter: number = 0): string {
  const d = new Date(REF_TIME)
  d.setTime(d.getTime() - n * 3600000 + (jitter * 997) % 3600000)
  return d.toISOString()
}

function randomIp(i: number): string {
  const ranges = ['185.220', '45.33', '103.25', '91.108', '194.26', '23.129', '77.247', '209.141', '176.10', '62.210']
  const r = ranges[i % ranges.length]
  return `${r}.${(i * 73 + 11) % 256}.${(i * 41 + 23) % 256}`
}

// ── Honeytokens ──────────────────────────────────────────────────

const tokenDefs: { type: HoneytokenType; target: DeploymentTarget; targetDetail: string; label: string; status: 'active' | 'triggered' | 'expired'; triggerCount: number; daysOld: number }[] = [
  { type: 'aws_credentials', target: 's3_bucket', targetDetail: 'corp-backups-prod/config/', label: 'Prod AWS Key — S3 Backup', status: 'triggered', triggerCount: 7, daysOld: 14 },
  { type: 'aws_credentials', target: 'env_file', targetDetail: 'api-gateway/.env.production', label: 'Gateway AWS Creds', status: 'active', triggerCount: 0, daysOld: 10 },
  { type: 'api_key', target: 'github_repo', targetDetail: 'internal/payment-service/config.yaml', label: 'Stripe Key — Payment Repo', status: 'triggered', triggerCount: 12, daysOld: 21 },
  { type: 'api_key', target: 'confluence_wiki', targetDetail: 'Engineering/API Keys & Secrets', label: 'Slack Bot Token — Wiki', status: 'triggered', triggerCount: 3, daysOld: 18 },
  { type: 'api_key', target: 'env_file', targetDetail: 'ml-pipeline/.env', label: 'OpenAI Key — ML Pipeline', status: 'active', triggerCount: 0, daysOld: 7 },
  { type: 'database_connection', target: 'docker_registry', targetDetail: 'registry.internal/api-server:latest', label: 'Prod DB Conn — Docker Image', status: 'triggered', triggerCount: 5, daysOld: 30 },
  { type: 'database_connection', target: 'shared_drive', targetDetail: 'IT/Database/connection_strings.txt', label: 'Analytics DB — Shared Drive', status: 'active', triggerCount: 0, daysOld: 12 },
  { type: 'database_connection', target: 'confluence_wiki', targetDetail: 'DevOps/Runbooks/DB Access', label: 'Billing DB — Wiki Runbook', status: 'triggered', triggerCount: 2, daysOld: 25 },
  { type: 'ssh_key', target: 'github_repo', targetDetail: 'devops/ansible-playbooks/.ssh/', label: 'Deploy Key — Ansible Repo', status: 'triggered', triggerCount: 9, daysOld: 20 },
  { type: 'ssh_key', target: 's3_bucket', targetDetail: 'ops-artifacts/ssh-keys/', label: 'Bastion Key — S3 Artifact', status: 'active', triggerCount: 0, daysOld: 8 },
  { type: 'internal_document', target: 'shared_drive', targetDetail: 'Executive/Board Materials/Q4 2026/', label: 'Board Deck — Revenue Projections', status: 'triggered', triggerCount: 4, daysOld: 15 },
  { type: 'internal_document', target: 'confluence_wiki', targetDetail: 'HR/Compensation/Salary Bands 2027', label: 'Salary Data — HR Wiki', status: 'active', triggerCount: 0, daysOld: 5 },
  { type: 'internal_document', target: 'shared_drive', targetDetail: 'Legal/M&A/Project_Phoenix/', label: 'M&A Target List — Legal', status: 'triggered', triggerCount: 1, daysOld: 9 },
  { type: 'source_code', target: 'github_repo', targetDetail: 'core/auth-service/internal/jwt.go', label: 'Auth JWT Secret — Source', status: 'triggered', triggerCount: 6, daysOld: 28 },
  { type: 'source_code', target: 'github_repo', targetDetail: 'infra/terraform/secrets.tf', label: 'Terraform Secrets — IaC', status: 'active', triggerCount: 0, daysOld: 11 },
  { type: 'email_credentials', target: 'smtp_server', targetDetail: 'smtp.corp-internal.com:587', label: 'SMTP Service Account', status: 'triggered', triggerCount: 3, daysOld: 22 },
  { type: 'email_credentials', target: 'env_file', targetDetail: 'notification-svc/.env.local', label: 'Email Creds — Notification Svc', status: 'active', triggerCount: 0, daysOld: 6 },
  { type: 'crypto_seed', target: 's3_bucket', targetDetail: 'treasury-ops/wallets/cold-storage/', label: 'Cold Wallet Seed — Treasury', status: 'triggered', triggerCount: 2, daysOld: 17 },
  { type: 'crypto_seed', target: 'shared_drive', targetDetail: 'Finance/Crypto/Recovery Phrases/', label: 'Hot Wallet Backup — Finance', status: 'active', triggerCount: 0, daysOld: 4 },
  { type: 'aws_credentials', target: 'api_endpoint', targetDetail: '/internal/debug/config', label: 'Debug Endpoint AWS Leak', status: 'triggered', triggerCount: 15, daysOld: 35 },
  { type: 'api_key', target: 'docker_registry', targetDetail: 'registry.internal/data-pipeline:v2.3', label: 'GCP Service Key — Docker', status: 'active', triggerCount: 0, daysOld: 3 },
  { type: 'database_connection', target: 'env_file', targetDetail: 'billing-api/.env.staging', label: 'Staging DB — Billing API', status: 'expired', triggerCount: 8, daysOld: 45 },
  { type: 'ssh_key', target: 'shared_drive', targetDetail: 'IT/SSH Keys/jump-hosts/', label: 'Jump Host Key — IT Drive', status: 'active', triggerCount: 0, daysOld: 2 },
  { type: 'internal_document', target: 's3_bucket', targetDetail: 'corp-docs/investor-relations/', label: 'Pre-IPO Financials — IR', status: 'active', triggerCount: 0, daysOld: 1 },
]

export const honeytokens: Honeytoken[] = tokenDefs.map((def, i) => ({
  id: `ht-${uid(i)}`,
  type: def.type,
  label: def.label,
  content: contentGenerators[def.type](),
  fingerprint: fingerprint(i),
  createdAt: daysAgo(def.daysOld + 1, i * 3),
  deployedAt: daysAgo(def.daysOld, i * 5),
  target: def.target,
  targetDetail: def.targetDetail,
  status: def.status,
  triggerCount: def.triggerCount,
  lastTriggered: def.triggerCount > 0 ? hoursAgo((i * 7 + 3) % 72, i) : undefined,
}))

// ── Threat Actors ────────────────────────────────────────────────

export const threatActors: ThreatActor[] = [
  {
    id: 'ta-001',
    alias: 'PHANTOM BEAR',
    confidence: 87,
    firstSeen: daysAgo(28),
    lastSeen: hoursAgo(3),
    triggerCount: 23,
    tokensTriggered: honeytokens.filter(h => h.status === 'triggered').slice(0, 5).map(h => h.id),
    infrastructure: [
      { ip: '185.220.101.42', location: attackerLocations[0] },
      { ip: '185.220.101.78', location: attackerLocations[1] },
      { ip: '45.33.32.156', location: attackerLocations[14] },
    ],
    ttps: ['T1078 Valid Accounts', 'T1552 Unsecured Credentials', 'T1021 Remote Services', 'T1046 Network Service Discovery'],
    riskScore: 92,
    status: 'active',
  },
  {
    id: 'ta-002',
    alias: 'JADE SERPENT',
    confidence: 74,
    firstSeen: daysAgo(21),
    lastSeen: hoursAgo(8),
    triggerCount: 15,
    tokensTriggered: honeytokens.filter(h => h.status === 'triggered').slice(2, 6).map(h => h.id),
    infrastructure: [
      { ip: '103.25.44.91', location: attackerLocations[2] },
      { ip: '103.25.44.103', location: attackerLocations[3] },
    ],
    ttps: ['T1595 Active Scanning', 'T1190 Exploit Public-Facing', 'T1552 Unsecured Credentials', 'T1105 Ingress Tool Transfer'],
    riskScore: 85,
    status: 'active',
  },
  {
    id: 'ta-003',
    alias: 'CRIMSON VIPER',
    confidence: 91,
    firstSeen: daysAgo(35),
    lastSeen: hoursAgo(1),
    triggerCount: 31,
    tokensTriggered: honeytokens.filter(h => h.status === 'triggered').slice(0, 8).map(h => h.id),
    infrastructure: [
      { ip: '91.108.56.200', location: attackerLocations[5] },
      { ip: '194.26.33.17', location: attackerLocations[8] },
      { ip: '77.247.181.42', location: attackerLocations[11] },
    ],
    ttps: ['T1078 Valid Accounts', 'T1021 Remote Services', 'T1071 Application Layer Protocol', 'T1041 Exfiltration Over C2', 'T1572 Protocol Tunneling'],
    riskScore: 96,
    status: 'active',
  },
  {
    id: 'ta-004',
    alias: 'SHADOW MANTIS',
    confidence: 63,
    firstSeen: daysAgo(14),
    lastSeen: hoursAgo(36),
    triggerCount: 8,
    tokensTriggered: honeytokens.filter(h => h.status === 'triggered').slice(4, 7).map(h => h.id),
    infrastructure: [
      { ip: '23.129.64.100', location: attackerLocations[4] },
    ],
    ttps: ['T1595 Active Scanning', 'T1592 Gather Victim Host Info', 'T1589 Gather Victim Identity Info'],
    riskScore: 71,
    status: 'active',
  },
  {
    id: 'ta-005',
    alias: 'STEEL FALCON',
    confidence: 55,
    firstSeen: daysAgo(7),
    lastSeen: hoursAgo(52),
    triggerCount: 4,
    tokensTriggered: honeytokens.filter(h => h.status === 'triggered').slice(6, 8).map(h => h.id),
    infrastructure: [
      { ip: '209.141.55.26', location: attackerLocations[7] },
      { ip: '176.10.99.200', location: attackerLocations[9] },
    ],
    ttps: ['T1046 Network Service Discovery', 'T1018 Remote System Discovery'],
    riskScore: 48,
    status: 'dormant',
  },
  {
    id: 'ta-006',
    alias: 'NEON SPIDER',
    confidence: 82,
    firstSeen: daysAgo(18),
    lastSeen: hoursAgo(5),
    triggerCount: 19,
    tokensTriggered: honeytokens.filter(h => h.status === 'triggered').slice(1, 7).map(h => h.id),
    infrastructure: [
      { ip: '62.210.105.44', location: attackerLocations[6] },
      { ip: '45.33.80.19', location: attackerLocations[10] },
      { ip: '103.25.90.33', location: attackerLocations[12] },
      { ip: '91.108.70.15', location: attackerLocations[13] },
    ],
    ttps: ['T1078 Valid Accounts', 'T1552 Unsecured Credentials', 'T1070 Indicator Removal', 'T1059 Command and Scripting', 'T1021 Remote Services', 'T1048 Exfiltration Over Alternative Protocol'],
    riskScore: 89,
    status: 'active',
  },
]

// ── Alert Events ─────────────────────────────────────────────────

const userAgents = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
  'python-requests/2.31.0',
  'curl/8.4.0',
  'Go-http-client/2.0',
  'axios/1.6.2',
  'Scrapy/2.11.0',
  'Nuclei/3.1.4',
  'sqlmap/1.8.1',
  'custom-scanner/0.1',
  'Mozilla/5.0 (compatible; Googlebot/2.1)',
]

const actions: ThreatAction[] = ['access', 'exfiltrate', 'credential_use', 'enumerate', 'lateral_move']
const severities: AlertSeverity[] = ['critical', 'high', 'medium', 'low']

function actionDetail(action: ThreatAction, tokenType: HoneytokenType, seed: number = 0): string {
  const details: Record<ThreatAction, string[]> = {
    access: ['File accessed via direct URL', 'Credential file read from storage', 'Document downloaded from share', 'Config file retrieved via API'],
    exfiltrate: ['Data copied to external endpoint', 'Bulk download of associated files', 'Credential forwarded to C2 server', 'Document exported via email'],
    credential_use: ['AWS STS AssumeRole attempted', 'Database login attempted', 'SSH connection initiated', 'API authentication attempted'],
    enumerate: ['Directory listing performed', 'Adjacent files scanned', 'Network service probing detected', 'Permission boundaries tested'],
    lateral_move: ['Credential reuse on internal host', 'Pivot to adjacent subnet', 'Service account impersonation', 'Internal API traversal'],
  }
  const opts = details[action]
  return opts[seed % opts.length]
}

function generateAlerts(count: number): AlertEvent[] {
  const triggered = honeytokens.filter(h => h.status === 'triggered')
  return Array.from({ length: count }, (_, i) => {
    const token = triggered[i % triggered.length]
    const action = actions[i % actions.length]
    const severity = action === 'credential_use' || action === 'exfiltrate'
      ? (i % 10 > 2 ? 'critical' : 'high')
      : action === 'lateral_move'
        ? 'critical'
        : severities[i % severities.length]
    const loc = attackerLocations[(i * 3 + 1) % attackerLocations.length]
    const actor = threatActors.find(a =>
      a.tokensTriggered.includes(token.id) && i % 3 !== 0
    )

    return {
      id: `alert-${uid(100 + i)}`,
      honeytokenId: token.id,
      honeytokenLabel: token.label,
      honeytokenType: token.type,
      timestamp: hoursAgo((i * 13 + 5) % 168, i),
      sourceIp: randomIp(i),
      location: loc,
      userAgent: userAgents[i % userAgents.length],
      action,
      severity: severity as AlertSeverity,
      details: actionDetail(action, token.type, i),
      attributedActor: actor?.id,
    }
  }).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export const alerts: AlertEvent[] = generateAlerts(80)

// ── Computed stats ───────────────────────────────────────────────

export function getStats() {
  const now = new Date()
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate())

  const activeTokens = honeytokens.filter(h => h.status === 'active').length
  const triggeredToday = alerts.filter(a => new Date(a.timestamp) >= todayStart).length
  const actorsActive = threatActors.filter(a => a.status === 'active').length

  const typeCounts = tokenTypes.reduce((acc, t) => {
    acc[t] = honeytokens.filter(h => h.type === t).length
    return acc
  }, {} as Record<HoneytokenType, number>)

  return {
    totalTokens: honeytokens.length,
    activeTokens,
    triggeredTokens: honeytokens.filter(h => h.status === 'triggered').length,
    triggeredToday,
    actorsIdentified: threatActors.length,
    actorsActive,
    coverageScore: 78,
    tokensPerType: typeCounts,
  }
}

// ── Helpers ──────────────────────────────────────────────────────

export function severityColor(s: AlertSeverity): string {
  return { critical: 'var(--red)', high: '#f97316', medium: 'var(--amber)', low: 'var(--cyan)' }[s]
}

export function severityBg(s: AlertSeverity): string {
  return { critical: 'var(--red-dim)', high: 'rgba(249,115,22,0.15)', medium: 'var(--amber-dim)', low: 'var(--cyan-dim)' }[s]
}

export function statusColor(s: string): string {
  return { active: 'var(--green)', triggered: 'var(--red)', expired: 'var(--text-dim)', burned: 'var(--amber)', dormant: 'var(--text-dim)', identified: 'var(--cyan)' }[s] || 'var(--text-dim)'
}

export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  const days = Math.floor(hrs / 24)
  return `${days}d ago`
}

export function actionLabel(a: ThreatAction): string {
  return { access: 'ACCESS', exfiltrate: 'EXFIL', credential_use: 'CRED USE', enumerate: 'ENUM', lateral_move: 'LATERAL' }[a]
}

export { tokenTypes, tokenTypeLabels, tokenTypeIcons, targetLabels, attackerLocations, contentGenerators }
