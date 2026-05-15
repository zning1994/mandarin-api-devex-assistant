import type {
  AskResponse,
  CodeExamples,
  DocReference,
  FeedbackClassifyResponse,
  FeedbackClassifyRequest,
  RetrievedDoc,
} from "@/types";

export function buildMockAskResponse(question: string, retrievedDocs: RetrievedDoc[]): AskResponse {
  const lowerQuestion = question.toLowerCase();
  const docReferences = buildDocReferences(retrievedDocs);
  const codeExamples = buildCodeExamples();

  let answer =
    "这是 mock mode 的确定性回答：我会先基于本地 AI API 文档解释调用方式，再给出可复制的代码示例。";

  if (
    question.includes("OPENAI_API_KEY") ||
    question.includes("环境变量") ||
    lowerQuestion.includes("base_url")
  ) {
    answer =
      "建议把 OPENAI_API_KEY、OPENAI_BASE_URL 和 OPENAI_MODEL 都放在服务端环境变量中。API key 只在服务端读取，浏览器只调用你自己的后端 API route。这样同一套代码可以切换不同 OpenAI-compatible provider。";
  } else if (lowerQuestion.includes("chat") || lowerQuestion.includes("completion") || question.includes("调用")) {
    answer =
      "调用 chat completions 接口时，最小请求通常包含 model 和 messages。messages 里可以放 system 指令和 user 问题；服务端收到响应后要校验返回内容，再展示给用户。";
  } else if (question.includes("流式") || question.includes("逐步") || lowerQuestion.includes("stream")) {
    answer =
      "流式输出通常通过 Server-Sent Events 返回增量 delta。前端应按顺序追加内容，处理 done 事件、取消状态和失败重试，不要等完整响应后才更新界面。";
  } else if (question.includes("429") || lowerQuestion.includes("rate limit") || question.includes("限流")) {
    answer =
      "遇到 429 或 rate limit 时，应降低并发，优先遵守 Retry-After header，并使用带 jitter 的指数退避。不要无间隔重试，也不要把 invalid_request 这类参数错误当作临时错误反复请求。";
  } else if (question.includes("JSON") || lowerQuestion.includes("schema") || question.includes("结构化")) {
    answer =
      "需要稳定结构化结果时，优先使用 JSON schema 或结构化输出能力，并在服务端做运行时校验。对枚举值、必填字段和错误 fallback 做明确约束，避免把不完整 JSON 直接交给产品逻辑。";
  }

  return {
    answer,
    docReferences,
    codeExamples,
    commonMistakes: [
      "把 API key 暴露在浏览器或移动端代码里。",
      "没有显式配置 OPENAI_BASE_URL 和模型名，导致切换 provider 时行为不一致。",
      "流式输出只处理文本 delta，没有处理 done、取消和错误状态。",
      "收到 429 后立即并发重试，进一步放大限流问题。",
      "假设模型一定返回合法 JSON，没有做服务端校验。",
    ],
    retrievedDocs,
    mode: "mock",
  };
}

export function buildDocReferences(retrievedDocs: RetrievedDoc[]): DocReference[] {
  return retrievedDocs.map((doc) => ({
    id: doc.id,
    title: doc.title,
    reason: doc.reason,
  }));
}

export function buildCodeExamples(): CodeExamples {
  return {
    curl: `curl https://api.example.com/v1/chat/completions \\
  -H "Authorization: Bearer $OPENAI_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4.1-mini",
    "messages": [
      { "role": "system", "content": "You explain API docs clearly in Mandarin." },
      { "role": "user", "content": "请用中文解释如何调用 chat completions 接口。" }
    ],
    "temperature": 0.2
  }'`,
    python: `import os
from openai import OpenAI

client = OpenAI(
    api_key=os.environ["OPENAI_API_KEY"],
    base_url=os.environ.get("OPENAI_BASE_URL") or None,
)

response = client.chat.completions.create(
    model=os.environ.get("OPENAI_MODEL", "gpt-4.1-mini"),
    messages=[
        {"role": "system", "content": "You explain API docs clearly in Mandarin."},
        {"role": "user", "content": "请用中文解释如何调用 chat completions 接口。"},
    ],
    temperature=0.2,
)

print(response.choices[0].message.content)`,
    nodejs: `import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: process.env.OPENAI_BASE_URL || undefined,
});

const response = await client.chat.completions.create({
  model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
  messages: [
    { role: "system", content: "You explain API docs clearly in Mandarin." },
    { role: "user", content: "请用中文解释如何调用 chat completions 接口。" },
  ],
  temperature: 0.2,
});

console.log(response.choices[0]?.message?.content);`,
  };
}

export function classifyFeedbackWithRules(request: FeedbackClassifyRequest): FeedbackClassifyResponse {
  const text = `${request.feedback} ${request.question}`.toLowerCase();

  if (request.rating === "helpful") {
    return {
      category: "other",
      severity: "low",
      summary: "用户标记回答有帮助，暂时不需要文档或产品团队处理。",
      suggestedOwner: "developer_support",
      recommendedAction: "记录为正向反馈，并与后续同主题问题进行对比。",
      mode: "mock",
    };
  }

  if (/(code|sample|example|curl|python|node|示例|代码|运行|报错)/i.test(text)) {
    return {
      category: "sample_code_issue",
      severity: "medium",
      summary: "用户需要更清晰、可直接运行的示例代码。",
      suggestedOwner: "developer_support",
      recommendedAction: "检查生成示例，并为相关接口补充经过验证的最小可运行示例。",
      mode: "mock",
    };
  }

  if (/(doc|documentation|文档|说明|缺少|不清楚|看不懂)/i.test(text)) {
    return {
      category: "documentation_issue",
      severity: "medium",
      summary: "用户反馈文档不完整或说明不够清楚。",
      suggestedOwner: "docs_owner",
      recommendedAction: "补充相关文档段落，并加入常见问题排查说明。",
      mode: "mock",
    };
  }

  if (/(api|endpoint|feature|product|限制|不支持|能力|模型|provider)/i.test(text)) {
    return {
      category: "product_issue",
      severity: "medium",
      summary: "反馈指向 API 行为或能力缺口，不只是文档表述问题。",
      suggestedOwner: "product_manager",
      recommendedAction: "评估 API 行为是否需要调整，或是否需要更清晰地说明产品限制。",
      mode: "mock",
    };
  }

  if (request.feedback.trim().length < 8) {
    return {
      category: "unclear_question",
      severity: "low",
      summary: "反馈信息太少，暂时无法判断明确负责人或行动项。",
      suggestedOwner: "developer_support",
      recommendedAction: "向开发者补充询问接口、错误码和期望结果。",
      mode: "mock",
    };
  }

  return {
    category: "other",
    severity: "low",
    summary: "该反馈暂时无法归入文档、产品或示例代码问题。",
    suggestedOwner: "developer_support",
    recommendedAction: "先人工复核，并与后续相似反馈合并分析。",
    mode: "mock",
  };
}
