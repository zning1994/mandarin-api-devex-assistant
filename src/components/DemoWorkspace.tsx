"use client";

import { useState } from "react";
import { AnswerPanel } from "@/components/AnswerPanel";
import { CodeExamples } from "@/components/CodeExamples";
import { FeedbackPanel } from "@/components/FeedbackPanel";
import { FeedbackSummary } from "@/components/FeedbackSummary";
import { QuestionPanel } from "@/components/QuestionPanel";
import { RetrievedDocs } from "@/components/RetrievedDocs";
import type {
  AskResponse,
  FeedbackClassifyResponse,
  FeedbackRating,
} from "@/types";

const sampleQuestions = [
  "如何配置 OPENAI_API_KEY、OPENAI_BASE_URL 和模型名称？",
  "怎么调用 OpenAI 兼容的 chat completions 接口？",
  "流式输出应该怎么处理，前端如何逐步展示？",
  "接口返回 429 或触发 rate limit 后应该怎么重试？",
  "如何让模型稳定返回符合 JSON schema 的结构化结果？",
];

export function DemoWorkspace() {
  const [question, setQuestion] = useState(sampleQuestions[0]);
  const [answer, setAnswer] = useState<AskResponse | null>(null);
  const [feedbackSummary, setFeedbackSummary] = useState<FeedbackClassifyResponse | null>(null);
  const [isAsking, setIsAsking] = useState(false);
  const [isClassifying, setIsClassifying] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function askQuestion(nextQuestion = question) {
    const trimmedQuestion = nextQuestion.trim();

    if (!trimmedQuestion) {
      setError("请输入一个 API 文档问题。");
      return;
    }

    setQuestion(trimmedQuestion);
    setIsAsking(true);
    setError(null);
    setFeedbackSummary(null);

    try {
      const response = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmedQuestion }),
      });

      if (!response.ok) {
        throw new Error("Ask API failed");
      }

      setAnswer((await response.json()) as AskResponse);
    } catch {
      setError("请求失败。请确认 Next.js API route 正常运行。");
    } finally {
      setIsAsking(false);
    }
  }

  async function classifyFeedback(rating: FeedbackRating, feedback: string) {
    if (!answer) {
      return;
    }

    setIsClassifying(true);
    setError(null);

    try {
      const response = await fetch("/api/feedback/classify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          answer: answer.answer,
          feedback,
          rating,
        }),
      });

      if (!response.ok) {
        throw new Error("Feedback API failed");
      }

      setFeedbackSummary((await response.json()) as FeedbackClassifyResponse);
    } catch {
      setError("反馈分类失败。请稍后重试。");
    } finally {
      setIsClassifying(false);
    }
  }

  return (
    <section className="mx-auto grid w-full max-w-7xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
      <div className="space-y-5">
        <QuestionPanel
          error={error}
          isLoading={isAsking}
          onAsk={askQuestion}
          question={question}
          sampleQuestions={sampleQuestions}
          setQuestion={setQuestion}
        />
        <RetrievedDocs docs={answer?.retrievedDocs ?? []} />
      </div>

      <div className="space-y-5">
        <AnswerPanel answer={answer} />
        <CodeExamples examples={answer?.codeExamples ?? null} />
        <FeedbackPanel
          answer={answer}
          isClassifying={isClassifying}
          onClassify={classifyFeedback}
        />
        <FeedbackSummary summary={feedbackSummary} />
      </div>
    </section>
  );
}
