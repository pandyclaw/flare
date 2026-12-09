export type HoneytokenType =
  | 'aws_credentials'
  | 'api_key'
  | 'database_connection'
  | 'ssh_key'
  | 'internal_document'
  | 'source_code'
  | 'email_credentials'
  | 'crypto_seed'

export type DeploymentTarget =
  | 's3_bucket'
  | 'github_repo'
  | 'api_endpoint'
  | 'confluence_wiki'
  | 'smtp_server'
  | 'shared_drive'
  | 'docker_registry'
  | 'env_file'

export type AlertSeverity = 'critical' | 'high' | 'medium' | 'low'
export type HoneytokenStatus = 'active' | 'triggered' | 'expired' | 'burned'
export type ThreatAction = 'access' | 'exfiltrate' | 'credential_use' | 'enumerate' | 'lateral_move'

export interface GeoLocation {
  country: string
  city: string
  lat: number
  lng: number
}

export interface Honeytoken {
  id: string
  type: HoneytokenType
  label: string
  content: string
  fingerprint: string
  createdAt: string
  deployedAt: string
  target: DeploymentTarget
  targetDetail: string
  status: HoneytokenStatus
  triggerCount: number
  lastTriggered?: string
}

export interface AlertEvent {
  id: string
  honeytokenId: string
  honeytokenLabel: string
  honeytokenType: HoneytokenType
  timestamp: string
  sourceIp: string
  location: GeoLocation
  userAgent: string
  action: ThreatAction
  severity: AlertSeverity
  details: string
  attributedActor?: string
}

export interface ThreatActor {
  id: string
  alias: string
  confidence: number
  firstSeen: string
  lastSeen: string
  triggerCount: number
  tokensTriggered: string[]
  infrastructure: { ip: string; location: GeoLocation }[]
  ttps: string[]
  riskScore: number
  status: 'active' | 'dormant' | 'identified'
}
