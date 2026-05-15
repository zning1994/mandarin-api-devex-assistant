import { FileText } from "lucide-react";
import type { RetrievedDoc } from "@/types";

type RetrievedDocsProps = {
  docs: RetrievedDoc[];
};

export function RetrievedDocs({ docs }: RetrievedDocsProps) {
  return (
    <section className="rounded-lg border border-[#d7ded2] bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-2">
        <FileText className="h-5 w-5 text-[#2f6f58]" aria-hidden="true" />
        <h2 className="text-lg font-semibold text-[#17201a]">检索到的文档</h2>
      </div>

      {docs.length === 0 ? (
        <p className="text-sm leading-6 text-[#657268]">
          提交问题后，这里会显示关键词检索返回的本地 mock 文档片段。
        </p>
      ) : (
        <div className="space-y-3">
          {docs.map((doc) => (
            <article key={doc.id} className="rounded-md border border-[#e1e6dd] bg-[#fbfcfa] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-semibold text-[#17201a]">{doc.title}</h3>
                <span className="rounded-full bg-[#e7efe8] px-2 py-0.5 text-xs font-medium text-[#2f6f58]">
                  相关度 {doc.score}
                </span>
              </div>
              <p className="mt-2 text-sm leading-6 text-[#526158]">{doc.summary}</p>
              {doc.endpoint ? (
                <code className="mt-3 inline-block rounded bg-[#edf1eb] px-2 py-1 text-xs text-[#17201a]">
                  {doc.endpoint}
                </code>
              ) : null}
              <p className="mt-3 text-xs font-medium text-[#738077]">{doc.reason}</p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
