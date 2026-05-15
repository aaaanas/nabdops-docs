# Deployment Guide

## Environments
- Local
- Staging
- Production

## Required Services
- PostgreSQL
- Redis
- Backend API
- Frontend app
- Worker process
- Object storage

## Environment Variables
Use `.env.example` as the source of required environment variables.

## Deployment Flow
1. Run tests
2. Build frontend
3. Build backend
4. Run database migrations
5. Deploy API
6. Deploy workers
7. Deploy frontend
8. Run smoke tests

## CI/CD
GitHub Actions should run:
- Lint
- Type check
- Unit tests
- Build
- Migration check

## Production Notes
- Never run destructive migrations without backup
- Use separate production secrets
- Enable monitoring before launch
- Enable database backups
