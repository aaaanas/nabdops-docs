# NabdOps

NabdOps is an AI-powered operations assistant for small businesses and ecommerce stores in Saudi Arabia and the Gulf.

It connects sales, orders, inventory, customers, shipping, payments, marketing, and customer support into one operating dashboard, then turns data into practical daily actions.

## Core Promise
Know what is happening in your business, what needs attention, and what action to take today within five minutes.

## MVP Scope
- User authentication
- Workspace/store setup
- CSV/Excel data import
- Sales dashboard
- Orders management
- Products and inventory
- Customer segments
- Smart alerts
- AI assistant over store data
- WhatsApp message generation
- Weekly reports
- Internal admin dashboard
- Subscription basics

## Recommended Stack
- Frontend: Next.js, TypeScript, Tailwind CSS, shadcn/ui
- Backend: NestJS, TypeScript
- Database: PostgreSQL
- ORM: Prisma
- Queues: Redis + BullMQ
- AI: OpenAI API with internal tools
- Monitoring: Sentry + OpenTelemetry
- Analytics: PostHog
- Deployment: Docker + GitHub Actions

## Local Development
NabdOps is now scaffolded as an npm workspace with a Next.js web app and a NestJS API.

### Prerequisites
- Node.js 20.19+
- Docker Desktop, if you want local PostgreSQL and Redis

### First Run
```bash
npm install
cp .env.example .env
npm run db:generate
npm run dev
```

The web app runs at `http://localhost:3000`.
The API runs at `http://localhost:4000/api/v1`.
Swagger docs are available at `http://localhost:4000/api/docs`.

### Infrastructure
```bash
npm run docker:up
npm run db:migrate
npm run docker:down
```

The initial migration lives in `apps/api/prisma/migrations/20260515190000_init`.
Registration creates a user, an owner workspace, and a workspace membership.
Workspace endpoints require a `Bearer` token returned by `POST /api/v1/auth/register`
or `POST /api/v1/auth/login`.

### Quality Checks
```bash
npm run typecheck
npm test
npm run build
```

## Documentation Map
- `project-overview.md`: Business and product overview
- `product/prd.md`: Product requirements document
- `docs/architecture.md`: System architecture
- `docs/api-spec.md`: API documentation
- `docs/database-schema.md`: Database model
- `engineering/code-standards.md`: Coding standards
- `ai/ai-workflow-rules.md`: AI rules for development
- `team/team-guidelines.md`: Team process and collaboration rules
