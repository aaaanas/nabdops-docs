# Prompt Engineering Guide

## Standard AI Task Prompt
Use this structure when asking AI to implement a task:

```md
## Goal
Describe the feature or fix.

## Context
Mention relevant files, modules, and business rules.

## Constraints
List technical and product constraints.

## Expected Output
Describe exactly what should be changed or created.

## Tests
Mention required tests or manual verification.
```

## AI Assistant Product Prompt Rules
- Use workspace data only
- Do not invent numbers
- Provide evidence
- Suggest practical next actions
- Keep answers short and business-friendly

## Bad Prompt Example
Build the dashboard.

## Good Prompt Example
Build the dashboard summary cards using existing API response shape. Show sales, orders, average order value, delayed orders, and low-stock products. Support Arabic labels and RTL layout. Do not add new API fields.
