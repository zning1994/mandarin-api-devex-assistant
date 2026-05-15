"use client";

import { Check, Clipboard, Code2 } from "lucide-react";
import { useState } from "react";
import type { CodeExamples as CodeExamplesType } from "@/types";

type CodeExamplesProps = {
  examples: CodeExamplesType | null;
};

const tabs = [
  { key: "curl", label: "curl" },
  { key: "python", label: "Python" },
  { key: "nodejs", label: "Node.js" },
] as const;

export function CodeExamples({ examples }: CodeExamplesProps) {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]["key"]>("curl");
  const [copied, setCopied] = useState(false);
  const code = examples?.[activeTab] ?? "# 提交问题后生成代码示例";

  async function copyCode() {
    if (!examples) {
      return;
    }

    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  }

  return (
    <section className="rounded-lg border border-[#d7ded2] bg-white p-5 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-[#2f6f58]" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-[#17201a]">生成的代码示例</h2>
        </div>
        <button
          className="inline-flex h-9 items-center gap-2 rounded-md border border-[#d7ded2] px-3 text-sm font-medium text-[#37443c] transition hover:border-[#2f6f58]"
          type="button"
          disabled={!examples}
          onClick={copyCode}
        >
          {copied ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Clipboard className="h-4 w-4" aria-hidden="true" />
          )}
          {copied ? "已复制" : "复制"}
        </button>
      </div>

      <div className="mb-3 flex gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            className={`h-9 rounded-md px-3 text-sm font-semibold transition ${
              activeTab === tab.key
                ? "bg-[#17201a] text-white"
                : "border border-[#d7ded2] bg-[#f6f7f4] text-[#526158] hover:border-[#2f6f58]"
            }`}
            type="button"
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <pre className="max-h-[420px] overflow-auto rounded-md bg-[#111713] p-4 text-sm leading-6 text-[#eef5ee]">
        <code>{code}</code>
      </pre>
    </section>
  );
}
