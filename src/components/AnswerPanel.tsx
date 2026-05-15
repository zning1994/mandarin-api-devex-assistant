import { Bot, Sparkles } from "lucide-react";
import type { AskResponse } from "@/types";

type AnswerPanelProps = {
  answer: AskResponse | null;
};

export function AnswerPanel({ answer }: AnswerPanelProps) {
  return (
    <section className="rounded-lg border border-[#d7ded2] bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-[#2f6f58]" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-[#17201a]">AI 回答</h2>
        </div>
        {answer?.mode === "mock" ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-[#fff4df] px-3 py-1 text-xs font-semibold text-[#8a5a00]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Mock 模式
          </span>
        ) : answer?.mode === "llm" ? (
          <span className="rounded-full bg-[#e7efe8] px-3 py-1 text-xs font-semibold text-[#2f6f58]">
            LLM 模式
          </span>
        ) : null}
      </div>

      {answer ? (
        <div className="space-y-4">
          <p className="text-base leading-8 text-[#26352b]">{answer.answer}</p>

          <div>
            <p className="mb-2 text-sm font-semibold text-[#17201a]">文档引用</p>
            <div className="space-y-2">
              {answer.docReferences.map((reference) => (
                <div
                  key={reference.id}
                  className="rounded-md border border-[#e1e6dd] bg-[#fbfcfa] p-3"
                >
                  <p className="text-sm font-semibold text-[#26352b]">{reference.title}</p>
                  <p className="mt-1 text-xs leading-5 text-[#657268]">{reference.reason}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-sm font-semibold text-[#17201a]">常见错误</p>
            <ul className="space-y-2">
              {answer.commonMistakes.map((mistake) => (
                <li key={mistake} className="text-sm leading-6 text-[#526158]">
                  {mistake}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <p className="text-sm leading-6 text-[#657268]">
          回答会包含中文解释、引用文档、代码示例和常见错误。
        </p>
      )}
    </section>
  );
}
