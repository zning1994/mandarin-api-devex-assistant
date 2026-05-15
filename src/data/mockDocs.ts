import type { MockDoc } from "@/types";

export const mockDocs: MockDoc[] = [
  {
    id: "api-key-base-url",
    title: "API key 与 base URL 配置",
    category: "认证",
    summary:
      "OpenAI 兼容 API 使用 bearer token、可选自定义 base URL，以及服务端环境变量。",
    endpoint: "POST /v1/chat/completions",
    tags: ["api-key", "base-url", "bearer", "environment", "openai-compatible"],
    content:
      "Store API credentials in server-side environment variables such as OPENAI_API_KEY, OPENAI_BASE_URL, and OPENAI_MODEL. Send the key as an Authorization bearer token. Do not expose API keys to browser code. When using an OpenAI-compatible provider, configure the SDK base URL and model name explicitly so examples are portable across providers.",
  },
  {
    id: "chat-completions",
    title: "Chat completions 请求结构",
    category: "生成",
    summary:
      "Chat completions 接口接收 model、messages 和生成参数，并返回 assistant 文本。",
    endpoint: "POST /v1/chat/completions",
    tags: ["chat", "completion", "messages", "model", "temperature"],
    content:
      "Create a chat completion by sending model and messages. Messages usually include system and user roles. Keep system instructions short and specific. Use temperature for creativity control, max_tokens for output bounds, and request IDs for support debugging. Validate the response before displaying it to users.",
  },
  {
    id: "streaming-responses",
    title: "使用 Server-Sent Events 处理流式输出",
    category: "流式输出",
    summary:
      "流式输出让应用可以在 token 到达时逐步展示内容，而不是等待完整响应。",
    endpoint: "POST /v1/chat/completions stream=true",
    tags: ["streaming", "sse", "tokens", "latency", "partial-output"],
    content:
      "Set stream to true to receive Server-Sent Events. Each event may contain a delta with partial assistant content. Append deltas in order, handle done events, and surface retry or cancellation states. Streaming is useful for long answers, chat UI responsiveness, and developer tools that need visible progress.",
  },
  {
    id: "rate-limits-errors",
    title: "Rate limit 与错误处理",
    category: "可靠性",
    summary:
      "OpenAI 兼容 API 可能返回 429、5xx、参数校验错误或 provider 特定错误码。",
    endpoint: "POST /v1/chat/completions",
    tags: ["rate-limit", "429", "error", "retry", "backoff", "quota"],
    content:
      "On HTTP 429, reduce concurrency and retry with exponential backoff plus jitter. Respect Retry-After headers when present. Do not retry invalid_request errors without changing the request. Log request IDs, model names, and non-sensitive error details so support and documentation teams can diagnose repeated developer confusion.",
  },
  {
    id: "structured-json-output",
    title: "结构化 JSON 输出",
    category: "结构化输出",
    summary:
      "结构化输出要求模型返回符合已知形状的 JSON，让应用行为更稳定。",
    endpoint: "POST /v1/chat/completions response_format=json_schema",
    tags: ["json", "schema", "structured-output", "validation", "response-format"],
    content:
      "For workflows that feed model output into product logic, request structured JSON and validate it server-side. Define fields, enum values, and required properties clearly. If the provider does not support strict JSON schema, fall back to JSON mode plus runtime validation and deterministic error handling.",
  },
];
