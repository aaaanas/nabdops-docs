# Testing Strategy

## Testing Levels
### Unit Tests
Test services, utilities, calculations, and validation logic.

### Integration Tests
Test database operations, APIs, imports, and background jobs.

### E2E Tests
Test core user flows from login to dashboard.

## Critical Flows
- Register and create workspace
- Import orders CSV
- View dashboard summary
- Generate low-stock alert
- Ask AI assistant a data question
- Generate WhatsApp message

## Quality Gates
- No critical flow should be merged without tests
- Pull requests must pass CI
- Bugs should include regression tests when possible
