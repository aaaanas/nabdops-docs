# Code Standards

## General Rules
- Keep code readable
- Use meaningful names
- Avoid duplicated logic
- Keep functions focused
- Prefer explicit types

## TypeScript Rules
- No `any` unless justified
- Use DTOs for API inputs
- Use domain-specific types
- Keep modules small

## Backend Rules
- Controllers should stay thin
- Business logic belongs in services
- Database access should be centralized
- Validate all inputs
- Never trust client-provided workspace IDs without access checks

## Frontend Rules
- Use reusable components
- Keep server state separate from UI state
- Avoid large components
- Use form validation
- Support RTL from the beginning

## Git Rules
- One feature per branch
- Small commits
- Clear commit messages
- Pull request required before merge

## Formatting
- ESLint
- Prettier
- TypeScript strict mode
