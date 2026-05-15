# API Spec

## Base URL
`/api/v1`

## Standard Response
```json
{
  "success": true,
  "data": {},
  "error": null
}
```

## Standard Error
```json
{
  "success": false,
  "data": null,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request data"
  }
}
```

## Core Endpoints
### Auth
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/logout`
- `POST /auth/forgot-password`

### Workspaces
- `POST /workspaces`
- `GET /workspaces`
- `GET /workspaces/:id`
- `PATCH /workspaces/:id`

### Imports
- `POST /imports/orders`
- `POST /imports/products`
- `GET /imports/:id/status`
- `GET /imports/history`

### Dashboard
- `GET /dashboard/summary`
- `GET /dashboard/sales`
- `GET /dashboard/recommendations`

### Orders
- `GET /orders`
- `GET /orders/:id`
- `PATCH /orders/:id/notes`

### Products
- `GET /products`
- `GET /products/:id`
- `GET /products/:id/forecast`

### Customers
- `GET /customers`
- `GET /customers/:id`
- `GET /customers/segments/inactive`

### Alerts
- `GET /alerts`
- `PATCH /alerts/:id/complete`
- `PATCH /alerts/:id/archive`

### AI
- `POST /ai/chat`
- `POST /ai/generate-whatsapp-message`
- `POST /ai/weekly-summary`

## API Rules
- All workspace-scoped endpoints require workspace access validation
- All list endpoints must support pagination
- All date filters must accept ISO format
- Never expose another workspace data
