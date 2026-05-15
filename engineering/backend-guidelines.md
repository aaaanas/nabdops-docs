# Backend Guidelines

## Module Structure
Each module should contain:
- controller
- service
- dto
- entity/model
- tests

## Controller Rules
Controllers should only handle HTTP concerns:
- Validate request
- Call service
- Return response

## Service Rules
Services contain business logic and must be testable.

## Database Rules
- Use Prisma
- Always scope queries by workspace
- Use transactions for multi-step writes
- Avoid raw SQL unless necessary

## Background Jobs
Use BullMQ for:
- CSV processing
- alert generation
- report generation
- integration sync

## Error Handling
Use consistent error codes and avoid leaking internal details.
