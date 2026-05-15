"use client";

import { Loader2, ThumbsDown, ThumbsUp } from "lucide-react";
import { useState } from "react";
import type { AskResponse, FeedbackRating } from "@/types";

type FeedbackPanelProps = {
  answer: AskResponse | null;
  isClassifying: boolean;
  onClassify: (rating: FeedbackRating, feedback: string) => void;
};

export function FeedbackPanel({ answer, isClassifying, onClassify }: FeedbackPanelProps) {
  const [feedback, setFeedback] = useState("");

  return (
    <section className="rounded-lg border border-[#d7ded2] bg-white p-5 shadow-sm">
      <h2 className="text-lg font-semibold text-[#17201a]">反馈分类</h2>
      <p className="mt-2 text-sm leading-6 text-[#657268]">
        标记回答质量，并把反馈转成文档、产品或示例代码负责人可以处理的结构化摘要。
      </p>

      <textarea
        className="mt-4 min-h-24 w-full resize-y rounded-md border border-[#cbd5c5] bg-[#fbfcfa] p-3 text-sm leading-6 outline-none transition focus:border-[#2f6f58] focus:ring-2 focus:ring-[#2f6f58]/20"
        value={feedback}
        onChange={(event) => setFeedback(event.target.value)}
        disabled={!answer || isClassifying}
        placeholder="如果回答没帮到你，请描述缺少的信息、错误代码或示例代码问题。"
      />

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          className="inline-flex h-10 items-center gap-2 rounded-md border border-[#d7ded2] px-3 text-sm font-semibold text-[#2f6f58] transition hover:border-[#2f6f58] disabled:cursor-not-allowed disabled:opacity-60"
          type="button"
          disabled={!answer || isClassifying}
          onClick={() => onClassify("helpful", feedback)}
        >
          <ThumbsUp className="h-4 w-4" aria-hidden="true" />
          有帮助
        </button>
        <button
          className="inline-flex h-10 items-center gap-2 rounded-md bg-[#17201a] px-3 text-sm font-semibold text-white transition hover:bg-[#2f3b33] disabled:cursor-not-allowed disabled:opacity-60"
          type="button"
          disabled={!answer || isClassifying}
          onClick={() => onClassify("not_helpful", feedback)}
        >
          {isClassifying ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <ThumbsDown className="h-4 w-4" aria-hidden="true" />
          )}
          没有帮助
        </button>
      </div>
    </section>
  );
}
