# Gauge — Cloud-Native Observability Platform

> MVP build of the **Gauge** observability platform. Collect metrics, store them in PostgreSQL, buffer with Redis, and visualize in real-time via a React dashboard.

## Quick Start

```bash
# Clone and start everything
git clone https://github.com/OPTIC7409/gauge.git
cd gauge
docker-compose up --build
```

- Frontend: http://localhost:3000
- API: http://localhost:4000
- Health: http://localhost:4000/health

## Architecture

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   React     │──────▶│   Express   │──────▶│  PostgreSQL │
│  Dashboard  │◀─────│    API      │◀─────│   (Prisma)  │
└─────────────┘      └─────────────┘      └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │    Redis    │
                    │   (cache)   │
                    └─────────────┘
```

## Project Structure

```
gauge/
├── backend/          # Express + TypeScript + Prisma API
│   ├── src/routes/   # API routes (metrics, alerts, agents)
│   ├── prisma/       # Schema + migrations
│   └── Dockerfile
├── frontend/         # React + Vite + Tailwind dashboard
│   ├── src/pages/    # Dashboard pages
│   ├── src/components/
│   └── Dockerfile
├── docker-compose.yml
├── .github/workflows/ci.yml
└── README.md
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/v1/metrics` | Ingest metric batch |
| GET | `/v1/metrics/names` | List metric definitions |
| GET | `/v1/metrics/query` | Query metrics (basic) |
| GET | `/v1/metrics/cardinality/:name` | Metric cardinality |
| GET | `/v1/alerts` | List alerts |
| POST | `/v1/alerts/rules` | Create alert rule |
| GET | `/v1/agents` | List agents |
| POST | `/v1/agents/register` | Register agent |
| GET | `/health` | Health check |

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `DATABASE_URL` | — | PostgreSQL connection string |
| `REDIS_URL` | `redis://localhost:6379` | Redis connection string |
| `PORT` | `4000` | API server port |
| `FRONTEND_URL` | `*` | CORS origin |

## Development

```bash
# Backend
cd backend
cp .env.example .env
npm install
npm run db:generate
npm run db:migrate
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 18, Vite, Tailwind CSS, Recharts, Socket.io-client |
| Backend | Node.js 20, Express, TypeScript, Prisma, Zod |
| Database | PostgreSQL 16 |
| Cache | Redis 7 |
| Container | Docker, Docker Compose |
| CI/CD | GitHub Actions |

## Roadmap / TODO

- [ ] **PromQL-like query engine** — DSL parser for metric queries
- [ ] **TimescaleDB** — time-series hypertables + continuous aggregates
- [ ] **Alert rules engine** — background worker evaluating rules
- [ ] **Notification channels** — Slack, PagerDuty, webhooks
- [ ] **Agent SDK** — TypeScript zero-dep client library
- [ ] **Real-time WebSocket charts** — live metric streaming
- [ ] **Service topology map** — dependency graph visualization
- [ ] **AWS CDK infrastructure** — VPC, ECS, RDS, ElastiCache
- [ ] **Terraform modules** — multi-cloud IaC
- [ ] **Prometheus + Grafana** — self-monitoring stack
- [ ] **Auth / API keys** — proper authentication
- [ ] **Rate limiting per API key** — not just global
- [ ] **Metric retention policies** — auto-cleanup
- [ ] **Load testing** — 10k metrics/sec sustained
- [ ] **Blue/green deployments** — zero-downtime deploys

## License

MIT

// Edited 22
