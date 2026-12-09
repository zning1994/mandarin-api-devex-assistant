# Mandarin API Developer Experience Assistant

A clean MVP demo showing how an OpenAI-compatible assistant can help Mandarin-speaking developers understand API docs, generate examples, and route feedback into actionable documentation and product work.

## Why This Project Exists

This project is not intended to be a generic chatbot. It demonstrates a Developer Experience workflow: turning developer questions into documentation-grounded answers, executable code examples, and structured feedback that documentation owners, product managers, and support teams can act on.

The demo is intentionally small enough to run locally and inspect quickly. It uses fictional API documentation, deterministic retrieval, server-side LLM calls, and mock fallbacks so the core DX flow is visible without enterprise infrastructure.

## Features

- Mandarin API documentation Q&A.
- Keyword retrieval over local mock API docs.
- OpenAI-compatible LLM response generation.
- Deterministic mock mode when no API key is configured.
- Generated `curl`, Python, and Node.js examples.
- Helpful / not helpful feedback capture.
- Feedback classification into documentation, product, sample-code, unclear-question, or other categories.
- Owner-facing summary with severity, suggested owner, and recommended action.
- Responsive SaaS / developer-tool UI.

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

The MVP uses local mock documentation and simple retrieval to keep the system transparent. In a production system, this layer could be replaced with a documentation index, vector search, permissions-aware retrieval, analytics, and workflow integration.

## Local Setup

This project uses pnpm, pins direct dependency versions, and uses project-level install guardrails because of recent npm supply-chain incidents. Avoid adding or upgrading packages without reviewing `.npmrc` and `pnpm-lock.yaml`.

```bash
pnpm install --frozen-lockfile
pnpm run dev
```

Then open `http://localhost:3000`.

If the lockfile needs to be regenerated intentionally:

```bash
pnpm install --lockfile-only
pnpm audit --audit-level=high
```

## Environment Variables

Create `.env.local` from `.env.example` when using a real OpenAI-compatible API:

```bash
OPENAI_API_KEY=
OPENAI_BASE_URL=
OPENAI_MODEL=gpt-4.1-mini
```

- `OPENAI_API_KEY`: Server-side API key. Never expose this to client code.
- `OPENAI_BASE_URL`: Optional compatible API base URL.
- `OPENAI_MODEL`: Optional model name. Defaults to `gpt-4.1-mini`.

## Mock Mode Behavior

If `OPENAI_API_KEY` is missing, the app does not crash. `/api/ask` returns a deterministic response from local mock docs, and `/api/feedback/classify` uses rule-based classification. The UI displays a visible `Mock mode` indicator when a mock response is returned.

## Example Questions

- `如何配置 OPENAI_API_KEY、OPENAI_BASE_URL 和模型名称？`
- `怎么调用 OpenAI 兼容的 chat completions 接口？`
- `流式输出应该怎么处理，前端如何逐步展示？`
- `接口返回 429 或触发 rate limit 后应该怎么重试？`
- `如何让模型稳定返回符合 JSON schema 的结构化结果？`

## Feedback Classification Categories

- `documentation_issue`: Missing, unclear, or confusing documentation.
- `product_issue`: API behavior, capability, or product constraint issue.
- `sample_code_issue`: Generated or documented code example issue.
- `unclear_question`: Not enough detail to route confidently.
- `other`: Feedback that does not fit the categories above.

## Screenshots

Screenshots can be added here after the first visual pass.

## Security and Confidentiality

- All LLM calls happen server-side in Next.js API routes.
- API keys are read only from environment variables.
- `.env.local` is ignored by git.
- Mock documentation is fictional and generic.
- No real exchange-specific private API details or confidential company information are included.
- Dependency versions are pinned exactly, install scripts are disabled by default, and `.npmrc` only lets pnpm resolve package versions that have been published for at least 7 days.

## Future Improvements

- Add persisted feedback storage.
- Add retrieval evaluation fixtures.
- Add vector search or hybrid search behind the same retrieval interface.
- Add workflow exports for docs, product, and support teams.
- Add analytics on repeated failed questions.
- Add real screenshot assets once the visual design is finalized.

## How This Demonstrates Developer Experience Thinking

The demo treats API assistance as a full DX loop, not only a chat surface. It starts with a developer question, grounds the answer in documentation, turns the answer into executable examples, collects quality feedback, and converts that feedback into a structured action item for the team that owns the developer experience.
