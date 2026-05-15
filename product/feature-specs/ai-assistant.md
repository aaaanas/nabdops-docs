# Feature Spec — AI Assistant

## Purpose
Answer operational questions using the workspace data, not generic guesses.

## Supported Questions
- Why did sales drop?
- Which products should I reorder?
- Who are the inactive customers?
- What are the best-selling products this week?
- Suggest a WhatsApp campaign.

## Rules
- Do not invent numbers
- Always use available workspace data
- Mention when data is missing
- Provide practical next actions
- Prefer short explanations with evidence

## AI Response Structure
1. Direct answer
2. Evidence
3. Suggested action
4. Confidence or limitation

## Acceptance Criteria
- AI can answer from imported order data
- AI refuses unsupported claims
- AI can generate campaign messages
- AI explains recommendation source
