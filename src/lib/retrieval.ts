import { mockDocs } from "@/data/mockDocs";
import type { MockDoc, RetrievedDoc } from "@/types";

const phraseExpansions: Record<string, string[]> = {
  密钥: ["api-key", "bearer", "environment"],
  环境变量: ["environment", "base-url", "model"],
  base_url: ["base-url", "openai-compatible"],
  模型: ["model", "openai-compatible"],
  调用: ["chat", "completion", "messages"],
  对话: ["chat", "completion", "messages"],
  messages: ["messages", "chat"],
  流式: ["streaming", "sse", "tokens"],
  流: ["streaming", "sse"],
  逐步: ["streaming", "tokens", "partial-output"],
  结构化: ["json", "schema", "structured-output"],
  json: ["json", "schema", "response-format"],
  schema: ["schema", "structured-output", "validation"],
  限流: ["rate-limit", "429", "retry", "backoff"],
  "429": ["rate-limit", "429", "retry"],
  错误: ["error", "retry", "validation"],
  重试: ["retry", "backoff", "rate-limit"],
};

const cjkPhrases = Object.keys(phraseExpansions);

export function retrieveDocs(question: string, limit = 3): RetrievedDoc[] {
  const queryTokens = tokenize(question);

  return mockDocs
    .map((doc) => scoreDoc(doc, queryTokens))
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title))
    .slice(0, limit);
}

function scoreDoc(doc: MockDoc, queryTokens: Set<string>): RetrievedDoc {
  const tagTokens = new Set(doc.tags.map((tag) => normalizeToken(tag)));
  const docTokens = tokenize(
    [doc.title, doc.category, doc.summary, doc.endpoint ?? "", doc.tags.join(" "), doc.content].join(" "),
  );

  let score = 0;
  const matches: string[] = [];

  for (const token of queryTokens) {
    if (tagTokens.has(token)) {
      score += 4;
      matches.push(token);
    } else if (docTokens.has(token)) {
      score += 2;
      matches.push(token);
    }
  }

  if (score === 0) {
    score = doc.id === "chat-completions" ? 1 : 0;
  }

  const reason =
    matches.length > 0
      ? `匹配关键词：${Array.from(new Set(matches)).slice(0, 5).join(", ")}`
      : "作为通用 AI API 调用上下文返回";

  return { ...doc, score, reason };
}

function tokenize(input: string): Set<string> {
  const normalized = input.toLowerCase();
  const tokens = new Set<string>();

  for (const token of normalized.match(/[a-z0-9_-]+/g) ?? []) {
    if (token.length > 1) {
      tokens.add(normalizeToken(token));
    }
  }

  for (const phrase of cjkPhrases) {
    if (normalized.includes(phrase)) {
      tokens.add(phrase);
      for (const expansion of phraseExpansions[phrase]) {
        tokens.add(normalizeToken(expansion));
      }
    }
  }

  return tokens;
}

function normalizeToken(token: string): string {
  return token.toLowerCase().replace(/_/g, "-");
}
