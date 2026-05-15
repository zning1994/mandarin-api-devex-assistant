import OpenAI from "openai";
import type {
  AskResponse,
  CodeExamples,
  DocReference,
  FeedbackClassifyRequest,
  FeedbackClassifyResponse,
  FeedbackCategory,
  FeedbackSeverity,
  RetrievedDoc,
  SuggestedOwner,
} from "@/types";
import { buildDocReferences } from "@/lib/mockResponses";

const defaultModel = "gpt-4.1-mini";

export function isLlmConfigured(): boolean {
  return Boolean(process.env.OPENAI_API_KEY?.trim());
}

export async function generateLlmAskResponse(
  question: string,
  retrievedDocs: RetrievedDoc[],
): Promise<AskResponse> {
  const client = createClient();
  const model = process.env.OPENAI_MODEL?.trim() || defaultModel;

  const completion = await client.chat.completions.create({
    model,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "You are a Developer Experience assistant for Mandarin-speaking API developers. Return only valid JSON. Keep answers grounded in provided fictional API docs. Do not invent private product details.",
      },
      {
        role: "user",
        content: JSON.stringify({
          task:
            "Answer the developer question in Mandarin and produce stable JSON with answer, docReferences, codeExamples, and commonMistakes.",
          schema: {
            answer: "string",
            docReferences: [{ id: "string", title: "string", reason: "string" }],
            codeExamples: { curl: "string", python: "string", nodejs: "string" },
            commonMistakes: ["string"],
          },
          question,
          retrievedDocs: retrievedDocs.map(({ id, title, summary, endpoint, content }) => ({
            id,
            title,
            summary,
            endpoint,
            content,
          })),
        }),
      },
    ],
    temperature: 0.2,
  });

  const content = completion.choices[0]?.message?.content;
  const parsed = parseJsonObject(content);

  return {
    answer: readString(parsed.answer, "无法生成稳定回答，请查看检索到的文档片段。"),
    docReferences: readDocReferences(parsed.docReferences, retrievedDocs),
    codeExamples: readCodeExamples(parsed.codeExamples),
    commonMistakes: readStringArray(parsed.commonMistakes),
    retrievedDocs,
    mode: "llm",
  };
}

export async function classifyFeedbackWithLlm(
  request: FeedbackClassifyRequest,
): Promise<FeedbackClassifyResponse> {
  const client = createClient();
  const model = process.env.OPENAI_MODEL?.trim() || defaultModel;

  const completion = await client.chat.completions.create({
    model,
    response_format: { type: "json_object" },
    messages: [
      {
        role: "system",
        content:
          "Classify developer feedback for documentation and product owners. Return only valid JSON using the requested enum values.",
      },
      {
        role: "user",
        content: JSON.stringify({
          schema: {
            category:
              "documentation_issue | product_issue | sample_code_issue | unclear_question | other",
            severity: "low | medium | high",
            summary: "string",
            suggestedOwner: "docs_owner | product_manager | developer_support | engineering",
            recommendedAction: "string",
          },
          request,
        }),
      },
    ],
    temperature: 0,
  });

  const parsed = parseJsonObject(completion.choices[0]?.message?.content);

  return {
    category: readFeedbackCategory(parsed.category),
    severity: readFeedbackSeverity(parsed.severity),
    summary: readString(parsed.summary, "该反馈需要人工复核。"),
    suggestedOwner: readSuggestedOwner(parsed.suggestedOwner),
    recommendedAction: readString(parsed.recommendedAction, "复核该反馈，并人工分配给合适负责人。"),
    mode: "llm",
  };
}

function createClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not configured");
  }

  return new OpenAI({
    apiKey,
    baseURL: process.env.OPENAI_BASE_URL?.trim() || undefined,
  });
}

function parseJsonObject(content: string | null | undefined): Record<string, unknown> {
  if (!content) {
    return {};
  }

  try {
    const parsed = JSON.parse(content);
    return isRecord(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function readString(value: unknown, fallback: string): string {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function readStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function readDocReferences(value: unknown, retrievedDocs: RetrievedDoc[]): DocReference[] {
  if (!Array.isArray(value)) {
    return buildDocReferences(retrievedDocs);
  }

  const references = value
    .filter(isRecord)
    .map((item) => ({
      id: readString(item.id, ""),
      title: readString(item.title, ""),
      reason: readString(item.reason, "Referenced by the LLM response."),
    }))
    .filter((item) => item.id && item.title);

  return references.length > 0 ? references : buildDocReferences(retrievedDocs);
}

function readCodeExamples(value: unknown): CodeExamples {
  const fallback = {
    curl: "# No curl example returned",
    python: "# No Python example returned",
    nodejs: "// No Node.js example returned",
  };

  if (!isRecord(value)) {
    return fallback;
  }

  return {
    curl: readString(value.curl, fallback.curl),
    python: readString(value.python, fallback.python),
    nodejs: readString(value.nodejs, fallback.nodejs),
  };
}

function readFeedbackCategory(value: unknown): FeedbackCategory {
  const allowed: FeedbackCategory[] = [
    "documentation_issue",
    "product_issue",
    "sample_code_issue",
    "unclear_question",
    "other",
  ];
  return allowed.includes(value as FeedbackCategory) ? (value as FeedbackCategory) : "other";
}

function readFeedbackSeverity(value: unknown): FeedbackSeverity {
  const allowed: FeedbackSeverity[] = ["low", "medium", "high"];
  return allowed.includes(value as FeedbackSeverity) ? (value as FeedbackSeverity) : "medium";
}

function readSuggestedOwner(value: unknown): SuggestedOwner {
  const allowed: SuggestedOwner[] = [
    "docs_owner",
    "product_manager",
    "developer_support",
    "engineering",
  ];
  return allowed.includes(value as SuggestedOwner) ? (value as SuggestedOwner) : "developer_support";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
