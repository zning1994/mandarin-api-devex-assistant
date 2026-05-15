import { ClipboardCheck } from "lucide-react";
import type { FeedbackClassifyResponse } from "@/types";

type FeedbackSummaryProps = {
  summary: FeedbackClassifyResponse | null;
};

export function FeedbackSummary({ summary }: FeedbackSummaryProps) {
  return (
    <section className="rounded-lg border border-[#d7ded2] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <ClipboardCheck className="h-5 w-5 text-[#2f6f58]" aria-hidden="true" />
        <h2 className="text-lg font-semibold text-[#17201a]">负责人摘要</h2>
      </div>

      {summary ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <SummaryItem label="分类" value={formatCategory(summary.category)} />
          <SummaryItem label="严重程度" value={formatSeverity(summary.severity)} />
          <SummaryItem label="建议负责人" value={formatOwner(summary.suggestedOwner)} />
          <SummaryItem label="模式" value={formatMode(summary.mode)} />
          <div className="sm:col-span-2">
            <SummaryItem label="摘要" value={summary.summary} />
          </div>
          <div className="sm:col-span-2">
            <SummaryItem label="建议动作" value={summary.recommendedAction} />
          </div>
        </div>
      ) : (
        <p className="text-sm leading-6 text-[#657268]">
          反馈提交后，这里会显示分类、严重程度、建议负责人和下一步动作。
        </p>
      )}
    </section>
  );
}

function formatCategory(category: FeedbackClassifyResponse["category"]): string {
  const labels: Record<FeedbackClassifyResponse["category"], string> = {
    documentation_issue: "文档问题",
    product_issue: "产品问题",
    sample_code_issue: "示例代码问题",
    unclear_question: "问题不清晰",
    other: "其他",
  };
  return labels[category];
}

function formatSeverity(severity: FeedbackClassifyResponse["severity"]): string {
  const labels: Record<FeedbackClassifyResponse["severity"], string> = {
    low: "低",
    medium: "中",
    high: "高",
  };
  return labels[severity];
}

function formatOwner(owner: FeedbackClassifyResponse["suggestedOwner"]): string {
  const labels: Record<FeedbackClassifyResponse["suggestedOwner"], string> = {
    docs_owner: "文档负责人",
    product_manager: "产品经理",
    developer_support: "开发者支持",
    engineering: "工程团队",
  };
  return labels[owner];
}

function formatMode(mode: FeedbackClassifyResponse["mode"]): string {
  return mode === "mock" ? "Mock 模式" : "LLM 模式";
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-md border border-[#e1e6dd] bg-[#fbfcfa] p-3">
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#738077]">{label}</p>
      <p className="mt-2 break-words text-sm font-semibold leading-6 text-[#26352b]">{value}</p>
    </div>
  );
}
