# Security Policy

## Principles
- Protect tenant data
- Minimize access
- Log sensitive operations
- Never expose secrets

## Authentication
- Secure password hashing
- Session/JWT protection
- Password reset flow
- Optional OAuth login

## Authorization
Roles:
- Owner
- Admin
- Operations Member
- Marketing Member
- Viewer
- Super Admin

## Data Protection
- Workspace-level isolation
- Input validation
- Rate limiting
- Audit logs
- Secure file access

## AI Security
- Do not send unnecessary sensitive data to AI
- Mask sensitive fields when possible
- AI must not access data outside the current workspace
- AI responses must not invent unsupported data

## Incident Response
1. Identify issue
2. Disable affected access if needed
3. Preserve logs
4. Patch vulnerability
5. Notify affected customers when required
