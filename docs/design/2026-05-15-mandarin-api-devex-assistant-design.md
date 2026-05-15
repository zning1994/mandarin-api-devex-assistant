Status: canonical
Audience: agent
Last reviewed: 2026-05-15

# Mandarin API Developer Experience Assistant Design

## Goal

Build a clean MVP portfolio demo that shows a Developer Experience workflow for Mandarin-speaking API developers: documentation-grounded answers, runnable code examples, feedback capture, feedback classification, and a structured summary for documentation owners or product teams.

This project is not intended to be a generic chatbot. It demonstrates a Developer Experience workflow: turning developer questions into documentation-grounded answers, executable code examples, and structured feedback that documentation owners, product managers, and support teams can act on.

## Product Scope

The MVP is a single public demo page with no authentication and no database. It uses local fictional API documentation, deterministic keyword retrieval, server-side OpenAI-compatible LLM calls, and mock fallbacks when no API key is configured.

In scope:
- Mandarin API Q&A.
- Local keyword retrieval over mock docs.
- `curl`, Python, and Node.js examples.
- Helpful / not helpful feedback.
- Rule-based or LLM-based feedback classification.
- A visible mock-mode indicator when `OPENAI_API_KEY` is missing.
- README and `.env.example`.

Out of scope:
- Vector database.
- Auth, accounts, persistence, or analytics storage.
- Real exchange, finance, or company-confidential API documentation.
- Enterprise workflow integrations.

## Architecture

```text
Developer Question
-> Keyword Retrieval over Mock API Docs
-> OpenAI-compatible LLM Response
-> Code Example Generation
-> User Feedback
-> Feedback Classification
-> Docs / Product Owner Summary
```

Next.js App Router hosts the UI and API routes. The browser sends only the developer question and feedback content. API keys stay server-side in API route code. Retrieval reads from `src/data/mockDocs.ts` and returns the top matching docs. LLM calls use the official OpenAI SDK with `OPENAI_API_KEY`, optional `OPENAI_BASE_URL`, and configurable `OPENAI_MODEL`.

## Data Model

Core TypeScript types live in `src/types.ts`:
- `MockDoc`
- `AskRequest`
- `AskResponse`
- `DocReference`
- `CodeExamples`
- `FeedbackClassifyRequest`
- `FeedbackClassifyResponse`

Mock docs live in `src/data/mockDocs.ts` and cover:
- API key and base URL configuration.
- Chat completions request structure.
- Streaming responses with Server-Sent Events.
- Rate limits and error handling.
- Structured JSON output and validation.

## Retrieval Design

Retrieval is intentionally deterministic:
- Normalize English and CJK text.
- Tokenize question and docs.
- Score docs by keyword overlap across title, tags, and content.
- Add lightweight synonym expansion for Chinese API terms.
- Return the top 3 docs with reason text.

This keeps the demo transparent. In production, this layer could be replaced with a documentation index, vector search, permissions-aware retrieval, analytics, and workflow integration.

## LLM and Mock Mode

`POST /api/ask` accepts `{ "question": string }` and returns a stable JSON shape. If `OPENAI_API_KEY` exists, the API route calls an OpenAI-compatible chat completion and asks for strict JSON. If the LLM response is invalid or the key is missing, the route returns deterministic mock content derived from retrieved docs.

`POST /api/feedback/classify` accepts question, answer, feedback, and rating. With an API key it asks for JSON classification. Without a key it uses rule-based classification.

## UI Design

The UI should feel like a restrained developer tool, not a marketing landing page. The first viewport explains the demo and shows the main question workflow immediately. Panels cover:
- Question input.
- Retrieved documentation.
- Mandarin answer.
- Generated code examples.
- Feedback controls and classification.
- Feedback summary for docs/product owners.
- Architecture explanation.

The layout must be responsive, with a two-column desktop workspace and a single-column mobile flow. Visual style should use neutral surfaces, readable mono code blocks, small badges, and clear operational states.

## Dependency and Supply-Chain Safety

Because of recent npm supply-chain attacks, dependency setup must avoid floating latest installs. On 2026-05-11, TanStack reported that malicious versions of 42 `@tanstack/*` npm packages were published and executed through install lifecycle behavior. npm documentation also supports frozen installs with `npm ci`, exact version saving, `ignore-scripts`, and install date filters.

Project policy:
- Do not use `npm create next-app@latest` again for this project.
- Do not use caret or tilde ranges in `package.json`.
- Pin all direct dependencies to exact versions.
- Commit `package-lock.json` once generated.
- Use project `.npmrc` with `save-exact=true`, `ignore-scripts=true`, `engine-strict=true`, and `before=2026-05-09T00:00:00.000Z`.
- Prefer `npm ci --ignore-scripts` after a lockfile exists.
- Use `npm install --package-lock-only --ignore-scripts --before=2026-05-09T00:00:00.000Z` only when intentionally regenerating the lockfile.
- Run `npm audit --audit-level=high` after install.
- Do not store npm tokens, cloud credentials, or API keys in the repo.

Pinned direct versions for this MVP:
- `next`: `15.5.18`
- `react`: `19.1.1`
- `react-dom`: `19.1.1`
- `openai`: `4.104.0`
- `lucide-react`: `0.468.0`
- `tailwindcss`: `4.1.12`
- `@tailwindcss/postcss`: `4.1.12`
- `typescript`: `5.8.3`
- `eslint`: `9.32.0`
- `eslint-config-next`: `15.5.18`

## Validation

Required checks before calling the MVP done:
- `npm ci --ignore-scripts`
- `npm run lint`
- `npm run build`
- Verify the app still works with no `OPENAI_API_KEY` through deterministic mock mode.

## References

- TanStack postmortem: https://tanstack.com/blog/npm-supply-chain-compromise-postmortem
- npm `ci` docs: https://docs.npmjs.com/cli/v8/commands/npm-ci/
- npm config docs: https://docs.npmjs.com/cli/v11/using-npm/config/
