# Flare — AI Cyber Deception Platform

**We don't stop AI attacks — we make them attack the wrong thing, then trace who did it.**

Flare is an AI-powered cyber deception platform that generates millions of realistic false data points (credentials, documents, API responses, database entries), deploys them across your attack surface, and traces them through attacker infrastructure for attribution.

## Live Demo

**[flare-deception.vercel.app](https://flare-deception.vercel.app)**

## The Problem

AI-powered cyber attacks have eliminated the skill and language barriers that used to protect organizations. Automated reconnaissance tools scrape credentials, enumerate APIs, and exfiltrate data at machine speed. Traditional defense is a losing game — you have to be right 100% of the time, attackers only need to be right once.

## The Approach

Flip the asymmetry. Instead of trying to stop every attack, **make every breach a sensor**:

| Traditional Defense | Flare's Approach |
|---|---|
| Place a few honeypots | Flood the attack surface with millions of false data points |
| Wait for attackers to find them | Proactively inject false data into attacker recon pipelines |
| Generic fake credentials | AI-generated context-aware decoys indistinguishable from real data |
| Alert when triggered | Trace false data through attacker infrastructure for attribution |
| Defensive posture | Offensive intelligence — every "breach" is a sensor |

## Features

### Command Center
Real-time dashboard with global threat map, live alert feed, threat actor profiles, and deception coverage metrics.

### AI Honeytoken Generator
Generate 8 types of realistic false data: AWS credentials, API keys, database connections, SSH keys, internal documents, source code, email credentials, and crypto seed phrases — each uniquely fingerprinted and traceable.

### Live Monitor
Terminal-style real-time feed of honeytoken triggers with severity filtering, streaming updates, and detailed event inspection including source IP, geolocation, user agent, and attributed threat actor.

### Attribution Engine
Threat actor profiles with MITRE ATT&CK TTP mapping, infrastructure tracking, confidence scoring, triggered honeytokens, and activity timelines.

### Canary API
Callback endpoint that returns a 1x1 tracking pixel (GET) or fake authentication success (POST) to keep attackers engaged while logging their infrastructure.

## Tech Stack

- **Framework**: Next.js 16 + React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Deployment**: Vercel

## Architecture

```
Generate → Deploy → Detect → Trace → Attribute
   │          │         │        │         │
   AI creates  Scatter   Track    Follow    Build
   realistic   across    access   breadcrumbs actor
   false data  attack    events   to attacker profiles
               surface            infra
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Market Context

The cyber deception market is $2.7B (2026) growing to $6-11B by 2033. The three main independent players (Attivo Networks, Illusive Networks, TrapX Security) were all acquired between 2022-2024, leaving the market wide open for a new AI-native approach.

## License

MIT
