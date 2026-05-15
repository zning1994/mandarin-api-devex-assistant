import { Loader2, Send } from "lucide-react";

type QuestionPanelProps = {
  error: string | null;
  isLoading: boolean;
  onAsk: (question?: string) => void;
  question: string;
  sampleQuestions: string[];
  setQuestion: (question: string) => void;
};

export function QuestionPanel({
  error,
  isLoading,
  onAsk,
  question,
  sampleQuestions,
  setQuestion,
}: QuestionPanelProps) {
  return (
    <section className="rounded-lg border border-[#d7ded2] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#6a756d]">
            演示问题
          </p>
          <h2 className="mt-1 text-xl font-semibold text-[#17201a]">问一个 API 文档问题</h2>
        </div>
      </div>

      <textarea
        className="min-h-32 w-full resize-y rounded-md border border-[#cbd5c5] bg-[#fbfcfa] p-3 text-base leading-7 text-[#17201a] outline-none transition focus:border-[#2f6f58] focus:ring-2 focus:ring-[#2f6f58]/20"
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
        placeholder="例如：怎么调用 OpenAI 兼容的 chat completions 接口？"
      />

      <div className="mt-4 flex flex-wrap gap-2">
        {sampleQuestions.map((sample) => (
          <button
            key={sample}
            className="rounded-md border border-[#d7ded2] bg-[#f6f7f4] px-3 py-2 text-left text-sm text-[#37443c] transition hover:border-[#2f6f58] hover:bg-[#edf4ef]"
            type="button"
            onClick={() => {
              setQuestion(sample);
              onAsk(sample);
            }}
          >
            {sample}
          </button>
        ))}
      </div>

      {error ? <p className="mt-4 text-sm font-medium text-[#b42318]">{error}</p> : null}

      <button
        className="mt-5 inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[#17201a] px-4 text-sm font-semibold text-white transition hover:bg-[#2f3b33] disabled:cursor-not-allowed disabled:opacity-60"
        type="button"
        disabled={isLoading}
        onClick={() => onAsk()}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        生成文档回答
      </button>
    </section>
  );
}
