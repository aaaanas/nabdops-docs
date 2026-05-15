# Architecture

## Architecture Style
NabdOps uses a modular client-server architecture.

Frontend communicates with backend APIs. Backend handles business logic, authentication, data processing, AI tools, queues, and database operations.

## Main Components
### Frontend
- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui

### Backend
- NestJS
- TypeScript
- REST API
- Service-based modules

### Database
- PostgreSQL
- Prisma ORM

### Background Processing
- Redis
- BullMQ workers

### AI Layer
- AI assistant service
- Tool-based data access
- Recommendation engine
- Prompt safety rules

### Observability
- Sentry
- OpenTelemetry
- Structured logs

## Request Flow
User → Frontend → API Gateway/Backend → Service Layer → Database/Queue/AI Tools → Response

## Key Backend Modules
- Auth Module
- Workspace Module
- Import Module
- Orders Module
- Products Module
- Customers Module
- Alerts Module
- AI Module
- Billing Module
- Admin Module

## Design Principles
- Multi-tenant data isolation
- Clear module boundaries
- Background jobs for heavy processing
- AI must be grounded in database facts
- Avoid tight coupling to a single ecommerce platform
