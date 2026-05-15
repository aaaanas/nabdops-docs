# Error Handling

## Error Response Format
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message"
  }
}
```

## Common Error Codes
- VALIDATION_ERROR
- UNAUTHORIZED
- FORBIDDEN
- NOT_FOUND
- WORKSPACE_ACCESS_DENIED
- IMPORT_FAILED
- AI_DATA_UNAVAILABLE
- RATE_LIMITED

## Rules
- Do not expose stack traces to users
- Log internal error details
- Give users practical recovery messages
- AI should clearly say when data is missing
