Status: canonical
Audience: agent
Last reviewed: 2026-05-15

# Mandarin API Developer Experience Assistant Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a production-quality MVP portfolio demo for Mandarin API documentation assistance, code example generation, and feedback routing.

**Architecture:** Next.js App Router serves a single demo page and two API routes. Local mock docs power deterministic keyword retrieval; server-side LLM calls use OpenAI-compatible configuration with deterministic mock fallbacks.

**Tech Stack:** Next.js 15 App Router, TypeScript, Tailwind CSS 4, OpenAI SDK, local TypeScript data.

---

### Task 1: Dependency Baseline

**Files:**
- Create: `package.json`
- Create: `.npmrc`
- Create: `.env.example`

- [x] Pin direct dependencies to exact versions.
- [x] Add `.npmrc` with `save-exact=true`, `ignore-scripts=true`, `engine-strict=true`, and `before=2026-05-09T00:00:00.000Z`.
- [ ] Generate `package-lock.json` with `npm install --package-lock-only --ignore-scripts --before=2026-05-09T00:00:00.000Z`.
- [ ] Install with `npm ci --ignore-scripts`.
- [ ] Run `npm audit --audit-level=high`.

### Task 2: Documentation Retrieval Core

**Files:**
- Create: `src/types.ts`
- Create: `src/data/mockDocs.ts`
- Create: `src/lib/retrieval.ts`

- [x] Define reusable TypeScript response types.
- [x] Add five fictional OpenAI-compatible AI API docs.
- [x] Implement deterministic keyword retrieval.
- [x] Return scored top docs with reason strings.

### Task 3: LLM and Mock Fallback

**Files:**
- Create: `src/lib/llm.ts`
- Create: `src/lib/mockResponses.ts`
- Create: `src/lib/feedback.ts`

- [x] Add OpenAI-compatible server-side client logic.
- [x] Support `OPENAI_API_KEY`, `OPENAI_BASE_URL`, and `OPENAI_MODEL`.
- [x] Add mock answer generation for no-key mode.
- [x] Add rule-based feedback classification fallback.

### Task 4: API Routes

**Files:**
- Create: `src/app/api/ask/route.ts`
- Create: `src/app/api/feedback/classify/route.ts`

- [x] Implement `POST /api/ask`.
- [x] Implement `POST /api/feedback/classify`.
- [x] Add basic request validation and clean error responses.

### Task 5: UI

**Files:**
- Create: `src/app/page.tsx`
- Create: `src/app/layout.tsx`
- Create: `src/app/globals.css`
- Create: `src/components/*.tsx`

- [x] Build hero and main demo workspace.
- [x] Add sample Mandarin questions.
- [x] Display retrieved docs, answer, code examples, feedback classification, and owner summary.
- [x] Add architecture section.
- [x] Keep layout responsive and visually restrained.

### Task 6: README and Final Validation

**Files:**
- Create: `README.md`
- Create: `docs/design/2026-05-15-mandarin-api-devex-assistant-design.md`

- [x] Write canonical design spec.
- [x] Write recruiter-ready README.
- [ ] Run `npm run lint`.
- [ ] Run `npm run build`.
- [ ] Start local dev server only after dependencies install successfully.
