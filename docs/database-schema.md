# Database Schema

## Main Entities

## users
- id
- name
- email
- password_hash
- created_at
- updated_at

## workspaces
- id
- name
- owner_id
- currency
- timezone
- business_type
- created_at
- updated_at

## workspace_members
- id
- workspace_id
- user_id
- role
- created_at

## orders
- id
- workspace_id
- external_id
- customer_id
- total_amount
- status
- payment_status
- shipping_status
- order_date
- created_at

## products
- id
- workspace_id
- sku
- name
- category
- price
- cost
- stock_quantity
- created_at

## order_items
- id
- order_id
- product_id
- quantity
- unit_price
- total_price

## customers
- id
- workspace_id
- name
- phone
- email
- total_spent
- last_order_date
- created_at

## alerts
- id
- workspace_id
- type
- priority
- title
- description
- evidence_json
- suggested_action
- status
- created_at
- resolved_at

## ai_interactions
- id
- workspace_id
- user_id
- question
- answer
- tokens_used
- created_at

## import_jobs
- id
- workspace_id
- type
- status
- file_url
- rows_total
- rows_success
- rows_failed
- error_summary
- created_at

## Data Isolation Rule
Every operational entity must include `workspace_id`. Queries must always filter by workspace.
